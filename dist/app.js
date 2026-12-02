import { mountPracticeTabs } from './practice.js';

import {setBrandText} from './ui-stripes.js';
// BILLING HOOK: isolated premium UI and access checks; see docs/billing-hooks.md.
import {createPaywall} from './paywall.js';
import {initRiveFx,riveFire,riveSwap,rivePreload,riveSet} from './rive-fx.js';
import {createAccount} from './account.js';
import { mountSaveProgressPrompt } from './save-progress.js';
import {FIREBASE_CONFIG} from './firebase-config.js';
import {mergeIntro,mergeGarage,mergeOrder} from './cloud-merge.js';
import {themePref,setThemePref,watchSystemTheme,THEME_CHOICES} from './theme.js';
import {renderOrder,renderOrderList,mountOrder,loadOrderResults,saveOrderResults} from './order.js';
import { ico, navIcon, setAvatarPref } from './ui-icons.js';
import {CHAPTERS,QUESTIONS,SOURCES,SOURCE_STATUS_NOTES} from './content.js';
import {VERSION,blankState,restoreState,gradeQuestion,recordAnswer,isMastered,reviewQueue,chooseMission,makeExam,validateExam,isCompleteResponse,completeExam,restoreExamResult,questionSignature} from './core.js';
import {LESSONS} from './lessons.js';
import {injectReadiness} from './readiness.js';
import {renderLesson} from './lesson-view.js';
import {renderGarage,mountGarage,garageSummary,searchGarage} from './garage.js';
import {loadThree,createLazyNarrator} from './initial-load.js';
import {afterFirstScreen} from './first-screen.js';
import {createVoiceCue} from './voice-cues.js';
import {mountApprovedCast} from './approved-cast.js';
let approvedCastLayer=null, practiceDispose=null;
let savePromptDispose=null;
import {renderCast,castLine} from './cast.js';
import {progressCar} from './progress-car.js';
import {renderMyCar,loadGarage,saveGarage,withEarnings,balance,buyBase,buyOrEquipPart,buyOrToggleExtra,setColor,setPlate,boosterCount,PARTS,renderRoadLoop,unequipSlot,unequipAll,buyShuffle,shuffleLook} from './mybil.js';
import {revealView,withTransition,initMotion,mountDayNight} from './motion.js';
import {renderLearn,renderPractice,renderMissions,renderExamStart,renderTopics,renderProfile,renderAccountPanel,examCountdown} from './screens.js';
import {renderStart,mountGlowUp,loadIntro,saveIntro,typeBubbles,countUps,confetti,DREAMS,revealPlan} from './start.js';
import {createLoginGate} from './login-gate.js';
import {getRouteUnits,getDailySummary,getJourneyRecommendations,completeLesson,setDailyGoal} from './journey-core.js';
import {mergeJourneyProfile,mergeAssessmentRecords,chooseDailyGoal,reconcileIntroGoal} from './journey-profile.js';
import {readProtectedProfile,writeProtectedProfile} from './profile-store.js';
import {SEEN_KEY,readSeen,markSeen,pickFresh,statementOrder} from './question-rotation.js';
import {renderJourneyHome,renderJourneyProgress} from './journey-view.js';
import {createExperienceAudio} from './experience.js';
import {createHaptics} from './haptics.js';
import {firstSections,hardAfsnitStatus} from './afsnit.js';
import {mountJourneyRoad,mountLearnRoad} from './journey-road.js';
import {mountRoadCast} from './road-cast-motion.js';
import {createTeam,rank,boostFor,correctToday,withBoost,renderRace,mountRace,renderTeamPage,savedName,savedBoost,memoryFirestore,dayOf,publicCar} from './team.js';
import {questionGagFits,questionVoiceParts,questionFeedbackParts,sectionVoiceParts,lessonVoiceParts,lessonCaseVoiceParts,lessonAnswerVoiceParts,lessonRecallPromptParts,lessonRecallAnswerParts,lessonPracticalVoiceParts} from './voice-texts.js';
// Screens the first screen never shows (the game, the turn lab, the lesson player, the question pictures, the chat)
// and the narrator are fetched when they are first needed, or at a quiet moment after the first screen. route() waits
// for a screen's part (ROUTE_PARTS) and shows "Henter" meanwhile.
let renderSigns,mountSigns,renderQuestionVisual,mountQuestionVisual,renderJudge,mountJudge,createTurnLesson,renderTurnEntry,createJourneyPlayer,renderChat,mountChat,loadChat,createNarrator,routeSeq=0;
const lazyPart=load=>{let request=null,ok=false;const get=()=>request||=load().then(()=>{ok=true;},error=>{request=null;throw error;});get.ready=()=>ok;return get;};
// Skærmene hentes først, når eleven åbner dem. Så skal telefonen ikke hente det hele, når appen starter.
const VISUAL=lazyPart(()=>import('./exam-photo-view.js').then(m=>{({renderQuestionVisual,mountQuestionVisual}=m);}));
const JUDGE=lazyPart(()=>import('./judge.js').then(m=>{({renderJudge,mountJudge}=m);}));
const TURN=lazyPart(()=>import('./turn-lesson.js').then(m=>{({createTurnLesson,renderTurnEntry}=m);}));
const JOURNEY=lazyPart(()=>import('./journey-player.js').then(m=>{({createJourneyPlayer}=m);}));
const CHAT=lazyPart(()=>import('./chat.js').then(m=>{({renderChat,mountChat,loadChat}=m);}));
// 17-års-siden og prøvedagens tjekliste hentes først, når eleven åbner dem.
var renderSytten,mountSytten,examDayHtml,startWarmup;
const SYTTEN=lazyPart(()=>import('./sytten.js').then(m=>{({renderSytten,mountSytten}=m);}));
const EXAMDAY=lazyPart(()=>import('./examday.js').then(m=>{({examDayHtml,startWarmup}=m);}));
const SIGNS=lazyPart(()=>import('./signs.js').then(async m=>{await m.ready;({renderSigns,mountSigns}=m);}));/* SKILTE HOOK */
const ROUTE_PARTS={skilte:[SIGNS],judge:[JUDGE],trafiklab:[TURN],progress:[TURN],journey:[JOURNEY],learn:[JOURNEY],mission:[VISUAL],review:[VISUAL],exam:[VISUAL,EXAMDAY],sytten:[SYTTEN],chat:[CHAT]};
function routeFailed(){$('view').innerHTML='<div class="empty-state"><h2>Vi kunne ikke hente siden lige nu.</h2><p>Tjek din forbindelse, og prøv igen.</p><p><button type="button" class="btn btn-primary" data-route-retry>Prøv igen</button> <a href="#home">Tilbage til Lær</a></p></div>';$('view').querySelector('[data-route-retry]').addEventListener('click',()=>route());}
// the most likely next screens first; with data saver they are only fetched when opened
afterFirstScreen().then(()=>{if(navigator.connection?.saveData)return;const queue=[JOURNEY,VISUAL,TURN,CHAT,JUDGE],idle=globalThis.requestIdleCallback||(f=>setTimeout(f,300));const next=()=>{const part=queue.shift();if(part)idle(()=>part().catch(()=>{}).finally(next),{timeout:3000});};next();});

