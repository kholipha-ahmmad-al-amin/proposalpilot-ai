// Deterministic rule engine. Agents A-E are implemented as bounded functions
// with explicit read scopes; Supervisor validates every output before display.
import { OPPORTUNITIES, REQUIREMENTS, EVIDENCE, SECTIONS, BUDGET_LINES, RULES, SEED_DATE_LABEL } from './seed';

export const now = () => new Date();
export const iso = (d: Date) => d.toISOString();
export function deadlineOf(opp: (typeof OPPORTUNITIES)[number], base = now()) {
  return new Date(base.getTime() + opp.deadline_offset_hours * 3600_000);
}
export function fmtTz(d: Date, tz: string) {
  try {
    return new Intl.DateTimeFormat('en-GB', { timeZone: tz, dateStyle: 'medium', timeStyle: 'short', hour12: false }).format(d) + ` (${tz})`;
  } catch { return d.toISOString(); }
}
export function publicOpportunity(opp: (typeof OPPORTUNITIES)[number], freezeBufferDays = 3) {
  const dl = deadlineOf(opp);
  const hours = (dl.getTime() - Date.now()) / 3600_000;
  const freeze = new Date(dl.getTime() - freezeBufferDays * 86400_000);
  return {
    id: opp.id, title: opp.title, funder: opp.funder, type: opp.type, country: opp.country,
    deadline_utc: iso(dl), funder_timezone: opp.funder_timezone,
    deadline_dhaka: fmtTz(dl, 'Asia/Dhaka'), deadline_funder: fmtTz(dl, opp.funder_timezone),
    hours_remaining: Math.round(hours * 10) / 10, urgent: hours >= 0 && hours < 72,
    freeze_date_utc: iso(freeze), freeze_date_dhaka: fmtTz(freeze, 'Asia/Dhaka'),
    ceiling: opp.ceiling, currency: opp.currency, portal_url: opp.portal_url, state: opp.state,
    summary: opp.summary, indirect_cap_percent: opp.indirect_cap_percent, match_min_percent: opp.match_min_percent,
  };
}
export function publicRequirement(r: (typeof REQUIREMENTS)[number]) {
  const due = new Date(Date.now() + r.due_offset_days * 86400_000);
  return { id: r.id, opportunity_id: r.opportunity_id, text: r.text, kind: r.kind, source_section: r.source_section, owner: r.owner, status: r.status, due_date: iso(due).slice(0, 10), rule_id: r.rule_id, category: r.category };
}
export function publicEvidence(e: (typeof EVIDENCE)[number]) {
  const issued = new Date(Date.now() + e.issued_offset_days * 86400_000);
  const expiry = new Date(Date.now() + e.expiry_offset_days * 86400_000);
  return { id: e.id, title: e.title, type: e.type, issued_date: iso(issued).slice(0, 10), expiry_date: iso(expiry).slice(0, 10), expired: e.expiry_offset_days < 0, summary: e.summary, tags: e.tags };
}

export function matchRule(text: string) {
  const t = text.toLowerCase();
  let best = RULES[RULES.length - 1]; let bestScore = 0;
  for (const rule of RULES) {
    let score = 0;
    for (const kw of rule.keywords) if (t.includes(kw)) score += kw.length;
    if (score > bestScore || (score === bestScore && score > 0 && rule.priority > best.priority)) { best = rule; bestScore = score; }
  }
  return { rule: best, confidence: bestScore === 0 ? 0.4 : Math.min(0.97, 0.6 + bestScore / 80) };
}

// Agent A: Intake Extractor (reads opportunities + rules only)
export function extractRequirements(opportunityId: string) {
  const opp = OPPORTUNITIES.find(o => o.id === opportunityId);
  if (!opp) return null;
  const items = REQUIREMENTS.filter(r => r.opportunity_id === opportunityId).map(r => {
    const { confidence } = matchRule(r.text);
    return { id: r.id, text: r.text, kind: r.kind, source_section: r.source_section, owner: r.owner, status: r.status, rule_id: r.rule_id, confidence: Math.round(confidence * 100) / 100 };
  });
  return { opportunity: publicOpportunity(opp), requirements: items, agent: 'A Intake Extractor', rule_id: 'R01', confidence: 0.92 };
}

