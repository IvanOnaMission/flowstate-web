// The /playbook-free/ page gives away the Building Your Best Employee Playbook.
// Two Netlify forms, same shape as /live/:
//   "playbook-free"          name, email, phone + ad tracking. This is the lead (Meta Lead fires on it).
//   "playbook-free-answers"  the eight quiz answers, posted when they finish or leave, matched on email.
// The answers are saved as a CRM note and, while the Telegram alert is still on hold,
// folded into that alert so Ivan gets one message.
//
// TODO(playbook email): nothing in this repo sends the workbook. /live/ and /pack/ each
// start a Kit sequence (a real sequence id). There is no sequence or tag for this playbook.
// Do not invent one. When a sequence exists, subscribe these signups to it from
// submission-created.mjs (sequenceIds) and delete this note.
// The shared lead tag (KIT_TAG_MAKEOVER_LEAD) still applies, the same as /essentials/, /live/ and /pack/.
// Role and trade strings match src/app/playbook-free/questions.ts.
import {clean} from './messages.mjs';

export const OFFER = 'Best Employee Playbook';
export const FORM = 'playbook-free';
export const ANSWERS_FORM = 'playbook-free-answers';
export const SOURCE = 'Playbook page';
export const EXTRA = 'Asked for the free Building Your Best Employee Playbook';
export const HEADLINE = 'New playbook lead (not booked yet)';

export const QUIZ_FIELDS = [
  ['trade', 'Trade'],
  ['admin_staff', 'Admin staff'],
  ['turnover', 'Yearly turnover'],
  ['role', 'Role'],
  ['time_sink', 'Biggest admin time'],
  ['growth', 'Where they are at'],
  ['priority', 'Admin priority'],
  ['invest', 'Ready to invest'],
  ['fit', 'Fit'],
];

export function playbookAnswers(data = {}) {
  const answers = [];
  for (const [key, question] of QUIZ_FIELDS) {
    const answer = clean(data[key]);
    if (answer) answers.push({question, answer});
  }
  return answers;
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