const STORE='natkoersel.learning.v1',PROTECTED_STORE=STORE+'.protected-v1',LEASE_STORE=`${STORE}.exam-lease`,LEASE_MS=120000;
const freshTabId=()=>globalThis.crypto?.randomUUID?.()||`tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
let TAB_ID;
try{TAB_ID=sessionStorage.getItem(`${STORE}.tab-id`)||freshTabId();sessionStorage.setItem(`${STORE}.tab-id`,TAB_ID);}catch{TAB_ID=freshTabId();}
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state;try{const loaded=loadProfile();state=reconcileIntroGoal(loaded,loadIntro());if(state!==loaded)writeProtectedProfile(localStorage,state,{legacyKey:STORE,protectedKey:PROTECTED_STORE});}catch{state=state||blankState();}
let world=null,questionVisual=null,judgeGame=null,journeyPlayer=null,journeyRoad=null,turnPlayer=null,toastTimer=null,session=null,exam=null,timer=null,storageWarning=false,memoryLeaseId=null;
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const narrator=createLazyNarrator({createNarrator:options=>createNarrator(options),loadPack:()=>Promise.all([import('./voice-pack.js'),import('./voice.js')]).then(([pack,voice])=>{createNarrator=voice.createNarrator;return pack;}),host:$('voice-panel'),audio:$('voice-audio'),notify:message=>toast(message)});
let viewGeneration=0,worldRequest=0;
const experience=createExperienceAudio({enabled:()=>state.settings.sound,suppressed:()=>document.hidden||(location.hash==='#exam'&&!!exam)||!$('voice-audio').paused});
// Vibrationen følger de samme øjeblikke som lydene, men har sin egen indstilling, så den også virker med lyden slået fra.
// Den er slået til, indtil eleven slår den fra (haptics !== false), og øveprøven er stille ligesom lydene.
const haptics=createHaptics({enabled:()=>state.settings.haptics!==false,suppressed:()=>document.hidden||(location.hash==='#exam'&&!!exam)});
{const playCue=experience.play;experience.play=(cue,options)=>{haptics.buzz(cue);return playCue(cue,options);};}
document.addEventListener('pointerdown',event=>{if(event.isTrusted)experience.arm();},{capture:true});
document.addEventListener('keydown',event=>{if(event.isTrusted&&['Enter',' ','ArrowLeft','ArrowRight'].includes(event.key))experience.arm();},{capture:true});
// the yellow main buttons spin their wheels when pressed (a cue a screen plays itself on the same tap wins, see CUES priorities)
const SPIN_BUTTONS='.btn-primary,.pn--next .pn-btn,.turn-primary,.home-cta,.journey-jump,.judge__start,.mybil-dream,.chat-quiz-check';
document.addEventListener('click',event=>{if(event.isTrusted&&event.target.closest?.(SPIN_BUTTONS))void experience.play('spin',{gain:.8});},{capture:true});
$('voice-audio').addEventListener('play',()=>experience.stop());
const icons={
  chat:'<path d="M4.5 6.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H11l-4.5 3.8V16H7.5a3 3 0 0 1-3-3Z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  learn:'<path d="M4 19 12 5l8 14"/><path d="M8.5 12h7"/>',
  dumbbell:'<path d="M6 8v8M3.5 10v4M18 8v8M20.5 10v4M6 12h12"/>',
  home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',
  route:'<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h8a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h8"/>',
  book:'<path d="M12 5v16M12 5C8 2 4 3 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-3-1-6-2-10 1Z"/>',
  exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9ZM9 11h6M9 15h6"/>',
  chart:'<path d="M3 3v18h18M7 16v-5M12 16V6M17 16V9"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="m9 2-1 3-3 1-2 3 2 3-1 3 2 3 3-1 3 2 3-2 3 1 2-3-1-3 2-3-2-3-3-1-1-3Z"/>',
  arrow:'<circle cx="12" cy="12" r="9"/><path d="m10 7 5 5-5 5"/>',
  back:'<circle cx="12" cy="12" r="9"/><path d="m14 7-5 5 5 5"/>',
  car:'<path d="m5 8 2-5h10l2 5M3 16h18V9H3v7Zm2 0v4m14-4v4M5 12h3m8 0h3"/>',
  bike:'<circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="m5 16 5-9 5 9H5m10 0 3-12h-4M8 6h4"/>',
  stop:'<path d="m7 2-5 5v10l5 5h10l5-5V7l-5-5Z"/><path d="M12 7v7m0 3h.01"/>',
  speed:'<path d="M3 19a10 10 0 1 1 18 0M12 13l5-5M5 15h2m10 0h2M12 4v2"/><circle cx="12" cy="14" r="2"/>',
  parking:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>',
  check:'<path d="m5 12 4 4L20 5"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  speaker:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',
  flag:'<path d="M5 22V3m0 0h7l2 3h6v11h-7l-2-3H5"/>',
  shield:'<path d="m12 2 9 4v7c0 5-9 9-9 9s-9-4-9-9V6Z"/><path d="m7 12 3 3 7-7"/>'
};
const icon=(name)=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.car}</svg>`;
const nav=[['home','Lær','wheel'],['practice','Øvelser','light'],['exam','Prøve','exam'],['minbil','Min bil','car'],['chat','Spørg AI','snail']];
const sectionMap=new Map(CHAPTERS.flatMap(c=>c.sections.map(s=>[s.id,{...s,chapter:c}])));
const sourceMap=new Map(SOURCES.map(s=>[s.id,s]));
const uniqueSections=CHAPTERS.reduce((a,c)=>a+c.sections.length,0);
const practiced=()=>Object.values(state.records).filter(r=>r.assessments>0||r.lastAssessment==='complete'||r.correct>0).length;
const mastered=()=>Object.values(state.records).filter(isMastered).length;
const dueCount=()=>Object.values(state.records).filter(r=>r.lastAssessment==='complete'&&!r.lastCorrect||r.due<=Date.now()).length;
const badges=sources=>`<div class="source-badges">${sources.map(id=>sourceMap.get(id)).filter(Boolean).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label.split(':')[0])}</a>`).join('')}</div>`;
function readLease(){try{return JSON.parse(localStorage.getItem(LEASE_STORE)||'null');}catch{return null;}}
function writeLease(value){try{localStorage.setItem(LEASE_STORE,JSON.stringify(value));return true;}catch{return false;}}
function claimExam(id){const now=Date.now(),current=readLease();if(current?.examId===id&&current.completed)return false;if(current&&!current.completed&&current.owner!==TAB_ID&&current.expiresAt>now)return false;const next={examId:id,owner:TAB_ID,expiresAt:now+LEASE_MS,completed:false};if(!writeLease(next)){memoryLeaseId=id;return true;}memoryLeaseId=null;return readLease()?.owner===TAB_ID;}
function ownsExam(){if(memoryLeaseId===exam?.id)return true;const lease=readLease();return !!exam&&!exam.result&&lease?.examId===exam.id&&lease.owner===TAB_ID&&!lease.completed;}
function renewLease(){if(!exam||exam.result||memoryLeaseId===exam.id)return;const lease=readLease();if(lease?.examId===exam.id&&lease.owner===TAB_ID&&!lease.completed)writeLease({...lease,expiresAt:Date.now()+LEASE_MS});}
function closeLease(id){if(memoryLeaseId===id){memoryLeaseId=null;return;}const lease=readLease();if(lease?.examId===id&&lease.owner===TAB_ID)writeLease({...lease,completed:true,expiresAt:Date.now()+86400000});}
function historyKey(item){return item.id||`legacy:${item.at}:${item.errors}:${item.unanswered}`;}
function mergeState(remote,local){
  const rewards=[...new Set([...remote.rewards,...local.rewards])].slice(-10000);
  const merged={...local,...mergeJourneyProfile(remote,local),xp:Math.max(remote.xp,local.xp,rewards.length*15),sessions:Math.max(remote.sessions,local.sessions),rewards,records:mergeAssessmentRecords(remote.records,local.records)};
  const history=new Map(remote.history.map(item=>[historyKey(item),item]));for(const item of local.history)history.set(historyKey(item),item);merged.history=[...history.values()].sort((a,b)=>a.at-b.at).slice(-30);
  const lease=readLease(),localId=local.savedExam?.id,remoteId=remote.savedExam?.id;
  if(lease?.completed&&(localId===lease.examId||remoteId===lease.examId))merged.savedExam=null;
  else if(lease&&!lease.completed&&lease.owner!==TAB_ID)merged.savedExam=remote.savedExam;
  else merged.savedExam=local.savedExam;
  return merged;
}
function loadProfile(){return readProtectedProfile(localStorage,{legacyKey:STORE,protectedKey:PROTECTED_STORE,merge:mergeState});}
function save(){try{state=mergeState(loadProfile(),state);writeProtectedProfile(localStorage,state,{legacyKey:STORE,protectedKey:PROTECTED_STORE});}catch{if(!storageWarning){storageWarning=true;toast('Vi kunne ikke gemme din fremgang lige nu. Du kan øve videre, men den forsvinder, når du lukker siden.');}}}
function toast(text){clearTimeout(toastTimer);setBrandText($('toast'),text);$('toast').classList.add('visible');toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3600);}
function sound(correct=true){void experience.play(correct?'correct':'repair');}
function applySettings(){narrator.stop();if(!state.settings.sound)experience.stop();document.body.classList.toggle('calm',!state.settings.humor);document.body.classList.toggle('no-motion',!state.settings.motion||reduceMotion.matches);$('humor-toggle').setAttribute('aria-pressed',String(state.settings.humor));$('humor-toggle').querySelector('b').textContent=state.settings.humor?'TIL':'FRA';$('sound-toggle').setAttribute('aria-pressed',String(state.settings.sound));$('sound-toggle').title=state.settings.sound?'Små lyde er tændt':'Små lyde er slukket';world?.setMotion(state.settings.motion&&!reduceMotion.matches);judgeGame?.setHumor(state.settings.humor);judgeGame?.setMotion(state.settings.motion&&!reduceMotion.matches);}
async function makeWorld(canvas,options={}){const generation=viewGeneration,hash=location.hash,request=++worldRequest;const [scene]=await Promise.all([import('./scene.js').catch(()=>null),window.THREE?null:loadThree()]);if(generation!==viewGeneration||location.hash!==hash||request!==worldRequest||!canvas.isConnected||canvas.hidden)return;const q=canvas.id==='question-scene'?(location.hash==='#exam'&&exam?exam.questions[exam.index]:currentQuestion()):null;world?.dispose();world=scene?.createNightWorld(canvas,{...options,question:q||options.question,motion:state.settings.motion&&!reduceMotion.matches});world?.setQuestion?.(q);if(session?.phase==='recall'&&location.hash!=='#exam')world?.setTopDown(true);if(!world){canvas.hidden=true;const fallback=document.createElement('div');fallback.className='webgl-fallback';fallback.setAttribute('role','status');fallback.textContent='Vi kunne ikke vise 3D-billedet lige nu. Brug teksten eller tegningen i stedet.';canvas.parentElement.append(fallback);}}
function teardown(){window.__garageIo?.disconnect();savePromptDispose?.();savePromptDispose=null;practiceDispose?.();practiceDispose=null;approvedCastLayer?.dispose();approvedCastLayer=null;viewGeneration++;worldRequest++;raceDispose?.dispose();raceDispose=null;orderDispose?.();orderDispose=null;chatDispose?.();chatDispose=null;dayNightDispose?.();dayNightDispose=null;startDispose?.();startDispose=null;turnPlayer?.dispose();turnPlayer=null;journeyRoad?.dispose();journeyRoad=null;journeyPlayer?.dispose();journeyPlayer=null;narrator.stop();questionVisual?.dispose();questionVisual=null;world?.dispose();world=null;judgeGame?.dispose();judgeGame=null;window.speechSynthesis?.cancel();}
function setNav(route){const active=['chapter','lesson','learn','garage','garage-zone','theory','journey'].includes(route)?'home':['missions','mission','result','review','drive','judge','trafiklab','order','skilte'].includes(route)?'practice':route==='exam-result'?'exam':route==='hold'?'minbil':route;for(const id of ['desktop-nav','mobile-nav'])$(id).innerHTML=nav.map(([r,label,i])=>`<a href="#${r}" data-tab="${r}" class="${id==='desktop-nav'?'nav-item':''} ${active===r?'active':''}" ${active===r?'aria-current="page"':''} aria-label="${label}"><span class="nav-tile">${navIcon(i)}</span><span class="nav-label">${label}</span>${id==='desktop-nav'&&r==='practice'&&dueCount()?`<span class="nav-count">${dueCount()}</span>`:''}</a>`).join('');const prof=document.querySelector('.nav-item--profile');if(prof){prof.innerHTML=`<span class="nav-tile">${navIcon('profile')}</span><span class="nav-label">Din profil</span>`;prof.classList.toggle('active',route==='profil');}}
function footer(){return `<details class="experience-status"><summary>Kilder og faglig status</summary><p class="fine-print">TeoriBoost er et selvstændigt øvekoncept. ${QUESTIONS.length} originale øvesituationer og ${uniqueSections} korte regelkort med myndighedskilder. Garagen uddyber ${garageSummary.topics} bilområder med delmål og opgaver til køretimen. Hele appen er endnu ikke en komplet undervisningsbog. <button class="text-link" data-action="sources">Se faglig status</button></p></details>`;}
function heading(kicker,title,extra=''){return `<div class="page-head"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1></div>${extra}</div>`;}
function route(){if(!premium){setBrandText($('view'),'Henter appen …');return;}teardown();const bits=location.hash.slice(1).split(':');let r=bits[0]||'home';const arg=bits[1]||'';/* LOGIN HOOK: sign in after onboarding, before the first answer. */if(loginGate?.blocks(r,arg)){document.body.classList.remove('start-mode','focus-mode','exam-active');setNav(r);syncFab(r);$('view').innerHTML=loginGate.view();return;}/* BILLING HOOK: gate direct links before mounting content. */if(!premium.allowRoute(r,arg)){$('view').innerHTML='<section class="tb-premium-settings"><h1>Din adgang</h1><p>Det her er en del af premium.</p><button type="button" data-pw="open">Se premium</button><p><a href="#home">Tilbage til Lær</a></p></section>';return;}if(r==='home'&&!arg&&isFirstRun()){history.replaceState(null,'','#start');r='start';}document.body.classList.toggle('start-mode',r==='start');document.body.classList.toggle('chat-mode',r==='chat');syncFab(r);document.body.classList.toggle('focus-mode',['journey','mission','review','learn','lesson','result'].includes(r)||(r==='order'&&!!arg)||r==='judge'||r==='trafiklab'||(r==='exam'&&!!exam&&!exam.result));if(r==='exam'&&exam?.result)exam=null;if(r==='exam-result'&&!exam?.result){for(const item of [...state.history].reverse()){const recovered=restoreExamResult(item,QUESTIONS,{requireSignatures:true});if(recovered){exam=recovered;break;}}}if(r==='exam-result'&&exam&&!exam.result){history.replaceState(null,'','#exam');r='exam';}setNav(r);document.body.classList.toggle('journey-surface',['home','progress','journey','learn'].includes(r));document.body.classList.toggle('journey-focus',['journey','learn'].includes(r));document.body.classList.toggle('exam-active',r==='exam'&&!!exam);if(r==='exam'&&exam)experience.stop();const seq=++routeSeq,parts=(ROUTE_PARTS[r]||[]).filter(part=>!part.ready());if(parts.length){const hash=location.hash;setBrandText($('view'),'Henter …');Promise.all(parts.map(part=>part())).then(()=>{if(seq===routeSeq&&location.hash===hash)route();},()=>{if(seq===routeSeq&&location.hash===hash)routeFailed();});return;}let content;
  switch(r){case 'sytten':content=renderSytten();break;case 'skilte':content=renderSigns();break;case 'order':content=arg?renderOrder(arg):renderOrderList();break;case 'chat':content=renderChat({history:loadChat()});break;case 'start':content=renderStart(Math.min(5,Math.max(0,Number(arg)||0)),{intro:loadIntro(),counts:{questions:QUESTIONS.length,lessons:uniqueSections},plan:startPlan(),loginState:account?.status().state,accountActions:loginGate?.accountActions()});break;case 'home':content=learnView(arg)+'<section class="learn-garage" aria-label="Garagen"><div id="garage-host">'+renderGarage()+'</div></section>';break;case 'practice':content=practiceView();break;case 'profil':content=profileView();break;case 'trafiklab':content='<div id="turn-player-host"></div>'+footer();break;case 'journey':content='<div id="journey-player-host"></div>'+footer();break;case 'judge':content='<div id='+String.fromCharCode(34)+'judge-host'+String.fromCharCode(34)+'>'+renderJudge()+'</div>';break;case 'pitstop':content=home();break;case 'missions':content=missions();break;case 'mission':if(!session||arg)startMission(arg);content=missionView();break;case 'review':startReview();content=missionView();break;case 'theory':content=topicsView();break;case 'garage':content='<div id="garage-host">'+renderGarage(arg)+'</div>'+footer();break;case 'garage-zone':content='<div id="garage-host">'+renderGarage('',arg)+'</div>'+footer();break;case 'chapter':content=chapterView(arg);break;case 'lesson':content=renderLesson(sectionMap.get(arg),LESSONS[arg])+footer();break;case 'learn':content='<div id="journey-player-host"></div>'+footer();break;case 'exam':content=exam?examView():examIntro();break;case 'progress':content=journeyProgressPage(arg);break;case 'minbil':content=myCarView()+footer();break;case 'hold':lastTeamHtml=teamView();content=lastTeamHtml+footer();break;case 'result':content=missionResult();break;case 'exam-result':content=examResult();break;case 'drive':content=driveView();break;default:content=renderJourneyHome(journeyViewModel())+footer();}
  $('view').innerHTML=content;premium.decorate();applySettings();if(r==='exam-result'&&examSting){const cue=examSting;examSting='';setTimeout(()=>void experience.play(cue),350);}journeyRoad=(roads=>({dispose(){roads.forEach(r=>r.dispose());}}))([mountJourneyRoad($('view')),mountLearnRoad($('view')),mountRoadCast($('view'))]);bindPage(r,arg);afterRender(r);const focusTarget=r==='exam'?document.querySelector('.question-panel h2'):r==='exam-result'?document.querySelector('.result-hero h1'):$('main');if(focusTarget){focusTarget.setAttribute('tabindex','-1');focusTarget.focus({preventScroll:true});}window.scrollTo({top:0,behavior:'instant'});document.title=(r==='home'?'TeoriBoost: øv teorien til kørekortet':'TeoriBoost · '+(nav.find(n=>n[0]===r)?.[1]||(r==='minbil'?'Min bil':'Lær')));
}
function refreshJourneyAppearance(){if(turnPlayer){turnPlayer.refresh();return;}if(['home','progress','journey','learn'].includes(location.hash.slice(1).split(':')[0]||'home')){const offset=window.scrollY;if(journeyPlayer)journeyPlayer.refresh();else route();window.scrollTo({top:offset,behavior:'instant'});}}
function journeyViewModel(activeUnitId=''){
  const input={chapters:CHAPTERS,lessons:LESSONS,questions:QUESTIONS,journey:state.journey,records:state.records,now:Date.now()};
  return {units:getRouteUnits(input),daily:getDailySummary(state.journey,input.now),recommendations:getJourneyRecommendations(input),humor:state.settings.humor,activeUnitId:activeUnitId||undefined};
}
function journeyProgressPage(arg){
  return renderTurnEntry(state.turnLab)+renderJourneyProgress(journeyViewModel(arg))+'<div class="section-head"><h2>Dine vurderinger og prøver</h2></div><p class="muted">'+practiced()+(practiced()===1?' regel vurderet <span class="tb-stripes" aria-hidden="true"></span> ':' regler vurderet <span class="tb-stripes" aria-hidden="true"></span> ')+mastered()+' gentaget over mindst to dage. Din tidligere fremgang er bevaret.</p>'+(state.history.length?'<div class="result-list">'+[...state.history].reverse().map(item=>'<div class="result-row"><span class="result-indicator '+(item.errors>5?'wrong':'')+'">'+item.errors+'</span><div><h3>'+item.errors+' fejl ud af 25</h3><p>'+new Date(item.at).toLocaleString('da-DK',{timeZone:'Europe/Copenhagen'})+' <span class="tb-stripes" aria-hidden="true"></span> '+item.unanswered+' ubesvarede</p></div></div>').join('')+'</div>':'')+footer();
}
function mountSaveMilestone(host,kind,completionId,completedCount){savePromptDispose?.();savePromptDispose=mountSaveProgressPrompt(host,{account,kind,completionId,completedCount});}
function finishJourney(evidence,activeSession){
  const result=completeLesson(state.journey,evidence,Date.now());
  if(!result.accepted){if(!result.duplicate)toast('Tag det sidste trin, så gemmer vi lektionen.');return;}
  state.journey=result.state;
  // REFERRAL HOOK: proof is submitted only after the full lesson is accepted.
  void premium?.completeReferralLesson(evidence,activeSession);
  const record=state.records[evidence.sectionId];
  if(record && (activeSession.recall.selfCheck==='needs-review' || evidence.apply.hadWrong || evidence.checkpoint.hadWrong))record.due=Math.min(record.due,Date.now()+20*60000);
  save();
}
function home(){const xp=state.xp, n=practiced(), day=new Date().toLocaleDateString('da-DK',{day:'numeric',month:'short',timeZone:'Europe/Copenhagen'});return `${heading('VELKOMMEN TIL TEORIBOOST',n?'Klar til en lille tur?':'Teori, der bliver siddende.',`<span class="day-pill">${esc(day)} <span class="acid">/ B</span></span>`)}
  <section class="hero" aria-labelledby="hero-title"><canvas id="city" role="img" aria-label="Nattevej med en bil, et fodgængerfelt og et stopskilt"></canvas><div class="hero-content"><div class="hero-label">${icon('bolt')} KORT ØVELSE. KLAR BESKED.</div><h2 id="hero-title">STOP-TAVLEN<span>FORKLARET</span></h2><p class="hero-description">Lær reglen. Vælg det rigtige svar. Få en huskeregel med på vejen.</p><div class="hero-actions"><a class="btn btn-primary" href="#mission:stop">Start en øvelse ${icon('arrow')}</a><a class="btn btn-ghost" href="#theory">Se teorien</a></div><p class="hero-foot">CA. 2 MIN <span class="tb-stripes" aria-hidden="true"></span> INGEN TIDSPRESS <span class="tb-stripes" aria-hidden="true"></span> DU KAN ALTID PRØVE IGEN</p></div><div class="hero-coordinate">DANMARK / 01<br>KORTE LEKTIONER / REGLER DER SIDDER</div><div class="scene-sticker">STOP.<br>I DIT TEMPO.<span class="mono">BILEN STÅR STILLE, TIL DU ER KLAR</span></div><span class="hero-scene-tag"></span></section>
  <div class="stat-strip"><div class="stat"><span class="stat-label">REGLER DU HAR ØVET</span><div class="stat-value">${n}<small>/ ${uniqueSections}</small></div><div class="progress-line"><span style="width:${n/uniqueSections*100}%"></span></div></div><div class="stat"><span class="stat-label">ØVEPRØVER</span><div class="stat-value">${state.history.length}<small>afleveret</small></div><div class="stat-icon">${icon('exam')}</div></div><div class="stat"><span class="stat-label">DIT NÆSTE SKRIDT</span><div class="stat-value">${dueCount()?'Gentag dine regler':'Tag første øvelse'}</div><div class="stat-icon acid">${icon('route')}</div></div></div>
  <div class="section-head"><div><div class="eyebrow">KORTE LEKTIONER OM KONKRETE REGLER</div><h2>Tre gode steder at starte</h2></div><a class="text-link" href="#missions">Alle øvelser</a></div><div class="card-grid">${featuredCards()}</div>
  <div class="route-strip"><span class="route-icon">${icon('route')}</span><div><h3>${dueCount()?'Klar til at øve igen?':'Din rute bliver personlig.'}</h3><p>${dueCount()?`${dueCount()} regler er klar til en gentagelse. Dem øver vi sammen.`:'Vi finder dine svage emner, mens du svarer. Du behøver ikke gætte, hvor klar du er.'}</p></div><a class="btn btn-secondary" href="${dueCount()?'#review':'#mission'}">${dueCount()?'Øv igen':'Find mit niveau'} ${icon('arrow')}</a></div>${footer()}`;}
const featured=[{section:'stop',name:'Stoptavle og fuldt stop',title:'Stoptavle og fuldt stop',tag:'VIGEPLIGT',description:'Stop helt op, før du kører videre.',art:'stop',color:'var(--pink)'},{section:'sving-cykel',name:'Højresving og cyklister',title:'HØJRESVING OG CYKLISTER',tag:'CYKLISTER',description:'Du har blinket. Cyklisten kører stadig ligeud.',art:'bike',color:'var(--cyan)'},{section:'ubetinget',name:'Ubetinget vigepligt ved hajtænder',title:'UBETINGET VIGEPLIGT VED HAJTÆNDER',tag:'KRYDS',description:'Se dig for i krydset, også når du har grønt.',art:'yield',color:'var(--acid)'}];
function featuredCards(){return featured.map((f,i)=>`<a href="#mission:${f.section}" class="mission-card" style="--card-color:${f.color}"><div class="card-top"><span>ØVELSE ${i+1}</span><span class="card-tag">${f.tag}</span></div><div class="card-art art-scene">${f.art==='stop'?'<span class="stop-sign">STOP</span>':f.art==='yield'?icon('yield'):icon(f.art)}<span class="dashed-path"></span></div><h3>${f.title}</h3><p>${f.description}</p><div class="card-bottom"><span>3 SITUATIONER + HUSKETJEK</span></div></a>`).join('');}
function missions(){const LOOK={stop:['stop','#FFE5E5'],'sving-cykel':['bike','#F4F5F7'],ubetinget:['yield','#FFD60A']};return renderMissions({missions:featured.map(f=>({section:f.section,title:f.name,description:f.description,tag:f.tag,icon:LOOK[f.section]?.[0]||'car',tint:LOOK[f.section]?.[1]||'#F4F5F7'})),chapters:CHAPTERS,practised:id=>!!state.records[id],due:dueCount()})+footer();}

function startMission(section){const seen=readSeen(),candidates=QUESTIONS.filter(q=>q.sectionId===section),opener=section==='ubetinget'?(candidates.find(q=>/hajtænd/i.test(`${q.context} ${q.prompt}`))||candidates[0]):candidates[0],first=candidates.some(q=>seen[q.id])?pickFresh(candidates,seen):opener;const queue=chooseMission(state,QUESTIONS,Date.now(),3,{seen});const chosen=first?[first,...queue.filter(q=>q.sectionId!==first.sectionId)].slice(0,3):queue;session={questions:chosen,index:0,answers:[null,null,null,null],results:[],checked:false,phase:'learn',retry:false,xpStart:state.xp};}
// Øv tager afsnit 1 og 8 først, når intet andet haster: dem svarer flest forkert på ved prøven.
const FIRST_SECTIONS=firstSections(CHAPTERS);
function startReview(){const seen=readSeen(),q=reviewQueue(state,QUESTIONS,Date.now(),{seen,priority:FIRST_SECTIONS}).filter(q=>state.records[q.sectionId]);session={questions:(q.length?q:chooseMission(state,QUESTIONS,Date.now(),3,{seen,priority:FIRST_SECTIONS})).slice(0,3),index:0,answers:[null,null,null,null],results:[],checked:false,phase:'review',retry:false,xpStart:state.xp};}
function judgeCaseComplete(result){
  const q={id:result.caseId,sectionId:result.sectionId,statements:[{correct:true},{correct:true},{correct:true},{correct:true}]};
  const before=state.xp;
  recordAnswer(state,q,[result.firstTry,true,true,true]);save();sound(result.firstTry);
  if(state.xp>before)toast('+15 Point. Du har set, forklaret og placeret det rigtigt.');
}
function judgeFinished(result){
  state.sessions++;save();
  const actions=document.createElement('div');actions.className='judge-next-actions';
  actions.innerHTML=`<p>Du har gennemgået ${result.total} situationer. Brug nu reglen i en ny situation.</p><a class="btn btn-primary" href="#learn:stop">Prøv STOP-reglen selv ${icon('arrow')}</a><a class="btn btn-secondary" href="#theory">Åbn teorien</a><a class="text-link" href="#judge">Start forfra</a>`;
  $('judge-host').append(actions);
}
function currentQuestion(){return session?.questions[session.index];}
function questionNarrationCue(){const panel=document.querySelector('#view .question-panel');return createVoiceCue([panel?.querySelector('.question-context'),...[...(panel?.querySelectorAll('.statement')||[])].flatMap(row=>[row,row])]);}
function shownOrder(q,examMode=location.hash==='#exam'&&!!exam){return statementOrder(examMode?`${exam.id}:${q.id}`:`${session.accessId||=freshTabId()}:${session.phase}:${q.id}`);}
function shownQuestion(q){const order=shownOrder(q);return {...q,statements:order.map(i=>q.statements[i])};}
function questionBlock(q,answers,{checked=false,examMode=false}={}){return `<div class="question-panel"><div class="eyebrow">${examMode?'ØVEPRØVE / EGEN BEDØMMELSE':session?.phase==='recall'?'HVAD HUSKER DU? / UDEN FACIT':'SE SITUATIONEN. TAG STILLING.'}</div><h2>${esc(q.prompt)}</h2><p class="question-context">${esc(q.context)}</p><button class="audio-btn voice-read" data-action="read" type="button" aria-pressed="false">${icon('speaker')} Læs situationen op</button><div class="answer-note">VURDÉR ALLE 4 UDSAGN. FLERE KAN VÆRE RIGTIGE.</div>${examMode?'<p class="exam-selection-note">Her ser du dit valg. Facit kommer, når du har afleveret.</p>':''}<div class="statements">${shownOrder(q,examMode).map((i,shown)=>{const s=q.statements[i];return `<div class="statement ${checked?(answers[i]===s.correct?'correct':'incorrect'):''}"><span class="statement-index">${shown+1}</span><span class="statement-text">${esc(s.text)}</span><div class="yes-no" role="group" aria-label="Udsagn ${shown+1}: ${esc(s.text)}"><button class="choice-btn ${answers[i]===true?'selected':''}" data-choice="${i}" data-value="true" aria-pressed="${answers[i]===true}" aria-label="Udsagn ${shown+1}, ja" ${checked?'disabled':''}>JA</button><button class="choice-btn ${answers[i]===false?'selected':''}" data-choice="${i}" data-value="false" aria-pressed="${answers[i]===false}" aria-label="Udsagn ${shown+1}, nej" ${checked?'disabled':''}>NEJ</button></div>${checked?`<span class="verdict-dot" aria-label="${answers[i]===s.correct?'Korrekt':'Forkert'}">${answers[i]===s.correct?ico('check'):ico('x')}</span>`:''}</div>`;}).join('')}</div>${checked?feedback(q,gradeQuestion(q,answers)):''}<div class="question-actions">${examMode?`<button class="btn btn-secondary" data-action="exam-prev" ${exam.index===0?'disabled':''}>${icon('back')} Tilbage</button><button class="btn btn-primary" data-action="exam-next">${exam.index===24?'Se oversigt og aflever':'Næste situation'} ${icon('arrow')}</button>`:checked?`<span class="small">DU KAN ALTID PRØVE IGEN</span><button class="btn btn-primary" data-action="mission-next">${session.phase==='recall'?'Se dit resultat':'Fortsæt'} ${icon('arrow')}</button>`:`<span class="small" id="answer-count">${answers.filter(a=>a!==null).length}/4 VURDERET</span><button class="btn btn-primary" data-action="check" ${answers.some(a=>a===null)?(session?.phase==='recall'?'disabled':'disabled data-auto'):''}>Tjek mit svar ${icon('arrow')}</button>`}</div></div>`;}
function pictureHeldBack(q){const held=session.heldPictures||={};held[q.id]??=!!readSeen()[q.id];return held[q.id]&&!session.checked;}
function heldScene(){return `<section class="scene-panel scene-held" aria-label="Billedet vises efter dit svar"><p>Du har set situationen før. Billedet kommer, når du har svaret. Vurder ud fra teksten.</p></section>`;}
function sceneBlock(q,examMode=false){return renderQuestionVisual(q,null,{examMode,index:exam?.index||0});}
function missionView(){if(!session||!currentQuestion())return home();const q=currentQuestion();return `<div class="screen-head"><a class="back-btn" href="#missions" aria-label="Tilbage til øvelser">${icon('back')}</a><div><div class="eyebrow">${session.phase==='recall'?'ØV REGLEN IGEN':'KORT ØVELSE'}</div><h1>${session.phase==='recall'?'Sidder den fast?':esc(sectionMap.get(q.sectionId)?.title||'Din næste øvelse')}</h1></div><div class="mission-info">${session.phase==='recall'?'HVAD HUSKER DU?':`${session.index+1} / ${session.questions.length}`}</div></div><div class="journey-progress mission-progress" role="progressbar" aria-label="Fremgang i øvelsen" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(100*(session.phase==='recall'?session.questions.length:session.index)/(session.questions.length+1))}"><i style="--journey-progress-ratio:${Math.max(.06,((session.phase==='recall'?session.questions.length:session.index)+.5)/(session.questions.length+1)).toFixed(3)}">${progressCar()}</i></div>${session.phase!=='recall'&&session.questions.length>1?'<p class="mission-mix-note">Din valgte regel og 2 andre emner. Til sidst prøver du at huske en af dem.</p>':''}${session.phase==='recall'?`<div class="recall-banner">Et nyt spørgsmål fra samme emne. Tænk på reglen, før du svarer.</div>`:''}<div class="question-layout">${pictureHeldBack(q)?heldScene():sceneBlock(q)}${questionBlock(q,session.answers,{checked:session.checked})}</div>`;}
function feedback(q,correct){const gag=esc(q.gag),showGag=state.settings.humor && questionGagFits(q,correct);return `<div class="feedback ${correct?'':'wrong'}" role="status">${showGag ? `<div class="feedback-cast">${renderCast(q.speaker,{size:'sm',mood:correct?'correct':'wrong'})}</div>` : ''}<h3 class="fb-head"><span class="fb-badge" data-rive="feedback:${correct?'right':'wrong'}">${ico(correct?'check':'x')}</span>${correct?'Godt kørt! Det er rigtigt.':'Ikke helt. Læs reglen igen, så ved du det næste gang.'}</h3><p>${esc(q.explanation)}</p>${badges(q.sourceIds)}<button class="audio-btn voice-read" type="button" data-voice-kind="question-feedback" data-voice-id="${esc(q.id)}" data-voice-correct="${correct}" aria-pressed="false">Lyt til forklaringen</button>${showGag ? `<div class="gag"><div><p>${gag}</p></div></div>` : ''}</div>`;}
function updateQuestion(){/* BILLING HOOK */const accessAttempt=(session.accessId||=freshTabId())+':'+session.phase+':'+session.index;if(!premium.practiceAllowed(accessAttempt))return;questionVisual?.dispose();questionVisual=null;world?.dispose();world=null;$('view').innerHTML=missionView();applySettings();bindPage('mission','');}
function checkMission(){if(session.checked||session.answers.some(a=>a===null))return;/* BILLING HOOK: one quota entry per answered practice attempt. */const accessAttempt=(session.accessId||=freshTabId())+':'+session.phase+':'+session.index;if(!premium.practiceAllowed(accessAttempt))return;premium.recordPractice(accessAttempt);const q=currentQuestion(),before=state.xp,result=recordAnswer(state,q,session.answers);markSeen(q.id);session.checked=true;session.results.push({question:q.id,correct:result.correct,recall:session.phase==='recall'});save();/* a wrong statement already played its sound when it was answered */if(result.correct||session.phase==='recall')sound(result.correct);updateQuestion();const f=document.querySelector('.feedback');if(f){f.setAttribute('tabindex','-1');f.focus({preventScroll:true});f.scrollIntoView({behavior:state.settings.motion&&!reduceMotion.matches?'smooth':'instant',block:'nearest'});}}
function nextMission(){if(!session.checked)return;if(session.phase==='recall'){state.sessions++;save();location.hash='result';return;}if(session.index<session.questions.length-1){session.index++;}else{const failed=session.results.find(r=>!r.correct),pick=session.questions.find(q=>q.id===failed?.question)||session.questions[0],seen=readSeen(),asked=new Set(session.results.map(r=>r.question)),pool=QUESTIONS.filter(q=>q.sectionId===pick.sectionId&&!asked.has(q.id)),variant=(pick.sectionId==='stop'?pool.find(q=>!seen[q.id]&&/mur|skjult/i.test(q.context)):null)||pickFresh(pool,seen);if(!variant){state.sessions++;save();location.hash='result';return;}session.questions=[variant];session.index=0;session.phase='recall';}session.answers=[null,null,null,null];session.checked=false;updateQuestion();window.scrollTo({top:0,behavior:'instant'});}
function missionResult(){if(!session)return home();const clean=session.results.filter(r=>r.correct).length,n=session.results.length;return `<section class="result-hero"><div class="result-art art-scene">${renderCast('kegle',{size:'md',mood:clean===n?'correct':'wrong'})}</div><div class="result-mark art-result-symbol">${clean===n?'W':'ØV'}</div><div class="eyebrow" style="justify-content:center">ØVELSE GENNEMFØRT</div><h1>${clean===n?'REGLERNE BEGYNDER AT SIDDE.':'GOD ØVNING. TAG REGLEN MED.'}</h1><p>${clean===n?'Du har taget stilling, forstået forklaringerne og husket en regel. Gentag den senere, så den sidder bedre fast.':'Nu ved vi, hvad du skal øve. Øv dem igen nu, eller prøv et andet emne.'}</p><div class="result-stats"><div><strong>${clean}/${n}</strong><span>KORREKTE SITUATIONER</span></div><div><strong>${state.sessions}</strong><span>ØVELSER</span></div></div><div class="result-actions"><a href="#review" class="btn btn-primary">Øv dem igen ${icon('route')}</a><a href="#missions" class="btn btn-secondary">Vælg en ny øvelse ${icon('arrow')}</a></div></section><div class="result-list">${session.results.map(r=>{const q=QUESTIONS.find(q=>q.id===r.question),s=sectionMap.get(q?.sectionId);return `<div class="result-row"><span class="result-indicator ${r.correct?'':'wrong'}">${r.correct?ico('check'):ico('repeat')}</span><div><h3>${esc(s?.title)} ${r.recall?'<span class="mono">/ HVAD HUSKER DU?</span>':''}</h3><p>${r.correct?'Rigtigt denne gang. Reglen kommer tilbage senere.':'Denne regel er først på listen, når du øver igen.'}</p></div><a class="btn btn-secondary" href="#chapter:${s?.chapter.id}">Se reglen</a></div>`}).join('')}</div>${footer()}`;}
function garageLink(){return `<a class="garage-atlas-link" href="#garage"><div><span class="mono">VÆRKSTED 1 / BILEN FØR TUREN</span><strong>Kig ind under motorhjelmen.</strong><small>${garageSummary.topics} systemer <span class="tb-stripes" aria-hidden="true"></span> beslutningssituationer <span class="tb-stripes" aria-hidden="true"></span> kontroller til køretimen</small></div></a>`;}
function theory(){return `${heading('SÅDAN LÆRER DU REGLERNE','Alle reglerne, forklaret så de giver mening.',`<span class="day-pill">${uniqueSections} REGELKORT / ${CHAPTERS.length} EMNER</span>`)}${garageLink()}<div class="search-box">${icon('search')}<input id="theory-search" type="search" autocomplete="off" placeholder="Søg fx STOP, vigepligt, 17 år eller dæk" aria-label="Søg i teorien"></div><div id="theory-results"><div class="chapter-grid">${chapterCards()}</div></div>${footer()}`;}
function chapterCards(){return CHAPTERS.map((c,i)=>`<a class="chapter-card" href="#chapter:${c.id}" style="--card-color:${c.color}"><span class="chapter-number">${String(i+1)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.tagline)}</p><span class="mono">${c.sections.length} REGELKORT / ${c.sections.filter(s=>state.records[s.id]).length} ØVET</span></div></a>`).join('');}
function chapterView(id){const c=CHAPTERS.find(c=>c.id===id)||CHAPTERS[0];return `<div class="screen-head"><a class="back-btn" href="#theory" aria-label="Tilbage til Lær">${icon('back')}</a><div><div class="eyebrow">TEORI /${String(CHAPTERS.indexOf(c)+1)}</div><h1>${esc(c.title)}</h1></div></div><div class="article-head"><span class="mono acid">LÆR DEN. BRUG DEN. HUSK DEN.</span><h2>${esc(c.tagline)}</h2><p>Læs forklaringen, prøv en ny situation, og sig reglen med dine egne ord.</p></div>${c.id==='bil'?garageLink():''}${c.sections.map((s,i)=>`<section class="article-section" id="section-${s.id}"><div class="section-meta"><span>REGEL ${String(i+1)}</span><span>${state.records[s.id]?'ØVET':'IKKE ØVET ENDNU'}</span></div><h2>${esc(s.title)}</h2><ul class="facts">${s.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${badges(s.sourceIds)}<button class="audio-btn voice-read" type="button" data-voice-kind="section" data-voice-id="${esc(s.id)}" aria-pressed="false">Lyt til overblikket</button><div class="article-actions"><span class="topic-status">${esc(s.curriculumRef)}</span><span class="lesson-links">${LESSONS[s.id]?`<a href="#lesson:${s.id}" class="btn btn-secondary">Forstå reglen ${icon('book')}</a>`:''}<a href="#learn:${s.id}" class="btn btn-secondary">Prøv reglen ${icon('arrow')}</a></span></div></section>`).join('')}${footer()}`;}
function examIntro(){const saved=validateExam(state.savedExam,QUESTIONS,{requireSignatures:true});/* READINESS HOOK: Sneglen's "Er du klar?" card sits under the start button. */return injectReadiness(renderExamStart({history:state.history,saved,sourcesHtml:badges(["digital-fstyr","prove-fstyr"]),extraHtml:examDayHtml?examDayHtml():''}),{state,chapters:CHAPTERS,lessons:LESSONS,questions:QUESTIONS,premium});}
function newExamId(){return `exam-${Date.now().toString(36)}-${globalThis.crypto?.randomUUID?.().replaceAll('-','').slice(0,12)||Math.random().toString(36).slice(2)}`;}
function startExam(resume=false,confirmed=false){/* BILLING HOOK */if(premium&&!premium.requireExam(resume?state.savedExam?.id:''))return;const stored=validateExam(state.savedExam,QUESTIONS,{requireSignatures:true});if(!resume&&stored&&!confirmed){const lease=readLease();if(lease?.examId===stored.id&&!lease.completed&&lease.owner!==TAB_ID&&lease.expiresAt>Date.now()){toast('Prøven er åben i en anden fane. Fortsæt der, eller luk fanen først.');return;}openModal('Start en ny øveprøve?',`<p>Din gemte prøve bliver erstattet. Resultater fra allerede afleverede prøver bevares.</p><button class="btn btn-primary" data-action="confirm-start-new">Start ny prøve ${icon('arrow')}</button><button class="btn btn-secondary" data-action="close-modal" style="margin-left:9px">Behold den gemte</button>`);return;}const now=Date.now(),saved=resume?stored:null;exam=saved||{id:newExamId(),createdAt:now,questions:makeExam(QUESTIONS),index:0,responses:{},flagged:[],deadline:now+25*60000,result:null};if(!exam){toast('Vi kunne ikke hente din gemte prøve. Start en ny øveprøve.');return;}if(!claimExam(exam.id)){exam=null;toast('Prøven er aktiv i en anden fane.');if(location.hash==='#exam')route();return;}exam.flagged||=[];premium?.recordExam(exam.id);stashExam();if(location.hash==='#exam')route();else location.hash='exam';}
function stashExam(){if(!exam||exam.result||!ownsExam()||exam.deadline<=Date.now())return;renewLease();exam.signatures ||= Object.fromEntries(exam.questions.map(q=>[q.id,questionSignature(q)]));state.savedExam={id:exam.id,createdAt:exam.createdAt,ids:exam.questions.map(q=>q.id),signatures:exam.signatures,index:exam.index,responses:exam.responses,flagged:exam.flagged,deadline:exam.deadline};save();}
function examView(){const q=exam.questions[exam.index],answers=exam.responses[q.id]||[null,null,null,null],last=exam.index===exam.questions.length-1,flagged=exam.flagged.includes(q.id);return `<div class="exam-top"><a class="back-btn jp-close" href="#home" aria-label="Gå til forsiden. Tiden fortsætter."><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></a><span class="exam-count">${exam.index+1} / ${exam.questions.length}</span><div class="exam-bar" role="progressbar" aria-label="Situation ${exam.index+1} af ${exam.questions.length}" aria-valuemin="1" aria-valuemax="${exam.questions.length}" aria-valuenow="${exam.index+1}"><i style="--p:${(exam.index+1)/exam.questions.length}">${progressCar()}</i></div><div id="exam-clock" class="exam-timer" aria-label="Tid tilbage">25:00</div></div><h1 class="sr-only">Øveprøve, situation ${exam.index+1} af ${exam.questions.length}</h1><div class="question-layout">${sceneBlock(q,true)}${questionBlock(q,answers,{examMode:true})}</div><div class="exam-dock"><button class="btn btn-secondary exam-prev" data-action="exam-prev" aria-label="Forrige situation" ${exam.index===0?"disabled":""}>Forrige</button><button class="btn btn-secondary exam-flag ${flagged?'is-on':''}" data-action="flag" aria-pressed="${flagged}">${icon('flag')} ${flagged?'Markeret':'Markér'}</button>${last?'<button class="btn btn-primary" data-action="submit-exam">Aflever</button>':`<button class="btn btn-primary" data-jump="${exam.index+1}">Næste</button>`}</div><details class="exam-all"><summary>Alle situationer <span class="tb-stripes" aria-hidden="true"></span> <span data-exam-answered aria-live="polite">${exam.questions.filter(item=>isCompleteResponse(exam.responses[item.id])).length} besvaret</span></summary><div class="exam-jump" aria-label="Prøvens situationer">${exam.questions.map((item,i)=>{const answered=isCompleteResponse(exam.responses[item.id]);return `<button class="jump-btn ${answered?'answered':''} ${exam.index===i?'current':''} ${exam.flagged.includes(item.id)?'flagged':''}" data-jump="${i}" ${exam.index===i?'aria-current="step"':''} aria-label="Gå til situation ${i+1}${exam.flagged.includes(item.id)?', markeret':''}${answered?', besvaret':', ubesvaret'}">${i+1}</button>`;}).join('')}</div>${last?'':'<button class="btn btn-secondary exam-submit-early" data-action="submit-exam">Aflever øveprøven nu</button>'}</details><p class="fine-print">Uret kører videre, hvis du forlader prøven. Dine svar gemmes på denne enhed, og når tiden er gået, afleverer vi dem for dig.</p>`;}
function guardExamAction(){if(!exam||exam.result)return false;if(exam.deadline<=Date.now()){finishExam(true);return false;}if(!ownsExam()){clearInterval(timer);timer=null;toast('Prøven blev overtaget i en anden fane.');exam=null;state=loadProfile();route();return false;}renewLease();return true;}
function tick(){if(!exam||exam.result)return;if(!ownsExam()){clearInterval(timer);timer=null;exam=null;state=loadProfile();if(location.hash==='#exam')route();return;}renewLease();const left=Math.max(0,Math.ceil((exam.deadline-Date.now())/1000)),clock=$('exam-clock');if(clock){clock.textContent=`${Math.floor(left/60).toString().padStart(2,'0')}:${(left%60).toString().padStart(2,'0')}`;clock.classList.toggle('urgent',left<120);clock.setAttribute('aria-label',`${Math.floor(left/60)} minutter og ${left%60} sekunder tilbage`);}if(left===0)finishExam(true);}
function confirmExam(){if(!guardExamAction())return;const complete=exam.questions.filter(q=>isCompleteResponse(exam.responses[q.id])).length;openModal('Aflever øveprøven?',`<p>Du har vurderet alle fire udsagn i ${complete} af 25 situationer. ${complete<25?`${25-complete} situationer er helt eller delvist ubesvarede og tæller som fejl.`:'Du kan stadig ændre dine svar.'}</p><button class="btn btn-primary" data-action="confirm-submit">Aflever nu ${icon('arrow')}</button><button class="btn btn-secondary" data-action="close-modal" style="margin-left:9px">Gå tilbage</button>`);}
function finishExam(expired=false){if(!exam||exam.result)return;if(!ownsExam()){clearInterval(timer);timer=null;const lostId=exam.id;state=loadProfile();const stored=state.history.find(item=>item.id===lostId);exam=stored?restoreExamResult(stored,QUESTIONS):null;if(exam?.result){if(location.hash!=='#exam-result')location.hash='exam-result';else route();}else{toast('Prøven fortsætter i en anden fane.');if(location.hash!=='#exam')location.hash='exam';else route();}return;}const now=Date.now();expired=expired||exam.deadline<=now;clearInterval(timer);timer=null;state=mergeState(loadProfile(),state);const completed=completeExam(state,exam,now,expired);exam.result=completed.result;exam.expired=expired;examSting=completed.result.withinLimit?'exam-pass':'exam-fail';exam.completedAt=now;markSeen(exam.questions.map(q=>q.id));closeLease(exam.id);save();if($('modal')?.open)$('modal').close();if(location.hash==='#exam-result')route();else location.hash='exam-result';}
function examResult(){if(!exam?.result)return examIntro();const r=exam.result;const wrongIdx=r.details.map((d,i)=>d.correct?-1:i).filter(i=>i>=0);const tally={};wrongIdx.forEach(i=>{const t=sectionMap.get(exam.questions[i]?.sectionId)?.title;if(t)tally[t]=(tally[t]||0)+1;});const [topTitle,topCount]=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0]||[];const topText=topCount>=2?`, især i „${esc(topTitle)}“`:'';return `<section class="result-hero ${r.withinLimit?'is-pass':'is-fail'}">${r.withinLimit?`<div class="pass-rive" data-rive="pass:${loadGarage().active}" aria-hidden="true"></div>`:''}${renderCast(r.withinLimit?'bobbel':'kegle',{size:'md',mood:r.withinLimit?'correct':'wrong',priority:true})}<div class="result-mark">${r.errors} ${r.errors===1?'fejl':'fejl'}</div><div class="eyebrow" style="justify-content:center">ØVEPRØVE AFLEVERET${exam.expired?' <span class="tb-stripes" aria-hidden="true"></span> TIDEN UDLØB':''}</div><h1>${r.withinLimit?'Bestået denne gang!':'Ikke bestået denne gang'}</h1><p>${r.withinLimit?`Du havde ${r.errors} fejl og holdt dig inden for grænsen. Et godt tegn, men en øveprøve viser ikke, om du er klar, og den er ingen garanti for at bestå den rigtige teoriprøve.`:`Du havde ${r.errors} fejl${topText}. Dem øver vi sammen.`}</p>${r.withinLimit?`<div class="result-boost">${ico('bolt')} <b>+5.000</b> Boosters</div>`:''}<div class="result-stats"><div><strong>${r.correct}/25</strong><span>RIGTIGE</span></div><div><strong>${r.errors}</strong><span>FEJL</span></div><div><strong>${r.unanswered}</strong><span>UBESVAREDE</span></div></div>${wrongIdx.length?`<div class="result-review"><h2>Gå dine ${wrongIdx.length} ${wrongIdx.length===1?'fejl':'fejl'} igennem</h2><div class="result-chips">${r.details.map((d,i)=>`<a href="#res-${i+1}" class="res-chip ${d.correct?'':'is-wrong'}" aria-label="Situation ${i+1}, ${d.correct?'rigtig':'fejl'}">${i+1}</a>`).join('')}</div></div>`:''}<div class="result-actions"><a href="#review" class="btn btn-primary">Øv mine fejl ${icon('route')}</a><button class="btn btn-secondary" data-action="new-exam">Tag en ny prøve ${icon('arrow')}</button></div></section><div class="section-head"><h2>Dine svar én for én</h2></div><div class="result-list">${r.details.map((d,i)=>{const q=exam.questions[i];return `<details class="article-section" id="res-${i+1}" ${d.correct?'':'open'}><summary style="cursor:pointer;display:flex;gap:12px;align-items:center"><span class="result-indicator ${d.correct?'':'wrong'}">${d.correct?ico('check'):ico('repeat')}</span><span><strong>${i+1}. ${esc(sectionMap.get(q.sectionId)?.title)}</strong><span class="small muted" style="display:block">${d.answered?d.correct?'Alle 4 udsagn rigtige':'Mindst ét udsagn er forkert':'Ikke besvaret helt'}</span></span></summary><p class="question-context">${esc(q.context)}</p><ul class="facts">${q.statements.map((s,j)=>`<li><strong>${s.correct?'JA':'NEJ'}</strong> — ${esc(s.text)} <span class="muted small">(dit svar: ${exam.responses[q.id]?.[j]===true?'ja':exam.responses[q.id]?.[j]===false?'nej':'ubesvaret'})</span></li>`).join('')}</ul><p class="muted small">${esc(q.explanation)}</p>${badges(q.sourceIds)}<a class="text-link" href="#learn:${q.sectionId}">Øv reglen</a></details>`}).join('')}</div>${footer()}`;}
function progress(){const n=practiced();return `${heading('DET HAR DU ØVET','Din fremgang. Ærlige tal.')}<div class="learning-note art-note"><div class="art-scene">${renderCast('sneglen',{size:'md'})}</div><h2>${n?'Du har øvet '+n+' af '+uniqueSections+' regelkort.':'Din første øvelse venter.'}</h2><p>Ét rigtigt svar er et godt skridt. En regel sidder fast, når du har svaret rigtigt 3 gange i træk, fordelt over mindst 2 dage. Det viser, hvad du har øvet, ikke om du kan hele pensum.</p></div><div class="stat-strip"><div class="stat"><span class="stat-label">ØVELSER</span><div class="stat-value">${state.sessions}</div></div><div class="stat"><span class="stat-label">SIDDER FAST</span><div class="stat-value">${mastered()}<small>regler</small></div></div><div class="stat"><span class="stat-label">KLAR TIL AT ØVE IGEN</span><div class="stat-value">${dueCount()}<small>regler</small></div></div></div><div class="badge-wall">${[['Første skridt',n>=1,'eye'],['Fem regler',n>=5,'book'],['Første prøve',state.history.length>=1,'exam'],['En regel over tid',mastered()>=1,'shield']].map(([label,unlocked,i])=>`<div class="badge ${unlocked?'unlocked':''}">${icon(i)}${label} ${unlocked?ico('check'):'<span class="tb-stripes" aria-hidden="true"></span> endnu ikke'}</div>`).join('')}</div><div class="section-head"><h2>Dit overblik over emnerne</h2><a class="text-link" href="#review">Øv igen nu</a></div><div class="progress-grid">${CHAPTERS.map(c=>{const done=c.sections.filter(s=>state.records[s.id]).length;return `<div class="progress-card"><h3>${esc(c.title)}</h3><p>${esc(c.tagline)}</p><div class="progress-line"><span style="width:${done/c.sections.length*100}%"></span></div><span class="mono">${done} / ${c.sections.length} REGELKORT ØVET</span><div style="margin-top:15px"><a href="#mission:${c.sections[0].id}" class="text-link">Øv emnet</a></div></div>`}).join('')}</div>${state.history.length?`<div class="section-head"><h2>Dine øveprøver</h2></div><div class="result-list">${[...state.history].reverse().map(h=>`<div class="result-row"><span class="result-indicator ${h.errors>5?'wrong':''}">${h.errors}</span><div><h3>${h.errors} fejl ud af 25</h3><p>${new Date(h.at).toLocaleString('da-DK',{timeZone:'Europe/Copenhagen'})} <span class="tb-stripes" aria-hidden="true"></span> ${h.errors<=5?'inden for vores øvegrænse':'øver videre'}</p></div></div>`).join('')}</div>`:''}${footer()}`;}
function driveView(){return `<div class="screen-head drive-head"><a class="back-btn" href="#missions" aria-label="Tilbage til øvelser">${icon('back')}</a><div><div class="eyebrow">GAS OG BREMSE <span class="tb-stripes" aria-hidden="true"></span> NY TUR HVER GANG</div><h1>Bag rattet</h1></div></div><div class="drive-shell"><iframe id="driving-frame" src="driving.html" title="Køresimulation: gas og bremse" allow="autoplay; fullscreen" allowfullscreen></iframe></div><p class="fine-print">Køresimulationen tjekker, hvad du gør med bilen: vigepligt, stop, fart, placering, blink, sving, afstand, igangsætning og parkering. Den tjekker også modkørende, cyklister, et barn efter en bold og telefonen. Den kan ikke se, hvor du kigger, og giver ingen fartbelønning. Laver du en fejl, får du et spørgsmål om reglen. Rigtige svar giver XP som i øvelserne.</p>`;}
function openModal(title,body){$('modal-content').innerHTML=`<div class="modal-header"><h2 id="modal-title">${title}</h2><button class="icon-btn" data-action="close-modal" aria-label="Luk vinduet">${icon('close')}</button></div><div class="modal-body">${body}</div>`;$('modal').showModal();}
function sourceStatusNotes(){return SOURCE_STATUS_NOTES.map(note=>`<p class="fine-print">${esc(note.text)} ${note.sourceRefs.map(ref=>{const source=sourceMap.get(ref.id);return source?`<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.label)}</a>`:'';}).join(' · ')}</p>`).join('');}
function sourcesModal(){openModal('Kilder og faglig status',`<p>Indholdet er et originalt øvegrundlag til kategori B: ${CHAPTERS.length} emner, ${uniqueSections} regelkort og ${QUESTIONS.length} situationer. Kildegrundlaget er den moderniserede undervisningsplan v1.1 og gældende danske regler. Kontroldatoen står ved hver kilde.</p><p>De korte regelkort er ikke en komplet undervisningsbog. Endelige tekster og billeder mangler gennemgang af en godkendt kørelærer. Skematiske 3D-illustrationer kan ikke alene gengive alle prøveforhold. Appen er frivillig træning og registrerer ikke din lovpligtige uddannelse.</p><p>Vi bruger vores egen øvebedømmelse: alle fire udsagn skal være korrekte, ellers én fejl pr. situation. Den aktuelle offentlige vejledning beskriver ikke alle detaljer i myndighedens fejlberegning. Ingen officiel godkendelse eller beståelsesgaranti.</p>${sourceStatusNotes()}${SOURCES.map(s=>`<div class="source-item"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a><span class="mono">KILDE TJEKKET ${s.checked}</span></div>`).join('')}<p style="margin-top:17px">Designet og indholdet er selvstændigt. Ingen konkurrenters spørgsmål eller prøvebilleder er kopieret.</p>`);}
function settingsModal(){openModal('Indstillinger',`${premium?.settingsMarkup()||''}${[['humor','Humor og huskekroge','Sjove huskeregler efter dit svar. Den faglige tekst vises altid.'],['motion','Bevægelse','Glidende kort, fremgang og små fejringer. Er telefonen sat til mindre bevægelse, følger appen det.'],['sound','Små lyde','Korte lyde ved valg, rigtige svar og færdige forløb. Lydene starter først efter dit tryk. Øveprøven er stille.'],['haptics','Vibration','Korte vibrationer ved valg, svar og fejringer på telefoner, der kan vibrere. Øveprøven er stille.']].map(([key,title,desc])=>`<label class="setting-row"><span><strong>${title}</strong><p>${desc}</p></span><input type="checkbox" data-setting="${key}" ${(key==='haptics'?state.settings.haptics!==false:state.settings[key])?'checked':''}></label>`).join('')}<button class="text-link" type="button" data-action="tour">Tag en rundtur med Sneglen</button><fieldset class="theme-pick"><legend>Udseende</legend><div class="theme-options">${THEME_CHOICES.map(([v,label])=>`<label class="theme-option"><input type="radio" name="theme" value="${v}" ${themePref()===v?'checked':''}><span>${label}</span></label>`).join('')}</div></fieldset><p style="margin-top:18px">${FIREBASE_CONFIG?'Din fremgang gemmes på denne enhed. Logger du ind, gemmes den også i din konto på Googles servere i EU.':'Din fremgang gemmes på denne enhed. Vi sender ikke dine svar til en server.'} Knapper til kilder åbner myndighedens hjemmeside.</p><button class="btn btn-secondary" data-action="export-progress">Gem min fremgang som fil ${icon('arrow')}</button>`);}
// A streak milestone (3, 7 or 30 days in a row) is celebrated once, on Lær
function streakMilestone(){const days=Number(journeyViewModel('').daily?.currentStreak)||0;const tier=[30,7,3].find(t=>days===t);if(!tier)return;
  try{if(localStorage.getItem('teoriboost.streakMilestone')===String(tier))return;localStorage.setItem('teoriboost.streakMilestone',String(tier));}catch{return;}
  const line={3:'Godt begyndt! Kom igen i morgen, så vokser flammen.',7:'Du har øvet hver dag i en uge. Nu er det en vane.',30:'Du har øvet hver dag i en måned. Det er flot gået.'}[tier];
  setTimeout(()=>{if(!['','#home'].includes(location.hash))return;openModal(`${tier} ${tier===1?'dag':'dage'} i træk`,`<div class="streak-modal"><div class="streak-rive" data-rive="streak:${tier===7?'b':'a'}">${tier===7?'':`<b class="streak-plate">${tier}</b>`}</div><p class="streak-big"><b>${tier}</b> ${tier===1?'dag':'dage'} i træk</p><p class="streak-line">${line}</p><button type="button" class="btn btn-primary" data-action="close-modal">Fortsæt</button></div>`);void experience.play('milestone');},800);}
