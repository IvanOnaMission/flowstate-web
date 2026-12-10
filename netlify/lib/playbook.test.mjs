import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EXTRA, HEADLINE, OFFER, playbookAnswers, playbookCustomerType, workbookTag} from './playbook.mjs';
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
  assert.equal(await updateHeldLead({email: 'jane@example.com'}, {quiz: [{question: 'Role', answer: 'Owner or director'}, {question: 'Fit', answer: 'Qualified for the audit'}]}, s), true);
  const held = s.m.get('jane@example.com');
  assert.equal(held.heldAt, heldAt);
  const text = formLeadMessage(held);
  assert.match(text, /^New playbook lead/);
  assert.match(text, /Building Your Best Employee Playbook/);
  assert.match(text, /QUIZ\nRole: Owner or director\nFit: Qualified for the audit/);
  assert.equal(await updateHeldLead({email: 'nobody@example.com'}, {quiz: []}, s), false);
});
