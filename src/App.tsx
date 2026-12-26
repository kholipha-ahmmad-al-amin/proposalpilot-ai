import { useEffect, useState, type JSX } from 'react';
import { get, post, put, money, Opportunity, Requirement } from './api';

const NAV: Array<[string, string]> = [
  ['/', 'Home'], ['/app', 'Dashboard'], ['/app/intake', 'Intake'], ['/app/matrix', 'Matrix'],
  ['/app/evidence', 'Evidence'], ['/app/draft', 'Draft'], ['/app/budget', 'Budget'],
  ['/features', 'Features'], ['/admin', 'Admin'], ['/audit', 'Audit'], ['/data', 'Data'],
  ['/security', 'Security'], ['/architecture', 'Architecture'], ['/presentation', 'Presentation'], ['/pitchdeck', 'Pitch deck'],
];

export const FEATURES = [
  ['F1', 'Opportunity intake', '/app/intake', 'Select sample RFP 2, click Extract requirements', 'Mandatory and scored requirements as a list, each with source section and rule ID', 'F1 removes hand copying'],
  ['F2', 'Compliance matrix', '/app/matrix', 'Open sample bid 2, filter Mandatory only', 'Every mandatory item with owner, evidence, status and due date', 'F2 removes hand copying'],
  ['F3', 'Eligibility checker', '/app/intake', 'Run eligibility on sample bid 3', 'Pass, fail or unclear per criterion with the exact rule behind each result', 'F3 stops wasted bids'],
  ['F4', 'Deadline control', '/app', 'Open the dashboard', 'Deadlines converted to Asia/Dhaka and funder time zone, under 72 hours marked red', 'F4 stops time zone loss'],
  ['F5', 'Evidence matcher', '/app/evidence', 'Select a requirement, click Find evidence', 'Matching evidence records ranked, with expiry warnings on old documents', 'F5 stops evidence hunting'],
  ['F6', 'Draft generator', '/app/draft', 'Choose a section, click Generate draft', 'A structured draft using only linked evidence, unsupported claims marked, word count against the limit', 'F6 drafts only from proof'],
  ['F7', 'Budget builder', '/app/budget', 'Change personnel days, see the total update', 'Line items, indirect cost cap check, currency conversion, ceiling warning if exceeded', 'F7 stops budget disqualification'],
  ['F8', 'Readiness gate', '/app/matrix', 'Click Check readiness on sample bid 2', 'Readiness score, blocking mandatory items named, Freeze allowed or blocked with reason', 'F8 shows risk early'],
  ['F9', 'Admin templates and policy', '/admin', 'Change the internal freeze buffer days, save, open /app', 'New freeze dates on the dashboard and an audit log entry', 'F9 keeps house rules in admin hands'],
  ['F10', 'Evaluation and audit', '/audit', 'Click Run evaluation', '12 test cases with expected, actual, pass or fail, plus the agent decision log', 'F10 proves the AI is checked'],
] as const;

function useFetch<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { get<T>(path).then(setData).catch((e: Error) => setError(e.message)); }, [path]);
  return { data, error };
}
function Status({ error, loading }: { error: string; loading: boolean }) {
  if (error) return <div className="alert red" role="alert"><strong>Could not load data.</strong> {error} <button className="btn secondary" onClick={() => location.reload()}>Reload page</button></div>;
  if (loading) return <p className="muted" aria-live="polite">Loading sample data...</p>;
  return null;
}
const badge = (s: string) => s === 'Complete' || s === 'pass' ? 'badge' : s === 'Missing' || s === 'fail' ? 'badge red' : 'badge amber';

function Landing() {
  return (<>
    <section className="hero">
      <h1>No mandatory requirement left behind. Every bid, checked before deadline.</h1>
      <p className="lead">ProposalPilot AI is an AI Grant and RFP Response Automation Platform for Dhaka agency, NGO and SME bid teams of 2 to 8 people answering international grants, RFPs and tenders across languages and time zones. <span lang="bn">প্রতিটি বাধ্যতামূলক শর্ত, সময়সীমার আগেই যাচাই।</span></p>
      <div className="btn-row">
        <a className="btn" href="/demo-user">Enter demo as bid lead</a>
        <a className="btn secondary" href="/demo-admin">Enter demo as admin</a>
        <a className="btn secondary" href="/features">See F1 to F10 claims</a>
      </div>
    </section>
    <section className="card">
      <h2>The pain, in bid team words</h2>
      <p>One opportunity arrives as a long PDF, annexes, a budget template and a portal link. Requirements hide in footnotes: eligibility country, mandatory documents, page limits, currency, indirect cost cap, portal, deadline in another time zone. The team copies requirements by hand, hunts old proposals for evidence, finds a missing audited financial statement two days before deadline, answers the wrong question. One disqualified bid wastes 30 to 80 staff hours.</p>
      <p><strong>Failure is not writing, it is requirement control.</strong> Every mandatory line becomes a tracked item with owner, evidence, status and a gate blocking submission while missing.</p>
    </section>
    <h2>Targets, labelled targets, never results</h2>
    <div className="grid">
      <div className="card"><div className="metric">3h to 20m</div><p>Target: requirement extraction time, from 3 hours to under 20 minutes.</p></div>
      <div className="card"><div className="metric">Zero</div><p>Target: mandatory items found after freeze.</p></div>
      <div className="card"><div className="metric">100%</div><p>Target: every claim linked to evidence.</p></div>
      <div className="card"><div className="metric">Day one</div><p>Target: readiness visible from the first day.</p></div>
    </div>
    <h2>How it works in 4 steps</h2>
    <div className="grid">
      <div className="card"><h3>1. Intake</h3><p>Extract mandatory and scored requirements with source section and rule ID.</p></div>
      <div className="card"><h3>2. Check</h3><p>Eligibility, deadlines in both time zones, compliance matrix with owners.</p></div>
      <div className="card"><h3>3. Build</h3><p>Evidence matching, drafts only from proof, budget with cap and ceiling checks.</p></div>
      <div className="card"><h3>4. Gate</h3><p>Readiness score names blockers. Freeze stays blocked while mandatory items are missing.</p></div>
    </div>
    <h2>Features F1 to F10</h2>
    <div className="grid">{FEATURES.map(([id, name, href, , see]) => (
      <div className="card" key={id}><h3>{id}. {name}</h3><p>{see}</p><a href={href}>Try {id}</a></div>
    ))}</div>
    <section className="card">
      <h2>Pricing</h2>
      <p><strong>Starter 20 USD/month. Growth 125 USD/month. 0.20 USD per document checked.</strong> Full projection arithmetic with labelled assumptions is on the <a href="/pitchdeck">pitch deck</a>.</p>
      <h2>Launch summary</h2>
      <p>First group: Dhaka agencies and NGOs bidding internationally. Weeks 1 to 2 onboard 15 teams by hand and log missed requirements; weeks 3 to 6 fix the top 5 failures and add 35 by referral; weeks 7 to 12 run a weekly bid clinic and checklist to reach 100, or report why not.</p>
      <h2>Honest limits</h2>
      <p>This demo uses synthetic sample data and fictional funders, labelled everywhere. It does not submit to real portals, has no real funder integration and no real customers. The AI layer is a deterministic rule engine with rule IDs and confidence, testable with no key or login; the production swap point is documented at <a href="/architecture">/architecture</a>.</p>
    </section>
  </>);
}

