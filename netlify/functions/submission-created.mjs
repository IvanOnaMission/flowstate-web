// Handles every AI Makeover and Quote Machine form submission. Netlify runs this automatically for
// each verified Netlify Forms submission (event-triggered function: the filename is
// the event name, and Netlify signs the call, so it can't be triggered from outside).
// The business quiz is saved as preparation notes; it never creates another lead
// or sends another booking notification. The site contact form only gets a CRM row. Other forms are ignored.
//
// The lead goes to Kit and the Notion CRM straight away, but the Telegram alert is
// held for LEAD_ALERT_DELAY_SECONDS (default 120) so they can pick a Calendly time
// first. If they book inside that window, lead-alert.mjs cancels the hold and Ivan
// only gets the "New call booked" message. pending-lead-alerts.mjs sends the rest.
// If the holding list is unavailable the alert goes out immediately instead.
// Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (plus the Kit and Notion keys in ../lib/crm.mjs)
import {addToKit, crmLead, crmQuiz, safely} from '../lib/crm.mjs';
import {quizAnswers, quizContact, verifiedQuizBooking} from '../lib/booking-quiz.mjs';
import {aboutLead} from '../lib/about.mjs';
import {clean, formLeadMessage} from '../lib/messages.mjs';
// Only a well-formed address goes on to Kit, the CRM lookup and the holding list.
const cleanEmail = value => {
  const email = clean(value);
  return email.length <= 200 && /^[^\s@"\\]+@[^\s@"\\]+\.[^\s@"\\]+$/.test(email) ? email : '';
};
import {holdLead, updateHeldLead} from '../lib/pending.mjs';
import {OFFER as QUOTE_MACHINE, sourceLine} from '../lib/quote-machine.mjs';
import {sendAlert, sendContact} from '../lib/telegram.mjs';
import {recordFormLead} from '../lib/ads-tracking.mjs';
import {trackingDatabase} from '../lib/tracking-server.mjs';
import {acceptedMatch, sendCrmEvent, sendQualifiedLead} from '../lib/meta-capi.mjs';
import {FORM as ESSENTIALS_FORM, OFFER as ESSENTIALS, essentialsAnswers, essentialsCustomerType} from '../lib/essentials-quiz.mjs';
import {ANSWERS_FORM as LIVE_ANSWERS_FORM, EXTRA as LIVE_EXTRA, HEADLINE as LIVE_HEADLINE, FORM as LIVE_FORM, OFFER as LIVE, SOURCE as LIVE_SOURCE,
  liveAnswers, liveCustomerType, sessionTag, welcomeSequence} from '../lib/live-session.mjs';
import {ANSWERS_FORM as PACK_ANSWERS_FORM, EXTRA as PACK_EXTRA, HEADLINE as PACK_HEADLINE, FORM as PACK_FORM, OFFER as PACK, SOURCE as PACK_SOURCE,
  packAnswers, packCustomerType, waitlistTag, welcomeSequence as packWelcomeSequence} from '../lib/pack-waitlist.mjs';
import {ANSWERS_FORM as PLAYBOOK_ANSWERS_FORM, EXTRA as PLAYBOOK_EXTRA, HEADLINE as PLAYBOOK_HEADLINE, FORM as PLAYBOOK_FORM, OFFER as PLAYBOOK, SOURCE as PLAYBOOK_SOURCE,
  playbookAnswers, playbookCustomerType, qualifiedEventId, workbookTag} from '../lib/playbook.mjs';
import {planUrl} from '../../public/assets/plan/model.js';
import {saveCustomPlan} from '../lib/custom-plan-store.mjs';
const FORMS = ['ai-makeover', 'quote-machine', ESSENTIALS_FORM, LIVE_FORM, PACK_FORM, PLAYBOOK_FORM];
// The questions asked after a signup on /live/, /pack/ or /playbook-free/. Never a second lead.
const ANSWER_FORMS = new Map([
  [LIVE_ANSWERS_FORM, {answers: liveAnswers, customerType: liveCustomerType, source: LIVE_SOURCE}],
  [PACK_ANSWERS_FORM, {answers: packAnswers, customerType: packCustomerType, source: PACK_SOURCE}],
  [PLAYBOOK_ANSWERS_FORM, {answers: playbookAnswers, customerType: playbookCustomerType, source: PLAYBOOK_SOURCE}],
]);

export default async (req) => {
  let payload;
  try { ({payload} = await req.json()); } catch { return new Response('bad json', {status: 400}); }
  const data = payload?.data || {};
  const formName = payload?.form_name || data['form-name'];
  if (formName === 'business-quiz') {
    try {
      const answers = quizAnswers(data);
      const contact = data.booking_invitee
        ? await verifiedQuizBooking(data.booking_invitee, process.env.CALENDLY_TOKEN || process.env.Calendly_Token)
        : quizContact(data);
      let linked = contact && await crmQuiz({...contact, answers, submissionId: payload.id});
      if (!linked && contact && !data.booking_invitee) {
        // The enquiry event may still be creating this contact when the quiz arrives.
        await crmLead({...contact, source: 'business quiz'});
        linked = await crmQuiz({...contact, answers, submissionId: payload.id});
      }
      if (!linked) console.warn('business-quiz: saved in Netlify Forms; CRM match unavailable');
      return new Response(linked ? 'quiz linked' : 'quiz saved in Netlify Forms', {status: 200});
    } catch (err) {
      console.error('business-quiz CRM sync failed:', err.message);
      return new Response('quiz saved in Netlify Forms; CRM sync failed', {status: 502});
    }
  }
  const answerPage = ANSWER_FORMS.get(formName);
  if (answerPage) {
    // The questions after a live, pack or playbook signup. Never a new lead or a second alert.
    const contact = {email: cleanEmail(data.email), name: clean(data.name), phone: clean(data.phone)};
    const answers = answerPage.answers(data);
    if (!answers.length) return new Response('no answers', {status: 200});
    // The personal plan is a page, not a second lead. A logo or Kit miss still leaves the quiz saved.
    if (formName === PLAYBOOK_ANSWERS_FORM) {
      try {
        const plan = await saveCustomPlan(data);
        if (plan?.slug) answers.push({question: 'Plan', answer: planUrl(plan.slug)});
      } catch (err) {
        console.error('custom plan:', err.message);
      }
    }
    const customerType = answerPage.customerType(data);
    const qualifiedId = formName === PLAYBOOK_ANSWERS_FORM ? qualifiedEventId(data) : '';
    let linked = false;
    await Promise.all([
      safely('signup answers alert', () => updateHeldLead(contact, {quiz: answers})),
      safely('signup answers crm', async () => {
        // Refreshes the customer type, and creates the lead if the signup is still on its way.
        if (customerType || !(linked = await crmQuiz({email: contact.email, answers, submissionId: payload.id}))) {
          await crmLead({...contact, source: answerPage.source, customerType});
          linked = await crmQuiz({email: contact.email, answers, submissionId: payload.id});
        }
      }),
      // Same event id as the pixel. Unqualified quizzes and odd ids send nothing.
      qualifiedId
        ? safely('meta qualified lead', () => sendQualifiedLead({
            eventId: qualifiedId,
            eventTime: payload.created_at,
            email: contact.email,
            phone: contact.phone,
            name: contact.name,
            fbclid: data.fbclid,
            fbc: data.fbc,
            fbp: data.fbp,
          }))
        : Promise.resolve(),
    ]);
    return new Response(linked ? 'answers linked' : 'answers saved in Netlify Forms', {status: 200});
  }
  // The site contact form: CRM row only. No Kit tag (it would start the makeover emails), no Meta
  // event and no Telegram alert: Netlify already emails Ivan and Johan, and the message stays in Netlify Forms.
  if (formName === 'contact') {
    const email = cleanEmail(data.email);
    const heard = clean(data.heard_from).slice(0, 100);
    await safely('notion contact', () => crmLead({email, name: clean(data.name), phone: clean(data.phone),
      source: `contact form${heard ? `, heard from: ${heard}` : ''}`}));
    return new Response('contact saved to CRM', {status: 200});
  }
  if (!FORMS.includes(formName)) return new Response('ignored', {status: 200});

  const quoteMachine = formName === 'quote-machine';
  // /essentials/ sends its quiz answers with the contact details in one submission.
  const essentials = formName === ESSENTIALS_FORM;
  const live = formName === LIVE_FORM;
  const pack = formName === PACK_FORM;
  const playbook = formName === PLAYBOOK_FORM;
  const customerType = essentials ? essentialsCustomerType(data) : live || pack || playbook ? undefined : data.customer_type;
  const lead = {email: cleanEmail(data.email), name: clean(data.name), phone: clean(data.phone),
    ...(quoteMachine ? {offer: QUOTE_MACHINE, source: sourceLine(data)} : {}),
    ...(essentials ? {offer: ESSENTIALS, quiz: essentialsAnswers(data)} : {}),
    ...(live ? {offer: LIVE, extra: LIVE_EXTRA, headline: LIVE_HEADLINE} : {}),
    ...(pack ? {offer: PACK, extra: PACK_EXTRA, headline: PACK_HEADLINE} : {}),
    ...(playbook ? {offer: PLAYBOOK, extra: PLAYBOOK_EXTRA, headline: PLAYBOOK_HEADLINE} : {})};
  const contact = {email: lead.email, name: lead.name, phone: lead.phone};
  const submittedAt = payload.created_at || new Date().toISOString();
  const click = acceptedMatch({fbclid: data.fbclid, fbc: data.fbc, fbp: data.fbp}, Date.parse(submittedAt) || Date.now());
  const source = quoteMachine ? 'Quote Machine page' : essentials ? 'Business Essentials quiz' : live ? LIVE_SOURCE : pack ? PACK_SOURCE : playbook ? PLAYBOOK_SOURCE : 'form';
  // Keep the existing lead tag and automations; the separate Quote Machine tag starts its booking reminder.
  // Every landing page except the playbook uses the shared lead tag. Live-session signups also get
  // KIT_TAG_LIVE_SESSION when it's set; pack signups get the pack-waitlist tag and its welcome email.
  // Playbook signups get KIT_TAG_WORKBOOK_LEAD only. If that var is missing they are not tagged.
  const kitTag = playbook ? workbookTag() : process.env.KIT_TAG_MAKEOVER_LEAD;
  const extraTags = quoteMachine ? [process.env.KIT_TAG_QUOTE_MACHINE_LEAD] : live ? [sessionTag()] : pack ? [waitlistTag()] : [];
  const sequenceIds = live ? [welcomeSequence()] : pack ? [packWelcomeSequence()] : [];
  await Promise.all([
    safely('kit lead', () => addToKit({...contact, tagId: kitTag, tagIds: extraTags, sequenceIds})),
    safely('notion lead', async () => {
      await crmLead({...contact, source, customerType, adId: data.ad_id, ...click, metaLeadId: click.meta_lead_id});
      // The quiz note needs the opportunity crmLead has just created.
      if (essentials && lead.quiz.length) await crmQuiz({email: lead.email, answers: lead.quiz, submissionId: payload.id});
    }),
    safely('marketing lead', async () => { const db=trackingDatabase(); if(db)await recordFormLead(db,{...data, customer_type: customerType, ...click}, submittedAt); }),
    safely('meta crm lead', () => sendCrmEvent({eventName: 'Lead', eventTime: submittedAt, email: lead.email, phone: lead.phone, name: lead.name, ...click, leadId: click.meta_lead_id})),
  ]);

  // Pack waitlist signups get no Telegram alert each; pack-waitlist-digest.mjs sends one count a day.
  if (pack) return new Response('saved; counted in the daily pack digest', {status: 200});

  try {
    await holdLead(lead);
    return new Response('held', {status: 200});
  } catch (err) {
    console.error('submission-created: could not hold lead, alerting now:', err.message);
  }
  try {
    await sendAlert(formLeadMessage(lead, await aboutLead(lead).catch(() => [])));
    await sendContact({...contact, label: `${lead.offer || 'AI Makeover'} lead`});
    return new Response('sent', {status: 200});
  } catch (err) {
    console.error('submission-created alert failed:', err.message);
    return new Response('alert failed', {status: 502});
  }
};