function afterRender(r){if(r==='practice')practiceDispose=mountPracticeTabs($('view'),{sound:c=>void experience.play(c)});document.body.classList.toggle('drive-active',r==='drive');approvedCastLayer?.dispose();approvedCastLayer=mountApprovedCast($('view'));if(r==='home')streakMilestone();if(r==='sytten')mountSytten($('view'));if(r==='skilte'){const box=$('view').querySelector('.skilte[data-ex]');if(box)orderDispose=mountSigns(box,{sound:c=>void experience.play(c)});}if(r==='order'){const box=$('view').querySelector('.order');if(box)orderDispose=mountOrder(box,{sound:c=>void experience.play(c)});}if(r==='chat'){const box=$('view').querySelector('.chat');if(box){chatDispose=mountChat(box,{identity:()=>({uid:account.status().state==='user'&&!account.identity()?.isAnonymous?account.identity()?.uid:null,premium:premium.config()?.enabled===true&&premium.client.view().premium===true,paymentsEnabled:premium.config()?.enabled===true}),subscribeIdentity:fn=>{const a=account.subscribe(fn),b=premium.client.subscribe(fn);return()=>{a();b();};},onGuestLimit:()=>{location.hash='#profil';},onPremiumLimit:()=>premium.open(),accessHeaders:async()=>{const token=await account.idToken();return token?{Authorization:'Bearer '+token}:{};},onAccessDenied:()=>premium.open(),context:chatContext,sound:c=>void experience.play(c),initial:pendingAsk||''});pendingAsk='';}}if(r==='start')mountStart();if(r==='minbil'){const road=document.querySelector('#road-slot');if(road)mountMyCarRoad(road);}if(r==='hold'){mountTeamRace();maybeAutoJoin();};revealView($('view'),r);if(r==='exam-result'){const intro=document.querySelector('.result-hero > p');intro?.insertAdjacentHTML('afterend','<p class="fine-print">SÅDAN TÆLLER VI: Én fejl pr. situation, hvis bare ét af de 4 udsagn er forkert eller ubesvaret. Myndighedens præcise fejlberegning står ikke i den vejledning, vi bygger på.</p>');}}
async function bindPage(r,arg){if(r==='exam-result'&&exam?.result)mountSaveMilestone(document.querySelector('.result-hero'),'exam',exam.id,state.history.length);const generation=viewGeneration,hash=location.hash;
  if(r==='judge'||r==='trafiklab'){
    const host=$('turn-player-host')||$('judge-host');
    const status=document.createElement('p');status.setAttribute('role','status');setBrandText(status,'Henter situationen …');host.querySelectorAll('button').forEach(button=>button.disabled=true);host.prepend(status);host.setAttribute('aria-busy','true');
    await loadThree();
    if(generation!==viewGeneration||location.hash!==hash||!host.isConnected)return;
    status.remove();host.removeAttribute('aria-busy');
  }
  if($('turn-player-host'))turnPlayer=createTurnLesson({host:$('turn-player-host'),getProfile:()=>state.turnLab,persist:profile=>{state.turnLab=profile;save();},settings:()=>({humor:state.settings.humor,motion:state.settings.motion&&!reduceMotion.matches}),narrator,onSound:cue=>{void experience.play(cue);}});if($('journey-player-host')){journeyPlayer=createJourneyPlayer({host:$('journey-player-host'),getState:()=>state,persist:save,onAssess:(q,answers)=>{recordAnswer(state,q,answers);premium.recordReferralAssessment(q,answers);save();},onExperience:(event,detail)=>{void experience.play(event==='selection'?'select':event,{rate:detail?.rate||1});if(event==='complete'||event==='milestone')confetti({origin:{x:.5,y:.3}});},onComplete:finishJourney,onResult:(host,session)=>{const lessons=(state.journey?.events||[]).filter(e=>e.kind==='lesson');mountSaveMilestone(host,'lesson',session.sessionId,lessons.length===1&&lessons[0].sessionId===session.sessionId?1:0);},narrator,notify:toast});journeyPlayer.mount(arg);}if(r!=='journey'&&r!=='learn'&&mountQuestionVisual&&document.querySelector('[data-visual-question]')){const q=r==='exam'?exam?.questions[exam.index]:currentQuestion();if(q)questionVisual=mountQuestionVisual(document.querySelector('.scene-photo'),q,{onOpen:()=>narrator.stop()});}if($('garage-host')){const mountG=()=>mountGarage($('garage-host'),{onAnswer:correct=>{narrator.stop();sound(correct);},onNarrate:(parts,info)=>narrator.read(parts,info)});
    /* On Lær the garage sits below the road: its 3D car loads only when it is scrolled near, so the first screen stays light. */
    if((location.hash.slice(1).split(':')[0]||'home')==='garage')mountG();else{window.__garageIo?.disconnect();const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();mountG();}},{rootMargin:'400px'});io.observe($('garage-host'));window.__garageIo=io;}}if($('judge-host')){judgeGame=mountJudge($('judge-host'),{/* BILLING HOOK */beforeNextCase:level=>premium.requireAccess('game',level),onSound:c=>void experience.play(c),humor:state.settings.humor,motion:state.settings.motion&&!reduceMotion.matches,onNarrate:(parts,info)=>narrator.read(parts,info),onNarrationStop:()=>narrator.stop(),onCaseComplete:judgeCaseComplete,onFinished:judgeFinished,onSettingChange:(key,value)=>{state.settings[key]=value;save();applySettings();}});}if($('city'))makeWorld($('city'),{hero:true});if($('question-scene')&&!$('question-scene').hidden){const q=r==='exam'?exam.questions[exam.index]:currentQuestion();makeWorld($('question-scene'),{kind:q?.scene||'stop',question:q});if(session?.phase==='recall'&&r!=='exam')world?.setTopDown(true);}if($('theory-search'))$('theory-search').addEventListener('input',e=>{const term=e.target.value.trim().toLocaleLowerCase('da-DK');if(!term){$('theory-results').innerHTML=topicsList();return;}const hits=[...sectionMap.values()].filter(s=>[s.title,s.chapter.title,...s.facts,LESSONS[s.id]?.lead,...(LESSONS[s.id]?.cards||[]).map(card=>card.body)].join(' ').toLocaleLowerCase('da-DK').includes(term));const garageHits=searchGarage(term);$('theory-results').innerHTML=hits.length||garageHits.length?`<div class="search-results">${hits.map(s=>`<a class="search-result" href="${LESSONS[s.id]?'#lesson:'+s.id:'#chapter:'+s.chapter.id}"><strong>${esc(s.title)}</strong><span>${esc(s.chapter.title)} <span class="tb-stripes" aria-hidden="true"></span> ${esc(s.facts[0])}</span></a>`).join('')}${garageHits.map(topic=>`<a class="search-result" href="#garage:${esc(topic.id)}"><strong>${esc(topic.title)}</strong><span>Garagen <span class="tb-stripes" aria-hidden="true"></span> ${esc(topic.lead)}</span></a>`).join('')}</div>`:`<div class="empty-state"><h2>Vi fandt ingen regelkort</h2><p>Prøv et andet ord, eller åbn et af emnerne.</p></div>`;});if(exam&&!exam.result){tick();if(!timer)timer=setInterval(tick,1000);}}
