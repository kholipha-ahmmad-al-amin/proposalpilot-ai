// Synthetic seed data only. All funders are fictional and labelled as such.
// Deadlines are computed relative to the request day so the demo never expires.

export interface Opportunity {
  id: string; title: string; funder: string; type: string; country: string;
  deadline_offset_hours: number; funder_timezone: string; ceiling: number;
  currency: string; portal_url: string; state: string;
  eligible_countries: string[]; entity_types: string[]; min_turnover_usd: number | null;
  indirect_cap_percent: number; match_min_percent: number; summary: string;
  applicant_country: string; applicant_entity: string; applicant_turnover_usd: number | null;
}
export interface Requirement {
  id: string; opportunity_id: string; text: string; kind: 'mandatory' | 'scored';
  source_section: string; owner: string; status: string; due_offset_days: number;
  rule_id: string; category: string;
}
export interface Evidence {
  id: string; title: string; type: string; issued_offset_days: number;
  expiry_offset_days: number; summary: string; tags: string[];
}
export interface Section { id: string; opportunity_id: string; title: string; word_limit: number; draft_text: string; status: string; }
export interface BudgetLine { id: string; opportunity_id: string; category: string; label: string; quantity: number; unit_cost: number; currency: string; }
export interface Rule { id: string; topic: string; priority: number; condition_text: string; action_text: string; keywords: string[]; }