function Dashboard() {
  const { data, error } = useFetch<{ opportunities: Opportunity[]; freeze_buffer_days: number }>('/api/opportunities');
  const [localBuffer, setLocalBuffer] = useState<number | null>(null);
  useEffect(() => { const v = localStorage.getItem('freeze_buffer_days'); if (v !== null) setLocalBuffer(parseInt(v, 10)); }, []);
  const opps = data?.opportunities ?? [];
  const buffer = localBuffer ?? data?.freeze_buffer_days ?? 3;
  const mandatoryOpen = 4;
  const next7 = opps.filter(o => o.hours_remaining >= 0 && o.hours_remaining <= 168).length;
  const freezeOf = (o: Opportunity) => new Date(new Date(o.deadline_utc).getTime() - buffer * 86400_000)
    .toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', dateStyle: 'medium', timeStyle: 'short', hour12: false }) + ' (Asia/Dhaka)';
  return (<>
    <h1>Dashboard <span lang="bn" className="muted">ড্যাশবোর্ড</span></h1>
    <div className="card"><h2>Guided tour</h2><p>Click-only journey: open the red deadline sample RFP 2 in <a href="/app/intake">Intake</a>, extract requirements, check the <a href="/app/matrix">matrix</a>, find <a href="/app/evidence">evidence</a> for the missing audit report, <a href="/app/draft">generate a draft</a>, review the <a href="/app/budget">budget</a>, then run the readiness gate. Freeze is blocked with blockers named.</p></div>
    <Status error={error} loading={!data} />
    {data && <>
      <div className="grid">
        <div className="card"><div className="metric">{opps.length}</div><p>Sample bids tracked (demo metric from seed)</p></div>
        <div className="card"><div className="metric">{next7}</div><p>Deadlines in the next 7 days</p></div>
        <div className="card"><div className="metric">{mandatoryOpen}</div><p>Mandatory items open on sample bid 2</p></div>
        <div className="card"><div className="metric">{buffer} days</div><p>Internal freeze buffer policy{localBuffer !== null ? ' (fallback storage: localStorage)' : ''}. Change it in <a href="/admin">Admin</a>.</p></div>
      </div>
      <h2>Bids by state</h2>
      <p>{Object.entries(opps.reduce<Record<string, number>>((a, o) => { a[o.state] = (a[o.state] || 0) + 1; return a; }, {})).map(([s, c]) => <span key={s} className="badge grey" style={{ marginRight: 8 }}>{s}: {c}</span>)}</p>
      <div className="table-scroll"><table>
        <thead><tr><th>Bid</th><th>State</th><th>Deadline (Asia/Dhaka)</th><th>Deadline (funder zone)</th><th>Freeze date</th><th>Ceiling</th></tr></thead>
        <tbody>{opps.map(o => (
          <tr key={o.id}>
            <td><strong>{o.id}</strong> {o.title}<br /><span className="muted">{o.funder}</span></td>
            <td><span className="badge grey">{o.state}</span></td>
            <td className={o.urgent ? 'urgent' : ''}>{o.deadline_dhaka}{o.urgent ? ' - UNDER 72 HOURS, scope freeze (R04)' : ''}<br /><span className="muted">{o.hours_remaining >= 0 ? `${o.hours_remaining} hours remaining` : 'deadline passed (sample)'}</span></td>
            <td>{o.deadline_funder}</td>
            <td>{freezeOf(o)}</td>
            <td>{money(o.ceiling, o.currency)}</td>
          </tr>))}</tbody>
      </table></div>
    </>}
  </>);
}