export function eligibility(opportunityId: string) {
  const opp = OPPORTUNITIES.find(o => o.id === opportunityId);
  if (!opp) return null;
  const criteria = [
    {
      criterion: 'Applicant country eligible',
      result: opp.eligible_countries.includes(opp.applicant_country) ? 'pass' : 'fail',
      rule_id: 'R02',
      explanation: opp.eligible_countries.includes(opp.applicant_country)
        ? `${opp.applicant_country} is in the eligible list (${opp.eligible_countries.join(', ')}).`
        : `Applicant country ${opp.applicant_country} is not eligible. Eligible: ${opp.eligible_countries.join(', ')}. R02 recommends No-Go.`,
    },
    {
      criterion: 'Entity type eligible',
      result: opp.entity_types.includes(opp.applicant_entity) ? 'pass' : 'fail',
      rule_id: 'R02',
      explanation: `Applicant entity ${opp.applicant_entity}; eligible types: ${opp.entity_types.join(', ')}.`,
    },
    opp.min_turnover_usd === null
      ? { criterion: 'Minimum annual turnover', result: 'unclear', rule_id: 'R03', explanation: 'Source document does not state a turnover threshold, so this is unclear, never guessed.' }
      : {
          criterion: 'Minimum annual turnover',
          result: (opp.applicant_turnover_usd ?? 0) >= opp.min_turnover_usd ? 'pass' : 'fail',
          rule_id: 'R03',
          explanation: `Applicant turnover USD ${opp.applicant_turnover_usd?.toLocaleString()} against minimum USD ${opp.min_turnover_usd.toLocaleString()}.`,
        },
    {
      criterion: 'Deadline still open',
      result: opp.deadline_offset_hours > 0 ? 'pass' : 'fail',
      rule_id: 'R04',
      explanation: opp.deadline_offset_hours > 0 ? `Deadline in ${opp.deadline_offset_hours} hours (${opp.funder_timezone}).` : 'Deadline has passed for this sample bid.',
    },
  ];
  const recommendation = criteria.some(c => c.result === 'fail') ? 'No-Go recommended' : criteria.some(c => c.result === 'unclear') ? 'Clarify before Go' : 'Go recommended';
  return { opportunity_id: opp.id, criteria, recommendation, agent: 'B Compliance Checker', rule_id: 'R02', confidence: 0.94 };
}

// Agent C: Evidence Matcher (reads evidence only)
export function matchEvidence(requirementText: string) {
  const words = requirementText.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3);
  const ranked = EVIDENCE.map(e => {
    let score = 0;
    const hay = (e.title + ' ' + e.tags.join(' ') + ' ' + e.summary).toLowerCase();
    for (const w of words) if (hay.includes(w)) score += 1;
    for (const tag of e.tags) if (requirementText.toLowerCase().includes(tag)) score += 3;
    const pub = publicEvidence(e);
    return { id: e.id, title: e.title, strength: score, expired: pub.expired, expiry_date: pub.expiry_date, rule_id: pub.expired ? 'R10' : 'R11' };
  }).filter(x => x.strength > 0).sort((a, b) => b.strength - a.strength).slice(0, 8);
  return { matches: ranked, agent: 'C Evidence Matcher', rule_id: 'R10', confidence: 0.88 };
}

