/**
 * Who sees the "Book your free 30-minute audit" button.
 * Change this file to change the rules. The page reads it and nothing else does.
 *
 * Nurture (playbook and video only, no booking button) when ANY rule matches.
 * "I'm too stressed to think about growing" is a good lead: it is not listed.
 */
import { GROWTH_HAPPY, INVEST_NO, PRIORITY_LOOKING, ROLE_MANAGER, ROLE_OTHER, TURNOVER_UNDER } from "./questions.ts";

export const NURTURE = {
  roles: [ROLE_MANAGER, ROLE_OTHER],
  turnover: [TURNOVER_UNDER],
  invest: [INVEST_NO],
  /** Both have to be true. Either one on its own still qualifies. */
  lookingAndSettled: {
    priority: PRIORITY_LOOKING,
    growth: GROWTH_HAPPY,
  },
} as const;

type Answers = Partial<Record<"role" | "turnover" | "invest" | "priority" | "growth", string>>;

export function isNurture(answers: Answers) {
  const roles: readonly string[] = NURTURE.roles;
  const turnover: readonly string[] = NURTURE.turnover;
  const invest: readonly string[] = NURTURE.invest;
  if (answers.role && roles.includes(answers.role)) return true;
  if (answers.turnover && turnover.includes(answers.turnover)) return true;
  if (answers.invest && invest.includes(answers.invest)) return true;
  const both = NURTURE.lookingAndSettled;
  return answers.priority === both.priority && answers.growth === both.growth;
}

export function isQualified(answers: Answers) {
  return !isNurture(answers);
}

/** What Ivan sees on the lead, next to the raw answers. */
export function fitLabel(answers: Answers, complete: boolean) {
  if (!complete) return "Incomplete";
  return isQualified(answers) ? "Qualified for the audit" : "Playbook only";
}