document.addEventListener('click',e=>{const acc=e.target.closest('[data-account]');if(acc&&account){const a=acc.dataset.account;({google:()=>account.signInGoogle(),email:()=>account.setUi('email'),cancel:()=>account.setUi(''),signout:()=>account.setUi('signout'),'signout-yes':()=>account.signOutUser(),delete:()=>account.setUi('delete'),'delete-yes':()=>account.deleteAccount()})[a]?.();return;}if(e.target.closest('[data-journey-sound]'))void experience.play('node');const goal=e.target.closest('[data-journey-goal]');if(goal){state=chooseDailyGoal(state,Number(goal.dataset.journeyGoal));save();void experience.play('select');route();return;}const voiceButton=e.target.closest('[data-voice-kind]');if(voiceButton){if(voiceButton.closest('details:not([open])')||voiceButton.closest('[hidden]'))return;const kind=voiceButton.dataset.voiceKind,id=voiceButton.dataset.voiceId;let parts=[];const lesson=LESSONS[id];if(kind==='section')parts=sectionVoiceParts(sectionMap.get(id));else if(kind==='question-feedback'){const q=QUESTIONS.find(item=>item.id===id);if(session?.checked||location.hash==='#exam-result')parts=questionFeedbackParts(q,{humor:state.settings.humor,correct:voiceButton.dataset.voiceCorrect==='true'});}else if(lesson){if(kind==='lesson')parts=lessonVoiceParts(lesson);else if(kind==='lesson-case')parts=lessonCaseVoiceParts(lesson);else if(kind==='lesson-answer')parts=lessonAnswerVoiceParts(lesson);else if(kind==='lesson-recall')parts=lessonRecallPromptParts(lesson);else if(kind==='lesson-recall-answer')parts=lessonRecallAnswerParts(lesson);else if(kind==='lesson-practical')parts=lessonPracticalVoiceParts(lesson);}if(parts.length)void narrator.read(parts,{label:voiceButton.textContent.trim(),trigger:voiceButton});return;}const choice=e.target.closest('.choice-btn[data-choice][data-value]');if(choice){const i=Number(choice.dataset.choice),v=choice.dataset.value==='true';if(location.hash==='#exam'&&exam){if(!guardExamAction())return;const q=exam.questions[exam.index];exam.responses[q.id]||=[null,null,null,null];exam.responses[q.id][i]=v;stashExam();}else if(session&&!session.checked)session.answers[i]=v;else return;const group=choice.closest('.yes-no');group.querySelectorAll('button').forEach(b=>{const chosen=b===choice;b.classList.toggle('selected',chosen);b.setAttribute('aria-pressed',String(chosen));});if($('answer-count')){$('answer-count').textContent=`${session.answers.filter(a=>a!==null).length}/4 VURDERET`;document.querySelector('[data-action=check]').disabled=session.answers.some(a=>a===null);}/* practice missions: each statement gets its verdict at once (icon, label and sound), and the situation is checked when all four are answered. The recall round stays without answers until its own check. */if(!(location.hash==='#exam'&&exam)&&session.phase!=='recall'&&premium.practiceAllowed((session.accessId||=freshTabId())+':'+session.phase+':'+session.index)){const row=choice.closest('.statement'),ok=v===currentQuestion().statements[i].correct;session.streak=ok?(session.streak||0)+1:0;row.classList.add(ok?'correct':'incorrect');row.insertAdjacentHTML('beforeend','<span class="verdict-dot" aria-label="'+(ok?'Rigtigt':'Forkert')+'">'+ico(ok?'check':'x')+'</span>');group.querySelectorAll('button').forEach(b=>{b.disabled=true;});void experience.play(ok?'toggle-on':'repair',{rate:1+Math.min(Math.max(session.streak-1,0),5)*.05});if(!session.answers.some(a=>a===null))setTimeout(()=>{if(session&&['mission','review'].includes(location.hash.slice(1).split(':')[0]))checkMission();},ok?500:900);}if(exam&&location.hash==='#exam'){const jump=document.querySelector(`[data-jump="${exam.index}"]`);jump?.classList.toggle('answered',isCompleteResponse(exam.responses[exam.questions[exam.index].id]));const answered=exam.questions.filter(item=>isCompleteResponse(exam.responses[item.id])).length;document.querySelectorAll('[data-exam-answered]').forEach(node=>node.textContent=answered+' besvaret');}return;}
  const jump=e.target.closest('[data-jump]');if(jump&&exam){if(!guardExamAction())return;exam.index=Number(jump.dataset.jump);stashExam();route();return;}
  const action=e.target.closest('[data-action]')?.dataset.action;
  switch(action){case 'sources':sourcesModal();break;case 'exam-warmup':startWarmup?.(QUESTIONS);break;case 'tour':$('modal').close();import('./tour.js').then(m=>m.startTour());break;case 'close-modal':$('modal').close();break;case 'check':checkMission();break;case 'mission-next':nextMission();break;case 'view':{const diagram=$('question-diagram'),canvas=$('question-scene'),b=e.target.closest('button');if(!diagram.hidden){diagram.hidden=true;canvas.hidden=false;const q=currentQuestion();makeWorld(canvas,{kind:q.scene,question:q});b.innerHTML=icon('eye')+' Se diagram';}else{worldRequest++;world?.dispose();world=null;canvas.hidden=true;diagram.hidden=false;b.innerHTML=icon('eye')+' Se i 3D';}break;}case 'read':{if(location.hash==='#exam'&&exam&&!guardExamAction())break;const q=location.hash==='#exam'&&exam?exam.questions[exam.index]:currentQuestion();if(q)void narrator.read(questionVoiceParts(shownQuestion(q)),{label:'Situationen og de fire udsagn',trigger:e.target.closest('button'),onPart:questionNarrationCue()});break;}case 'start-exam':startExam();break;case 'resume-exam':startExam(true);break;case 'confirm-start-new':{const old=validateExam(state.savedExam,QUESTIONS,{requireSignatures:true});if(old)closeLease(old.id);state.savedExam=null;save();exam=null;$('modal').close();startExam(false,true);break;}case 'new-exam':exam=null;startExam(false,true);break;case 'exam-prev':if(guardExamAction()&&exam.index>0){exam.index--;stashExam();route();}break;case 'exam-next':if(!guardExamAction())break;if(exam.index<24){exam.index++;stashExam();route();}else confirmExam();break;case 'flag':{if(!guardExamAction())break;const id=exam.questions[exam.index].id;if(exam.flagged.includes(id))exam.flagged=exam.flagged.filter(i=>i!==id);else exam.flagged.push(id);stashExam();route();break;}case 'submit-exam':confirmExam();break;case 'confirm-submit':finishExam();break;case 'export-progress':{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='natkoersel-fremgang.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Fremgangen er gemt som fil.');break;}}
});
document.addEventListener('change',e=>{if(e.target.name==='theme'){setThemePref(e.target.value);return;}if(e.target.hasAttribute('data-journey-unit')){location.hash='home:'+e.target.value;return;}if(e.target.dataset.setting){state.settings[e.target.dataset.setting]=e.target.checked;save();applySettings();if(['humor','motion'].includes(e.target.dataset.setting))refreshJourneyAppearance();}});
$('humor-toggle').addEventListener('click',()=>{if(exam&&!exam.result&&location.hash==='#exam')return;state.settings.humor=!state.settings.humor;save();applySettings();refreshJourneyAppearance();toast(state.settings.humor?'Humor er slået til. Sjove huskeregler kommer efter dit svar.':'Humor er slået fra. Samme regler, uden huskeregler.');});
$('settings-btn').innerHTML=icon('settings');$('settings-btn').addEventListener('click',()=>{location.hash='profil';});$('settings-btn').setAttribute('aria-label','Din profil og indstillinger');$('sources-btn').addEventListener('click',sourcesModal);
$('sound-toggle').innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9Z"/><path class="sound-wave" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/><path class="sound-slash" d="m16 9 6 6m0-6-6 6"/></svg>';
$('sound-toggle').addEventListener('click',()=>{state.settings.sound=!state.settings.sound;save();applySettings();if(state.settings.sound){experience.arm();void experience.play('step');}toast(state.settings.sound?'Små lyde er tændt.':'Små lyde er slukket.');});
$('modal').addEventListener('click',e=>{if(e.target===$('modal')){$('modal').close();}});
window.addEventListener('hashchange',()=>withTransition(route));initMotion();window.addEventListener('pagehide',()=>{turnPlayer?.flush();journeyPlayer?.flush();narrator.stop();experience.stop();stashExam();save();});window.addEventListener('storage',event=>{if(event.key===STORE||event.key===PROTECTED_STORE){state=mergeState(loadProfile(),state);}if(event.key===LEASE_STORE&&exam&&!exam.result&&!ownsExam()){clearInterval(timer);timer=null;exam=null;state=loadProfile();toast('Prøven fortsætter i en anden fane.');if(location.hash==='#exam')route();}});document.addEventListener('visibilitychange',()=>{if(document.hidden)experience.stop();if(!document.hidden&&exam&&!exam.result)tick();});reduceMotion.addEventListener('change',()=>{applySettings();turnPlayer?.refresh();});
// Timer uses a persisted wall-clock deadline, so a reload or hidden tab cannot add time.
const oldExam=validateExam(state.savedExam,QUESTIONS,{requireSignatures:true});if(oldExam&&claimExam(oldExam.id)){exam=oldExam;if(oldExam.deadline<=Date.now())finishExam(true);}
// BILLING HOOK: the first route starts after premium configuration is loaded.

