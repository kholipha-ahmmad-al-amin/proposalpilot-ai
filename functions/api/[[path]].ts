// Single API entry for ProposalPilot AI. Same-origin JSON only.
import {
  OPPORTUNITIES, REQUIREMENTS, EVIDENCE, SECTIONS, RULES,
  publicOpportunity, publicRequirement, publicEvidence,
  extractRequirements, eligibility, matchEvidence, generateDraft,
  budgetQuote, readiness, runEval, counts,
} from '../_lib/engine';
import { DEFAULT_POLICIES } from '../_lib/seed';

interface Env { DB?: D1Database; }
interface D1Database {
  prepare(sql: string): {
    bind(...values: unknown[]): { run(): Promise<unknown>; first<T>(): Promise<T | null>; all<T>(): Promise<{ results: T[] }> };
    run(): Promise<unknown>; first<T>(): Promise<T | null>; all<T>(): Promise<{ results: T[] }>;
  };
}

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});
const ok = (data: unknown) => json({ data });
const err = (message: string, status = 400) => json({ error: { message } }, status);

let sessionAudit: Array<Record<string, unknown>> = [];
let sessionPolicies: Record<string, string> | null = null;

async function dbReady(env: Env): Promise<boolean> {
  if (!env.DB) return false;
  try {
    const row = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='policies'").first();
    return !!row;
  } catch { return false; }
}
async function getPolicies(env: Env): Promise<{ policies: Record<string, string>; mode: string }> {
  if (await dbReady(env)) {
    try {
      const { results } = await env.DB!.prepare('SELECT key, value FROM policies').all<{ key: string; value: string }>();
      const policies = { ...DEFAULT_POLICIES };
      for (const r of results) policies[r.key] = r.value;
      return { policies, mode: 'D1' };
    } catch { /* fall through */ }
  }
  return { policies: sessionPolicies ?? { ...DEFAULT_POLICIES }, mode: 'seeded fallback (session)' };
}
async function audit(env: Env, actor: string, action: string, input: string, output: string, ruleId: string) {
  const entry = { created_at: new Date().toISOString(), actor, action, input_summary: input, output_summary: output, rule_id: ruleId };
  if (await dbReady(env)) {
    try {
      await env.DB!.prepare('INSERT INTO audit_log (created_at, actor, action, input_summary, output_summary, rule_id) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(entry.created_at, actor, action, input, output, ruleId).run();
      return;
    } catch { /* fall through */ }
  }
  sessionAudit = [entry, ...sessionAudit].slice(0, 100);
}
async function getAudit(env: Env) {
  if (await dbReady(env)) {
    try {
      const { results } = await env.DB!.prepare('SELECT id, created_at, actor, action, input_summary, output_summary, rule_id FROM audit_log ORDER BY id DESC LIMIT 100').all();
      return { entries: results, mode: 'D1' };
    } catch { /* fall through */ }
  }
  return { entries: sessionAudit, mode: 'seeded fallback (session)' };
}

export const onRequest = async (context: { request: Request; env: Env; params: { path?: string[] } }) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');
  const method = request.method.toUpperCase();
  let body: Record<string, unknown> = {};
  if (method === 'POST' || method === 'PUT') {
    try { body = await request.json(); } catch { return err('Request body must be valid JSON. Send a JSON object and try again.'); }
    if (typeof body !== 'object' || body === null || Array.isArray(body)) return err('Request body must be a JSON object.');
  }
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

  try {
    if (method === 'GET' && path === 'opportunities') {
      const { policies } = await getPolicies(env);
      const buffer = parseInt(policies.freeze_buffer_days || '3', 10);
      return ok({ opportunities: OPPORTUNITIES.map(o => publicOpportunity(o, buffer)), freeze_buffer_days: buffer, sample_data: true });
    }
    if (method === 'GET' && path === 'requirements') {
      const oppId = url.searchParams.get('opportunity_id') || '';
      const list = REQUIREMENTS.filter(r => !oppId || r.opportunity_id === oppId);
      return ok({ requirements: list.map(publicRequirement), count: list.length });
    }
    if (method === 'POST' && path === 'extract') {
      const id = str(body.opportunity_id) || 'OPP-02';
      const result = extractRequirements(id);
      if (!result) return err(`Opportunity ${id} not found. Choose a sample opportunity such as OPP-02.`, 404);
      await audit(env, 'Agent A Intake Extractor', 'Extract requirements', id, `${result.requirements.length} requirements extracted`, 'R01');
      return ok(result);
    }
    if (method === 'POST' && path === 'eligibility') {
      const id = str(body.opportunity_id) || 'OPP-03';
      const result = eligibility(id);
      if (!result) return err(`Opportunity ${id} not found. Choose a sample opportunity such as OPP-03.`, 404);
      await audit(env, 'Agent B Compliance Checker', 'Eligibility check', id, result.recommendation, 'R02');
      return ok(result);
    }
    if (method === 'GET' && path === 'evidence') {
      return ok({ evidence: EVIDENCE.map(publicEvidence), count: EVIDENCE.length });
    }
    if (method === 'POST' && path === 'evidence/match') {
      const text = str(body.requirement_text) || str(body.text);
      if (!text) return err('requirement_text is required. Select a requirement and click Find evidence again.');
      const result = matchEvidence(text);
      await audit(env, 'Agent C Evidence Matcher', 'Match evidence', text.slice(0, 120), `${result.matches.length} matches ranked`, 'R10');
      return ok(result);
    }
    if (method === 'GET' && path === 'sections') {
      return ok({ sections: SECTIONS });
    }
    if (method === 'POST' && path === 'draft') {
      const result = generateDraft(str(body.section_id) || 'SEC-01');
      await audit(env, 'Agent D Draft Writer', 'Generate draft', result.section.id, `${result.word_count} words, ${result.paragraphs.filter(p => p.unsupported).length} unsupported marked`, 'R11');
      return ok(result);
    }
    if (method === 'POST' && path === 'budget/quote') {
      const days = num(body.personnel_days);
      if (days !== undefined && (days < 0 || days > 5000)) return err('personnel_days must be between 0 and 5000.');
      const indirect = num(body.indirect_percent);
      if (indirect !== undefined && (indirect < 0 || indirect > 100)) return err('indirect_percent must be between 0 and 100.');
      const result = budgetQuote({ opportunity_id: str(body.opportunity_id) || 'OPP-02', personnel_days: days, indirect_percent: indirect, match_amount: num(body.match_amount) });
      return ok(result);
    }
    if (method === 'POST' && path === 'readiness') {
      const id = str(body.opportunity_id) || 'OPP-02';
      const result = readiness(id);
      if (!result) return err(`Opportunity ${id} not found. Choose a sample opportunity such as OPP-02.`, 404);
      await audit(env, 'Agent B Compliance Checker', 'Readiness gate check', id, `score ${result.score}, freeze_allowed ${result.freeze_allowed}`, 'R01');
      return ok(result);
    }
    if (method === 'GET' && path === 'policies') {
      const { policies, mode } = await getPolicies(env);
      return ok({ policies, storage_mode: mode });
    }
    if (method === 'PUT' && path === 'policies') {
      const { policies: before, mode } = await getPolicies(env);
      const next = { ...before };
      const buffer = num(body.freeze_buffer_days) ?? (str(body.freeze_buffer_days) ? parseInt(str(body.freeze_buffer_days), 10) : undefined);
      if (buffer !== undefined) {
        if (!Number.isInteger(buffer) || buffer < 0 || buffer > 30) return err('freeze_buffer_days must be a whole number between 0 and 30.');
        next.freeze_buffer_days = String(buffer);
      }
      for (const key of ['readiness_threshold', 'escalation_hours']) {
        const v = num(body[key]);
        if (v !== undefined) next[key] = String(v);
      }
      let persisted = mode;
      if (await dbReady(env)) {
        try {
          for (const [k, v] of Object.entries(next)) {
            await env.DB!.prepare('INSERT INTO policies (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').bind(k, v).run();
          }
          persisted = 'D1';
        } catch { sessionPolicies = next; persisted = 'seeded fallback (session)'; }
      } else sessionPolicies = next;
      await audit(env, 'Admin (demo)', 'Policy change: freeze_buffer_days', `old ${before.freeze_buffer_days}`, `new ${next.freeze_buffer_days}`, 'R04');
      return ok({ policies: next, previous: before, storage_mode: persisted });
    }
    if (method === 'GET' && path === 'audit') {
      const { entries, mode } = await getAudit(env);
      const { policies } = await getPolicies(env);
      return ok({
        entries, storage_mode: mode, database_mode: mode === 'D1' ? 'D1 remote connected' : 'seeded fallback, D1 not connected',
        counts: counts(), policies,
        agents: [
          { name: 'A Intake Extractor', reads: 'opportunities and rules', cannot: 'mark anything compliant' },
          { name: 'B Compliance Checker', reads: 'requirements and evidence links', cannot: 'waive mandatory items' },
          { name: 'C Evidence Matcher', reads: 'evidence only', cannot: 'create evidence' },
          { name: 'D Draft Writer', reads: 'section and linked evidence', cannot: 'invent performance, numbers, partners or results' },
          { name: 'E Supervisor', reads: 'all agent output against schema and rules', cannot: 'approve its own output' },
        ],
        decisions: [
          'Stack fixed by brief: Vite, React, TypeScript, plain CSS, Cloudflare Pages, Pages Functions, D1 binding DB.',
          'Deterministic rule engine in the API layer, no external model key, labelled honestly at /architecture.',
          'Sample currency conversion 1 USD = 122 BDT with seed date shown wherever used.',
          'Fictional funders labelled fictional, synthetic seed labelled Sample data.',
          'Human approval stays in the interface for Go or No-Go, Freeze, submission and policy change.',
        ],
      });
    }
    if (method === 'POST' && path === 'eval/run') {
      const result = runEval();
      if (await dbReady(env)) {
        try {
          for (const c of result.cases) {
            await env.DB!.prepare('INSERT INTO eval_results (case_id, expected, actual, passed) VALUES (?, ?, ?, ?)').bind(c.case_id, c.expected, c.actual, c.passed ? 1 : 0).run();
          }
        } catch { /* eval still returns computed result */ }
      }
      await audit(env, 'Agent E Supervisor', 'Run evaluation', '12 cases', `${result.passed} of 12 passed`, 'R18');
      return ok(result);
    }
    if (method === 'GET' && path === 'rules') return ok({ rules: RULES });
    if (method === 'GET' && path === 'data') {
      const ready = await dbReady(env);
      let d1Counts: Record<string, number> | null = null;
      if (ready) {
        try {
          d1Counts = {};
          for (const t of ['opportunities', 'requirements', 'evidence', 'rules', 'sections', 'budget_lines', 'audit_log', 'eval_results']) {
            const row = await env.DB!.prepare(`SELECT COUNT(*) AS c FROM ${t}`).first<{ c: number }>();
            d1Counts[t] = row?.c ?? 0;
          }
        } catch { d1Counts = null; }
      }
      return ok({
        counts: counts(), d1_counts: d1Counts,
        database: ready ? 'proposalpilot-db, D1 remote connected' : 'seeded fallback, D1 not connected',
        database_mode: ready ? 'D1' : 'seeded fallback',
        schema: ['opportunities(id,title,funder,type,country,deadline_utc,funder_timezone,ceiling,currency,portal_url)', 'requirements(id,opportunity_id,text,kind,source_section,owner,status,due_date)', 'evidence(id,title,type,issued_date,expiry_date,summary)', 'requirement_evidence(requirement_id,evidence_id,strength)', 'sections(id,opportunity_id,title,word_limit,draft_text,status)', 'budget_lines(id,opportunity_id,category,quantity,unit_cost,currency)', 'policies(key,value)', 'rules(id,topic,priority,condition_text,action_text)', 'audit_log(id,created_at,actor,action,input_summary,output_summary,rule_id)', 'eval_results(id,case_id,expected,actual,passed)'],
      });
    }
    return err(`Unknown API route /api/${path}. Use a documented endpoint such as /api/opportunities.`, 404);
  } catch (e) {
    return err(`Server error while handling /api/${path}: ${e instanceof Error ? e.message : 'unknown'}. Try again, or open /audit to see the decision log.`, 500);
  }
};
