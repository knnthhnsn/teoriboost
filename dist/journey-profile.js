import { emptyJourney, restoreJourney, mergeJourney, setDailyGoal } from './journey-core.js';
import {restoreTurnProfile,mergeTurnProfile} from './turn-learning.js';

const validTime = value => Number.isFinite(value) && value >= 0 && value <= 8640000000000000;
const response = value => Array.from({length:4}, (_, i) => typeof value?.[i] === 'boolean' ? value[i] : null);

export function chooseDailyGoal(profile, goal, at = Date.now()) {
  return {...profile,journey:setDailyGoal(profile?.journey,goal),journeyGoalAt:validTime(at)&&at>0?at:Date.now()};
}

// Reparer onboarding-valg, der blev gemt, før mål fik deres eget synkroniseringstidspunkt.
export function reconcileIntroGoal(profile, intro = {}, now = Date.now()) {
  const goal=Number(intro.goal ?? (intro.done?2:NaN));
  if(![1,2,3].includes(goal))return profile;
  const introAt=validTime(intro.goalAt)&&intro.goalAt>0?intro.goalAt:0;
  if(profile?.journeyGoalAt && (!introAt || profile.journeyGoalAt>=introAt))return profile;
  return chooseDailyGoal(profile,goal,introAt||now);
}

// Indholdsbevidst genafspilning hører hjemme i afspilleren; denne grænse begrænser kun de gemte data.
export function restoreJourneySessions(raw) {
  const sessions = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return sessions;
  for (const [id, value] of Object.entries(raw).slice(0,70)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 80 || !value?.session || typeof value.session !== 'object' || !validTime(value.updatedAt)) continue;
    try {
      const json = JSON.stringify(value.session);
      if (json.length > 200000 || !Array.isArray(value.session.events) || value.session.events.length > 200) continue;
      const session = JSON.parse(json);
      if (session.sectionId !== id || !validTime(session.startedAt) || typeof session.sessionId !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{2,119}$/.test(session.sessionId)) continue;
      const original = value.ui;
      const ui = {
        answers:response(original?.answers),
        statementIndex:Number.isInteger(original?.statementIndex) && original.statementIndex >= 0 && original.statementIndex <= 3 ? original.statementIndex : null,
        writingStage:['transfer','recall'].includes(original?.writingStage) ? original.writingStage : null,
        audioCards:original?.audioCards === true,
        transferDraft:typeof original?.transferDraft === 'string' ? original.transferDraft.slice(0,5000) : '',
        recallDraft:typeof original?.recallDraft === 'string' ? original.recallDraft.slice(0,5000) : '',
        feedback:null
      };
      const f=original?.feedback;
      if (f && ['apply','checkpoint'].includes(f.stage) && typeof f.correct === 'boolean' && typeof f.questionId === 'string') {
        ui.feedback={questionId:f.questionId,order:Array.isArray(f.order) && f.order.length === 4 ? f.order.slice(0,4) : null,answers:response(f.answers),correct:f.correct,stage:f.stage};
      }
      sessions[id]={session,ui,updatedAt:value.updatedAt};
    } catch { /* Kun den ugyldige, midlertidige session fjernes. */ }
  }
  return sessions;
}

export function restoreJourneyProfile(raw) {
  return {
    journey:restoreJourney(raw?.journey || emptyJourney()),
    turnLab:restoreTurnProfile(raw?.turnLab),
    journeyGoalAt:validTime(raw?.journeyGoalAt) ? raw.journeyGoalAt : 0,
    journeySessions:restoreJourneySessions(raw?.journeySessions)
  };
}

export function mergeJourneyProfile(remote, local) {
  const a=restoreJourneyProfile(remote), b=restoreJourneyProfile(local);
  const newestGoal=a.journeyGoalAt > b.journeyGoalAt ? a : b;
  let journey=mergeJourney(a.journey,b.journey);
  if (newestGoal.journeyGoalAt) journey=setDailyGoal(journey,newestGoal.journey.dailyGoal);
  const journeySessions={...a.journeySessions};
  for (const [id,value] of Object.entries(b.journeySessions)) {
    const old=journeySessions[id];
    const same=old?.session.sessionId === value.session.sessionId;
    const newer=same ? value.session.events.length > old.session.events.length || (value.session.events.length === old.session.events.length && value.updatedAt >= old.updatedAt) : !old || value.session.startedAt > old.session.startedAt || (value.session.startedAt === old.session.startedAt && value.session.sessionId > old.session.sessionId);
    if (newer) journeySessions[id]=value;
  }
  return {journey,journeyGoalAt:newestGoal.journeyGoalAt,journeySessions,turnLab:mergeTurnProfile(a.turnLab,b.turnLab)};
}

// Et senere ikke-svar er ingen modbevisning af et tidligere vist svar.
export function mergeAssessmentRecords(remote = {}, local = {}) {
  const records={...remote,...local};
  const union=(a,b)=>[...new Set([...(Array.isArray(a)?a:[]),...(Array.isArray(b)?b:[])])];
  for(const id of new Set([...Object.keys(remote),...Object.keys(local)])){
    const a=remote[id], b=local[id];
    if(!a || !b)continue;
    const next=(a.last||0)>(b.last||0)?a:b, prior=next===a?b:a;
    const combined={...next,attempts:Math.max(a.attempts||0,b.attempts||0),assessments:Math.max(a.assessments||0,b.assessments||0),correct:Math.max(a.correct||0,b.correct||0),days:union(a.days,b.days),questions:union(a.questions,b.questions)};
    if(next.lastAssessment!=='complete'){
      combined.streak=Math.max(prior.streak||0,next.streak||0);
      combined.lastCorrect=prior.lastCorrect===true || next.lastCorrect===true;
      combined.due=Math.min(prior.due,next.due);
    }
    records[id]=combined;
  }
  return records;
}