// Min bil: Booster economy and vehicle customisation (see mybil.js).
var myCarSlot='',myCarMessage='',myCarTry=null; // var: the first route() runs above this line; myCarTry: the part or extra being tried on
function carProgress(){return {journey:state.journey,history:state.history};}
function myCarView(){const g=garageNow();const html=renderMyCar({garage:g,progress:carProgress(),slot:myCarSlot,message:myCarMessage||'',tryOn:myCarTry});myCarMessage='';return html;}
function updateBoosterChipText(rive='bolt'){const el=document.getElementById('booster-chip');if(el){el.innerHTML=boosterCount(balance(carProgress(),garageNow()),rive);el.hidden=false;}}
function applyCar(r){if(r){saveGarage(r.garage);myCarMessage=r.message;}const y=scrollY;$('view').innerHTML=myCarView()+footer();mountMyCarRoad(document.querySelector('#road-slot'));scrollTo(0,y);updateBoosterChip();}
document.addEventListener('click',e=>{const stage=e.target.closest('[data-mybil-rev]');if(stage){revCar(stage);return;}const b=e.target.closest('[data-mybil-base],[data-mybil-part],[data-mybil-slot],[data-mybil-extra],[data-mybil-color],[data-mybil-unequip],[data-mybil-unequip-all],[data-mybil-buy],[data-mybil-buy-extra],[data-mybil-try-off],[data-mybil-shuffle],[data-mybil-shuffle-buy]');if(!b)return;const progress=carProgress();const g0=withReferralEarnings(loadGarage(),progress);let r=null;const mine=k=>g0.owned.includes(g0.active+':'+k);if(b.hasAttribute('data-mybil-try-off')){myCarTry=null;void experience.play('toggle-off');applyCar(null);return;}const tryKey=b.dataset.mybilPart&&!mine(b.dataset.mybilPart)?{base:g0.active,part:b.dataset.mybilPart}:b.dataset.mybilExtra&&!mine('extra-'+b.dataset.mybilExtra)?{base:g0.active,extra:b.dataset.mybilExtra}:null;if(tryKey){const same=myCarTry&&myCarTry.base===tryKey.base&&myCarTry.part===tryKey.part&&myCarTry.extra===tryKey.extra;myCarTry=same?null:tryKey;void experience.play(same?'toggle-off':'select');applyCar(null);if(!same){carMoment(b,g0,{garage:g0});const st=document.querySelector('.mybil-road .road-car'),r0=st?.getBoundingClientRect();if(r0&&(r0.bottom<80||r0.top>innerHeight-120))st.scrollIntoView({block:'center',behavior:reduceMotion.matches?'auto':'smooth'});}return;}if(b.hasAttribute('data-mybil-shuffle')){r=shuffleLook(g0);carSound(b,g0,r);applyCar(r);if(r.ok)shuffleMoment();return;}if(b.hasAttribute('data-mybil-shuffle-buy'))r=buyShuffle(g0,progress);else if(b.dataset.mybilBuy){r=buyOrEquipPart(g0,progress,b.dataset.mybilBuy);if(r.ok)myCarTry=null;}else if(b.dataset.mybilBuyExtra){r=buyOrToggleExtra(g0,progress,b.dataset.mybilBuyExtra);if(r.ok)myCarTry=null;}else if(b.hasAttribute('data-mybil-unequip'))r=unequipSlot(g0,b.dataset.mybilUnequip);else if(b.hasAttribute('data-mybil-unequip-all'))r=unequipAll(g0);else if(b.dataset.mybilSlot){myCarSlot=b.dataset.mybilSlot;void experience.play('nav');}else if(b.dataset.mybilBase)r=buyBase(g0,progress,b.dataset.mybilBase);else if(b.dataset.mybilExtra)r=buyOrToggleExtra(g0,progress,b.dataset.mybilExtra);else if(b.dataset.mybilColor)r=setColor(g0,b.dataset.mybilColor,b.dataset.value);else r=buyOrEquipPart(g0,progress,b.dataset.mybilPart);carSound(b,g0,r);applyCar(r);if(r?.ok)carMoment(b,g0,r);});
document.addEventListener('change',e=>{const c=e.target.closest('[data-mybil-color-input]');const t=e.target.closest('[data-mybil-plate]');if(!c&&!t)return;const g0=withReferralEarnings(loadGarage(),carProgress());const r=c?setColor(g0,c.dataset.mybilColorInput,c.value):setPlate(g0,t.value);void experience.play(!r?.ok?'repair':c?'color':'plate');applyCar(r);if(r?.ok&&t)carMoment(null,g0,r,'plate');});
window.addEventListener('hashchange',updateBoosterChip);updateBoosterChip();
// ---- sound and motion for Min bil ----
var examSting,lastBoosters; // var: route() and the chip run before this line
var SLOT_CUE={paint:'paint',stripe:'paint',windows:'paint',decal:'paint',wheels:'wheels',plate:'plate'};
var SCALE=[0,2,4,5,7,9,11,12,14,16,17,19];
function carSound(b,g0,r){
  if(!r)return;if(!r.ok){void experience.play('repair');return;}
  if(b.hasAttribute('data-mybil-unequip')||b.hasAttribute('data-mybil-unequip-all')){void experience.play(b.hasAttribute('data-mybil-unequip-all')?'lower':'toggle-off');return;}
  const bought=r.garage.spent>g0.spent,active=r.garage.active;
  if(b.dataset.mybilBase){void experience.play(bought?'buy':'rev-'+active);if(bought)void experience.play('rev-'+active,{delay:.9});return;}
  if(b.hasAttribute('data-mybil-shuffle')){[0,1,2,3].forEach(i=>void experience.play('part',{delay:i*.09,rate:1+i*.06}));return;}
  if(b.hasAttribute('data-mybil-shuffle-buy')){void experience.play('buy');return;}
  const extraId=b.dataset.mybilExtra||b.dataset.mybilBuyExtra;
  if(extraId){const st=r.garage.style[active]||{};const on=extraId==='neon'?st.neonOn:st.lowered;if(bought)void experience.play('buy');void experience.play(extraId==='lower'?'lower':on?'neon':'toggle-off',{delay:bought?.45:0});return;}
  if(b.dataset.mybilColor){const sw=[...document.querySelectorAll('[data-mybil-color="'+b.dataset.mybilColor+'"]')];const i=Math.max(0,sw.indexOf(b));void experience.play('color',{rate:2**(SCALE[i%12]/12)});return;}
  const part=PARTS.find(p=>p.id===(b.dataset.mybilPart||b.dataset.mybilBuy));if(!part)return;
  const on=r.garage.equipped?.[active]?.[part.slot]===part.id;
  if(bought)void experience.play('buy');
  void experience.play(on?(SLOT_CUE[part.slot]||'part'):'toggle-off',{delay:bought?.45:0});
}
/** After a re-render: make the change visible. The car settles on its springs, the new layer pops in, sparks fly. */
function carMoment(b,g0,r,kind){
  if(document.body.classList.contains('no-motion'))return;
  const stage=document.querySelector('.mybil-road .road-car');if(!stage)return;
  const id=b?.dataset.mybilPart||b?.dataset.mybilBuy;const layer=id&&stage.querySelector('[data-layer="'+id+'"]');
  stage.classList.remove('is-tuned');void stage.offsetWidth;stage.classList.add('is-tuned');
  if(layer)layer.classList.add('is-new');
  const bought=r.garage.spent>g0.spent;if(bought||kind==='plate')sparks(stage,bought?18:8);
  setTimeout(()=>stage.classList.remove('is-tuned'),900);
}
function revCar(stage){
  const g=loadGarage();void experience.play('rev-'+g.active);
  if(document.body.classList.contains('no-motion'))return;
  stage.classList.remove('is-revving');void stage.offsetWidth;stage.classList.add('is-revving');
  puffs(stage);clearTimeout(revCar.t);revCar.t=setTimeout(()=>stage.classList.remove('is-revving'),1700);
}
function shuffleMoment(){
  if(document.body.classList.contains('no-motion')||reduceMotion.matches)return;
  const stage=document.querySelector('.mybil-road .road-car');if(!stage)return;
  stage.classList.remove('is-shuffled');void stage.offsetWidth;stage.classList.add('is-shuffled');
  stage.querySelectorAll('[data-layer]').forEach((l,i)=>{l.style.animationDelay=(i*70)+'ms';l.classList.add('is-new');});
  sparks(stage,14);setTimeout(()=>stage.classList.remove('is-shuffled'),900);
}
function sparks(host,n){
  const box=document.createElement('div');box.className='fx-sparks';box.setAttribute('aria-hidden','true');
  for(let i=0;i<n;i++){const s=document.createElement('i');const a=Math.PI*2*i/n+Math.random()*.4,d=50+Math.random()*80;s.style.setProperty('--dx',(Math.cos(a)*d).toFixed(1)+'px');s.style.setProperty('--dy',(Math.sin(a)*d*.7-24).toFixed(1)+'px');s.style.setProperty('--h',['#FFD60A','#FFD400','#FFFFFF','#1F2328'][i%4]);s.style.animationDelay=(Math.random()*.08).toFixed(2)+'s';box.append(s);}
  host.append(box);setTimeout(()=>box.remove(),1100);
}
function puffs(stage){
  const box=document.createElement('div');box.className='fx-puffs';box.setAttribute('aria-hidden','true');
  for(let i=0;i<6;i++){const s=document.createElement('i');s.style.animationDelay=(i*.13)+'s';s.style.setProperty('--s',(.7+Math.random()*.7).toFixed(2));box.append(s);}
  stage.append(box);setTimeout(()=>box.remove(),1800);
}
/** Booster chip: counts up and sparkles when you earn, dips when you spend. */
function updateBoosterChip(){
  const now=balance(carProgress(),loadGarage());
  updateBoosterChipText(lastBoosters!=null&&now>lastBoosters?'bolt:earn':'bolt');const el=document.getElementById('booster-chip');if(!el)return;
  if(lastBoosters!=null&&now!==lastBoosters){
    const up=now>lastBoosters;
    if(up)void experience.play('booster',{delay:.6});
    if(!document.body.classList.contains('no-motion')){
      el.classList.remove('is-earned','is-spent');void el.offsetWidth;el.classList.add(up?'is-earned':'is-spent');
      countUp(el.querySelector('b'),lastBoosters,now);if(up)sparks(el,10);
    }
  }
  lastBoosters=now;
}
function countUp(node,from,to){
  if(!node)return;const t0=performance.now(),dur=700,fmt=v=>Math.round(v).toLocaleString('da-DK');
  const tick=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);node.textContent=fmt(from+(to-from)*e);if(k<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
}
// navigation and settings get their own small sounds
document.addEventListener('click',e=>{if(e.target.closest('#mobile-nav a,#desktop-nav a,.brand,#booster-chip'))void experience.play('nav');},{capture:true});
document.addEventListener('change',e=>{const k=e.target.dataset?.setting;if(k&&k!=='sound')void experience.play(e.target.checked?'toggle-on':'toggle-off');});