const H = 24;
export const OPPORTUNITIES: Opportunity[] = [
  { id:'OPP-01', title:'Digital Skills for Rural Youth Grant', funder:'Northbridge Foundation (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:12*H, funder_timezone:'Europe/London', ceiling:250000, currency:'USD', portal_url:'https://example.invalid/portal/opp-01', state:'Drafting', eligible_countries:['Bangladesh','Nepal'], entity_types:['NGO','SME'], min_turnover_usd:100000, indirect_cap_percent:10, match_min_percent:5, summary:'Training 2,000 rural youth in digital skills across three districts.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:420000 },
  { id:'OPP-02', title:'Climate Resilient Water Systems RFP', funder:'Meridian Development Fund (fictional funder)', type:'RFP', country:'Bangladesh', deadline_offset_hours:48, funder_timezone:'Europe/London', ceiling:500000, currency:'USD', portal_url:'https://example.invalid/portal/opp-02', state:'Internal Review', eligible_countries:['Bangladesh'], entity_types:['NGO','SME','Consortium'], min_turnover_usd:300000, indirect_cap_percent:8, match_min_percent:10, summary:'Design and supervision of climate resilient water systems for coastal unions.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:650000 },
  { id:'OPP-03', title:'Regional Health Data Platform Tender', funder:'Atlas Health Alliance (fictional funder)', type:'Tender', country:'Kenya', deadline_offset_hours:20*H, funder_timezone:'Africa/Nairobi', ceiling:800000, currency:'USD', portal_url:'https://example.invalid/portal/opp-03', state:'Eligibility Check', eligible_countries:['Kenya','Uganda','Tanzania'], entity_types:['SME','Consortium'], min_turnover_usd:null, indirect_cap_percent:12, match_min_percent:0, summary:'Health data platform for county clinics, local registration required.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:650000 },
  { id:'OPP-04', title:'SME Export Readiness Grant', funder:'Harbour Trade Trust (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:30*H, funder_timezone:'Asia/Dhaka', ceiling:150000, currency:'USD', portal_url:'https://example.invalid/portal/opp-04', state:'Go or No-Go', eligible_countries:['Bangladesh'], entity_types:['SME'], min_turnover_usd:50000, indirect_cap_percent:10, match_min_percent:20, summary:'Export readiness support for 120 small producers.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:420000 },
  { id:'OPP-05', title:'Girls Education Innovation Fund', funder:'Brightpath Trust (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:45*H, funder_timezone:'America/New_York', ceiling:600000, currency:'USD', portal_url:'https://example.invalid/portal/opp-05', state:'Drafting', eligible_countries:['Bangladesh','India'], entity_types:['NGO'], min_turnover_usd:200000, indirect_cap_percent:15, match_min_percent:0, summary:'Innovation grants for girls secondary education outcomes.', applicant_country:'Bangladesh', applicant_entity:'NGO', applicant_turnover_usd:900000 },
  { id:'OPP-06', title:'Municipal Waste Management RFP', funder:'CityWorks Partnership (fictional funder)', type:'RFP', country:'Bangladesh', deadline_offset_hours:18*H, funder_timezone:'Asia/Dhaka', ceiling:350000, currency:'USD', portal_url:'https://example.invalid/portal/opp-06', state:'Intake', eligible_countries:['Bangladesh'], entity_types:['SME','Consortium'], min_turnover_usd:250000, indirect_cap_percent:10, match_min_percent:10, summary:'Waste collection route optimisation for two municipalities.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:650000 },
  { id:'OPP-07', title:'Agri Value Chain Digitisation Grant', funder:'TerraGrow Fund (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:60*H, funder_timezone:'Europe/Berlin', ceiling:400000, currency:'EUR', portal_url:'https://example.invalid/portal/opp-07', state:'Intake', eligible_countries:['Bangladesh','Vietnam'], entity_types:['NGO','SME'], min_turnover_usd:150000, indirect_cap_percent:10, match_min_percent:15, summary:'Digitising farmer cooperatives and traceability.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:420000 },
  { id:'OPP-08', title:'Flood Early Warning Services Tender', funder:'Delta Resilience Agency (fictional funder)', type:'Tender', country:'Bangladesh', deadline_offset_hours:9*H, funder_timezone:'Asia/Dhaka', ceiling:900000, currency:'USD', portal_url:'https://example.invalid/portal/opp-08', state:'Freeze', eligible_countries:['Bangladesh'], entity_types:['Consortium'], min_turnover_usd:1000000, indirect_cap_percent:7, match_min_percent:10, summary:'Community flood early warning dissemination services.', applicant_country:'Bangladesh', applicant_entity:'Consortium', applicant_turnover_usd:1400000 },
  { id:'OPP-09', title:'Youth Employment Outcomes Grant', funder:'FutureWork Foundation (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:-10*H, funder_timezone:'Europe/London', ceiling:300000, currency:'USD', portal_url:'https://example.invalid/portal/opp-09', state:'Submitted', eligible_countries:['Bangladesh'], entity_types:['NGO','SME'], min_turnover_usd:100000, indirect_cap_percent:10, match_min_percent:5, summary:'Employment outcomes for 1,500 youth, submitted sample.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:420000 },
  { id:'OPP-10', title:'Clean Cooking Market Grant', funder:'Ember Alliance (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:-40*H, funder_timezone:'America/New_York', ceiling:200000, currency:'USD', portal_url:'https://example.invalid/portal/opp-10', state:'Won', eligible_countries:['Bangladesh'], entity_types:['NGO'], min_turnover_usd:80000, indirect_cap_percent:12, match_min_percent:10, summary:'Clean cooking market development, won sample.', applicant_country:'Bangladesh', applicant_entity:'NGO', applicant_turnover_usd:900000 },
  { id:'OPP-11', title:'Port Logistics Study RFP', funder:'Seagate Advisory (fictional funder)', type:'RFP', country:'Bangladesh', deadline_offset_hours:-70*H, funder_timezone:'Asia/Singapore', ceiling:180000, currency:'USD', portal_url:'https://example.invalid/portal/opp-11', state:'Lost', eligible_countries:['Bangladesh','Singapore'], entity_types:['SME'], min_turnover_usd:500000, indirect_cap_percent:10, match_min_percent:0, summary:'Port logistics feasibility study, lost sample.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:650000 },
  { id:'OPP-12', title:'Inclusive Finance Research Grant', funder:'OpenLedger Institute (fictional funder)', type:'Grant', country:'Bangladesh', deadline_offset_hours:5*H, funder_timezone:'Europe/London', ceiling:120000, currency:'GBP', portal_url:'https://example.invalid/portal/opp-12', state:'Clarification', eligible_countries:['Bangladesh','Kenya','Indonesia'], entity_types:['NGO','SME'], min_turnover_usd:60000, indirect_cap_percent:15, match_min_percent:0, summary:'Research on inclusive digital finance for informal workers.', applicant_country:'Bangladesh', applicant_entity:'SME', applicant_turnover_usd:420000 },
];

export const RULES: Rule[] = [
  ['R01','Mandatory missing blocks Freeze',100,'A mandatory requirement has status Missing or In progress','Block Freeze and name the exact missing item',['mandatory','missing','freeze','audited financial']],
  ['R02','Country eligibility',95,'Applicant country is not in the eligible country list','Recommend No-Go and show the eligible list',['country','eligible','eligibility']],
  ['R03','Turnover threshold',90,'Applicant turnover is below the stated minimum','Recommend No-Go or consortium partner',['turnover','revenue','financial capacity']],
  ['R04','Deadline under 72 hours',88,'Deadline is under 72 hours away','Mark red, freeze scope, escalate to bid lead',['deadline','72 hours','urgent']],
  ['R05','Funder time zone conversion',85,'Deadline is stated in a funder time zone','Show Asia/Dhaka and funder zone side by side',['timezone','time zone','deadline conversion']],
  ['R06','Word limit',80,'Section word count exceeds the stated limit','Flag section with count and limit',['word limit','words','page limit']],
  ['R07','Indirect cost cap',82,'Indirect costs exceed the funder cap percent','Block readiness until indirect is at or below cap',['indirect','overhead','cap']],
  ['R08','Budget ceiling',84,'Budget total exceeds the opportunity ceiling','Block readiness and show overage',['ceiling','budget total','maximum budget']],
  ['R09','Match minimum',70,'Match contribution is below the stated minimum percent','Flag match gap with percent shown',['match','co-financing','counterpart']],
  ['R10','Evidence expiry',75,'Evidence document expiry date has passed','Warn expired, request renewed document',['expired','expiry','evidence']],
  ['R11','Unsupported claim',78,'A draft claim has no linked evidence','Mark unsupported, cannot be final',['unsupported','claim','evidence link']],
  ['R12','Portal naming and size',72,'Upload file name or size breaks portal rules','Flag before upload with the naming pattern',['portal','file name','upload','pdf size']],
  ['R13','Conflict of interest',68,'No conflict of interest declaration on file','Require signed declaration from bid lead',['conflict of interest','declaration']],
  ['R14','Safeguarding and data policy',86,'Work involves children or personal data without a policy','Require safeguarding and data protection policy',['safeguarding','children','personal data','privacy']],
  ['R15','Consortium MOU',66,'Consortium bid without a signed MOU','Require MOU naming lead partner and shares',['consortium','mou','partner']],
  ['R16','Clarification deadline',64,'Clarification questions have a separate earlier deadline','Track clarification deadline separately',['clarification','questions deadline']],
  ['R17','Conversion rate shown',60,'Currency conversion is used in the budget','Show sample rate and seed date wherever used',['currency','conversion','exchange rate']],
  ['R18','No matching rule',10,'No rule matches the question','Say so honestly and route to bid lead',['unknown','no rule','other']],
].map(([id,topic,priority,condition_text,action_text,keywords]) => ({ id:id as string, topic:topic as string, priority:priority as number, condition_text:condition_text as string, action_text:action_text as string, keywords:keywords as string[] }));

const OWNERS = ['Bid Lead','Finance Lead','Technical Lead','Compliance Officer','HR Lead'];
const MANDATORY_TEMPLATES: Array<[string,string,string]> = [
  ['Submit audited financial statement for the last two years','4.2','R01'],
  ['Provide trade licence and registration certificate','4.1','R01'],
  ['Sign conflict of interest declaration','4.5','R13'],
  ['Attach safeguarding and data protection policy','4.6','R14'],
  ['Confirm eligibility country and entity type','2.1','R02'],
  ['Meet minimum annual turnover threshold','2.3','R03'],
  ['Submit budget within the stated ceiling','5.1','R08'],
  ['Keep indirect costs at or below the funder cap','5.3','R07'],
  ['Upload files using portal naming pattern OPPID_DOCNAME.pdf under 10 MB','6.2','R12'],
  ['Provide consortium MOU naming the lead partner','4.7','R15'],
  ['Answer every mandatory question in the response template','3.1','R01'],
  ['Respect section word limits exactly as stated','3.4','R06'],
  ['Submit before the deadline in the funder time zone','1.4','R05'],
  ['Send clarification questions before the clarification deadline','1.6','R16'],
  ['Provide match contribution letter at the minimum percent','5.5','R09'],
  ['Attach CVs of key personnel with signed consent','4.8','R01'],
  ['Provide tax identification and VAT documents','4.3','R01'],
  ['Confirm no debarment or sanctions listing','2.5','R02'],
];
const SCORED_TEMPLATES: Array<[string,string,string]> = [
  ['Describe relevant past performance with evidence links','3.2','R11'],
  ['Show monitoring and evaluation framework with indicators','3.6','R11'],
  ['Explain sustainability plan after funding ends','3.8','R11'],
  ['Detail risk register and mitigation measures','3.9','R11'],
  ['Present staffing plan and management structure','3.5','R11'],
  ['Describe innovation compared with standard practice','3.3','R11'],
];

function buildRequirements(): Requirement[] {
  const out: Requirement[] = [];
  let n = 0;
  let oppIndex = 0;
  for (const opp of OPPORTUNITIES) {
    const mandatoryCount = opp.id === 'OPP-02' ? 18 : 6 + (oppIndex % 3);
    const scoredCount = opp.id === 'OPP-02' ? 6 : 3;
    oppIndex++;
    for (let i = 0; i < mandatoryCount; i++) {
      const [text, section, rule] = MANDATORY_TEMPLATES[i % MANDATORY_TEMPLATES.length];
      let status = 'Complete';
      if (opp.id === 'OPP-02') {
        // Anchor: 14 of 18 complete, audited financial statement Missing.
        if (i === 0) status = 'Missing';
        else if (i >= 15) status = 'In progress';
      } else if (i === mandatoryCount - 1 && ['Intake','Drafting','Eligibility Check'].includes(opp.state)) status = 'In progress';
      else if (i === mandatoryCount - 2 && opp.state === 'Intake') status = 'Missing';
      out.push({ id:`REQ-${String(++n).padStart(3,'0')}`, opportunity_id:opp.id, text, kind:'mandatory', source_section:section, owner:OWNERS[i % OWNERS.length], status, due_offset_days: Math.max(1, Math.round(opp.deadline_offset_hours / 24) - 2), rule_id:rule, category:'Compliance' });
    }
    for (let i = 0; i < scoredCount; i++) {
      const [text, section, rule] = SCORED_TEMPLATES[i % SCORED_TEMPLATES.length];
      out.push({ id:`REQ-${String(++n).padStart(3,'0')}`, opportunity_id:opp.id, text, kind:'scored', source_section:section, owner:OWNERS[(i + 2) % OWNERS.length], status: i < 3 ? 'Complete' : 'In progress', due_offset_days: Math.max(1, Math.round(opp.deadline_offset_hours / 24) - 1), rule_id:rule, category:'Quality' });
    }
  }
  // Pad or trim to exactly 140 by adding scored items to later opportunities.
  let pad = 0;
  while (out.length < 140) {
    const opp = OPPORTUNITIES[pad % OPPORTUNITIES.length];
    const [text, section, rule] = SCORED_TEMPLATES[pad % SCORED_TEMPLATES.length];
    out.push({ id:`REQ-${String(++n).padStart(3,'0')}`, opportunity_id:opp.id, text:`${text} (annex ${Math.floor(pad / SCORED_TEMPLATES.length) + 1})`, kind:'scored', source_section:section, owner:OWNERS[pad % OWNERS.length], status:'In progress', due_offset_days:7, rule_id:rule, category:'Quality' });
    pad++;
  }
  return out.slice(0, 140);
}
export const REQUIREMENTS: Requirement[] = buildRequirements();

const EVIDENCE_TEMPLATES: Array<[string,string,string[]]> = [
  ['Audited financial statement FY2024','Audit report',['audited','financial','statement','audit']],
  ['Audited financial statement FY2023 (expired copy)','Audit report',['audited','financial','statement','audit','expired']],
  ['Trade licence 2026','Registration',['trade','licence','registration']],
  ['Company registration certificate','Registration',['registration','certificate','entity']],
  ['Safeguarding policy v3','Policy',['safeguarding','children','policy']],
  ['Data protection policy v2','Policy',['data','privacy','personal','policy']],
  ['Conflict of interest declaration - signed','Declaration',['conflict','interest','declaration']],
  ['Consortium MOU - water partners','MOU',['consortium','mou','partner']],
  ['Past performance: coastal water project completion report','Completion report',['water','past performance','completion']],
  ['Past performance: digital skills training evaluation','Evaluation',['training','digital','evaluation','past performance']],
  ['Monitoring and evaluation framework','Framework',['monitoring','evaluation','indicators']],
  ['Key personnel CV pack','CV',['cv','personnel','staffing']],
  ['Tax identification certificate','Tax',['tax','vat','tin']],
  ['Match contribution letter - board approved','Letter',['match','contribution','co-financing']],
  ['Bank statement summary Q2','Finance',['bank','financial','turnover']],
  ['Turnover certificate from auditor','Finance',['turnover','revenue','financial capacity']],
  ['Risk register template with mitigations','Template',['risk','mitigation']],
  ['Sustainability plan outline','Plan',['sustainability','plan']],
];
function buildEvidence(): Evidence[] {
  const out: Evidence[] = [];
  for (let i = 0; i < 36; i++) {
    const [title, type, tags] = EVIDENCE_TEMPLATES[i % EVIDENCE_TEMPLATES.length];
    const expired = title.includes('expired') || i === 20;
    out.push({
      id:`EV-${String(i + 1).padStart(2,'0')}`,
      title: i < EVIDENCE_TEMPLATES.length ? title : `${title} - copy ${Math.floor(i / EVIDENCE_TEMPLATES.length) + 1}`,
      type, issued_offset_days: -400 + i * 9,
      expiry_offset_days: expired ? -30 : 180 + i * 7,
      summary:`Sample evidence record for ${title.toLowerCase()}. Synthetic document metadata only.`,
      tags,
    });
  }
  return out;
}
export const EVIDENCE: Evidence[] = buildEvidence();

export const SECTIONS: Section[] = [
  { id:'SEC-01', opportunity_id:'OPP-02', title:'Technical approach', word_limit:800, draft_text:'', status:'Drafting' },
  { id:'SEC-02', opportunity_id:'OPP-02', title:'Past performance', word_limit:500, draft_text:'', status:'Drafting' },
  { id:'SEC-03', opportunity_id:'OPP-02', title:'Monitoring and evaluation', word_limit:400, draft_text:'', status:'Not started' },
  { id:'SEC-04', opportunity_id:'OPP-03', title:'Platform architecture', word_limit:700, draft_text:'', status:'Not started' },
  { id:'SEC-05', opportunity_id:'OPP-03', title:'Implementation plan', word_limit:600, draft_text:'', status:'Not started' },
  { id:'SEC-01B', opportunity_id:'OPP-01', title:'Training methodology', word_limit:600, draft_text:'', status:'Drafting' },
];

export const BUDGET_LINES: BudgetLine[] = [
  { id:'BL-01', opportunity_id:'OPP-02', category:'personnel', label:'Senior engineer days', quantity:120, unit_cost:450, currency:'USD' },
  { id:'BL-02', opportunity_id:'OPP-02', category:'personnel', label:'Field coordinator days', quantity:200, unit_cost:180, currency:'USD' },
  { id:'BL-03', opportunity_id:'OPP-02', category:'travel', label:'Field travel trips', quantity:40, unit_cost:350, currency:'USD' },
  { id:'BL-04', opportunity_id:'OPP-02', category:'equipment', label:'Water quality kits', quantity:60, unit_cost:900, currency:'USD' },
  { id:'BL-05', opportunity_id:'OPP-02', category:'other_direct', label:'Community workshops', quantity:24, unit_cost:1200, currency:'USD' },
  { id:'BL-06', opportunity_id:'OPP-03', category:'personnel', label:'Platform architect days', quantity:90, unit_cost:600, currency:'USD' },
  { id:'BL-07', opportunity_id:'OPP-03', category:'equipment', label:'Clinic tablets', quantity:300, unit_cost:220, currency:'USD' },
  { id:'BL-08', opportunity_id:'OPP-03', category:'other_direct', label:'Training sessions', quantity:30, unit_cost:800, currency:'USD' },
];

export const DEFAULT_POLICIES: Record<string, string> = {
  freeze_buffer_days: '3',
  readiness_threshold: '85',
  sample_usd_bdt_rate: '122',
  escalation_hours: '72',
};
export const SEED_DATE_LABEL = 'Sample rate 1 USD = 122 BDT, seed date 2026-12-26';