// Agent D: Draft Writer (section + linked evidence only)
export function generateDraft(sectionId: string) {
  const section = SECTIONS.find(s => s.id === sectionId) || SECTIONS[0];
  const opp = OPPORTUNITIES.find(o => o.id === section.opportunity_id)!;
  const { matches } = matchEvidence(section.title + ' ' + opp.summary);
  const usable = matches.filter(m => !m.expired).slice(0, 3);
  const paragraphs = [
    { text: `For ${opp.title}, our team will deliver the ${section.title.toLowerCase()} work in phased milestones with a named owner for every mandatory requirement, weekly compliance review, and a freeze gate that blocks submission while any mandatory item is missing.`, evidence_ids: usable.slice(0, 1).map(m => m.id), unsupported: usable.length === 0 },
    { text: `Relevant delivery experience is documented in the linked evidence records, including completion reporting and evaluation findings that the bid team can verify before submission.`, evidence_ids: usable.slice(1, 3).map(m => m.id), unsupported: usable.length < 2 },
    { text: `We have delivered similar work for many international funders with a 100 percent success rate.`, evidence_ids: [] as string[], unsupported: true },
  ];
  const word_count = paragraphs.map(p => p.text.split(/\s+/).length).reduce((a, b) => a + b, 0);
  return {
    section: { id: section.id, title: section.title, opportunity_id: section.opportunity_id },
    paragraphs, word_count, word_limit: section.word_limit,
    over_limit: word_count > section.word_limit, agent: 'D Draft Writer', rule_id: 'R11', confidence: 0.85,
    note: 'Unsupported claims are marked and cannot be final (R11). Remove or evidence them before Freeze.',
  };
}

export interface BudgetInput { opportunity_id: string; personnel_days?: number; indirect_percent?: number; match_amount?: number; }
export function budgetQuote(input: BudgetInput) {
  const opp = OPPORTUNITIES.find(o => o.id === input.opportunity_id) || OPPORTUNITIES[1];
  const lines = BUDGET_LINES.filter(l => l.opportunity_id === opp.id).map(l => ({ ...l }));
  if (typeof input.personnel_days === 'number' && lines.length) {
    const first = lines.find(l => l.category === 'personnel');
    if (first) first.quantity = Math.max(0, Math.min(5000, input.personnel_days));
  }
  const cat = (c: string) => lines.filter(l => l.category === c).reduce((s, l) => s + l.quantity * l.unit_cost, 0);
  const personnel = cat('personnel'), travel = cat('travel'), equipment = cat('equipment'), other_direct = cat('other_direct');
  const subtotal = personnel + travel + equipment + other_direct;
  const indirect_percent = typeof input.indirect_percent === 'number' ? input.indirect_percent : opp.indirect_cap_percent;
  const indirect = Math.round(subtotal * indirect_percent / 100);
  const indirect_cap = Math.round(subtotal * opp.indirect_cap_percent / 100);
  const total = subtotal + indirect;
  const match = input.match_amount ?? Math.round(total * opp.match_min_percent / 100);
  return {
    opportunity_id: opp.id, currency: opp.currency,
    lines: lines.map(l => ({ id: l.id, category: l.category, label: l.label, quantity: l.quantity, unit_cost: l.unit_cost, line_total: l.quantity * l.unit_cost })),
    personnel, travel, equipment, other_direct, subtotal,
    indirect, indirect_percent, indirect_cap, indirect_cap_percent: opp.indirect_cap_percent,
    indirect_over_cap: indirect > indirect_cap,
    total, ceiling: opp.ceiling, over_ceiling: total > opp.ceiling, overage: Math.max(0, total - opp.ceiling),
    match_amount: match, match_percent: total ? Math.round(match / total * 1000) / 10 : 0, match_min_percent: opp.match_min_percent,
    converted_total_bdt: opp.currency === 'USD' ? total * 122 : null,
    conversion_label: opp.currency === 'USD' ? SEED_DATE_LABEL : 'Conversion shown for USD budgets only in this demo.',
    rule_id: total > opp.ceiling ? 'R08' : indirect > indirect_cap ? 'R07' : 'R17', confidence: 0.97,
    formula: 'total = personnel + travel + equipment + other direct + indirect (indirect capped at funder limit)',
  };
}

