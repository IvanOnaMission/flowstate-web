/** Stages of a trade business by admin staff. The hub and every stage page read this list. */
export const businessSizes = [
  {
    href: "/ai-for-sole-traders/",
    name: "One-man band",
    staff: "No admin staff",
    line: "The owner does the quotes, the invoices and the inbox.",
  },
  {
    href: "/ai-for-a-first-admin-hire/",
    name: "First admin hire",
    staff: "1 admin person",
    line: "One office person holds the jobs the owner can no longer see.",
  },
  {
    href: "/ai-for-a-growing-office/",
    name: "Growing office",
    staff: "2 to 4 admin staff",
    line: "More than one admin person has to share the same records.",
  },
  {
    href: "/ai-for-five-plus-admin/",
    name: "5 or more admin staff",
    staff: "5 or more",
    line: "One shared system and one set of steps matter more than a new login.",
  },
  {
    href: "/ai-for-ten-plus-admin/",
    name: "10 or more admin staff",
    staff: "10 or more",
    line: "The whole office has to use the same way of working.",
  },
] as const;

export type BusinessSize = (typeof businessSizes)[number];
