/**
 * Copy for /playbook/cybersecurity/.
 *
 * Straight guidance for NZ trade businesses. No prices, percentages, client
 * names, case studies, or fraud-loss figures. No staff names and no internal
 * tools. The seven questions are the brief, word for word.
 */

export const questions = [
  "Do you always ring a known phone number before paying an invoice with changed bank details?",
  "Have you actually tested restoring your backups in the last 6 months (not just assumed the cloud has them)?",
  "Is two-factor authentication (2FA) turned on for every business email, Xero/accounting, and job software login?",
  "Do you know whose phone number receives the 2FA codes on your main admin accounts (and is it yours, not an old IT supplier's)?",
  "Does your team use a password manager instead of reusing passwords or saving them in spreadsheets?",
  "Are your business accounts owned under your own company email — not a contractor's or former staff member's login?",
  "Have you set clear rules on what staff can and can't paste into AI tools?",
] as const;

export const priorities = [
  {
    n: "1",
    title: "Email & Invoice Fraud",
    body: "Stopping attackers from hijacking email or swapping bank account numbers on invoices.",
    href: "#email",
    link: "See the email steps",
  },
  {
    n: "2",
    title: "Tested Backups",
    body: "Protecting against ransomware, or losing the one computer everything runs on. The cloud is not a backup.",
    href: "#backups",
    link: "See the backup steps",
  },
  {
    n: "3",
    title: "Hardening & Regular Checks",
    body: "Locking down logins, routers, updates, and supplier access.",
    href: "#sign-in",
    link: "See the hardening steps",
  },
] as const;

export type ActionIcon = "email" | "backup" | "lock" | "router" | "people" | "spark";

export const actions: readonly {
  id: string;
  icon: ActionIcon;
  title: string;
  points: readonly string[];
  tie?: { href: string; before: string; label: string; after: string };
}[] = [
  {
    id: "email",
    icon: "email",
    title: "Email & Invoice Protection",
    points: [
      "Check the email settings that stop someone sending mail that looks like it came from your domain. Your email host can show you these.",
      "Check for hidden forwarding rules that send a copy of your mail to another address.",
      "Make one rule non-negotiable: ring a known phone number before you pay an invoice with changed bank details.",
    ],
  },
  {
    id: "backups",
    icon: "backup",
    title: "Backups You've Actually Tested",
    points: [
      "Keep encrypted backups in more than one layer, not a single folder on the computer you are backing up.",
      "Keep a copy off site, so a break-in, a fire, or a stolen ute does not take the only copy.",
      "Restore something on purpose, on a schedule. A backup you have never opened is a hope.",
      "Wipe phones and computers before they leave the business.",
    ],
  },
  {
    id: "sign-in",
    icon: "lock",
    title: "Sign-In & Passwords",
    points: [
      "Turn on two-factor authentication for every business email, Xero or other accounting login, and every job-software login.",
      "Check whose phone receives the codes on the main admin accounts. It should be the owner's, not an old IT supplier's.",
      "Use a business password manager. Stop reusing passwords, and stop keeping them in a spreadsheet.",
      "Keep a simple register of the key logins: what the system is, who owns it, and who can get in.",
    ],
  },
  {
    id: "router",
    icon: "router",
    title: "Router, Network & Updates",
    points: [
      "Lock down the office router: change the default password, and turn off remote access unless you have a real reason to leave it on.",
      "Keep the firewall on.",
      "Run updates on a schedule for computers, phones, the router, and the job software.",
      "Keep a simple list of every system connected to the business, including cameras, the workshop Wi-Fi, and the accounts nobody uses.",
    ],
  },
  {
    id: "access",
    icon: "people",
    title: "Supplier & Staff Access",
    points: [
      "The business owns its accounts, on a company email the business controls. Not a contractor's login, and not a former staff member's.",
      "Write down every supplier login: who they are, what they can open, and when that access should end.",
      "Each person gets only the access their job needs. When someone leaves, remove it the same day.",
    ],
  },
  {
    id: "ai",
    icon: "spark",
    title: "AI Safety",
    points: [
      "Use a paid business AI account with training turned off, not a personal login.",
      "Never paste passwords, bank keys, or a customer's private details into a prompt.",
      "A person checks quotes and invoices before they go out.",
      "Put the hard limits in the software's own permissions. An instruction typed to the AI is not a lock.",
    ],
    tie: {
      href: "/playbook/intro/",
      before: "Same rule as ",
      label: "the workbook",
      after: ": a person checks the work before it goes out.",
    },
  },
];

/** Plain-English names for NCSC's published ten. Official page linked from the section. */
export const controls = [
  {
    title: "Patching and updates",
    body: "Keep every phone, computer, router, and piece of job software updated.",
  },
  {
    title: "Two-factor authentication",
    body: "A second check on top of the password, for email and anything you can sign in to from the internet.",
  },
  {
    title: "Password manager",
    body: "Give the team a manager so each login is unique. Not a spreadsheet, and not one password everywhere.",
  },
  {
    title: "Logging and visibility",
    body: "Keep a record of sign-ins and important changes, so you can see what happened.",
  },
  {
    title: "Team security awareness",
    body: "People know what a fake email looks like, and they know to stop and ring before paying.",
  },
  {
    title: "Knowing what systems you have",
    body: "A living list of the hardware, software, and logins the business actually uses.",
  },
  {
    title: "Tested backups",
    body: "Copies you have restored on purpose, not a folder you hope still works.",
  },
  {
    title: "Controlling what apps can run",
    body: "Work computers only run software you trust.",
  },
  {
    title: "Least-privilege access",
    body: "Each person opens only what the job needs. Everyday work is not done from an admin login.",
  },
  {
    title: "Separating networks",
    body: "Split the network so a problem on guest Wi-Fi or a camera does not walk into the rest.",
  },
] as const;

export const nextLevel = [
  {
    title: "Phishing-resistant security keys",
    body: "A physical key for the owner and anyone with admin access. A fake login page can steal a text code. It cannot use a security key the same way.",
  },
  {
    title: "A second emergency admin account",
    body: "One extra admin login, stored somewhere safe and offline, so a locked or hijacked main account does not shut the business out.",
  },
  {
    title: "Phone confirmation on all bank changes",
    body: "Any change to bank details is confirmed by calling a number you already had. Not the number in the email, and not the number on the invoice that just arrived.",
  },
  {
    title: "One full restore drill",
    body: "Once, restore a real set of files or a whole machine. Write down how long it took and what failed.",
  },
] as const;

export const contents = [
  { href: "#checks", label: "Seven questions" },
  { href: "#ladder", label: "Priority ladder" },
  { href: "#actions", label: "The checklist" },
  { href: "#controls", label: "NCSC's 10 controls" },
  { href: "#next", label: "Next level up" },
  { href: "#book", label: "Book an audit" },
] as const;