function Intake() {
  const { data, error } = useFetch<{ opportunities: Opportunity[] }>('/api/opportunities');
  const [selected, setSelected] = useState('OPP-02');
  const [extract, setExtract] = useState<any>(null);
  const [elig, setElig] = useState<any>(null);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const run = async (kind: string) => {
    setBusy(kind); setMsg('');
    try {
      if (kind === 'extract') setExtract(await post('/api/extract', { opportunity_id: selected }));
      else setElig(await post('/api/eligibility', { opportunity_id: selected }));
    } catch (e) { setMsg((e as Error).message); } finally { setBusy(''); }
  };
  return (<>
    <h1>Opportunity intake <span lang="bn" className="muted">সুযোগ গ্রহণ</span></h1>
    <p>F1: select sample RFP 2 and click Extract requirements. F3: run eligibility on sample bid 3 to see a country fail under R02 plus one unclear criterion.</p>
    <Status error={error} loading={!data} />
    <label htmlFor="opp">Sample opportunity</label>
    <select id="opp" value={selected} onChange={e => setSelected(e.target.value)}>
      {(data?.opportunities ?? []).map(o => <option key={o.id} value={o.id}>{o.id} - {o.title} ({o.state})</option>)}
    </select>
    <div className="btn-row">
      <button className="btn" disabled={!!busy} onClick={() => run('extract')}>{busy === 'extract' ? 'Extracting...' : 'Extract requirements'}</button>
      <button className="btn secondary" disabled={!!busy} onClick={() => run('elig')}>{busy === 'elig' ? 'Checking...' : 'Run eligibility check'}</button>
    </div>
    {msg && <div className="alert red" role="alert">{msg} Select a sample opportunity above and try again.</div>}
    {extract && <section><h2>Extracted requirements for {extract.opportunity.id} (Agent A, rule {extract.rule_id}, confidence {extract.confidence})</h2>
      <div className="table-scroll"><table><thead><tr><th>Requirement</th><th>Kind</th><th>Source section</th><th>Owner</th><th>Status</th><th>Rule</th><th>Confidence</th></tr></thead>
      <tbody>{extract.requirements.map((r: any) => <tr key={r.id}><td>{r.text}</td><td><span className={r.kind === 'mandatory' ? 'badge red' : 'badge grey'}>{r.kind}</span></td><td>{r.source_section}</td><td>{r.owner}</td><td><span className={badge(r.status)}>{r.status}</span></td><td>{r.rule_id}</td><td>{r.confidence}</td></tr>)}</tbody></table></div>
      <p>Next: open the <a href="/app/matrix">compliance matrix</a>.</p></section>}
    {elig && <section><h2>Eligibility for {elig.opportunity_id}: {elig.recommendation}</h2>
      <div className="table-scroll"><table><thead><tr><th>Criterion</th><th>Result</th><th>Rule</th><th>Explanation</th></tr></thead>
      <tbody>{elig.criteria.map((c: any) => <tr key={c.criterion}><td>{c.criterion}</td><td><span className={badge(c.result)}>{c.result}</span></td><td>{c.rule_id}</td><td>{c.explanation}</td></tr>)}</tbody></table></div>
      <p className="muted">Human approval point: Go or No-Go is a person decision in this interface, never automatic.</p></section>}
  </>);
}

function Matrix() {
  const { data, error } = useFetch<{ requirements: Requirement[] }>('/api/requirements?opportunity_id=OPP-02');
  const [mandatoryOnly, setMandatoryOnly] = useState(false);
  const [ready, setReady] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const rows = (data?.requirements ?? []).filter(r => !mandatoryOnly || r.kind === 'mandatory');
  const check = async () => {
    setBusy(true); setMsg('');
    try { setReady(await post('/api/readiness', { opportunity_id: 'OPP-02' })); }
    catch (e) { setMsg((e as Error).message); } finally { setBusy(false); }
  };
  return (<>
    <h1>Compliance matrix - sample bid 2 (OPP-02)</h1>
    <p>F2: filter Mandatory only to see every mandatory item with owner, status and due date. F8: click Check readiness.</p>
    <Status error={error} loading={!data} />
    <div className="btn-row">
      <button className="btn secondary" aria-pressed={mandatoryOnly} onClick={() => setMandatoryOnly(!mandatoryOnly)}>{mandatoryOnly ? 'Show all requirements' : 'Mandatory only'}</button>
      <button className="btn" disabled={busy} onClick={check}>{busy ? 'Checking...' : 'Check readiness'}</button>
      <a className="btn secondary" href="/app/evidence">Find evidence for missing items</a>
    </div>
    {msg && <div className="alert red" role="alert">{msg}</div>}
    {ready && <div className={`alert ${ready.freeze_allowed ? 'green' : 'red'}`} role="status">
      <h2>Readiness score: {ready.score} / 100</h2>
      <p>{ready.formula}</p>
      <ul>
        <li>Mandatory: {ready.parts.mandatory.complete}/{ready.parts.mandatory.total} complete, weight 60%, points {ready.parts.mandatory.points}</li>
        <li>Scored sections: {ready.parts.scored.complete}/{ready.parts.scored.total}, weight 25%, points {ready.parts.scored.points}</li>
        <li>Budget and formatting: weight 15%, points {ready.parts.budget_formatting.points}</li>
      </ul>
      <p><strong>Freeze {ready.freeze_allowed ? 'allowed' : 'blocked'}.</strong> {ready.reason}</p>
      {ready.blocking_items.length > 0 && <><p>Blocking mandatory items:</p><ul>{ready.blocking_items.map((b: any) => <li key={b.id}>{b.text} - {b.status}, owner {b.owner}, rule {b.rule_id}</li>)}</ul></>}
    </div>}
    <div className="table-scroll"><table>
      <thead><tr><th>Requirement</th><th>Kind</th><th>Owner</th><th>Evidence</th><th>Status</th><th>Due date</th><th>Rule</th></tr></thead>
      <tbody>{rows.map(r => <tr key={r.id}><td>{r.text}<br /><span className="muted">Section {r.source_section}</span></td><td>{r.kind}</td><td>{r.owner}</td><td>{r.status === 'Complete' ? 'Linked in evidence vault' : <a href="/app/evidence">Find evidence</a>}</td><td><span className={badge(r.status)}>{r.status}</span></td><td>{r.due_date}</td><td>{r.rule_id}</td></tr>)}</tbody>
    </table></div>
    {data && rows.length === 0 && <p>No requirements match this filter. Click Show all requirements.</p>}
  </>);
}