// ---- start page + intro ----
function introGoal(){const i=loadIntro();return i.goal??({'2w':3,'1m':2,'3m':1}[i.when||'1m']??2);}
function commitOnboardingGoal(goal){const at=Date.now();state=chooseDailyGoal(state,goal,at);saveIntro({goal:state.journey.dailyGoal,goalAt:at});save();}
var startDispose; // no initialiser: the first route() may already have set it
function isFirstRun(){return !loadIntro().done&&!(state.journey?.events?.length)&&!(state.history?.length);}
// The start page's glow-up machine as Rive (the Hero artboard, one vehicle per file, swapped when it has driven off).
// The CSS machine runs instead when motion is off or Rive fails. Returns a dispose function.
function mountHero(gu,opts){
  if(document.body.classList.contains('no-motion')||reduceMotion.matches)return mountGlowUp(gu,opts);
  const stage=gu.querySelector('.gu-stage'),bases=(gu.dataset.glowup||'scooter').split(','),loop=gu.dataset.loop==='1';
  const from=gu.querySelector('.gu-from'),to=gu.querySelector('.gu-to');
  let i=0,timers=[],stop=null,dead=false;
  const clear=()=>{timers.forEach(clearTimeout);timers=[];};
  const show=b=>{gu.dataset.active=b;if(from){from.textContent=DREAMS[b].from;to.textContent=DREAMS[b].to;}gu.setAttribute('aria-label',`${DREAMS[b].from} bliver til ${DREAMS[b].to}, del for del`);riveSwap(stage,'hero:'+b);};
  const onOn=()=>{if(dead)return;clear();const b=bases[i],next=bases[(i+1)%bases.length];if(bases.length>1)rivePreload('hero:'+next);
    timers=dreamCues(b).map(([ms,cue])=>setTimeout(()=>opts.sound?.(cue),ms));
    timers.push(setTimeout(()=>{if(!loop&&i===bases.length-1){opts.onDone?.();return;}i=(i+1)%bases.length;show(bases[i]);},7250));}; // 7250: the Hero show's length (tools/rive/build-glowup.mjs)
  const onOff=()=>{if(dead||stop)return;clear();stage.removeEventListener('rive-on',onOn);stage.removeAttribute('data-rive');stage.removeAttribute('data-rive-on');stop=mountGlowUp(gu,opts);};
  stage.addEventListener('rive-on',onOn);stage.addEventListener('rive-off',onOff,{once:true});
  gu.dataset.active=bases[0];stage.dataset.rive='hero:'+bases[0];
  return()=>{dead=true;clear();stage.removeEventListener('rive-on',onOn);stop?.();};
}
function startPlan(){const vm=journeyViewModel('');const next=vm.recommendations?.recommended||vm.recommendations?.next||vm.units.flatMap(u=>u.nodes||[])[0];return {firstTitle:next?.title||'Dit første regelkort',firstHref:next?'#journey:'+next.sectionId:'#home'};}
function mountStart(){
  const view=$('view');const step=Number(location.hash.split(':')[1])||0;
  typeBubbles(view);countUps(view);
  const gu=view.querySelector('.gu');
  if(gu){const run=()=>{startDispose?.();const t0=Date.now();startDispose=mountHero(gu,{sound:step===3?cue=>{if(Date.now()-t0<15000)void experience.play(cue);}:()=>{},onDone:()=>{const b=view.querySelector('[data-start-replay]');if(b)b.hidden=false;}});};run();mountStart.replay=run;}
  if(step===4){revealPlan(view);setTimeout(()=>{confetti({origin:{x:.5,y:.3}});void experience.play('milestone');},1500);} // after the plan's last line lands
}
document.addEventListener('click',e=>{
  const pick=e.target.closest('[data-start-pick]');
  if(pick){const name=pick.dataset.startPick,value=pick.dataset.value;saveIntro(name==='when'?{when:value,whenAt:Date.now()}:{[name]:name==='goal'?Number(value):value});
    if(name==='goal')commitOnboardingGoal(Number(value));
    for(const o of pick.parentElement.querySelectorAll('[data-start-pick]')){const on=o===pick;o.classList.toggle('is-on',on);o.setAttribute('aria-checked',String(on));}
    void experience.play('select');return;}
  if(e.target.closest('[data-start-skip]')){commitOnboardingGoal(introGoal());saveIntro({done:true});return;}
  if(e.target.closest('[data-start-go],[data-start-next]')){if(e.target.closest('[data-start-next]')?.closest('[data-step]')?.dataset.step==='2')commitOnboardingGoal(introGoal());void experience.play('step');return;}
  if(e.target.closest('[data-start-replay]')){e.target.closest('[data-start-replay]').hidden=true;mountStart.replay?.();return;}
  const claim=e.target.closest('[data-start-claim]');
  if(claim){e.preventDefault();void experience.play('buy');confetti({origin:{x:.5,y:.4},count:90});setTimeout(()=>{location.hash='start:4';},650);return;}
  if(e.target.closest('[data-start-finish][aria-disabled="true"]')){e.preventDefault();return;}
  if(e.target.closest('[data-start-finish]')){commitOnboardingGoal(introGoal());saveIntro({done:true});void experience.play('step');}
});

