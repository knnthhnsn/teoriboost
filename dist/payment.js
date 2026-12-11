import {createEntitlementClient,loadPremiumConfig,gatesEnabled} from './entitlements.js';
import {IMMEDIATE_ACCESS_TEXT} from './paywall.js';
import {mountStripePayment,paymentMode,sessionIdInMode} from './payment-stripe.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money=ore=>new Intl.NumberFormat('da-DK',{style:'currency',currency:'DKK',minimumFractionDigits:ore%100===0?0:2,maximumFractionDigits:2}).format(ore/100);
export function paymentError(error){
  const code=error?.code||error?.type;
  if(code==='LOGIN_REQUIRED')return 'Log ind, før du bruger en kode.';
  if(code==='paymentFailed')return error.paymentFailed?.declineCode?'Vi kunne ikke gennemføre betalingen. Tjek oplysningerne, eller vælg en anden betalingsmetode. Din adgang er ikke aktiveret endnu.':'Betalingen gik ikke igennem. Prøv igen, eller vælg en anden betalingsmetode.';
  if(['card_declined','insufficient_funds','expired_card','incorrect_cvc','incorrect_number'].includes(code))return 'Vi kunne ikke godkende kortet. Tjek oplysningerne, eller prøv et andet kort. Din adgang er ikke aktiveret endnu.';
  if(['api_connection_error','network_error','fetch_error'].includes(code)||error instanceof TypeError)return 'Vi mistede forbindelsen undervejs. Tjek din forbindelse, og prøv igen. Har du allerede godkendt betalingen, så tryk på Tjek din adgang først.';
  if(code==='validation_error')return 'Tjek oplysningerne i felterne, og prøv igen.';
  if(['card_error','api_error','invalid_request_error'].includes(error?.type))return 'Vi kunne ikke godkende betalingen lige nu. Tjek oplysningerne, eller prøv igen om lidt.';
  if(error?.code===null)return 'Vi kunne ikke gennemføre betalingen. Tjek oplysningerne og din forbindelse, og prøv igen.';
  const message=error?.message;
  if(typeof message==='string'&&!/(?:[srp]k_(?:test|live)_|whsec_|cs_(?:test|live)_\S+_secret_|\bBearer\s+|eyJ[A-Za-z0-9_-]+\.)/i.test(message))return message;
  return 'Betalingen kunne ikke gennemføres. Prøv igen om lidt.';
}