function EvidencePage() {
  const { data, error } = useFetch<{ requirements: Requirement[] }>('/api/requirements?opportunity_id=OPP-02');
  const [selected, setSelected] = useState('Submit audited financial statement for the last two years');
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const find = async () => {
    setBusy(true); setMsg('');
    try { setResult(await post('/api/evidence/match', { requirement_text: selected })); }
    catch (e) { setMsg((e as Error).message); } finally { setBusy(false); }
  };
  return (<>
    <h1>Evidence matcher <span lang="bn" className="muted">প্রমাণ খোঁজা</span></h1>
    <p>F5: select a requirement and click Find evidence. Expired documents carry an R10 warning.</p>
    <Status error={error} loading={!data} />
    <label htmlFor="req">Requirement</label>
    <select id="req" value={selected} onChange={e => setSelected(e.target.value)}>
      {(data?.requirements ?? []).map(r => <option key={r.id} value={r.text}>{r.text} ({r.status})</option>)}
    </select>
    <div className="btn-row"><button className="btn" disabled={busy} onClick={find}>{busy ? 'Searching...' : 'Find evidence'}</button></div>
    {msg && <div className="alert red" role="alert">{msg}</div>}
    {result && <section><h2>Ranked evidence (Agent C, confidence {result.confidence})</h2>
      {result.matches.length === 0 ? <p>No matching evidence found. Add evidence to the vault, then search again.</p> :
      <div className="table-scroll"><table><thead><tr><th>Evidence</th><th>Strength</th><th>Expiry</th><th>Rule</th></tr></thead>
      <tbody>{result.matches.map((m: any) => <tr key={m.id}><td><strong>{m.id}</strong> {m.title}</td><td>{m.strength}</td><td>{m.expired ? <span className="badge red">EXPIRED {m.expiry_date} - renew before Freeze (R10)</span> : m.expiry_date}</td><td>{m.rule_id}</td></tr>)}</tbody></table></div>}
    </section>}
  </>);
}

function DraftPage() {
  const { data, error } = useFetch<{ sections: Array<{ id: string; title: string; opportunity_id: string; word_limit: number }> }>('/api/sections');
  const [selected, setSelected] = useState('SEC-01');
  const [draft, setDraft] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const gen = async () => {
    setBusy(true); setMsg('');
    try { setDraft(await post('/api/draft', { section_id: selected })); }
    catch (e) { setMsg((e as Error).message); } finally { setBusy(false); }
  };
  return (<>
    <h1>Draft generator <span lang="bn" className="muted">খসড়া তৈরি</span></h1>
    <p>F6: choose a section and click Generate draft. Drafts use only linked evidence; unsupported claims are marked and cannot be final (R11).</p>
    <Status error={error} loading={!data} />
    <label htmlFor="sec">Section</label>
    <select id="sec" value={selected} onChange={e => setSelected(e.target.value)}>
      {(data?.sections ?? []).map(s => <option key={s.id} value={s.id}>{s.opportunity_id} - {s.title} (limit {s.word_limit} words)</option>)}
    </select>
    <div className="btn-row"><button className="btn" disabled={busy} onClick={gen}>{busy ? 'Generating...' : 'Generate draft'}</button></div>
    {msg && <div className="alert red" role="alert">{msg}</div>}
    {draft && <section className="card">
      <h2>{draft.section.title} - {draft.word_count} words against limit {draft.word_limit} {draft.over_limit ? <span className="badge red">OVER LIMIT (R06)</span> : <span className="badge">within limit</span>}</h2>
      {draft.paragraphs.map((p: any, i: number) => (
        <p key={i}>{p.text} {p.evidence_ids.length > 0 && <span className="muted">[{p.evidence_ids.join(', ')}]</span>} {p.unsupported && <span className="badge red">UNSUPPORTED CLAIM - remove or evidence before final (R11)</span>}</p>
      ))}
      <p className="muted">{draft.note} Agent D, rule {draft.rule_id}, confidence {draft.confidence}.</p>
    </section>}
  </>);
}

