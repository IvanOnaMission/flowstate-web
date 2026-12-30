/**
 * Who sees the "Book your free discovery call" button.
 * Change this file to change the rules. The page reads it and nothing else does.
 *
 * Nurture (no booking button) when ANY rule matches.
 * "Not ready to invest" also hides the VSL.
 * Other nurture answers still see the playbook and the video.
 * "I'm too stressed to think about growing" is a good lead: it is not listed.
 */
import {
  GROWTH_HAPPY,
  INVEST_2K_5K,
  INVEST_NO,
  INVEST_NOT_READY,
  INVEST_NOT_READY_5K,
  INVEST_UNDER_2K,
  PRIORITY_LOOKING,
  ROLE_MANAGER,
  ROLE_OTHER,
  ROLE_OWNER,
  TURNOVER_UNDER,
} from "./questions.ts";

export const NURTURE = {
  roles: [ROLE_MANAGER, ROLE_OTHER],
  turnover: [TURNOVER_UNDER],
  /** "No", the previous first option, and the earlier under-$5,000 labels are kept for in-flight quizzes. */
  invest: [INVEST_NOT_READY, INVEST_NOT_READY_5K, INVEST_NO, INVEST_UNDER_2K, INVEST_2K_5K],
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

/** Not ready to invest gets the playbook confirmation only: no VSL and no booking button. */
export function hidesVsl(invest: string | undefined) {
  return invest === INVEST_NOT_READY || invest === INVEST_NOT_READY_5K || invest === INVEST_UNDER_2K || invest === INVEST_2K_5K;
}

/** What Ivan sees on the lead, next to the raw answers. */
export function fitLabel(answers: Answers, complete: boolean) {
  if (!complete) return "Incomplete";
  return isQualified(answers) ? "Qualified for the audit" : "Playbook only";
}

/**
 * Meta custom event QualifiedLead. Separate from isQualified, which only
 * decides whether the discovery-call button shows.
 * Owner is the existing role "Owner or director".
 * 3+ office staff is the existing admin_staff grid: 3 to 20, or 20+.
 */
export function officeStaffAtLeast3(answer: string | undefined) {
  const text = (answer || "").trim();
  if (text === "20+") return true;
  if (!/^\d{1,2}$/.test(text)) return false;
  const n = Number(text);
  return n >= 3 && n <= 20;
}

export function isMetaQualified(answers: { role?: string; admin_staff?: string }) {
  return answers.role === ROLE_OWNER && officeStaffAtLeast3(answers.admin_staff);
}
