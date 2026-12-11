export const PAYMENT_APPEARANCE={
  theme:'flat',variables:{fontFamily:'Atkinson, Arial, sans-serif',fontSizeBase:'16px',colorPrimary:'#1F2328',colorBackground:'#FEFFED',colorText:'#1F2328',colorTextSecondary:'#525C65',colorTextPlaceholder:'#525C65',colorDanger:'#1F2328',colorSuccess:'#1F2328',colorWarning:'#1F2328',borderRadius:'9px',spacingUnit:'4px'},
  rules:{'.Input':{border:'1px solid #C2CCD6',boxShadow:'none'},'.Input:focus':{border:'1px solid #1F2328',boxShadow:'0 0 0 1px #1F2328'},'.Tab':{border:'1px solid #C2CCD6',boxShadow:'none'},'.Tab--selected':{border:'1px solid #1F2328',backgroundColor:'#F4F5F7',boxShadow:'none'},'.Label':{color:'#1F2328'},'.Error':{color:'#1F2328'}}
};
// 17. nov. 2026: på den mørke side fik formularen et hvidt felt med den mørke tema-skrifts lysegrå tekst (udvasket).
// En mørk side får nu ét fast mørkt sæt i brandfarver i stedet for blandede tokens.
export const PAYMENT_APPEARANCE_DARK={
  theme:'flat',variables:{...PAYMENT_APPEARANCE.variables,colorPrimary:'#FFD60A',colorBackground:'#2B3138',colorText:'#FEFFED',colorTextSecondary:'#C2CCD6',colorTextPlaceholder:'#C2CCD6',colorDanger:'#FEFFED',colorSuccess:'#FEFFED',colorWarning:'#FEFFED'},
  rules:{'.Input':{backgroundColor:'#1F2328',border:'1px solid #3A434C',boxShadow:'none',color:'#FEFFED'},'.Input:focus':{border:'1px solid #FFD60A',boxShadow:'0 0 0 1px #FFD60A'},
    '.AccordionItem':{backgroundColor:'#2B3138',border:'1px solid #3A434C',boxShadow:'none',color:'#FEFFED'},'.AccordionItem--selected':{border:'1px solid #FFD60A',color:'#FEFFED'},
    '.Tab':{backgroundColor:'#2B3138',border:'1px solid #3A434C',boxShadow:'none',color:'#FEFFED'},'.Tab--selected':{border:'1px solid #FFD60A',backgroundColor:'#2B3138',boxShadow:'none'},
    '.Label':{color:'#FEFFED'},'.Error':{color:'#FEFFED'}}
};
const darkBehind=(win,el)=>{for(let n=el;n&&n.nodeType===1;n=n.parentElement){const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(win.getComputedStyle(n).backgroundColor||'');if(m&&(m[4]===undefined||+m[4]>.5))return (.2126*m[1]+.7152*m[2]+.0722*m[3])/255<.45;}return false;};
// Kun præsentation: iframen modtager de samme opløste tokens som app-siden.
export function paymentAppearanceFromApp(win,root){
  const style=win.getComputedStyle?.(root);
  if(!style)return PAYMENT_APPEARANCE;
  try{if(darkBehind(win,root.querySelector?.('[data-payment-element]')||root))return PAYMENT_APPEARANCE_DARK;}catch{}
  const token=(name,fallback)=>style.getPropertyValue(name).trim()||fallback;
  const ink=token('--ink',PAYMENT_APPEARANCE.variables.colorText),panel=token('--panel',PAYMENT_APPEARANCE.variables.colorBackground),muted=token('--muted',PAYMENT_APPEARANCE.variables.colorTextSecondary),line=token('--line-strong','#C2CCD6');
  return {...PAYMENT_APPEARANCE,variables:{...PAYMENT_APPEARANCE.variables,fontFamily:token('--font-text',PAYMENT_APPEARANCE.variables.fontFamily),colorPrimary:ink,colorBackground:panel,colorText:ink,colorTextSecondary:muted,colorTextPlaceholder:muted,colorDanger:ink,colorSuccess:ink,colorWarning:ink},
    rules:{...PAYMENT_APPEARANCE.rules,'.Input':{border:'1px solid '+line,boxShadow:'none'},'.Input:focus':{border:'1px solid '+ink,boxShadow:'0 0 0 1px '+ink},'.Tab':{border:'1px solid '+line,boxShadow:'none'},'.Tab--selected':{border:'1px solid '+ink,backgroundColor:token('--panel2','#F4F5F7'),boxShadow:'none'},'.Label':{color:ink},'.Error':{color:ink}}};
}
let scriptPromise;
export function paymentMode(data){
  const mode=data?.billingMode;
  return (mode==='test'||mode==='live')&&data.testMode===(mode==='test')?mode:null;
}
export const sessionIdInMode=(id,mode)=>typeof id==='string'&&
  (mode==='test'||mode==='live')&&new RegExp('^cs_'+mode+'_[A-Za-z0-9_]{1,180}$').test(id);