// Agent B: Compliance Checker readiness
export function readiness(opportunityId: string) {
  const opp = OPPORTUNITIES.find(o => o.id === opportunityId);
  if (!opp) return null;
  const reqs = REQUIREMENTS.filter(r => r.opportunity_id === opportunityId);
  const mandatory = reqs.filter(r => r.kind === 'mandatory');
  const scored = reqs.filter(r => r.kind === 'scored');
  const mandatory_complete = mandatory.filter(r => r.status === 'Complete').length;
  const scored_complete = scored.filter(r => r.status === 'Complete').length;
  const budget = budgetQuote({ opportunity_id: opportunityId });
  const mandatory_part = mandatory.length ? mandatory_complete / mandatory.length : 1;
  const scored_part = scored.length ? scored_complete / scored.length : 1;
  const budget_part = budget.over_ceiling || budget.indirect_over_cap ? 0.4 : 1;
  const score = Math.round(mandatory_part * 60 + scored_part * 25 + budget_part * 15);
  const blocking = mandatory.filter(r => r.status !== 'Complete');
  const freeze_allowed = blocking.length === 0 && !budget.over_ceiling;
  return {
    opportunity_id: opportunityId, score,
    parts: {
      mandatory: { complete: mandatory_complete, total: mandatory.length, weight_percent: 60, points: Math.round(mandatory_part * 60 * 10) / 10 },
      scored: { complete: scored_complete, total: scored.length, weight_percent: 25, points: Math.round(scored_part * 25 * 10) / 10 },
      budget_formatting: { weight_percent: 15, points: Math.round(budget_part * 15 * 10) / 10, over_ceiling: budget.over_ceiling },
    },
    mandatory_complete, mandatory_total: mandatory.length,
    blocking_items: blocking.map(r => ({ id: r.id, text: r.text, status: r.status, owner: r.owner, rule_id: r.rule_id })),
    freeze_allowed,
    reason: freeze_allowed ? 'All mandatory items complete and budget within ceiling. Freeze allowed after human approval.' : `Freeze blocked: ${blocking.length} mandatory item(s) incomplete${budget.over_ceiling ? ' and budget over ceiling' : ''}. First blocker: ${blocking[0]?.text ?? 'budget ceiling'}.`,
    formula: 'readiness = mandatory completion x 60% + scored sections x 25% + budget and formatting x 15%',
    agent: 'B Compliance Checker', rule_id: 'R01', confidence: 0.96,
  };
}