export function createPaymentPage({account,fetcher=globalThis.fetch,doc=globalThis.document,win=globalThis.window,config:providedConfig,mountPayment=mountStripePayment,pollMs=2000,maxPolls=20}={}){
  const root=doc.querySelector('#payment-main'),client=createEntitlementClient({account,fetcher});
  let config=providedConfig,status=null,selected=new URL(win.location.href).searchParams.get('plan')||'30-days';
  let stage='choose',busy=false,session=null,payment=null,discountPercent=0,message='',error=false,generation=0,disposed=false,pollTimer,polls=0;
  let lastIdentity='',initializing=true;
  // Huskes på tværs af gengivelser, så et login eller planskift aldrig fjerner et flueben (15. nov. 2026).
  const consent={terms:false,immediate:false,marketing:false};
  const pilotVersion=value=>typeof value==='string'&&value.startsWith('pilot-');
  const pilot=()=>paymentMode(status)==='live'&&(
    Object.hasOwn(status,'accessConsentText')||pilotVersion(status.termsVersion)||pilotVersion(config?.termsVersion));
  const offeredPlans=()=>pilot()?(config?.plans||[]).filter(p=>p.id==='7-days'&&p.amountDkk===99):(config?.plans||[]);
  const chosen=()=>offeredPlans().find(p=>p.id===selected);
  const available=()=>{
    const mode=paymentMode(status);
    return status?.ready===true&&mode!==null&&gatesEnabled(config)&&
      (mode!=='live'||(typeof status.termsVersion==='string'&&status.termsVersion.length>0&&status.termsVersion===config.termsVersion))&&
      (!pilot()||!!chosen());
  };
  const signedIn=()=>account.status().state==='user';
  // Vilkårene (og uden for pilotet boksen om straksadgang) skal være sat, før Stripe åbner; e-mailboksen aldrig.
  let invalid='';
  const missing=()=>!consent.terms?'termsAccepted':!pilot()&&!consent.immediate?'immediateAccessConsent':'';
  const amount=p=>Math.round(p.amountDkk*100*(100-discountPercent)/100);
  const setMessage=(text,isError=false)=>{message=text;error=isError;const node=root.querySelector('[data-payment-message]');if(node){node.textContent=text;node.dataset.error=String(isError);node.setAttribute('role',isError?'alert':'status');}};
  function rememberSession(id){const url=new URL(win.location.href);if(id)url.searchParams.set('session_id',id);else url.searchParams.delete('session_id');win.history.replaceState(null,'',url.pathname+url.search+url.hash);}
  function cleanPayment(){payment?.destroy();payment=null;clearTimeout(pollTimer);}
  // Retning B (24. nov. 2026): en kontakt til længden og én gul billet med den valgte pris, som i appens prisark.
  const planDays=p=>p.duration?.days||(p.duration?.months||0)*30||(p.duration?.years||0)*365;
  const perDay=p=>{const days=planDays(p);return days?'Ca. '+new Intl.NumberFormat('da-DK',{maximumFractionDigits:amount(p)/100/days>=10?0:2}).format(amount(p)/100/days)+' kr. om dagen':'';};
  const genitive=label=>/dage$/.test(label)?label.replace(/dage$/,'dages'):/år$/.test(label)?label.replace(/år$/,'års'):label;
  function saving(p){const week=offeredPlans().find(x=>x.id==='7-days');if(!week||week.id===p.id)return '';const pct=Math.floor((1-(amount(p)/planDays(p))/(amount(week)/planDays(week)))*100);return pct>0?pct+' % billigere pr. dag end 7 dage':'';}
  function plans(){if(offeredPlans().length<2)return '';
    const day=x=>amount(x)/planDays(x),cheapest=offeredPlans().reduce((a,b)=>day(b)<day(a)?b:a);
    const dayText=x=>new Intl.NumberFormat('da-DK',{maximumFractionDigits:day(x)/100>=10?0:2}).format(day(x)/100)+' kr.';
    return '<fieldset class="pay-tix"'+(stage!=='choose'?' disabled':'')+'><legend class="pay-sr">Vælg dit pas</legend>'+offeredPlans().map(x=>{const kr=amount(x)/100;
      return '<label class="pay-tik'+(selected===x.id?' is-on':'')+'"><input type="radio" name="plan" value="'+esc(x.id)+'"'+(selected===x.id?' checked':'')+'>'+
      (x.id===cheapest.id?'<span class="pay-tik-badge">Billigst pr. dag</span>':'')+
      '<span class="pay-tik-len">'+esc(x.label)+'</span><span class="pay-tik-price"><span class="pay-sr">'+esc(money(amount(x)))+'</span><span aria-hidden="true">'+(Number.isInteger(kr)?'<b>'+kr+'</b><small>kr.</small>':esc(money(amount(x))))+'</span></span>'+
      '<span class="pay-tik-day">'+esc(dayText(x))+'<br>om dagen</span></label>';}).join('')+'</fieldset>'+
      '<p class="pay-tix-note">Engangskøb. Prisen er med moms, og adgangen fornyes ikke af sig selv.</p>';}
  // Ét ad gangen: logget ud viser kortet kun login; logget ind viser boksene og betalingsknappen.
  function loginBlock(){const a=account.status();
    if(a.state==='loading')return '<p class="pay-note">Kontrollerer din konto …</p>';
    if(['off','local'].includes(a.state))return '<p class="pay-note">Login og køb er ikke åbnet endnu. Du kan stadig øve gratis.</p>';
    return '<div class="pay-login"><p class="pay-lead">Log ind først. Så følger adgangen din konto på alle dine enheder.</p><button type="button" class="btn big-btn payment-primary" data-action="google">Fortsæt med Google</button><a class="pay-login-link" href="/?betaling=login#profil">Log ind med e-mail i stedet</a></div>';}
  function intro(){const one=offeredPlans().length<2,p=chosen();return '<section class="payment-intro"><div class="payment-hero"><div class="payment-heading"><h1>Få hele TeoriBoost</h1></div><figure class="payment-guide" aria-hidden="true"><img src="assets/approved-cast/sneglen.png" width="1407" height="1118" alt="" decoding="async" fetchpriority="high"></figure><p class="payment-lead">'+(one&&p?'Fuld adgang til hele TeoriBoost i '+esc(p.label)+'. Korte lektioner, rigtige trafiksituationer og forklaringen hver gang.':'Korte lektioner, rigtige situationer og en forklaring hver gang. Vælg det pas, der passer til din prøvedato.')+'</p></div>'+plans()+'</section>';}
  function benefits(){return '<section class="payment-more" aria-label="Det får du"><ul class="payment-benefits"><li><span class="tb-stripes" aria-hidden="true"></span><span><b>Forklaringen hver gang</b><small>Også når du svarer forkert, og det, du har svært ved, kommer igen senere.</small></span></li><li><span class="tb-stripes" aria-hidden="true"></span><span><b>Øveprøver som den rigtige</b><small>25 situationer, 25 minutter, højst 5 fejl. Alle emner.</small></span></li><li><span class="tb-stripes" aria-hidden="true"></span><span><b>Spil og hjælp fra Sneglen</b><small>Alle spilniveauer, og Sneglen hjælper med teorien.</small></span></li><li><span class="tb-stripes" aria-hidden="true"></span><span><b>Din adgang er med overalt</b><small>Log ind med din konto på en anden enhed, så er den der også.</small></span></li></ul></section>';}
  // Prisen fører kortet: én linje, ét tal. En venns rabat får kun sin egen linje, når der er en.
  function order(){const p=chosen();if(!p)return '';const total=session?.amountTotalOre??amount(p),before=session?.amountBeforeDiscountOre??Math.round(p.amountDkk*100),discount=session?.discountAmountOre??before-total;return '<div class="pay-head"><div><h2>Premium i <span data-summary-plan>'+esc(p.label)+'</span></h2><p class="pay-sub">Inkl. moms · ingen fornyelse</p></div><p class="pay-price" data-summary-total>'+esc(money(total))+'</p></div>'+(discount>0?'<p class="pay-discount">Din vens rabat er trukket fra: −'+esc(money(discount))+' (før '+esc(money(before))+').</p>':'');}
  function promo(){const signed=signedIn();return '<section class="payment-code"><form data-code-form><label class="payment-code-title" for="payment-code">Har du en rabatkode?</label><p class="payment-code-lead">'+(signed?'Skriv den her, så får din konto adgangen med det samme.':'Skriv den her. Når du har logget ind, bruger vi koden med det samme.')+'</p><div class="payment-code-row"><input id="payment-code" name="code" maxlength="64" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Skriv koden" value="'+esc(pendingCode.get())+'" required><button class="btn-secondary payment-secondary" type="submit">Brug koden</button></div><p class="payment-message" data-code-message role="status" aria-live="polite"></p>'+(pilot()||config?.referral?.enabled!==true?'':'<p class="payment-note">En TEO-kode fra en ven skal bruges senest 72 timer efter, at du har oprettet din konto.</p>')+'</form></section>';}
  const PENDING_CODE='teoriboost.pendingCode';
  const pendingCode={get(){try{return win.sessionStorage.getItem(PENDING_CODE)||'';}catch{return '';}},set(v){try{v?win.sessionStorage.setItem(PENDING_CODE,v):win.sessionStorage.removeItem(PENDING_CODE);}catch{}}};
  function useCode(raw){const code=String(raw||'').trim();const say=(text,alert)=>{const f=root.querySelector('[data-code-message]');if(!f)return;f.textContent=text;f.setAttribute('role',alert?'alert':'status');};say('');if(!code)return;if(pilot()&&/^TEO-/i.test(code)){say('Invitationskoder kan ikke bruges i denne betaling endnu.',true);return;}if(!signedIn()){pendingCode.set(code);say('Koden er gemt. Log ind herunder, så bruger vi den med det samme.');root.querySelector('[data-action=google]')?.focus();return;}pendingCode.set('');void action(async started=>{const result=await client.redeem(code);if(started!==generation)return;if(result.referral){await referralDiscount();render();setMessage('Din vens kode er gemt. Rabatten er med i din bestilling.');}else if(client.view().premium){stage='success';message='';render();}else waitForAccess();},e=>{const input=root.querySelector('#payment-code');if(input&&!input.value)input.value=code;say(paymentError(e),true);});}
  const usePendingCode=()=>{const code=pendingCode.get();if(code&&signedIn()&&stage==='choose')useCode(code);};
  // Trin 2: boksene. Vilkår er påkrævet (kontrolleres også af serveren); e-mailboksen er valgfri og ikke sat af,
  // som markedsføringsloven §10 kræver; den må aldrig blokere et køb. Teksten = MARKETING_CONSENT i api/billing/_core.mjs.
  const MARKETING_TEXT='Ja tak, TeoriBoost må sende mig tips, nyheder og tilbud på e-mail og som notifikationer. Jeg kan altid framelde mig.';
  const ERRORS={termsAccepted:'Kryds handelsbetingelserne af for at betale.',immediateAccessConsent:'Vælg adgang med det samme for at betale.'};
  const check=(name,on,html)=>'<label class="pay-check'+(invalid===name?' is-invalid':'')+'"><input type="checkbox" name="'+name+'"'+(on?' checked':'')+(invalid===name?' aria-invalid="true" aria-describedby="pay-error"':'')+'><span>'+html+'</span></label>'+(invalid===name?'<p class="pay-error" id="pay-error" role="alert"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>'+ERRORS[name]+'</p>':'');
  function confirmForm(){const a=account.status();return '<form data-payment-form novalidate><p class="pay-buyer">Du køber som <b>'+esc(a.email||'din konto')+'</b></p><div class="pay-checks">'+
    check('termsAccepted',consent.terms,'Jeg accepterer <a href="handelsbetingelser.html" target="_blank" rel="noopener">handelsbetingelserne</a>.')+
    (pilot()?'':check('immediateAccessConsent',consent.immediate,esc(IMMEDIATE_ACCESS_TEXT)))+
    check('marketingConsent',consent.marketing,esc(MARKETING_TEXT)+' <span class="pay-optional">Valgfrit.</span>')+
    '</div><button class="btn big-btn payment-primary" type="submit">Fortsæt til betaling</button><p class="pay-secure"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>Sikker betaling hos Stripe'+(pilot()?' · 14 dages fortrydelsesret':'')+'</p></form>';}
  function footer(){return '<div class="payment-foot"><a href="handelsbetingelser.html" target="_blank" rel="noopener">Handelsbetingelser</a><a href="/#profil">Din konto</a><button type="button" class="payment-link-button" data-action="restore">Gendan køb</button></div>';}
  function resultMarkup(){const premium=client.view().premium;return '<section class="payment-panel payment-state-panel" aria-labelledby="payment-state-title">'+(stage==='success'?'<p class="eyebrow payment-kicker">Din konto er klar</p><div class="payment-stage"><span class="tb-stripes payment-stage-symbol" aria-hidden="true"></span><h2 id="payment-state-title">Du har adgang</h2><p>Premium er aktiv. Hele TeoriBoost er åben for dig.</p>'+(premium&&client.view().entitlement.expiresAt?'<p>Din adgang gælder til '+esc(new Date(client.view().entitlement.expiresAt).toLocaleDateString('da-DK',{dateStyle:'long'}))+'.</p>':'')+'<a class="btn big-btn payment-primary" href="/">Fortsæt i appen</a></div>':'<p class="eyebrow payment-kicker">Et øjeblik</p><div class="payment-stage"><h2 id="payment-state-title">Vi tjekker din adgang</h2><p>Premium åbner, så snart betalingen og din konto er bekræftet. Du skal ikke betale igen.</p><button type="button" class="btn-secondary payment-secondary" data-action="check">Tjek din adgang</button><a href="/">Fortsæt i appen imens</a></div>')+'<p class="payment-message" data-payment-message role="status" aria-live="polite"></p>'+footer()+'</section>';}
  function render(){
    if(disposed)return;
    if(!config?.plans?.length){root.innerHTML='<section class="payment-panel"><h1>Betaling åbner snart</h1><p class="payment-note">Vi kunne ikke hente priserne lige nu. Du kan fortsætte gratis.</p><a class="btn big-btn payment-primary" href="/">Fortsæt i appen</a></section>';root.removeAttribute('aria-busy');return;}
    let panel;
    if(['waiting','success'].includes(stage))panel=resultMarkup();
    else panel='<section class="payment-panel" aria-label="Din betaling">'+(available()&&paymentMode(status)==='test'?'<p class="payment-test-label">Testbetaling. Ingen penge trækkes.</p>':'')+order()+(!available()?'<div class="payment-soon"><h3>Betaling åbner snart</h3><p>Vi gør betalingen klar. Priserne ser du her, og du kan øve gratis imens.</p></div>'+promo()+'<button class="btn big-btn payment-primary" disabled>Betaling åbner snart</button>':stage==='choose'?promo()+(signedIn()?confirmForm():loginBlock()):'<div class="payment-form-section"><h3>Vælg betalingsmetode</h3><p class="payment-note">Dit samtykke er gemt til denne bestilling.</p><div class="payment-stage" data-stripe-host><div class="payment-express" data-payment-express hidden><p class="payment-express-label">Hurtig betaling</p><div data-express-element></div></div><div data-payment-element></div></div><p class="payment-method-note">Kort og MobilePay vises, når de kan bruges. Hurtigbetaling afhænger af din enhed.</p><button class="btn big-btn payment-primary" type="button" data-action="pay">Betal '+esc(money(session.amountTotalOre))+'</button><button class="payment-link-button" type="button" data-action="check">Tjek din adgang, eller hent felterne igen</button><br><button class="payment-link-button" type="button" data-action="change">Skift pas eller kode</button></div>')+'<p class="payment-message" data-payment-message role="status" aria-live="polite"></p>'+footer()+'</section>';
    root.innerHTML=intro()+panel+benefits();root.removeAttribute('aria-busy');root.dataset.stage=stage;
    setMessage(message,error);
  }
  function setBusy(value){busy=value;root.setAttribute('aria-busy',String(value));root.querySelectorAll('button').forEach(node=>node.disabled=value||(!available()&&node.classList.contains('payment-primary')));root.querySelectorAll('input').forEach(node=>node.disabled=value||stage!=='choose');}
  async function referralDiscount(){discountPercent=0;if(pilot()||config?.referral?.enabled!==true||config.referral.confirmed!==true||account.status().state!=='user')return;try{const profile=await client.referralProfile();if(profile.binding?.bound&&!profile.binding.discountUsed)discountPercent=config.referral.discountPercent||0;}catch{/* Opfind aldrig en rabat ved fejl. */}}
  function hasExpectedAccess(view){
    if(!view.premium)return false;
    return !session||(Array.isArray(view.entitlement.grants)&&view.entitlement.grants.some(grant=>grant?.source==='stripe:'+session.sessionId&&
      !grant.revokedAt&&Date.parse(grant.expiresAt)>Date.now()));
  }
  async function poll(){
    clearTimeout(pollTimer);const started=generation;
    const view=await client.refresh();if(disposed||started!==generation||stage!=='waiting')return;
    if(hasExpectedAccess(view)){stage='success';message='';render();return;}
    if(++polls<maxPolls)pollTimer=setTimeout(()=>void poll(),pollMs);
    else setMessage('Vi har ikke bekræftet adgangen endnu. Tryk på Tjek din adgang om lidt. Gennemfør ikke en ny betaling.');
  }
  function waitForAccess(){cleanPayment();if(session)session={...session,clientSecret:null,publishableKey:null};stage='waiting';polls=0;message='';render();void poll();}
  async function attach(data,started){
    if(!available()||paymentMode(data)!==paymentMode(status)||!sessionIdInMode(data.sessionId,paymentMode(status)))
      throw new Error('Betalingssessionen passer ikke til den aktuelle betalingsopsætning. Opdater siden, før du fortsætter.');
    cleanPayment();
    session=data;if(!pilot()||data.planId==='7-days')selected=data.planId;
    if(data.status==='complete'){rememberSession(data.sessionId);waitForAccess();return;}
    if(data.status!=='open'||!data.clientSecret){stage='choose';session=null;rememberSession(null);message='Du nåede ikke at færdiggøre betalingen. Vælg dit pas igen.';error=true;render();return;}
    rememberSession(data.sessionId);stage='payment';message='';error=false;render();
    const host=root.querySelector('[data-stripe-host]');
    const mounted=await mountPayment({session:data,root:host,win,onTotal:total=>{if(started!==generation)return;const n=root.querySelector('[data-summary-total]');if(n)n.textContent=money(total);},onConfirm:event=>confirm(event),onError:e=>{if(started!==generation)return;setMessage(paymentError(e),true);const button=root.querySelector('[data-action=pay]');if(button)button.disabled=true;}});
    if(disposed||generation!==started){mounted.destroy();return;}
    payment=mounted;
  }
  async function confirm(expressCheckoutConfirmEvent){
    if(busy||!payment||stage!=='payment')return;
    setBusy(true);setMessage('Godkend betalingen. Luk ikke siden, mens din bank svarer.');const started=generation;
    try{const result=await payment.confirm({email:account.status().email,expressCheckoutConfirmEvent});if(started!==generation||disposed)return;
      if(result?.type==='error'||result?.error){setMessage(paymentError(result.error||result),true);return;}
      waitForAccess();
    }catch(e){if(started===generation)setMessage(paymentError(e),true);}
    finally{if(started===generation)setBusy(false);}
  }
  async function action(fn,onError=e=>setMessage(paymentError(e),true)){if(busy)return;setBusy(true);const started=generation;try{await fn(started);}catch(e){if(started===generation)onError(e);}finally{if(started===generation)setBusy(false);}}
  async function recover(id,started){
    if(!sessionIdInMode(id,paymentMode(status))){rememberSession(null);setMessage('Det gamle betalingslink kan ikke bruges her. Vælg dit pas igen.');return;}
    const data=await client.resume(id);if(started!==generation)return;await attach(data,started);
  }
  const submit=event=>{
    if(event.target.matches('[data-code-form]')){event.preventDefault();useCode(event.target.elements.code.value);}
    if(event.target.matches('[data-payment-form]')){event.preventDefault();if(!available())return;
      if(missing()){invalid=missing();render();root.querySelector('input[name='+invalid+']')?.focus();return;}
      const body={termsAccepted:true,immediateAccessConsent:!pilot()&&consent.immediate,marketingConsent:consent.marketing};
      if(paymentMode(status)==='live')body.termsVersion=config.termsVersion;
      void action(async started=>{const data=await client.checkout(selected,body);if(started!==generation)return;await attach(data,started);});}
  };
  const click=event=>{const target=event.target.closest('[data-action]');if(!target)return;event.preventDefault();
    switch(target.dataset.action){
      case 'pay':void confirm();break;
      case 'google':void action(()=>account.signInGoogle());break;
      case 'restore':void action(async()=>{await client.restore();if(stage==='waiting'&&session){polls=0;void poll();return;}if(client.view().premium){cleanPayment();stage='success';message='';render();}else setMessage('Der er ingen aktiv premiumadgang på denne konto endnu.');});break;
      case 'check':if(stage==='waiting'){polls=0;void poll();}else if(session)void action(started=>recover(session.sessionId,started));break;
      case 'change':void action(async()=>{const data=await client.cancel(session.sessionId);if(data.status==='complete'){waitForAccess();return;}cleanPayment();session=null;stage='choose';message='';error=false;rememberSession(null);render();});break;
    }
  };
  root.addEventListener('submit',submit);root.addEventListener('click',click);
  root.addEventListener('change',event=>{const n=event.target.name,map={termsAccepted:'terms',immediateAccessConsent:'immediate',marketingConsent:'marketing'};
    if(map[n]){consent[map[n]]=!!event.target.checked;
      if(invalid===n&&event.target.checked){invalid='';event.target.removeAttribute('aria-invalid');event.target.removeAttribute('aria-describedby');event.target.closest('.pay-check')?.classList.remove('is-invalid');root.querySelector('#pay-error')?.remove();}
      return;}
    if(event.target.name==='plan'&&stage==='choose'&&offeredPlans().some(p=>p.id===event.target.value)){selected=event.target.value;message='';error=false;render();root.querySelector('input[name=plan]:checked')?.focus();}});
  const unsubscribe=account.subscribe(()=>{if(initializing||disposed)return;void identityChanged();});
  async function identityChanged(){const ctx=await account.firestore(),identity=account.status().state+':'+(ctx?.uid||'');if(identity===lastIdentity)return;lastIdentity=identity;generation++;busy=false;cleanPayment();session=null;stage='choose';message='';error=false;await referralDiscount();if(disposed)return;render();usePendingCode();const id=new URL(win.location.href).searchParams.get('session_id');if(id&&account.status().state==='user'&&available())void action(started=>recover(id,started));}
  const ready=(async()=>{
    try{
      const results=await Promise.all([providedConfig?Promise.resolve(providedConfig):loadPremiumConfig(fetcher),fetcher('/api/billing/status',{cache:'no-store',credentials:'same-origin'}).then(async r=>{if(!r.ok)throw Error();return r.json();}).catch(()=>({ready:false})),account.ready]);
      config=results[0];status=results[1];if(!chosen())selected=offeredPlans().find(p=>p.id==='30-days')?.id||offeredPlans()[0]?.id;
      await client.refresh();await referralDiscount();initializing=false;
      const ctx=await account.firestore();lastIdentity=account.status().state+':'+(ctx?.uid||'');render();usePendingCode();
      const id=new URL(win.location.href).searchParams.get('session_id');if(id&&account.status().state==='user'&&available())await action(started=>recover(id,started));
    }catch{initializing=false;render();}
  })();
  return {ready,client,dispose(){disposed=true;generation++;cleanPayment();unsubscribe();client.dispose();root.removeEventListener('submit',submit);root.removeEventListener('click',click);}};
}