export async function loadStripeFactory({doc=globalThis.document,win=globalThis.window}={}){
  if(win.Stripe)return win.Stripe;
  if(!scriptPromise)scriptPromise=new Promise((resolve,reject)=>{
    const script=doc.createElement('script');script.src='https://js.stripe.com/endive/stripe.js';script.async=true;
    script.onload=()=>win.Stripe?resolve(win.Stripe):reject(new Error('Vi kunne ikke indlæse betalingsfelterne. Prøv igen om lidt.'));
    script.onerror=()=>reject(new Error('Vi kunne ikke hente betalingen. Tjek din forbindelse, og prøv igen.'));
    doc.head.append(script);
  }).catch(error=>{scriptPromise=null;throw error;});
  return scriptPromise;
}
export async function mountStripePayment({session,root,win=globalThis.window,stripeLoader=loadStripeFactory,onTotal,onConfirm,onError}){
  const mode=paymentMode(session),sessionId=session?.sessionId,secret=session?.clientSecret;
  if(!mode||!new RegExp('^pk_'+mode+'_[A-Za-z0-9_]+$').test(session.publishableKey||'')
    ||!sessionIdInMode(sessionId,mode)||typeof secret!=='string'||secret.length>1024||!secret.startsWith(sessionId+'_secret_')
    // 17. nov. 2026: live client secrets indeholder mere end [A-Za-z0-9_-] (samme rettelse som serverens _sessions.mjs den 15. nov.).
    ||!/^[^\s"'<>\\]+$/.test(secret.slice((sessionId+'_secret_').length))
    ||session.uiMode!=='elements')throw new Error('Betaling er ikke åbnet endnu.');
  const factory=await stripeLoader();
  const stripe=factory(session.publishableKey,{locale:'da'});
  const checkout=stripe.initCheckoutElementsSdk({clientSecret:session.clientSecret,elementsOptions:{appearance:paymentAppearanceFromApp(win,root),fonts:[{family:'Atkinson',src:'url('+new URL('assets/fonts/atkinson-400.woff2',win.location.href).href+')',weight:'400'}]}});
  const loaded=await checkout.loadActions();
  if(loaded.type!=='success')throw new Error('Vi kunne ikke indlæse betalingsfelterne. Prøv igen.');
  const actions=loaded.actions;
  let valid=false,destroyed=false;
  function total(){
    const current=actions.getSession();
    // Stripe kræver, at den aktuelle SDK-total læses og vises før bekræftelse.
    const amount=current.total.total.minorUnitsAmount,currency=current.currency,divisor=current.minorUnitsAmountDivisor;
    valid=current.livemode===(mode==='live')&&currency==='dkk'&&divisor===100&&Number.isSafeInteger(amount)&&amount===session.amountTotalOre;
    if(!valid)throw new Error('Prisen har ændret sig. Vælg dit pas igen, før du betaler.');
    onTotal(amount);return amount;
  }
  try{total();}catch(error){checkout.destroy?.();throw error;}
  checkout.on('change',()=>{if(destroyed)return;try{total();}catch(error){valid=false;onError(error);}});
  const payment=checkout.createPaymentElement({layout:'accordion'});
  payment.mount(root.querySelector('[data-payment-element]'));
  const express=checkout.createExpressCheckoutElement({buttonHeight:48,buttonTheme:{applePay:'black',googlePay:'black'},layout:{maxColumns:1,maxRows:0}});
  express.on('ready',event=>{root.querySelector('[data-payment-express]').hidden=!Object.values(event.availablePaymentMethods||{}).some(Boolean);});
  express.on('confirm',event=>{if(!valid){onError(new Error('Tjek prisen, og prøv igen.'));return;}void onConfirm(event);});
  express.mount(root.querySelector('[data-express-element]'));
  return {async confirm({email,expressCheckoutConfirmEvent}={}){if(destroyed||!valid)throw new Error('Vælg dit pas igen for at fortsætte.');total();/* 17. nov. 2026: serveren lægger allerede konto-e-mailen på sessionen (customer_email); Stripe afviser en ekstra i confirm() */ const hasEmail=!!actions.getSession?.()?.email,base={redirect:'if_required',...(expressCheckoutConfirmEvent?{expressCheckoutConfirmEvent}:{})};const first=await actions.confirm(email&&!hasEmail?{...base,email}:base);return first?.type==='error'&&email&&!hasEmail&&/customer_email|customer/.test(first.error?.message||'')?actions.confirm(base):first;},destroy(){destroyed=true;payment.destroy();express.destroy();checkout.destroy?.();}};
}