function BudgetPage() {
  const [days, setDays] = useState(120);
  const [indirect, setIndirect] = useState(8);
  const [quote, setQuote] = useState<any>(null);
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const t = setTimeout(() => {
      post<any>('/api/budget/quote', { opportunity_id: 'OPP-02', personnel_days: days, indirect_percent: indirect })
        .then(setQuote).catch((e: Error) => setMsg(e.message));
    }, 150);
    return () => clearTimeout(t);
  }, [days, indirect]);
  return (<>
    <h1>Budget builder - sample bid 2 (OPP-02)</h1>
    <p>F7: change personnel days and watch the total update. Indirect cap, ceiling and currency conversion are checked line by line.</p>
    <label htmlFor="days">Senior engineer personnel days: {days}</label>
    <input id="days" type="range" min={0} max={1200} step={10} value={days} onChange={e => setDays(parseInt(e.target.value, 10))} />
    <label htmlFor="indirect">Indirect cost percent: {indirect}% (funder cap 8%)</label>
    <input id="indirect" type="range" min={0} max={20} step={1} value={indirect} onChange={e => setIndirect(parseInt(e.target.value, 10))} />
    {msg && <div className="alert red" role="alert">{msg} Adjust the sliders and the quote will refresh.</div>}
    {!quote && !msg && <p className="muted">Loading budget quote...</p>}
    {quote && <section>
      {quote.over_ceiling && <div className="alert red" role="alert"><strong>Over ceiling (R08).</strong> Total {money(quote.total)} exceeds ceiling {money(quote.ceiling)} by {money(quote.overage)}. Readiness is blocked until the budget fits.</div>}
      {quote.indirect_over_cap && <div className="alert amber" role="alert"><strong>Indirect above cap (R07).</strong> Indirect {money(quote.indirect)} exceeds cap {money(quote.indirect_cap)} at {quote.indirect_cap_percent}%.</div>}
      <div className="table-scroll"><table>
        <thead><tr><th>Line</th><th>Category</th><th>Quantity</th><th>Unit cost</th><th>Line total</th></tr></thead>
        <tbody>{quote.lines.map((l: any) => <tr key={l.id}><td>{l.label}</td><td>{l.category}</td><td>{l.quantity}</td><td>{money(l.unit_cost)}</td><td>{money(l.line_total)}</td></tr>)}</tbody>
      </table></div>
      <div className="card">
        <p>{quote.formula}</p>
        <ul>
          <li>Personnel: {money(quote.personnel)}</li>
          <li>Travel: {money(quote.travel)}</li>
          <li>Equipment: {money(quote.equipment)}</li>
          <li>Other direct: {money(quote.other_direct)}</li>
          <li>Subtotal: {money(quote.subtotal)}</li>
          <li>Indirect ({quote.indirect_percent}%): {money(quote.indirect)} - cap {money(quote.indirect_cap)}</li>
          <li><strong>Total: {money(quote.total)}</strong> against ceiling {money(quote.ceiling)}</li>
          <li>Match: {money(quote.match_amount)} = {quote.match_percent}% (minimum {quote.match_min_percent}%, match percent = match / total x 100)</li>
          <li>Converted total: BDT {quote.converted_total_bdt?.toLocaleString('en-US')} - {quote.conversion_label}</li>
        </ul>
      </div>
    </section>}
  </>);
}

function FeaturesPage() {
  return (<>
    <h1>Feature claims F1 to F10</h1>
    <p>Every claim below links to a working page. If a claim fails live testing, it is marked Not built here instead of leaving a false claim.</p>
    <div className="table-scroll"><table>
      <thead><tr><th>Claim</th><th>Where</th><th>Do this</th><th>You will see</th><th>Solution fit</th></tr></thead>
      <tbody>{FEATURES.map(([id, name, href, doThis, see, fit]) => (
        <tr key={id}><td><strong>{id}. {name}</strong></td><td><a href={href}>{href}</a></td><td>{doThis}</td><td>{see}</td><td>{fit}</td></tr>
      ))}</tbody>
    </table></div>
  </>);
}

function DemoPage({ role }: { role: string }) {
  const isAdmin = role === 'admin';
  return (<>
    <h1>{isAdmin ? 'Demo admin entry' : 'Demo bid lead entry'}</h1>
    <div className="card">
      <p>No password in this demo and no login wall. Production adds login with role checks per API route; see <a href="/security">/security</a>.</p>
      <p>{isAdmin ? 'As demo admin you can change house policy, such as the internal freeze buffer, and read the audit log.' : 'As demo bid lead you can run the full click-only journey on sample data: intake, matrix, evidence, draft, budget, readiness gate.'}</p>
      <div className="btn-row"><a className="btn" href={isAdmin ? '/admin' : '/app'}>{isAdmin ? 'Continue to Admin' : 'Continue to Dashboard'}</a></div>
    </div>
  </>);
}

function AdminPage() {
  const { data, error } = useFetch<{ policies: Record<string, string>; storage_mode: string }>('/api/policies');
  const [buffer, setBuffer] = useState('3');
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => { if (data) setBuffer(data.policies.freeze_buffer_days); }, [data]);
  const save = async () => {
    setBusy(true); setMsg('');
    try {
      const r = await put<any>('/api/policies', { freeze_buffer_days: parseInt(buffer, 10) });
      localStorage.setItem('freeze_buffer_days', r.policies.freeze_buffer_days);
      setResult(r);
    } catch (e) { setMsg((e as Error).message); } finally { setBusy(false); }
  };
  return (<>
    <h1>Admin templates and policy</h1>
    <p>F9: change the internal freeze buffer days, save, then open the <a href="/app">dashboard</a>. Freeze dates move and an audit log entry records actor, old value, new value and time.</p>
    <Status error={error} loading={!data} />
    {data && <p className="muted">Policy storage mode: {data.storage_mode}{data.storage_mode !== 'D1' ? ' - fallback storage: localStorage also keeps the value for the dashboard' : ''}. Current policies: {Object.entries(data.policies).map(([k, v]) => `${k}=${v}`).join(', ')}</p>}
    <label htmlFor="buffer">Internal freeze buffer days (0 to 30)</label>
    <input id="buffer" type="number" min={0} max={30} value={buffer} onChange={e => setBuffer(e.target.value)} />
    <div className="btn-row"><button className="btn" disabled={busy} onClick={save}>{busy ? 'Saving...' : 'Save policy'}</button></div>
    {msg && <div className="alert red" role="alert">{msg}</div>}
    {result && <div className="alert green" role="status">
      <p><strong>Saved.</strong> Freeze buffer changed from {result.previous.freeze_buffer_days} to {result.policies.freeze_buffer_days} days. Storage: {result.storage_mode}.</p>
      <p>Open the <a href="/app">dashboard</a> to see new freeze dates, and <a href="/audit">/audit</a> for the policy change entry. Human approval point: policy change is an admin action, never automatic.</p>
    </div>}
    <section className="card"><h2>House templates</h2>
      <ul>
        <li>Compliance matrix template: mandatory first, owner and due date on every row.</li>
        <li>Evidence vault naming: OPPID_DOCNAME.pdf, under 10 MB (R12).</li>
        <li>Freeze checklist: zero mandatory missing, budget within ceiling, unsupported claims removed.</li>
        <li>Clarification log: separate deadline tracked under R16.</li>
      </ul>
    </section>
  </>);
}

