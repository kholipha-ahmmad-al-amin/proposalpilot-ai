// Writes seed.sql with run-relative dates from the same anchors as functions/_lib/seed.ts.
// The API serves the deterministic seed; D1 mirrors it for policies, audit and eval persistence.
import { writeFileSync } from 'node:fs';
const esc = (s) => String(s).replace(/'/g, "''");
const now = Date.now();
const iso = (hours) => new Date(now + hours * 3600_000).toISOString();
const opps = [
  ['OPP-01','Digital Skills for Rural Youth Grant','Northbridge Foundation (fictional funder)','Grant','Bangladesh',288,'Europe/London',250000,'USD','Drafting'],
  ['OPP-02','Climate Resilient Water Systems RFP','Meridian Development Fund (fictional funder)','RFP','Bangladesh',48,'Europe/London',500000,'USD','Internal Review'],
  ['OPP-03','Regional Health Data Platform Tender','Atlas Health Alliance (fictional funder)','Tender','Kenya',480,'Africa/Nairobi',800000,'USD','Eligibility Check'],
  ['OPP-04','SME Export Readiness Grant','Harbour Trade Trust (fictional funder)','Grant','Bangladesh',720,'Asia/Dhaka',150000,'USD','Go or No-Go'],
  ['OPP-05','Girls Education Innovation Fund','Brightpath Trust (fictional funder)','Grant','Bangladesh',1080,'America/New_York',600000,'USD','Drafting'],
  ['OPP-06','Municipal Waste Management RFP','CityWorks Partnership (fictional funder)','RFP','Bangladesh',432,'Asia/Dhaka',350000,'USD','Intake'],
  ['OPP-07','Agri Value Chain Digitisation Grant','TerraGrow Fund (fictional funder)','Grant','Bangladesh',1440,'Europe/Berlin',400000,'EUR','Intake'],
  ['OPP-08','Flood Early Warning Services Tender','Delta Resilience Agency (fictional funder)','Tender','Bangladesh',216,'Asia/Dhaka',900000,'USD','Freeze'],
  ['OPP-09','Youth Employment Outcomes Grant','FutureWork Foundation (fictional funder)','Grant','Bangladesh',-240,'Europe/London',300000,'USD','Submitted'],
  ['OPP-10','Clean Cooking Market Grant','Ember Alliance (fictional funder)','Grant','Bangladesh',-960,'America/New_York',200000,'USD','Won'],
  ['OPP-11','Port Logistics Study RFP','Seagate Advisory (fictional funder)','RFP','Bangladesh',-1680,'Asia/Singapore',180000,'USD','Lost'],
  ['OPP-12','Inclusive Finance Research Grant','OpenLedger Institute (fictional funder)','Grant','Bangladesh',120,'Europe/London',120000,'GBP','Clarification'],
];
const lines = [];
lines.push('DELETE FROM opportunities; DELETE FROM requirements; DELETE FROM evidence; DELETE FROM rules; DELETE FROM sections; DELETE FROM budget_lines; DELETE FROM requirement_evidence;');
for (const [id,title,funder,type,country,hours,tz,ceiling,currency,state] of opps) {
  lines.push(`INSERT INTO opportunities VALUES ('${id}','${esc(title)}','${esc(funder)}','${type}','${country}','${iso(hours)}','${tz}',${ceiling},'${currency}','https://example.invalid/portal/${id.toLowerCase()}','${state}');`);
}
const mandatory = ['Submit audited financial statement for the last two years','Provide trade licence and registration certificate','Sign conflict of interest declaration','Attach safeguarding and data protection policy','Confirm eligibility country and entity type','Meet minimum annual turnover threshold','Submit budget within the stated ceiling','Keep indirect costs at or below the funder cap','Upload files using portal naming pattern OPPID_DOCNAME.pdf under 10 MB','Provide consortium MOU naming the lead partner','Answer every mandatory question in the response template','Respect section word limits exactly as stated','Submit before the deadline in the funder time zone','Send clarification questions before the clarification deadline','Provide match contribution letter at the minimum percent','Attach CVs of key personnel with signed consent','Provide tax identification and VAT documents','Confirm no debarment or sanctions listing'];
const scored = ['Describe relevant past performance with evidence links','Show monitoring and evaluation framework with indicators','Explain sustainability plan after funding ends','Detail risk register and mitigation measures','Present staffing plan and management structure','Describe innovation compared with standard practice'];
let n = 0;
opps.forEach(([oppId], oi) => {
  const mc = oppId === 'OPP-02' ? 18 : 6 + (oi % 3);
  const sc = oppId === 'OPP-02' ? 6 : 3;
  for (let i = 0; i < mc; i++) {
    let status = 'Complete';
    if (oppId === 'OPP-02') { if (i === 0) status = 'Missing'; else if (i >= 15) status = 'In progress'; }
    lines.push(`INSERT INTO requirements VALUES ('REQ-${String(++n).padStart(3,'0')}','${oppId}','${esc(mandatory[i % mandatory.length])}','mandatory','4.${(i % 8) + 1}','Bid Lead','${status}','${iso(72).slice(0,10)}','R01');`);
  }
  for (let i = 0; i < sc; i++) {
    lines.push(`INSERT INTO requirements VALUES ('REQ-${String(++n).padStart(3,'0')}','${oppId}','${esc(scored[i % scored.length])}','scored','3.${i + 2}','Technical Lead','${i < 3 ? 'Complete' : 'In progress'}','${iso(96).slice(0,10)}','R11');`);
  }
});
let pad = 0;
while (n < 140) {
  const oppId = opps[pad % opps.length][0];
  lines.push(`INSERT INTO requirements VALUES ('REQ-${String(++n).padStart(3,'0')}','${oppId}','${esc(scored[pad % scored.length])} (annex ${Math.floor(pad / scored.length) + 1})','scored','3.2','Technical Lead','In progress','${iso(168).slice(0,10)}','R11');`);
  pad++;
}
for (let i = 0; i < 36; i++) {
  const expired = i === 1 || i === 20;
  lines.push(`INSERT INTO evidence VALUES ('EV-${String(i+1).padStart(2,'0')}','Sample evidence record ${i+1}${expired ? ' (expired)' : ''}','Document','${iso(-400*24).slice(0,10)}','${iso((expired ? -30 : 180 + i*7)*24).slice(0,10)}','Synthetic document metadata only.');`);
}
const ruleTopics = ['Mandatory missing blocks Freeze','Country eligibility','Turnover threshold','Deadline under 72 hours','Funder time zone conversion','Word limit','Indirect cost cap','Budget ceiling','Match minimum','Evidence expiry','Unsupported claim','Portal naming and size','Conflict of interest','Safeguarding and data policy','Consortium MOU','Clarification deadline','Conversion rate shown','No matching rule'];
ruleTopics.forEach((topic, i) => {
  lines.push(`INSERT INTO rules VALUES ('R${String(i+1).padStart(2,'0')}','${esc(topic)}',${100 - i * 3},'See functions/_lib/seed.ts','See functions/_lib/seed.ts');`);
});
lines.push("INSERT INTO sections VALUES ('SEC-01','OPP-02','Technical approach',800,'','Drafting');");
lines.push("INSERT INTO sections VALUES ('SEC-02','OPP-02','Past performance',500,'','Drafting');");
lines.push("INSERT INTO sections VALUES ('SEC-03','OPP-02','Monitoring and evaluation',400,'','Not started');");
lines.push("INSERT INTO sections VALUES ('SEC-04','OPP-03','Platform architecture',700,'','Not started');");
lines.push("INSERT INTO sections VALUES ('SEC-05','OPP-03','Implementation plan',600,'','Not started');");
lines.push("INSERT INTO sections VALUES ('SEC-01B','OPP-01','Training methodology',600,'','Drafting');");
lines.push("INSERT INTO budget_lines VALUES ('BL-01','OPP-02','personnel',120,450,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-02','OPP-02','personnel',200,180,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-03','OPP-02','travel',40,350,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-04','OPP-02','equipment',60,900,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-05','OPP-02','other_direct',24,1200,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-06','OPP-03','personnel',90,600,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-07','OPP-03','equipment',300,220,'USD');");
lines.push("INSERT INTO budget_lines VALUES ('BL-08','OPP-03','other_direct',30,800,'USD');");
lines.push("INSERT OR IGNORE INTO policies VALUES ('freeze_buffer_days','3');");
lines.push("INSERT OR IGNORE INTO policies VALUES ('readiness_threshold','85');");
lines.push("INSERT OR IGNORE INTO policies VALUES ('sample_usd_bdt_rate','122');");
lines.push("INSERT OR IGNORE INTO policies VALUES ('escalation_hours','72');");
writeFileSync(new URL('../seed.sql', import.meta.url), lines.join('\n') + '\n');
console.log(`seed.sql written: ${lines.length} statements, requirements=${n}`);