// Min bil: watch the dream build of your own vehicle, part by part
// The Rive show (glowup-<base>.riv) plays when it can; the CSS glow-up runs if Rive is off or fails.
// sound cues on the Rive show's timeline (tools/rive/build-glowup.mjs): cough, scan, pop, landing, five parts, neon
function dreamCues(base){return [[1150,'rev-'+base],[2080,'paint'],[3420,'booster'],[3830,'lower'],...[0,1,2,3,4].map(i=>[4200+i*283,'part']),[5620,'neon']];} // a declaration: the first route() runs before this line

var dayNightDispose; // no initialiser: the first route() already set it

// ---- the four tabs + Alle emner + Profil (screens.js) ----
function learnView(arg){const vm=journeyViewModel(arg);const units=vm.units||[];const next=vm.recommendations?.recommended||vm.recommendations?.next;const idx=Math.max(0,units.findIndex(u=>u.id===(arg||units.find(x=>(x.nodes||[]).some(n=>n.id===next?.id))?.id)));return renderLearn({vm:{...vm,activeUnitId:arg||units[idx]?.id},intro:loadIntro(),due:dueCount(),unitIndex:idx,ready:readiness()});}
function weakRules(){const titles=new Map(CHAPTERS.flatMap(c=>c.sections.map(x=>[x.id,x.title])));return Object.entries(state.records).filter(([,r])=>r.lastAssessment==='complete'&&!r.lastCorrect||r.due<=Date.now()).map(([id])=>({id,title:titles.get(id)||id}));}
function practiceView(){return renderPractice({vm:journeyViewModel(),ready:readiness(),weak:weakRules()});}
function topicsView(){const vm=journeyViewModel('');return renderTopics({units:vm.units||[],chapters:CHAPTERS,activeUnitId:(vm.units||[]).find(u=>(u.nodes||[]).some(n=>n.id===(vm.recommendations?.recommended||vm.recommendations?.next)?.id))?.id});}
function topicsList(){const d=document.createElement('div');d.innerHTML=topicsView();return d.querySelector('#theory-results').innerHTML;}
function profileView(){const vm=journeyViewModel('');const nodes=(vm.units||[]).flatMap(u=>u.nodes||[]);
  const strengths=CHAPTERS.map(c=>{const rs=c.sections.map(x=>state.records[x.id]).filter(r=>r&&(r.assessments>0||r.lastAssessment==='complete'));return rs.length?{title:c.title,score:rs.filter(r=>r.lastCorrect).length/rs.length,n:rs.length}:null;}).filter(Boolean).sort((a,b)=>b.score-a.score);
  const pick=strengths.length>4?[...strengths.slice(0,2),...strengths.slice(-2)]:strengths;
  return renderProfile({daily:vm.daily,lessonsDone:nodes.filter(n=>n.lessonComplete).length,lessonsTotal:nodes.length,strengths:pick,intro:loadIntro(),settings:state.settings,examDays:examCountdown(loadIntro()),ready:readiness(),account:account?.status()});}
// the profile link in the side menu lights up on Profil
document.addEventListener('click',e=>{const b=e.target.closest('[data-avatar]');if(!b||!setAvatarPref(b.dataset.avatar))return;for(const o of document.querySelectorAll('[data-avatar]')){const on=o===b;o.classList.toggle('is-on',on);o.setAttribute('aria-checked',String(on));}setNav(location.hash.slice(1).split(':')[0]||'home');syncProfileNav();void experience.play('select');});
function syncProfileNav(){document.querySelector('.nav-item--profile')?.classList.toggle('active',location.hash.startsWith('#profil'));}
window.addEventListener('hashchange',syncProfileNav);syncProfileNav();

// ---- competitor analysis, applied: try without a barrier, and show how ready you are ----
/** Readiness: the share of rule cards whose latest answer was right. Honest and explainable. */
// Et regelkort "sidder", når det seneste svar var rigtigt. Samme regel bruges til de svære afsnit, så tallene passer sammen.
const sits=r=>r.lastCorrect&&(r.assessments>0||r.lastAssessment==='complete');
function readiness(){const total=uniqueSections;const ok=Object.values(state.records).filter(sits).length;const passes=state.history.slice(-3).filter(h=>h.errors<=5).length;return {pct:Math.min(100,Math.round(ok/total*100)),ok,total,passes,afsnit:hardAfsnitStatus(CHAPTERS,state.records,sits)};}

// ---- "Spørg Sneglen": the AI coach ----
var chatDispose,pendingAsk,pendingQuestion,pendingStatements,pendingFocus,fab; // no initialisers: route() runs above this line and must not be reset
function chatContext(){const vm=journeyViewModel('');const ctx={readiness:readiness().pct,weak:weakRules().map(w=>w.title).slice(0,5),streak:Number(vm.daily?.currentStreak)||0,examDays:examCountdown(loadIntro()),questionId:pendingQuestion,statements:pendingStatements||undefined,focus:pendingFocus??undefined};pendingQuestion=null;pendingStatements=null;pendingFocus=null;return ctx;}
/** The floating way in: on the calm screens, never during a lesson, the exam or the intro. */
function syncFab(r){
  const show=['home','theory','missions','chapter','progress'].includes(r);
  if(show&&!fab){fab=document.createElement('a');fab.className='ask-fab';fab.href='#chat';fab.setAttribute('aria-label','Spørg AI: Sneglen hjælper dig');fab.innerHTML='<span class="chat-ava" aria-hidden="true"><img src="assets/cast/sneglen-face.webp" alt="" width="40" height="40"></span><span class="ask-fab-label">Spørg AI</span>';document.body.append(fab);}
  if(fab)fab.hidden=!show;
}
// from a lesson's feedback: open the chat already asking about that exact question
document.addEventListener('click',e=>{const a=e.target.closest('[data-chat-ask]');if(!a)return;const q=QUESTIONS.find(x=>x.id===a.dataset.chatAsk);if(!q)return;pendingQuestion=q.id;const ans=String(a.dataset.chatAnswers||''),txt=s=>Array.isArray(s)?s[0]:s?.text,ok=s=>!!(Array.isArray(s)?s[1]:s?.correct);pendingStatements=(q.statements||[]).slice(0,4).map((s,i)=>({text:String(txt(s)||'').slice(0,240),correct:ok(s),answer:ans[i]==='1'?true:ans[i]==='0'?false:null}));pendingFocus=a.dataset.chatFocus!=null&&a.dataset.chatFocus!==''?Number(a.dataset.chatFocus):null;const st=pendingFocus!==null?pendingStatements[pendingFocus]:null;pendingAsk=st?`Hvorfor er svaret ${st.correct?'JA':'NEJ'} til „${st.text}“?`:`Forklar spørgsmålet „${q.prompt}“: hvorfor er svarene, som de er?`;},{capture:true});

var orderDispose; // set by the first route() when it opens an exercise


watchSystemTheme();