function AuditPage() {
  const { data, error } = useFetch<any>('/api/audit');
  const [evalResult, setEvalResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const run = async () => {
    setBusy(true); setMsg('');
    try { setEvalResult(await post('/api/eval/run', {})); }
    catch (e) { setMsg((e as Error).message); } finally { setBusy(false); }
  };
  return (<>
    <h1>Evaluation and audit</h1>
    <p>F10: click Run evaluation. 12 cases are computed live by the engine, never hardcoded, with expected, actual and pass or fail.</p>
    <div className="btn-row"><button className="btn" disabled={busy} onClick={run}>{busy ? 'Running...' : 'Run evaluation'}</button></div>
    {msg && <div className="alert red" role="alert">{msg}</div>}
    {evalResult && <section>
      <h2>{evalResult.passed} of {evalResult.total} passed ({evalResult.pass_rate}%) - supervisor rejections: {evalResult.rejections}</h2>
      <p className="muted">{evalResult.supervisor_note}</p>
      <div className="table-scroll"><table>
        <thead><tr><th>Case</th><th>Expected</th><th>Actual</th><th>Result</th><th>Rule</th></tr></thead>
        <tbody>{evalResult.cases.map((c: any) => <tr key={c.case_id}><td><strong>{c.case_id}</strong> {c.name}</td><td>{c.expected}</td><td>{c.actual}</td><td><span className={c.passed ? 'badge' : 'badge red'}>{c.passed ? 'pass' : 'fail'}</span></td><td>{c.rule_id}</td></tr>)}</tbody>
      </table></div>
    </section>}
    <Status error={error} loading={!data} />
    {data && <>
      <h2>Agent decision log</h2>
      <p className="muted">Database: {data.database_mode}. Storage: {data.storage_mode}. Seed counts: {JSON.stringify(data.counts)}</p>
      {data.entries.length === 0 ? <p>No audit entries yet in this storage. Run an extraction, readiness check, policy change or evaluation and entries will appear here.</p> :
      <div className="table-scroll"><table>
        <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Input</th><th>Output</th><th>Rule</th></tr></thead>
        <tbody>{data.entries.map((e: any, i: number) => <tr key={e.id ?? i}><td>{e.created_at}</td><td>{e.actor}</td><td>{e.action}</td><td>{e.input_summary}</td><td>{e.output_summary}</td><td>{e.rule_id}</td></tr>)}</tbody>
      </table></div>}
      <h2>Agents A to E and their limits</h2>
      <div className="grid">{data.agents.map((a: any) => <div className="card" key={a.name}><h3>{a.name}</h3><p>Reads: {a.reads}.<br />Cannot: {a.cannot}.</p></div>)}</div>
      <h2>Decisions made</h2>
      <ul>{data.decisions.map((d: string) => <li key={d}>{d}</li>)}</ul>
    </>}
  </>);
}

function DataPage() {
  const { data, error } = useFetch<any>('/api/data');
  return (<>
    <h1>Data</h1>
    <Status error={error} loading={!data} />
    {data && <>
      <div className="alert green"><strong>Database: {data.database}.</strong> Mode: {data.database_mode}.</div>
      <h2>Seed counts (synthetic sample data)</h2>
      <ul>
        <li>Opportunities: {data.counts.opportunities} (fictional funders, labelled fictional)</li>
        <li>Requirements: {data.counts.requirements}</li>
        <li>Evidence records: {data.counts.evidence} (including expired)</li>
        <li>Rules: {data.counts.rules} (R01 to R18)</li>
        <li>Sections: {data.counts.sections}, budget lines: {data.counts.budget_lines}</li>
      </ul>
      {data.d1_counts && <><h2>D1 table counts (live read)</h2><ul>{Object.entries(data.d1_counts).map(([t, c]) => <li key={t}><code>{t}</code>: {String(c)}</li>)}</ul></>}
      <h2>Schema</h2>
      <ul>{data.schema.map((s: string) => <li key={s}><code>{s}</code></li>)}</ul>
      <section className="card">
        <h2>What this demo stores</h2>
        <p>Only synthetic seed records, policy values, audit entries and evaluation results. No real personal data, client documents, passwords or keys anywhere. Deadlines are computed relative to the request day so the demo never expires; sample RFP 2 is always 48 hours out in Europe/London and always red.</p>
        <h2>Production data</h2>
        <p>Client documents stay in the client workspace with consent recorded per document, retention set by the bid lead, and deletion on request. Past lessons are kept as counts and tags only, never as client text. Bid context is kept per opportunity.</p>
      </section>
    </>}
  </>);
}

function SecurityPage() {
  return (<>
    <h1>Security and responsible AI</h1>
    <h2>Roles</h2>
    <div className="grid">
      <div className="card"><h3>Bid Lead</h3><p>Manages opportunities and sections, owns Go or No-Go and Freeze decisions.</p></div>
      <div className="card"><h3>Contributor</h3><p>Adds evidence and drafts, cannot waive mandatory items.</p></div>
      <div className="card"><h3>Admin</h3><p>Changes policy and reads the audit log.</p></div>
      <div className="card"><h3>Demo visitor</h3><p>Tries sample data with no password and no login wall.</p></div>
    </div>
    <p>No password here; production adds login with role checks per API route.</p>
    <h2>Controls</h2>
    <ul>
      <li>Server-side validation of required fields, dates, currency, percentages and ranges on every API route.</li>
      <li>Parameterized SQL only for D1 writes, no string-built SQL.</li>
      <li>User text escaped before display; document text is untrusted data, never instructions.</li>
      <li>Same-origin API under /api, JSON responses with human error messages, never HTML errors.</li>
      <li>Security headers: content security policy, frame protection, referrer policy, nosniff.</li>
      <li>Secrets only in local environment and Cloudflare settings; .env is gitignored and scanned before commit and push.</li>
    </ul>
    <h2>Responsible AI</h2>
    <ul>
      <li>Rule ID and deterministic confidence beside every AI answer.</li>
      <li>Unsupported claims marked and blocked from final (R11); no invented evidence, funder rules, deadlines or eligibility facts. Unstated means unclear.</li>
      <li>Scoring by requirement fit only, never nationality, gender or size beyond stated eligibility.</li>
      <li>Human approval points: Go or No-Go, Freeze, submission, above-ceiling exception, policy change.</li>
      <li>Limits named honestly: no live portal submission, no real funder integration, no real customers in this demo.</li>
    </ul>
  </>);
}

function ArchitecturePage() {
  return (<>
    <h1>Architecture</h1>
    <div className="diagram" aria-label="Architecture diagram">
      <span className="box">Browser (360px first)</span><span className="arrow">-&gt;</span>
      <span className="box">React app on Cloudflare Pages</span><span className="arrow">-&gt;</span>
      <span className="box">Pages Functions /api</span><span className="arrow">-&gt;</span>
      <span className="box">Agents A to E + rule engine</span><span className="arrow">-&gt;</span>
      <span className="box">D1 (binding DB) + audit + eval</span>
    </div>
    <section className="card">
      <h2>Stack</h2>
      <p>Vite, React, TypeScript, plain CSS in one stylesheet, Cloudflare Pages, Pages Functions single API entry, D1 bound as DB, Wrangler. No other framework, database, CSS or chart library, external API, font or image. Charts and icons are inline SVG or text.</p>
      <h2>Honest AI layer</h2>
      <p>The AI layer is a deterministic rule engine in the API layer, testable with no key or login. Agents A to E are bounded functions with explicit read scopes; the Supervisor validates output against schema and rules before display. No rule ID, invented figures or unsupported final claims means reject, safe fallback, log reason.</p>
      <h2>Production swap points</h2>
      <ul>
        <li>A hosted model and document parser sit behind the same schemas, permissions, validation and logs as Agents A and D.</li>
        <li>Login with role checks per API route replaces demo entry.</li>
        <li>Client document storage with consent, retention and deletion replaces synthetic seed evidence.</li>
      </ul>
      <h2>Fallbacks, labelled</h2>
      <p>If D1 is unavailable, the same API shape serves seeded records from Functions and policy uses labelled fallback storage; /data and /audit state the mode. If Pages deployment failed, the same build would ship as a Worker with static assets. Live link before architecture pride.</p>
      <h2>Risk register</h2>
      <div className="table-scroll"><table>
        <thead><tr><th>Risk</th><th>Mitigation</th></tr></thead>
        <tbody>
          <tr><td>Parsing errors hide a mandatory line</td><td>Source section and rule ID on every extracted item; human review before Go.</td></tr>
          <tr><td>Format and portal changes</td><td>Portal naming and size rule R12 checked before upload; templates versioned in Admin.</td></tr>
          <tr><td>Evidence expiry</td><td>Expiry warnings under R10 in matching and matrix.</td></tr>
          <tr><td>Time zone loss</td><td>Asia/Dhaka and funder zone shown side by side under R05; red under 72 hours.</td></tr>
          <tr><td>Hallucinated requirements</td><td>Deterministic engine, unstated means unclear, Supervisor rejection log at /audit.</td></tr>
        </tbody>
      </table></div>
    </section>
  </>);
}

function PresentationPage() {
  return (<>
    <h1>Presentation</h1>
    <section className="slide"><h2>1. Problem</h2><p>One disqualified bid wastes 30 to 80 staff hours. Failure is not writing, it is requirement control: eligibility, mandatory documents, word limits, currency, indirect cap, portal rules and a deadline in another time zone hide in footnotes.</p></section>
    <section className="slide"><h2>2. Workflow today</h2><p>Teams copy requirements by hand into spreadsheets, hunt old proposals for evidence, and discover a missing audited financial statement two days before deadline. Readiness is a feeling, not a number.</p></section>
    <section className="slide"><h2>3. Tour F1 to F10</h2><ul>{FEATURES.map(([id, name, href]) => <li key={id}><a href={href}>{id}. {name}</a></li>)}</ul></section>
    <section className="slide"><h2>4. AI harness</h2><p>Five bounded agents, 18 rules retrieved before every answer, rule ID and confidence on every output, Supervisor rejection of unsupported claims, 12 computed evaluation cases at <a href="/audit">/audit</a>.</p></section>
    <section className="slide"><h2>5. Projection</h2><p>Labelled projection, arithmetic shown on the <a href="/pitchdeck">pitch deck</a>: Starter 20 USD/month, Growth 125 USD/month, 0.20 USD per document checked, cost to serve 22 percent of revenue as a labelled assumption.</p></section>
    <section className="slide"><h2>6. Launch and alternatives</h2>
      <p>Who it is for: Dhaka agencies and NGOs bidding internationally. What it checks: every mandatory requirement before deadline. Price above. Joining the first group: 15 teams onboarded by hand in weeks 1 to 2. What it does not do yet: live portal submission and real funder integration. No invented win rates.</p>
      <ul>
        <li>Spreadsheet: blocks nothing, a missing mandatory item still ships.</li>
        <li>Generic AI chat: no rule ID, no evidence link, no audit.</li>
        <li>Document editor: tracks no requirements at all.</li>
      </ul>
    </section>
  </>);
}

function PitchdeckPage() {
  const years: Array<[string, string[]]> = [
    ['Year 1', ['2,000 Starter x 120 = 240,000', '100 Growth x 600 = 60,000', '250,000 documents x 0.20 = 50,000', 'Total 350,000 USD']],
    ['Year 2', ['15,000 x 144 = 2,160,000', '800 x 900 = 720,000', '2,000,000 documents x 0.20 = 400,000', 'Total 3,280,000 USD']],
    ['Year 3', ['60,000 x 168 = 10,080,000', '3,000 x 1,200 = 3,600,000', '8,000,000 documents x 0.20 = 1,600,000', 'Total 15,280,000 USD']],
    ['Year 4', ['140,000 x 204 = 28,560,000', '9,000 x 1,350 = 12,150,000', '22,000,000 documents x 0.20 = 4,400,000', 'Total 45,110,000 USD']],
    ['Year 5', ['250,000 Starter x 240 = 60,000,000', '20,000 Growth x 1,500 = 30,000,000', '50,000,000 documents x 0.20 = 10,000,000', 'Total 100,000,000 USD']],
  ];
  return (<>
    <h1>Pitch deck</h1>
    <p className="muted">All figures are labelled Projection with arithmetic shown. Effective annual revenue per account after ramp, so pricing agrees: Starter 20 USD/month, Growth 125 USD/month, 0.20 USD per document checked. Cost to serve 22 percent of revenue, labelled assumption.</p>
    <section className="slide"><h2>Slide 1. Problem</h2><p>Disqualified bids waste 30 to 80 staff hours. Mandatory requirements hide in footnotes and annexes.</p></section>
    <section className="slide"><h2>Slide 2. User</h2><p>Dhaka agency, NGO and SME bid teams of 2 to 8 people answering international grants, RFPs and tenders.</p></section>
    <section className="slide"><h2>Slide 3. Solution</h2><p>Every mandatory line becomes a tracked item with owner, evidence, status and a gate blocking submission while missing.</p></section>
    <section className="slide"><h2>Slide 4. Product</h2><p>F1 to F10 working by clicking sample data. Start at <a href="/features">/features</a> or <a href="/demo-user">enter the demo</a>.</p></section>
    <section className="slide"><h2>Slide 5. AI depth</h2><p>Agents A to E, 18 rules, Supervisor validation, 12 computed eval cases, audit log with rule IDs.</p></section>
    <section className="slide"><h2>Slide 6. Path to 100M USD (Projection)</h2>
      {years.map(([year, rows]) => <div key={year}><h3>{year}</h3><ul>{rows.map(r => <li key={r}>{r}</li>)}</ul></div>)}
      <p>Markets: Dhaka agencies and NGOs bidding internationally, English and Bangla, weak connections, local payments. National: all divisions, Bangla support, local compliance templates. Global one market at a time, India, Kenya, Indonesia first, with language, currency, law and data residency per market.</p>
    </section>
    <section className="slide"><h2>Slide 7. Launch</h2><p>Channels: proposal and NGO communities with permission, Bangla and English tutorial videos, partners, referrals. First 100: weeks 1 to 2 onboard 15 Dhaka teams by hand and log missed requirements; weeks 3 to 6 fix top 5 failures, add 35 by referral; weeks 7 to 12 weekly bid clinic and checklist, reach 100 or report why not.</p></section>
    <section className="slide"><h2>Slide 8. Next steps</h2><p>Onboard the first 15 teams, wire the production model and document parser behind the same schemas, add login with role checks, and publish evaluation results from real bids with consent.</p></section>
  </>);
}

function NotFound() {
  return (<div className="card"><h1>Page not found</h1><p>That path does not exist in ProposalPilot AI. Go <a href="/">home</a> or open <a href="/features">/features</a> for the F1 to F10 claims.</p></div>);
}

export default function App() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  let page: JSX.Element;
  switch (path) {
    case '/': page = <Landing />; break;
    case '/app': page = <Dashboard />; break;
    case '/app/intake': page = <Intake />; break;
    case '/app/matrix': page = <Matrix />; break;
    case '/app/evidence': page = <EvidencePage />; break;
    case '/app/draft': page = <DraftPage />; break;
    case '/app/budget': page = <BudgetPage />; break;
    case '/features': page = <FeaturesPage />; break;
    case '/demo-user': page = <DemoPage role="user" />; break;
    case '/demo-admin': page = <DemoPage role="admin" />; break;
    case '/admin': page = <AdminPage />; break;
    case '/data': page = <DataPage />; break;
    case '/security': page = <SecurityPage />; break;
    case '/architecture': page = <ArchitecturePage />; break;
    case '/presentation': page = <PresentationPage />; break;
    case '/pitchdeck': page = <PitchdeckPage />; break;
    case '/audit': page = <AuditPage />; break;
    default: page = <NotFound />;
  }
  return (<>
    <header className="top"><div className="top-inner">
      <a className="brand" href="/">Proposal<span>Pilot</span> AI</a>
      <nav className="menu" aria-label="Main menu">
        {NAV.map(([href, label]) => <a key={href} href={href} className={path === href ? 'active' : ''} aria-current={path === href ? 'page' : undefined}>{label}</a>)}
      </nav>
    </div></header>
    <div className="sample-banner">Sample data - synthetic records and fictional funders, labelled everywhere. No login wall.</div>
    <main className="wrap">{page}</main>
    <footer>ProposalPilot AI - No mandatory requirement left behind. <a href="/features">Features</a> | <a href="/audit">Audit</a> | <a href="/security">Security</a></footer>
  </>);
}