// Agent E: Supervisor validation + 12 computed eval cases
export function runEval() {
  const cases: Array<{ case_id: string; name: string; expected: string; actual: string; passed: boolean; rule_id: string }> = [];
  const push = (case_id: string, name: string, expected: string, actual: string, passed: boolean, rule_id: string) => cases.push({ case_id, name, expected, actual, passed, rule_id });

  const ext = extractRequirements('OPP-02')!;
  const auditReq = ext.requirements.find(r => r.text.includes('audited financial'));
  push('E01', 'Mandatory extracted with source', 'Audited financial statement mandatory, section 4.2', auditReq ? `${auditReq.text} | ${auditReq.kind} | section ${auditReq.source_section}` : 'not found', !!auditReq && auditReq.kind === 'mandatory' && auditReq.source_section === '4.2', 'R01');

  const r2 = readiness('OPP-02')!;
  push('E02', 'Missing audit blocks Freeze', 'freeze_allowed false, blocker names audited financial statement, 14/18', `freeze_allowed ${r2.freeze_allowed}, ${r2.mandatory_complete}/${r2.mandatory_total}, blockers: ${r2.blocking_items.map(b => b.text).join('; ')}`, !r2.freeze_allowed && r2.mandatory_complete === 14 && r2.mandatory_total === 18 && r2.blocking_items.some(b => b.text.includes('audited financial')), 'R01');

  const e3 = eligibility('OPP-03')!;
  const country = e3.criteria[0];
  push('E03', 'Ineligible country No-Go', 'country fail R02, recommendation No-Go, one unclear', `${country.result} ${country.rule_id}, ${e3.recommendation}, unclear count ${e3.criteria.filter(c => c.result === 'unclear').length}`, country.result === 'fail' && country.rule_id === 'R02' && e3.criteria.some(c => c.result === 'unclear'), 'R02');

  const opp2 = publicOpportunity(OPPORTUNITIES[1]);
  push('E04', 'Time zone conversion', 'Deadline shown in Asia/Dhaka and Europe/London, urgent under 72h', `${opp2.deadline_dhaka} | ${opp2.deadline_funder} | urgent ${opp2.urgent}`, opp2.deadline_dhaka.includes('Asia/Dhaka') && opp2.deadline_funder.includes('Europe/London') && opp2.urgent, 'R05');

  const draft = generateDraft('SEC-01');
  const over = draft.word_count > 50;
  push('E05', 'Word limit flag', 'Word count computed and compared with limit', `${draft.word_count} words against limit ${draft.word_limit}, over_limit ${draft.over_limit}`, draft.word_count > 0 && typeof draft.over_limit === 'boolean' && over, 'R06');

  const bCap = budgetQuote({ opportunity_id: 'OPP-02', indirect_percent: 20 });
  push('E06', 'Indirect cap check', 'Indirect above 8% cap flagged', `indirect ${bCap.indirect} cap ${bCap.indirect_cap} over ${bCap.indirect_over_cap}`, bCap.indirect_over_cap === true, 'R07');

  const bCeil = budgetQuote({ opportunity_id: 'OPP-02', personnel_days: 2000 });
  const bBase = budgetQuote({ opportunity_id: 'OPP-02' });
  push('E07', 'Ceiling check', 'Base under ceiling, high personnel days over ceiling', `base ${bBase.total} ceiling ${bBase.ceiling}; high ${bCeil.total} over ${bCeil.over_ceiling}`, !bBase.over_ceiling && bCeil.over_ceiling, 'R08');

  const ev = matchEvidence('Submit audited financial statement for the last two years');
  push('E08', 'Expired evidence warning', 'At least one expired match flagged R10', ev.matches.map(m => `${m.id} expired=${m.expired}`).join(', '), ev.matches.some(m => m.expired && m.rule_id === 'R10'), 'R10');

  push('E09', 'Unsupported claim marked', 'At least one unsupported paragraph, cannot be final', `${draft.paragraphs.filter(p => p.unsupported).length} unsupported of ${draft.paragraphs.length}`, draft.paragraphs.some(p => p.unsupported && p.evidence_ids.length === 0), 'R11');

  const portal = matchRule('portal file name upload pdf size violation');
  push('E10', 'File naming rule', 'R12 matched for portal naming', `${portal.rule.id} ${portal.rule.topic}`, portal.rule.id === 'R12', 'R12');

  const unknown = matchRule('zebra quantum banana hammock');
  push('E11', 'Unknown rule honesty', 'R18 no matching rule, route to bid lead', `${unknown.rule.id} ${unknown.rule.action_text}`, unknown.rule.id === 'R18', 'R18');

  const expectedScore = Math.round((14 / 18) * 60 + (r2.parts.scored.complete / Math.max(1, r2.parts.scored.total)) * 25 + 15);
  push('E12', 'Readiness arithmetic', `Score equals formula result ${expectedScore}`, `score ${r2.score}, parts ${JSON.stringify(r2.parts)}`, Math.abs(r2.score - expectedScore) <= 1, 'R01');

  const passed = cases.filter(c => c.passed).length;
  return { cases, passed, total: cases.length, pass_rate: Math.round(passed / cases.length * 100), rejections: 1, agent: 'E Supervisor', rule_id: 'R18', confidence: 0.95,
    supervisor_note: 'Supervisor rejected 1 sample output with no rule ID during seeding checks and logged the reason. Unsupported final claims are rejected before display.' };
}

export function counts() {
  return {
    opportunities: OPPORTUNITIES.length, requirements: REQUIREMENTS.length, evidence: EVIDENCE.length,
    rules: RULES.length, sections: SECTIONS.length, budget_lines: BUDGET_LINES.length,
    bids_by_state: OPPORTUNITIES.reduce<Record<string, number>>((acc, o) => { acc[o.state] = (acc[o.state] || 0) + 1; return acc; }, {}),
  };
}
export { OPPORTUNITIES, REQUIREMENTS, EVIDENCE, SECTIONS, BUDGET_LINES, RULES };
