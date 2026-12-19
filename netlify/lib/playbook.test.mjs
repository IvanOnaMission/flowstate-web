import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EXTRA, HEADLINE, INVEST_2K_5K, OFFER, PRICE_TALK_FLAG, isMetaQualifiedLead, needsPriceTalk, playbookAnswers, playbookCustomerType, qualifiedEventId, workbookTag} from './playbook.mjs';
import {formLeadMessage} from './messages.mjs';
import {holdLead, updateHeldLead} from './pending.mjs';

const memory = () => {
  const m = new Map();
  return {
    setJSON: async (k, v) => void m.set(k, v),
    get: async k => m.get(k) ?? null,
    m,
  };
};

test('playbook answers keep the question order and skip blanks', () => {
  assert.deepEqual(playbookAnswers({role: 'Owner or director', trade: 'Plumbing', business: 'Ignored'}), [
    {question: 'Trade', answer: 'Plumbing'},
    {question: 'Role', answer: 'Owner or director'},
  ]);
  assert.deepEqual(playbookAnswers({}), []);
});

test('investment ranges flow through, and $2,000 – $5,000 flags price expectations', () => {
  assert.equal(needsPriceTalk(INVEST_2K_5K), true);
  assert.equal(needsPriceTalk('Less than $2,000'), false);
  assert.equal(needsPriceTalk('$5,000 – $10,000'), false);
  assert.deepEqual(playbookAnswers({invest: 'Less than $2,000', fit: 'Playbook only'}), [
    {question: 'Investment', answer: 'Less than $2,000'},
    {question: 'Fit', answer: 'Playbook only'},
  ]);
  assert.deepEqual(playbookAnswers({invest: INVEST_2K_5K, fit: 'Qualified for the audit'}), [
    {question: 'Investment', answer: INVEST_2K_5K},
    {question: 'Fit', answer: 'Qualified for the audit'},
    {question: 'Price expectations', answer: PRICE_TALK_FLAG},
  ]);
  for (const invest of ['$5,000 – $10,000', '$10,000 – $20,000', '$20,000+']) {
    assert.deepEqual(playbookAnswers({invest, fit: 'Qualified for the audit'}), [
      {question: 'Investment', answer: invest},
      {question: 'Fit', answer: 'Qualified for the audit'},
    ]);
  }
  assert.deepEqual(playbookAnswers({invest: 'Yes', fit: 'Qualified for the audit'}), [
    {question: 'Investment', answer: 'Yes'},
    {question: 'Fit', answer: 'Qualified for the audit'},
  ]);
});

test('QualifiedLead id is kept only for an owner with 3 or more admin staff', () => {
  const id = 'qualified-11111111-2222-4333-8444-555555555555';
  assert.equal(qualifiedEventId({role: 'Owner or director', admin_staff: '3', qualified_event_id: id}), id);
  assert.equal(qualifiedEventId({role: 'Owner or director', admin_staff: '20+', qualified_event_id: id}), id);
  assert.equal(qualifiedEventId({role: 'Owner or director', admin_staff: '2', qualified_event_id: id}), '');
  assert.equal(qualifiedEventId({role: 'Owner or director', admin_staff: "None, it's just me", qualified_event_id: id}), '');
  assert.equal(qualifiedEventId({role: 'Business partner', admin_staff: '6', qualified_event_id: id}), '');
  assert.equal(qualifiedEventId({role: 'Owner or director', admin_staff: '4', qualified_event_id: 'lead-not-this'}), '');
  assert.equal(isMetaQualifiedLead({role: 'Owner or director', admin_staff: '3'}), true);
  assert.deepEqual(playbookAnswers({role: 'Owner or director', admin_staff: '3', qualified_event_id: id}), [
    {question: 'Admin staff', answer: '3'},
    {question: 'Role', answer: 'Owner or director'},
  ]);
});

test('customer type only once a role is given', () => {
  assert.equal(playbookCustomerType({}), undefined);
  assert.equal(playbookCustomerType({role: 'Owner or director', trade: 'Electrical'}), 'electrical_owner');
  assert.equal(playbookCustomerType({role: 'Business partner', trade: 'Plumbing'}), 'other_trade_owner');
  assert.equal(playbookCustomerType({role: 'Manager', trade: 'Electrical'}), 'other');
  assert.equal(playbookCustomerType({role: 'Other'}), 'other');
});

test('the workbook tag is KIT_TAG_WORKBOOK_LEAD, and missing means no tag', () => {
  const previous = process.env.KIT_TAG_WORKBOOK_LEAD;
  const warnings = [];
  const warn = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    process.env.KIT_TAG_WORKBOOK_LEAD = 'workbook-tag';
    assert.equal(workbookTag(), 'workbook-tag');
    delete process.env.KIT_TAG_WORKBOOK_LEAD;
    assert.equal(workbookTag(), '');
    assert.match(warnings.join('\n'), /KIT_TAG_WORKBOOK_LEAD/);
  } finally {
    console.warn = warn;
    if (previous === undefined) delete process.env.KIT_TAG_WORKBOOK_LEAD;
    else process.env.KIT_TAG_WORKBOOK_LEAD = previous;
  }
});

test('the held alert picks up the quiz and shows the playbook line', async () => {
  const s = memory();
  const lead = {email: 'Jane@Example.com', name: 'Jane', phone: '021 123 4567', offer: OFFER, extra: EXTRA, headline: HEADLINE};
  await holdLead(lead, s);
  const heldAt = s.m.get('jane@example.com').heldAt;
  assert.equal(await updateHeldLead({email: 'jane@example.com'}, {quiz: playbookAnswers({role: 'Owner or director', invest: INVEST_2K_5K, fit: 'Qualified for the audit'})}, s), true);
  const held = s.m.get('jane@example.com');
  assert.equal(held.heldAt, heldAt);
  const text = formLeadMessage(held);
  assert.match(text, /^New playbook lead/);
  assert.match(text, /Building Your Best Employee Playbook/);
  assert.match(text, /QUIZ\nRole: Owner or director\nInvestment: \$2,000 – \$5,000\nFit: Qualified for the audit\nPrice expectations: Handle price expectations early on the call/);
  assert.equal(await updateHeldLead({email: 'nobody@example.com'}, {quiz: []}, s), false);
});
