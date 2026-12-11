import {FIREBASE_CONFIG} from './firebase-config.js';
import {createPaymentAccount} from './payment-account.js';

const date = new Intl.DateTimeFormat('da-DK',{dateStyle:'long',timeStyle:'long',timeZone:'Europe/Copenhagen'});
const account = createPaymentAccount({config:FIREBASE_CONFIG});
const main = document.querySelector('#withdrawal-main');
const get = attribute => main.querySelector(`[data-${attribute}]`);
const views = {login:get('withdrawal-login'),form:get('withdrawal-form'),review:get('withdrawal-review'),receipt:get('withdrawal-receipt')};
const message = get('withdrawal-message');
const google = get('withdrawal-google');
const retry = get('withdrawal-retry');
const nameInput = views.form.elements.name;
const orderInput = views.form.elements.order;
const linkedOrder = new URLSearchParams(location.hash.slice(1)).get('ordre');
if (/^[a-f0-9-]{36}$/.test(linkedOrder ?? '')) orderInput.value=linkedOrder;
let epoch=0, pending=null, preview=null, receipt=null, retries=0, retryTimer;

function show(view,moveFocus=false) {
  for (const [key,node] of Object.entries(views)) node.hidden=key!==view;
  if (moveFocus) views[view].querySelector('h2,input')?.focus();
}

function setMessage(text,error=false) {
  message.textContent=text;
  message.dataset.error=String(error);
}

function setBusy(value) {
  main.setAttribute('aria-busy',String(value));
  main.querySelectorAll('button,input').forEach(control=>{control.disabled=value;});
}

function details(prefix,data) {
  get(`${prefix}-name`).textContent=data.name;
  get(`${prefix}-order`).textContent=data.orderId;
  get(`${prefix}-email`).textContent=data.receiptEmail;
  get(`${prefix}-declaration`).textContent=data.declaration;
}

function showResult(data) {
  if (!data.submittedAt) {
    preview=data;
    details('review',data);
    show('review',true);
    return;
  }
  const firstResult=!receipt;
  receipt=data;
  details('receipt',data);
  const time=get('receipt-time');
  time.dateTime=data.submittedAt;
  time.textContent=date.format(new Date(data.submittedAt));
  get('receipt-delivery').textContent=data.receiptEmailAccepted
    ? 'Kvitteringen er sendt til din e-mail.'
    : 'Vi har registreret tidspunktet. Kvitteringen afventer afsendelse, og du kan prøve igen her.';
  retry.hidden=data.receiptEmailAccepted || !data.canRetry;
  show('receipt',firstResult);
  clearTimeout(retryTimer);
  if (data.canRetry && retries<2) {
    retryTimer=setTimeout(()=>{
      if (receipt?.canRetry && !pending && account.status().state==='user') {
        retries++;
        void request({action:'retry',orderId:data.orderId});
      }
    },retries===0?3000:10000);
  }
}

async function request(input) {
  if (pending) return;
  const active=Symbol(), started=epoch;
  pending=active;
  setBusy(true);
  setMessage('');
  try {
    const context=await account.firestore(), user=context?.fb.getAuth().currentUser;
    if (!user || user.uid!==context.uid || user.isAnonymous) throw new Error('Log ind igen for at fortsætte.');
    const token=await user.getIdToken();
    if (started!==epoch) return;
    const response=await fetch('/api/billing/withdrawal',{
      method:'POST',credentials:'same-origin',cache:'no-store',
      headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(input),
    });
    const data=await response.json().catch(()=>null);
    if (started!==epoch) return;
    if (!response.ok || !data) {
      if (data?.error?.code==='WITHDRAWAL_REVIEW_REQUIRED') show('form',true);
      setMessage(data?.error?.message || 'Det kunne ikke gennemføres. Prøv igen, eller kontakt TeoriBoost.',true);
      return;
    }
    showResult(data);
  } catch {
    if (started===epoch) setMessage('Forbindelsen blev afbrudt. Prøv igen, eller kontakt TeoriBoost.',true);
  } finally {
    if (pending===active) { pending=null;setBusy(false); }
  }
}

function authChanged(status) {
  epoch++;
  pending=null;
  preview=null;
  receipt=null;
  retries=0;
  clearTimeout(retryTimer);
  nameInput.value='';
  orderInput.value=/^[a-f0-9-]{36}$/.test(linkedOrder ?? '')?linkedOrder:'';
  for (const prefix of ['review','receipt']) details(prefix,{name:'',orderId:'',receiptEmail:'',declaration:''});
  get('receipt-time').textContent='';
  get('receipt-time').removeAttribute('datetime');
  setMessage('');
  setBusy(false);
  const disabled=['loading','off','local'].includes(status.state);
  google.hidden=disabled;
  get('withdrawal-auth-status').textContent=status.state==='loading'?'Kontrollerer din konto …'
    :status.error || 'Log ind med den konto, du brugte til købet.';
  show(status.state==='user'?'form':'login');
}

google.addEventListener('click',async()=>{
  setBusy(true);
  try { await account.signInGoogle(); }
  catch { setMessage('Login lykkedes ikke. Prøv igen, eller brug et e-maillink.',true); }
  finally {setBusy(false);}
});
views.form.addEventListener('submit',event=>{
  event.preventDefault();
  void request({action:'prepare',orderId:orderInput.value.trim().toLowerCase(),name:nameInput.value});
});
get('withdrawal-confirm').addEventListener('click',()=>{
  if (!preview) return;
  void request({action:'submit',orderId:preview.orderId,name:preview.name,challenge:preview.challenge,confirmed:true});
});
get('withdrawal-edit').addEventListener('click',()=>{preview=null;setMessage('');show('form',true);});
retry.addEventListener('click',()=>{
  if (!receipt?.canRetry) return;
  clearTimeout(retryTimer);
  void request({action:'retry',orderId:receipt.orderId});
});
account.subscribe(authChanged);
authChanged(account.status());
