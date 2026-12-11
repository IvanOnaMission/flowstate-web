import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { playbookAuditHref } from "@/content/playbook";
import { site } from "@/lib/site";
import { actions, contents, controls, nextLevel, priorities, type ActionIcon } from "./content";
import PrintButton from "./PrintButton";
import SelfCheck from "./SelfCheck";
import styles from "./cyber.module.css";

const title = "Keeping Your Business Safe Online";
const description =
  "The plain-English cybersecurity checklist for NZ trade businesses — built around what actually costs businesses money, not IT jargon.";

const path = "/playbook/cybersecurity/";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

const mailHref = `mailto:${site.email}?subject=${encodeURIComponent("Cybersecurity checklist")}`;

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className={`${styles.page} cyberRoot`}>
        <p className={styles.printOnly}>
          {site.name}. {title}.
          <br />
          {site.url}
          {path}
          <br />
          Book a free 30-minute audit: {playbookAuditHref}
          <br />
          Email: {site.email}
        </p>

        <header className={styles.hero}>
          <div className={`shell ${styles.heroGrid}`}>
            <div>
              <p className={`${styles.tocLabel} eyebrow`}>Cybersecurity checklist</p>
              <h1 className="h-hero mt-4 text-ink">{title}</h1>
              <p className={styles.lede}>{description}</p>
              <PrintButton />
            </div>
            <nav className={`${styles.toc} ${styles.card}`} aria-label="On this page">
              <p className={`${styles.tocLabel} eyebrow`}>On this page</p>
              <ol className={styles.tocList}>
                {contents.map((item, index) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      <span className={styles.tocNum}>{String(index + 1).padStart(2, "0")}</span>
                      {item.label}
                      <Chevron />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </header>

        <section className={`${styles.section} ${styles.band}`} id="checks" aria-labelledby="checks-title">
          <div className="shell">
            <div className={styles.sectionHead}>
              <h2 id="checks-title" className="h-sec text-ink">
                Seven quick checks
              </h2>
              <p className={styles.lede}>
                Tick each one that is already true. The number is how many gaps are still open.
              </p>
            </div>
            <div role="group" aria-labelledby="checks-title">
              <SelfCheck />
            </div>
          </div>
        </section>

        <section className={styles.section} id="ladder" aria-labelledby="ladder-title">
          <div className="shell">
            <div className={styles.sectionHead}>
              <h2 id="ladder-title" className="h-sec text-ink">
                What to fix first
              </h2>
              <p className={styles.lede}>
                Rank the work by what hurts a trades business. Finish priority 1 before you spend a Saturday on the router.
              </p>
            </div>
            <ol className={styles.flow}>
              {priorities.map((item, index) => (
                <li key={item.n} className={styles.flowItem}>
                  {index > 0 ? <Arrow /> : null}
                  <article className={`${styles.priority} ${styles.card}`} data-rank={item.n}>
                    <p className={styles.badge} data-rank={item.n} aria-hidden="true">
                      {item.n}
                    </p>
                    <h3>
                      <span className={styles.rankLabel}>Priority {item.n}</span>
                      {item.title}
                    </h3>
                    <p>{item.body}</p>
                    <a className={styles.more} href={item.href}>
                      {item.link}
                    </a>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} id="actions" aria-labelledby="actions-title">
          <div className="shell">
            <div className={styles.sectionHead}>
              <h2 id="actions-title" className="h-sec text-ink">
                What to do
              </h2>
              <p className={styles.lede}>
                Six jobs, in plain English. The first two match the top of the ladder. The rest is the hardening.
              </p>
            </div>
            <ul className={styles.actionGrid}>
              {actions.map((action, index) => (
                <li key={action.id}>
                  <article id={action.id} className={`${styles.action} ${styles.card}`}>
                    <div className={styles.actionTop}>
                      <span className={styles.iconWrap}>
                        <Icon name={action.icon} />
                      </span>
                      <span className={styles.actionIndex} aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3>{action.title}</h3>
                    <ul className={styles.points}>
                      {action.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {action.tie ? (
                      <p className={styles.tie}>
                        {action.tie.before}
                        <Link className={styles.textLink} href={action.tie.href}>
                          {action.tie.label}
                        </Link>
                        {action.tie.after}
                      </p>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} id="controls" aria-labelledby="controls-title">
          <div className="shell">
            <div className={styles.sectionHead}>
              <h2 id="controls-title" className="h-sec text-ink">
                New Zealand&apos;s 10 critical controls
              </h2>
              <p className={styles.lede}>
                The National Cyber Security Centre publishes ten controls for organisations. Here they are in plain English, for a trade business.
              </p>
            </div>
            <ol className={styles.controls}>
              {controls.map((control, index) => (
                <li key={control.title} className={styles.control}>
                  <span className={styles.controlNum} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{control.title}</h3>
                  <p>{control.body}</p>
                </li>
              ))}
            </ol>
            <p className={styles.source}>
              Plain-English names for the ten critical controls published by New Zealand&apos;s{" "}
              <a className={styles.textLink} href="https://www.ncsc.govt.nz/protect-your-organisation/summary/">
                National Cyber Security Centre
              </a>
              . Two-factor authentication here is their multi-factor authentication control. The official wording is on their site.
            </p>
          </div>
        </section>

        <section className={styles.section} id="next" aria-labelledby="next-title">
          <div className="shell">
            <div className={styles.next}>
              <p className={styles.nextKicker}>After the basics</p>
              <h2 id="next-title" className="h-sec">
                The next level up
              </h2>
              <p className={styles.nextLede}>
                Once the list above is in place, these four are the step past the basics.
              </p>
              <ol className={styles.nextGrid}>
                {nextLevel.map((item, index) => (
                  <li key={item.title} className={styles.nextTile}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={styles.cta} id="book" aria-labelledby="book-title">
          <div className={`shell ${styles.ctaInner}`}>
            <h2 id="book-title" className="h-sec text-ink">
              Talk through the gaps
            </h2>
            <p className={styles.lede}>Walk this checklist with Flow State. About 30 minutes.</p>
            <div className={styles.ctaRow}>
              <a className={`${styles.primary} press`} href={playbookAuditHref} target="_blank" rel="noopener noreferrer">
                Book a free 30-minute audit
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a className={`${styles.secondary} press`} href={mailHref}>
                Send me an email
              </a>
            </div>
            <p className={styles.fine}>
              General guidance for New Zealand trade businesses. Not a guarantee, and not a verdict on your own systems.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Icon({ name }: { name: ActionIcon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
      {name === "email" ? (
        <>
          <rect x="3.5" y="6" width="17" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </>
      ) : null}
      {name === "backup" ? (
        <>
          <path d="M12 4.5 19.5 8 12 11.5 4.5 8 12 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4.5 12 12 15.5 19.5 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4.5 16 12 19.5 19.5 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </>
      ) : null}
      {name === "lock" ? (
        <>
          <rect x="6" y="10.5" width="12" height="8.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 10.5V8.2a3.5 3.5 0 0 1 7 0v2.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </>
      ) : null}
      {name === "router" ? (
        <>
          <rect x="3" y="13.5" width="18" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 13.5V8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8.2 8.2a5.2 5.2 0 0 1 7.6 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 16.5h.01M12 16.5h.01" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : null}
      {name === "people" ? (
        <>
          <circle cx="9" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="9" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.6 18.2c.6-2.5 2.4-3.7 4.4-3.7s3.8 1.2 4.4 3.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.2 18.2c.35-1.7 1.5-2.6 3-2.6 1.4 0 2.4.8 2.9 2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : null}
      {name === "spark" ? (
        <path d="M12 3.2 13.5 9.1 19.4 10.5 13.5 11.9 12 17.8 10.5 11.9 4.6 10.5 10.5 9.1 12 3.2Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      ) : null}
    </svg>
  );
}