// Login and sync (account.js). Without a Firebase config this stays off and nothing changes.
var account=createAccount({config:FIREBASE_CONFIG,adapters:{
  read:()=>({learning:state,intro:loadIntro(),mybil:loadGarage(),order:loadOrderResults()}),
  merge:remote=>{
    if(remote.learning?.version===VERSION){const r=restoreState(remote.learning);if(r){state=mergeState(r,state);save();}}
    if(remote.intro){saveIntro(mergeIntro(remote.intro,loadIntro()));const repaired=reconcileIntroGoal(state,loadIntro());if(repaired!==state){state=repaired;save();}}
    if(remote.mybil)saveGarage(mergeGarage(remote.mybil,loadGarage()));
    if(remote.order)saveOrderResults(mergeOrder(remote.order,loadOrderResults()));
    if(['','#home','#practice','#profil','#minbil','#theory','#order'].includes(location.hash))route(); // never mid-lesson or mid-exam
  },
  beforeDelete:()=>team?.view().team?team.leave():null,
  clear:()=>{state=blankState();for(const k of [STORE,PROTECTED_STORE,'teoriboost.intro.v1','teoriboost.mybil.v1','teoriboost.order.v1','teoriboost.chat.v1','teoriboost.guest.v1',SEEN_KEY])try{localStorage.removeItem(k);}catch{}},
}});
// BILLING HOOK: reuse the existing Firebase account; never create a second login.
var loginGate=createLoginGate({account,route:()=>route()});
var premium=createPaywall({account,chapters:CHAPTERS,questions:QUESTIONS,onAccessChange:()=>route(),currentExamId:()=>exam?.id||state.savedExam?.id||''});
// REFERRAL HOOK: server-issued virtual credits refresh the wallet only on safe views.
document.addEventListener('teoriboost:referral-change',()=>{updateBoosterChip();if(location.hash==='#minbil'||location.hash==='#profil')route();});
premium.ready.then(()=>route());
account.subscribe(s=>{const el=document.querySelector('.account-panel'),head=document.querySelector('.profile .screen-head');if(el)el.outerHTML=renderAccountPanel(s);else if(head)head.insertAdjacentHTML('afterend',renderAccountPanel(s));else return;/* the profile may have been drawn before login started */if(s.ui==='email'||s.ui==='finish')document.getElementById('acc-email')?.focus();});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-account-form]');if(!f)return;e.preventDefault();const email=f.elements.email.value;if(f.dataset.accountForm==='finish')account.confirmEmail(email);else account.sendEmailLink(email);});
// Firebase (about 240 kB sent, 1 MB of code) waits for the first screen and its pictures, unless this visit finishes an e-mail login.
// Svære ord under spørgsmålene: hentes efter første skærm, så de ikke gør starten langsommere.
afterFirstScreen().then(()=>import('./glossary.js')).then(m=>m.watchGlossary($('view'))).catch(()=>{});
if(/[?&](oobCode|konto)=/.test(location.search))account.init();else afterFirstScreen().then(()=>account.init());

initRiveFx();
// The logo intro, once per visit: dark screen, the Rive logo (the static mark until it runs), the name fades in.
// Any tap or key skips it; nothing shows when motion is off.
(function logoIntro(){
  if(document.body.classList.contains('no-motion')||reduceMotion.matches)return;
  try{if(sessionStorage.getItem('teoriboost.logoIntro'))return;sessionStorage.setItem('teoriboost.logoIntro','1');}catch{return;}
  const el=document.createElement('div');el.className='logo-intro';el.setAttribute('aria-hidden','true');
  el.innerHTML=`<div class="logo-intro__mark" data-rive="logo"><span class="brand-mark"><svg viewBox="0 0 64 64" focusable="false"><path d="M9.8 46.8h6.8l16-29.6h-6.8zM20.6 46.8h6.8l16-29.6h-6.8zM31.4 46.8h6.8l16-29.6h-6.8z"/></svg></span></div><b class="logo-intro__name">TeoriBoost</b>`;
  document.body.append(el);
  let gone=false;const done=()=>{if(gone)return;gone=true;el.classList.add('is-out');setTimeout(()=>el.remove(),400);};
  el.addEventListener('rive-on',()=>{el.classList.add('is-on');setTimeout(done,1900);},{once:true});
  el.addEventListener('rive-off',done,{once:true});
  setTimeout(()=>{if(!el.classList.contains('is-on'))done();},1100); // Rive not there yet: the static mark was enough
  el.addEventListener('pointerdown',done);addEventListener('keydown',done,{once:true});
})();
// "Kom i gang" on the intro: the Rive button lights up while pointed at or focused, and drives off when pressed
const ctaOf=t=>t?.closest?.('.cta-rive[data-rive-on="on"]');
for(const [type,on] of [['pointerover',true],['pointerout',false],['focusin',true],['focusout',false]])
  document.addEventListener(type,e=>{const w=ctaOf(e.target);if(w&&(on||!w.contains(e.relatedTarget)))riveSet(w,'hover',on);});
document.addEventListener('click',e=>{const w=ctaOf(e.target),a=w&&e.target.closest('[data-start-go]');if(!a)return;e.preventDefault();if(a.classList.contains('is-launch'))return;
  riveFire(w,'press');a.classList.add('is-launch');void experience.play('rev-racecar');setTimeout(()=>{location.hash=a.hash;},620);},true);

// ---- Dit hold: the team race on the home road, the ranking on #hold, and the boost on Boosters (team.js) ----
// On a development host, ?race=demo drives a made-up team so the race can be seen without an account.
var RACE_DEMO=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)&&new URLSearchParams(location.search).get('race')==='demo';
var team=createTeam({db:RACE_DEMO?raceDemo():()=>account.firestore()});
var raceDispose=null;
function myStreak(){return Number(journeyViewModel('').daily?.currentStreak)||0;}
/** Today's ranking with your own row as it is right now on this device (the server copy can be a few seconds behind). */
function raceRanked(){const v=team?.view();if(!v?.team||!v.uid)return [];const own=v.racers.find(r=>r.uid===v.uid);const name=savedName()||own?.name||'Dig';
  const mine={...own,uid:v.uid,name,day:dayOf(),correct:correctToday(state),streak:myStreak(),car:JSON.stringify(publicCar(loadGarage())),at:own?.at||Date.now()};
  const rk=rank([...v.racers.filter(r=>r.uid!==v.uid),mine]);const me=rk.find(r=>r.uid===v.uid);if(me)me.boostPct=boostOf(rk,v.uid).pct;return rk;}
function boostOf(rk,uid){const me=rk.find(r=>r.uid===uid);return boostFor({place:me?.place||99,racers:me?rk.length:0,correct:me?.correct||0,garage:loadGarage()});}
function myBoost(){const v=team?.view();return boostOf(raceRanked(),v?.uid);}
/** The boost right now: worked out from the race when it is loaded, else what it was last time today. */
function currentBoost(){const v=team?.view();if(v?.status==='in'){const b=myBoost();team.rememberBoost(b.pct);return b.pct;}return v?.status==='out'||v?.status==='signedout'?0:savedBoost();}
/** The garage with everything earned counted in, the team boost included. */
function garageNow(){const g0=withReferralEarnings(loadGarage(),carProgress());const g=withBoost(g0,g0.earnedSeen,currentBoost());saveGarage(g);return g;}
function publishMe(){const v=team?.view();if(!v?.team)return;void team.publish({name:savedName(),correct:correctToday(state),streak:myStreak(),garage:loadGarage(),boost:myBoost().pct});}
function mountMyCarRoad(slot){
  if(!slot)return;
  raceDispose?.dispose();raceDispose=null;dayNightDispose?.();dayNightDispose=null;
  for(const el of slot.querySelectorAll('.road-loop,.race-cta,.team-bar'))el.remove();
  /* 24 Nov 2026: on a team, Min bil shows the team race itself (everyone's car, names, your place) and a bar with the team and its code */
  const v=team?.view(),rk=raceRanked();
  if(v?.team&&rk.length){const me=rk.find(r=>r.uid===v.uid);
    slot.insertAdjacentHTML('beforeend',renderRace({ranked:rk,me:v.uid,team:v.team,max:innerWidth<700?4:6,href:'#hold'})
      +`<div class="team-bar"><a class="team-bar-main" href="#hold"><small>Dit hold</small><strong>${escText(v.team.name)}</strong><span>Nr. <b>${me?.place||'-'}</b> af <b>${rk.length}</b>${me?.boostPct?` · +${me.boostPct} % Boosters`:''}</span></a><button type="button" class="team-bar-invite" data-team="share" data-code="${escText(v.team.code)}" data-name="${escText(v.team.name)}">Inviter</button></div>`);
    dayNightDispose=mountDayNight(slot.querySelector('.road-loop'));playRace(slot.querySelector('.road-loop'));return;}
  slot.insertAdjacentHTML('beforeend',renderRoadLoop(garageNow(),carProgress(),{asStatic:true,tryOn:myCarTry})+'<a class="race-cta race-cta--card" href="#hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/></svg><span><strong>Kør om kap med dit hold</strong><small>Start et hold, eller brug en kode fra en ven</small></span></a>');
  dayNightDispose=mountDayNight(slot.querySelector('.road-loop'));}
const escText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 24 Nov 2026: an invite link puts you straight on the team. Signed in: join at once (a username is made if you have none, you can change it);
   signed out: the code waits in this tab and the join happens right after the login. Tried once per code per tab. */
function maybeAutoJoin(){const code=pendingTeamCode(),v=team?.view();if(!code||!v||v.status!=='out'||v.team)return;
  try{if(sessionStorage.getItem('teoriboost.team.tried')===code)return;sessionStorage.setItem('teoriboost.team.tried',code);}catch{}
  if(!savedName())team.setName('Kører '+String(v.uid||'').replace(/[^0-9]/g,'').slice(-4).padStart(4,String(Math.floor(Math.random()*9000)+1000)));
  void team.join(code).then(()=>{const t=team.view().team;if(t){toast('Du er med på '+t.name+'. Du kan skifte dit brugernavn under holdet.');try{sessionStorage.removeItem('teoriboost.team.code');}catch{}if(!location.hash.startsWith('#hold'))location.hash='hold';}});}
function playRace(el){const v=team.view(),rk=raceRanked();
  raceDispose=mountRace(el,{prev:team.lastOrder(),me:v.uid,motion:state.settings.motion&&!reduceMotion.matches,onOvertake:list=>{if(list.some(o=>o.uid===v.uid))void experience.play('rev-'+(loadGarage().active||'scooter'));}});
  team.rememberOrder(Object.fromEntries(rk.map(r=>[r.uid,r.place])));}
function teamView(){const v=team?.view()||{status:'idle'};const rk=raceRanked();return renderTeamPage({view:v,account:RACE_DEMO?{state:'user'}:account?.status(),me:v.uid,ranked:rk,boost:v.team?boostOf(rk,v.uid):null,name:savedName(),garage:loadGarage(),pendingCode:pendingTeamCode()});}
/* 24. nov. 2026: koden fra et delt link (#hold:KODE) gemmes i fanen, også gennem et login, indtil eleven er kommet på holdet */
function pendingTeamCode(){const m=/^#hold:([A-Za-z0-9]{6})$/.exec(location.hash);try{if(m)sessionStorage.setItem('teoriboost.team.code',m[1].toUpperCase());if(team?.view().team){sessionStorage.removeItem('teoriboost.team.code');return '';}return sessionStorage.getItem('teoriboost.team.code')||'';}catch{return m?m[1].toUpperCase():'';}}
function mountTeamRace(){const host=document.getElementById('team-race'),v=team?.view(),rk=raceRanked();if(!host||!v?.team||!rk.length)return;
  raceDispose?.dispose();host.innerHTML=renderRace({ranked:rk,me:v.uid,team:v.team,max:innerWidth<700?4:7,href:'#hold'}).replace('<a class="road-loop is-race" href="#hold"','<div class="road-loop is-race is-big" role="img"').replace(/<\/a>$/,'</div>');playRace(host.firstElementChild);}
/** Something changed in the team: redraw where it shows. */
function teamChanged(){maybeAutoJoin();const r=location.hash.slice(1).split(':')[0]||'home';
  if(r==='hold'){const html=teamView();if(html===lastTeamHtml&&$('view').querySelector('.team'))return publishMe();lastTeamHtml=html;const y=scrollY,focus=document.activeElement?.id;$('view').innerHTML=html+footer();mountTeamRace();scrollTo(0,y);if(focus)document.getElementById(focus)?.focus();}
  else if(r==='minbil'){const slot=document.querySelector('#road-slot');if(slot)mountMyCarRoad(slot);}
  publishMe();updateBoosterChip();}
var teamSig='',lastTeamHtml='';
team.subscribe(v=>{const sig=JSON.stringify([v.status,v.error,v.confirm,v.team?.code,v.team?.members?.length,v.racers.map(r=>[r.uid,r.name,r.day,r.correct,r.streak,r.car])]);if(sig===teamSig)return;teamSig=sig;teamChanged();});
var teamAccount='';
account.subscribe(s=>{if(RACE_DEMO||s.state===teamAccount)return;const was=teamAccount;teamAccount=s.state;if(s.state==='user'||was==='user'||s.state==='anon'||s.state==='local')void team.load();});
if(RACE_DEMO)void team.load();
setInterval(publishMe,15000);
window.addEventListener('hashchange',publishMe);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')publishMe();});
document.addEventListener('click',e=>{const b=e.target.closest('[data-team]');if(!b)return;const a=b.dataset.team;
  if(a==='leave')team.setConfirm(true);else if(a==='cancel')team.setConfirm(false);else if(a==='leave-yes'){void team.leave().then(()=>{team.rememberBoost(0);});}
  else if(a==='share'){const text=`Kør om kap med mig på TeoriBoost: hold ${b.dataset.name}, kode ${b.dataset.code}`;const url=location.origin+location.pathname+'#hold:'+b.dataset.code;
    if(navigator.share)navigator.share({title:'TeoriBoost-hold',text,url}).catch(()=>{});else navigator.clipboard?.writeText(`${text} ${url}`).then(()=>toast('Koden er kopieret.'),()=>toast('Koden er '+b.dataset.code));}});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-team-form]');if(!f)return;e.preventDefault();const kind=f.dataset.teamForm;
  if(kind==='name'){const n=team.setName(f.elements.name.value);if(!n){toast('Brug 2 til 16 bogstaver eller tal.');return;}toast('Dit brugernavn er gemt.');teamChanged();}
  else{if(f.elements.name){if(!team.setName(f.elements.name.value)){toast('Brug 2 til 16 bogstaver eller tal i dit brugernavn.');f.elements.name.focus();return;}}
    if(kind==='join')void team.join(f.elements.code.value);else if(kind==='create')void team.create(f.elements.team.value,f.elements.kind.value);}});
/** The made-up team for ?race=demo on a development host: four others, one of them on fire. */
function raceDemo(){const me='demo-me',day=dayOf(),car=(base,eq={},style={})=>JSON.stringify({base,equipped:eq,style});
  const seed={'teams/K7M2QX':{name:'Hold 3, Aarhus Køreskole',kind:'skole',owner:'a',members:['a','b','c','d',me]},
    'teams/K7M2QX/racers/a':{name:'Sofie_K',day,correct:9,streak:12,car:car('racecar'),updatedAt:{toMillis:()=>1}},
    'teams/K7M2QX/racers/b':{name:'Mads',day,correct:6,streak:2,car:car('bigcar'),updatedAt:{toMillis:()=>2}},
    'teams/K7M2QX/racers/c':{name:'Lærke.B',day,correct:4,streak:8,car:car('smallcar'),updatedAt:{toMillis:()=>3}},
    'teams/K7M2QX/racers/d':{name:'Oliver',day,correct:1,streak:0,car:car('scooter'),updatedAt:{toMillis:()=>4}}};
  try{if(!localStorage.getItem('teoriboost.team.name'))localStorage.setItem('teoriboost.team.name','Kenneth');}catch{}
  const mem=memoryFirestore(me,seed);return async()=>mem;}

// REFERRAL HOOK: no persistent client flag can issue server referral credits.
function withReferralEarnings(garage,progress){const value=withEarnings(garage,progress);return premium?.referralGarage(value)||value;}

window.__tourGate=r=>({login:!!loginGate?.blocks(r,''),premium:!!premium?.client?.view?.().premium,uid:premium?.client?.view?.().uid||'',config:premium?.config?.()||null});/* TOUR HOOK: read-only, lets tour.js see which tabs are behind login or payment so it never opens them. */
setTimeout(()=>import('./tour.js').then(m=>m.maybeStartTour()).catch(()=>{}),1200);

import('./texture.js').then(m=>m.initTexture()).catch(()=>{});

import('./strip.js').then(m=>m.initStrips()).catch(()=>{});
