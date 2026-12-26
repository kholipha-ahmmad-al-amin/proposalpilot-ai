// Usage: node scripts/verify.mjs <base-url>
const base = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '');
const routes = ['/', '/app', '/app/intake', '/app/matrix', '/app/evidence', '/app/draft', '/app/budget', '/features', '/demo-user', '/demo-admin', '/admin', '/data', '/security', '/architecture', '/presentation', '/pitchdeck', '/audit'];
let failures = 0;
const fetchRetry = async (url, init) => {
  let last;
  for (let i = 0; i < 3; i++) {
    try { return await fetch(url, init); } catch (e) { last = e; await new Promise(r => setTimeout(r, 1500)); }
  }
  throw last;
};
const check = (name, cond, detail = '') => { console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${detail ? ' - ' + detail : ''}`); if (!cond) failures++; };

for (const route of routes) {
  const res = await fetchRetry(base + route);
  const text = await res.text();
  check(`route ${route}`, res.status === 200 && text.includes('ProposalPilot'), `status ${res.status}`);
}
const api = async (path, init) => {
  const res = await fetchRetry(base + path, { headers: { 'Content-Type': 'application/json' }, ...init });
  const body = await res.json().catch(() => null);
  return { status: res.status, body };
};
const post = (path, data) => api(path, { method: 'POST', body: JSON.stringify(data) });

const opps = await api('/api/opportunities');
check('GET /api/opportunities', opps.status === 200 && opps.body?.data?.opportunities?.length === 12, `count ${opps.body?.data?.opportunities?.length}`);
const opp2 = opps.body?.data?.opportunities?.find(o => o.id === 'OPP-02');
check('F4 deadline zones + urgent', !!opp2 && opp2.deadline_dhaka.includes('Asia/Dhaka') && opp2.deadline_funder.includes('Europe/London') && opp2.urgent === true);

const reqs = await api('/api/requirements?opportunity_id=OPP-02');
check('GET /api/requirements OPP-02', reqs.body?.data?.requirements?.filter(r => r.kind === 'mandatory').length === 18);

const ext = await post('/api/extract', { opportunity_id: 'OPP-02' });
const auditReq = ext.body?.data?.requirements?.find(r => r.text.includes('audited financial'));
check('F1 extract anchor', !!auditReq && auditReq.kind === 'mandatory' && auditReq.source_section === '4.2' && auditReq.rule_id === 'R01' && typeof auditReq.confidence === 'number');

const elig = await post('/api/eligibility', { opportunity_id: 'OPP-03' });
check('F3 eligibility OPP-03', elig.body?.data?.criteria?.[0]?.result === 'fail' && elig.body.data.criteria[0].rule_id === 'R02' && elig.body.data.criteria.some(c => c.result === 'unclear'));

const ev = await api('/api/evidence');
check('GET /api/evidence', ev.body?.data?.count === 36);
const match = await post('/api/evidence/match', { requirement_text: 'Submit audited financial statement for the last two years' });
check('F5 evidence match + expired', match.body?.data?.matches?.length > 0 && match.body.data.matches.some(m => m.expired && m.rule_id === 'R10'));

const draft = await post('/api/draft', { section_id: 'SEC-01' });
check('F6 draft unsupported marked', draft.body?.data?.paragraphs?.some(p => p.unsupported) && typeof draft.body.data.word_count === 'number' && draft.body.data.word_limit === 800);

const budget = await post('/api/budget/quote', { opportunity_id: 'OPP-02' });
const budgetHigh = await post('/api/budget/quote', { opportunity_id: 'OPP-02', personnel_days: 2000 });
check('F7 budget ceiling', budget.body?.data?.over_ceiling === false && budgetHigh.body?.data?.over_ceiling === true && budget.body.data.converted_total_bdt === budget.body.data.total * 122);

const ready = await post('/api/readiness', { opportunity_id: 'OPP-02' });
check('F8 readiness gate', ready.body?.data?.mandatory_complete === 14 && ready.body.data.mandatory_total === 18 && ready.body.data.freeze_allowed === false && ready.body.data.blocking_items.some(b => b.text.includes('audited financial')));

const before = await api('/api/policies');
const put = await api('/api/policies', { method: 'PUT', body: JSON.stringify({ freeze_buffer_days: 5 }) });
const after = await api('/api/opportunities');
check('F9 policy change moves freeze', put.body?.data?.policies?.freeze_buffer_days === '5' && after.body?.data?.freeze_buffer_days === 5, `mode ${put.body?.data?.storage_mode}`);
await api('/api/policies', { method: 'PUT', body: JSON.stringify({ freeze_buffer_days: parseInt(before.body?.data?.policies?.freeze_buffer_days || '3', 10) }) });

const evalRes = await post('/api/eval/run', {});
check('F10 eval 12 cases', evalRes.body?.data?.total === 12, `${evalRes.body?.data?.passed} of 12 passed`);
for (const c of evalRes.body?.data?.cases ?? []) check(`eval ${c.case_id} ${c.name}`, c.passed, c.actual);

const auditRes = await api('/api/audit');
check('GET /api/audit', auditRes.status === 200 && Array.isArray(auditRes.body?.data?.entries));
const dataRes = await api('/api/data');
check('GET /api/data counts', dataRes.body?.data?.counts?.requirements === 140 && dataRes.body.data.counts.rules === 18, dataRes.body?.data?.database);

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
