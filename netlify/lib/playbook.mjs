// The /playbook-free/ page gives away the Building Your Best Employee Playbook.
// Two Netlify forms, same shape as /live/:
//   "playbook-free"          name, email, phone + ad tracking. This is the lead (Meta Lead fires on it).
//   "playbook-free-answers"  the eight quiz answers, posted when they finish or leave, matched on email.
// The answers are saved as a CRM note and, while the Telegram alert is still on hold,
// folded into that alert so Ivan gets one message.
//
// Kit: these signups are tagged with KIT_TAG_WORKBOOK_LEAD only. That tag starts the
// workbook email in Kit. They are not given the shared makeover lead tag.
import {clean} from './messages.mjs';

// Role, trade and investment strings match src/app/playbook-free/questions.ts.
export const INVEST_2K_5K = '$2,000 – $5,000';
export const PRICE_TALK_FLAG = 'Handle price expectations early on the call';

export const OFFER = 'Best Employee Playbook';
export const FORM = 'playbook-free';
export const ANSWERS_FORM = 'playbook-free-answers';
export const SOURCE = 'Playbook page';
export const EXTRA = 'Asked for the free Building Your Best Employee Playbook';
export const HEADLINE = 'New playbook lead (not booked yet)';

// The Kit tag that delivers the workbook. Empty when the env var is not set, so the
// caller must not fall back to the makeover tag.
export function workbookTag() {
  const id = process.env.KIT_TAG_WORKBOOK_LEAD;
  if (id) return id;
  console.warn('KIT_TAG_WORKBOOK_LEAD is not set; playbook signup was not tagged');
  return '';
}

export const QUIZ_FIELDS = [
  ['trade', 'Trade'],
  ['admin_staff', 'Admin staff'],
  ['turnover', 'Yearly turnover'],
  ['role', 'Role'],
  ['time_sink', 'Biggest admin time'],
  ['growth', 'Where they are at'],
  ['priority', 'Admin priority'],
  ['invest', 'Investment'],
  ['fit', 'Fit'],
];

export function needsPriceTalk(invest) {
  return clean(invest) === INVEST_2K_5K;
}

export function playbookAnswers(data = {}) {
  const answers = [];
  for (const [key, question] of QUIZ_FIELDS) {
    const answer = clean(data[key]);
    if (answer) answers.push({question, answer});
  }
  // $2,000 – $5,000 still qualifies, but Ivan needs to set price expectations on the call.
  if (needsPriceTalk(data.invest) || clean(data.price_flag) === PRICE_TALK_FLAG) {
    answers.push({question: 'Price expectations', answer: PRICE_TALK_FLAG});
  }
  return answers;
}

// Meta QualifiedLead. Same rule as isMetaQualified in src/app/playbook-free/qualify.ts.
// Owner is "Owner or director". 3+ is the admin_staff grid: 3 to 20, or 20+.
// The event id is minted in the browser and must match the pixel, so a missing
// or odd id means no server event rather than a new one that would not dedupe.
const QUALIFIED_EVENT_ID = /^qualified-[A-Za-z0-9-]{8,80}$/;

export function officeStaffAtLeast3(value) {
  const text = clean(value);
  if (text === '20+') return true;
  if (!/^\d{1,2}$/.test(text)) return false;
  const n = Number(text);
  return n >= 3 && n <= 20;
}

export function isMetaQualifiedLead(data = {}) {
  return clean(data.role) === 'Owner or director' && officeStaffAtLeast3(data.admin_staff);
}

export function qualifiedEventId(data = {}) {
  const id = clean(data.qualified_event_id);
  if (!isMetaQualifiedLead(data) || !QUALIFIED_EVENT_ID.test(id)) return '';
  return id;
}

// Owners and partners map like the essentials quiz. Manager and Other stay "other".
// Blank until they've said a role, so the signup itself doesn't set a type.
export function playbookCustomerType(data = {}) {
  const role = clean(data.role);
  if (!role) return undefined;
  if (role === 'Owner or director' || role === 'Business partner') {
    return clean(data.trade) === 'Electrical' ? 'electrical_owner' : 'other_trade_owner';
  }
  return 'other';
}
