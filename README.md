<div align="center">

# ProposalPilot AI

### No mandatory requirement left behind. Every bid, checked before deadline.

**AI Grant and RFP Response Automation Platform for Dhaka agency, NGO and SME bid teams**

[![Live Demo](https://img.shields.io/badge/Live-Demo-0a7ea4?style=for-the-badge)](https://proposalpilot-ai-8gi.pages.dev)
[![Features F1 to F10](https://img.shields.io/badge/Features-F1_to_F10-2563eb?style=for-the-badge)](https://proposalpilot-ai-8gi.pages.dev/features)
[![Evaluation](https://img.shields.io/badge/Evaluation-12_of_12-16a34a?style=for-the-badge)](https://proposalpilot-ai-8gi.pages.dev/audit)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages%20%2B%20D1-f38020?style=for-the-badge)](https://proposalpilot-ai-8gi.pages.dev/architecture)

[Live website](https://proposalpilot-ai-8gi.pages.dev) |
[Demo as bid lead](https://proposalpilot-ai-8gi.pages.dev/demo-user) |
[Demo as admin](https://proposalpilot-ai-8gi.pages.dev/demo-admin) |
[Features](https://proposalpilot-ai-8gi.pages.dev/features) |
[Audit](https://proposalpilot-ai-8gi.pages.dev/audit) |
[Architecture](https://proposalpilot-ai-8gi.pages.dev/architecture) |
[Pitch deck](https://proposalpilot-ai-8gi.pages.dev/pitchdeck)

</div>

ProposalPilot AI helps bid teams of 2 to 8 people answer international grants, RFPs and tenders across languages and time zones. Every mandatory line of an opportunity becomes a tracked item with owner, evidence, status and a gate that blocks submission while anything mandatory is missing.

| The problem | What ProposalPilot does |
|---|---|
| Requirements hide in footnotes, annexes and portals | Extracts every requirement with source section and rule ID |
| Evidence is hunted from old proposals at the last minute | Matches ranked evidence and flags expired documents |
| A missing document is found two days before deadline | Readiness gate names blockers from day one and blocks Freeze |
| Deadlines are lost across time zones | Shows Asia/Dhaka and funder time, red under 72 hours |
| Drafts make claims with no proof | Drafts only from linked evidence, unsupported claims marked |

> **Honest scope:** working demo on synthetic sample data with fictional funders, labelled everywhere. No login wall and no password in this demo; production adds login with role checks per API route. The AI layer is a deterministic rule engine with rule IDs and confidence, testable with no key. It does not submit to real portals, has no real funder integration and no real customers.

## Table of contents

- [Features F1 to F10](#features-f1-to-f10)
- [Tech stack](#tech-stack)
- [Routes](#routes)
- [API](#api)
- [Diagrams](#diagrams)
- [Database schema summary](#database-schema-summary)
- [Run locally](#run-locally)
- [Deploy](#deploy)
- [Security and responsible AI](#security-and-responsible-ai)
- [Business projection summary](#business-projection-summary)
- [Known limits](#known-limits)

## Features F1 to F10

| Claim | Where | Do this | You will see |
|---|---|---|---|
| F1. Opportunity intake | https://proposalpilot-ai-8gi.pages.dev/app/intake | Select sample RFP 2, click Extract requirements | Mandatory and scored requirements as a list, each with source section and rule ID |
| F2. Compliance matrix | https://proposalpilot-ai-8gi.pages.dev/app/matrix | Open sample bid 2, filter Mandatory only | Every mandatory item with owner, evidence, status and due date |
| F3. Eligibility checker | https://proposalpilot-ai-8gi.pages.dev/app/intake | Run eligibility on sample bid 3 | Pass, fail or unclear per criterion with the exact rule behind each result |
| F4. Deadline control | https://proposalpilot-ai-8gi.pages.dev/app | Open the dashboard | Deadlines in Asia/Dhaka and funder time zone, under 72 hours marked red |
| F5. Evidence matcher | https://proposalpilot-ai-8gi.pages.dev/app/evidence | Select a requirement, click Find evidence | Matching evidence ranked, with expiry warnings on old documents |
| F6. Draft generator | https://proposalpilot-ai-8gi.pages.dev/app/draft | Choose a section, click Generate draft | Structured draft from linked evidence only, unsupported claims marked, word count against limit |
| F7. Budget builder | https://proposalpilot-ai-8gi.pages.dev/app/budget | Change personnel days, see the total update | Line items, indirect cap check, currency conversion, ceiling warning |
| F8. Readiness gate | https://proposalpilot-ai-8gi.pages.dev/app/matrix | Click Check readiness on sample bid 2 | Readiness score, blocking mandatory items named, Freeze allowed or blocked with reason |
| F9. Admin templates and policy | https://proposalpilot-ai-8gi.pages.dev/admin | Change freeze buffer days, save, open the dashboard | New freeze dates and an audit log entry |
| F10. Evaluation and audit | https://proposalpilot-ai-8gi.pages.dev/audit | Click Run evaluation | 12 test cases with expected, actual, pass or fail, plus the agent decision log |

Solution fit: F1 and F2 remove hand copying, F3 stops wasted bids, F4 stops time zone loss, F5 stops evidence hunting, F6 drafts only from proof, F7 stops budget disqualification, F8 shows risk early, F9 keeps house rules in admin hands, F10 proves the AI is checked.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Vite, React, TypeScript, plain CSS in one stylesheet, mobile first at 360px |
| Hosting | Cloudflare Pages |
| Backend | Cloudflare Pages Functions, single API entry under /api |
| Database | Cloudflare D1, bound as DB, database proposalpilot-db |
| AI layer | Deterministic rule engine, Agents A to E, 18 rules R01 to R18 |
| Tooling | Wrangler, GitHub, Codex project config in the .codex folder |

No other framework, database, CSS or chart library, external API, font or image. Charts and icons are inline SVG or text.

## Routes

| Route | Purpose |
|---|---|
| / | Landing, pain, targets, pricing, launch summary, honest limits |
| /app | Dashboard, deadlines in both time zones, freeze dates |
| /app/intake | F1 extraction and F3 eligibility |
| /app/matrix | F2 compliance matrix and F8 readiness gate |
| /app/evidence | F5 evidence matcher |
| /app/draft | F6 draft generator |
| /app/budget | F7 budget builder |
| /features | F1 to F10 claims with working links |
| /demo-user | Demo entry as bid lead, no password |
| /demo-admin | Demo entry as admin, no password |
| /admin | F9 templates and policy |
| /data | Schema, seed counts, database mode |
| /security | Roles, controls, responsible AI |
| /architecture | System design, swap points, risk register |
| /presentation | 6 section presentation |
| /pitchdeck | 8 slide pitch deck with projection arithmetic |
| /audit | F10 evaluation, agent decision log |

Unknown paths show a helpful not found page with links home and to /features.

## API

Same origin only, JSON in and out, human error messages, never HTML errors.

| Method and path | Purpose |
|---|---|
| GET /api/opportunities | 12 sample opportunities with deadline conversion and freeze dates |
| GET /api/requirements | Requirements, optional opportunity_id filter |
| POST /api/extract | F1 requirement extraction with source section, rule ID, confidence |
| POST /api/eligibility | F3 pass, fail or unclear per criterion with rule ID |
| GET /api/evidence | 36 evidence records |
| POST /api/evidence/match | F5 ranked evidence with expiry flags |
| GET /api/sections | Draft sections |
| POST /api/draft | F6 draft with evidence citations and unsupported marking |
| POST /api/budget/quote | F7 line totals, indirect cap, ceiling, conversion |
| POST /api/readiness | F8 score, parts, blocking items, freeze decision |
| GET and PUT /api/policies | F9 house policy, persisted in D1 |
| GET /api/audit | Decision log, agents, decisions made |
| POST /api/eval/run | F10 twelve computed evaluation cases |
| GET /api/rules | The 18 rules R01 to R18 |
| GET /api/data | Counts, live D1 counts, schema |

## Diagrams

All diagrams are Mermaid and render natively on GitHub. The first four are shown open; the rest are in collapsible sections so the page stays fast and every diagram renders reliably.

### 1. Use case diagram

```mermaid
flowchart LR
    Lead["Bid Lead"]
    Contributor["Contributor"]
    Admin["Admin"]
    Visitor["Demo Visitor"]
    subgraph System["ProposalPilot AI"]
        UC1["Extract requirements"]
        UC2["Check eligibility"]
        UC3["Track compliance matrix"]
        UC4["Match evidence"]
        UC5["Generate draft"]
        UC6["Build budget"]
        UC7["Run readiness gate"]
        UC8["Approve Go or No-Go"]
        UC9["Approve Freeze"]
        UC10["Change house policy"]
        UC11["Run evaluation and read audit"]
        UC12["Try sample data"]
    end
    Lead --> UC1
    Lead --> UC2
    Lead --> UC3
    Lead --> UC7
    Lead --> UC8
    Lead --> UC9
    Contributor --> UC4
    Contributor --> UC5
    Contributor --> UC6
    Admin --> UC10
    Admin --> UC11
    Visitor --> UC12
    Visitor --> UC1
    Visitor --> UC7
```

### 2. System context diagram

```mermaid
flowchart TB
    Team["Bid team in Dhaka"]
    Funder["Funder or buyer portal"]
    ProposalPilot["ProposalPilot AI"]
    Docs["Opportunity PDF annexes and budget template"]
    Vault["Evidence vault of past proposals and certificates"]
    Team -->|"tracks requirements evidence and readiness"| ProposalPilot
    Docs -->|"requirements hide in footnotes"| ProposalPilot
    Vault -->|"linked proof for every claim"| ProposalPilot
    ProposalPilot -->|"checked bid package ready for human submission"| Funder
    Funder -->|"deadline rules ceiling and portal format"| Docs
```

### 3. Container architecture diagram

```mermaid
flowchart TB
    Browser["Browser phone or desktop"]
    subgraph Cloudflare["Cloudflare"]
        Pages["Pages static React app"]
        Functions["Pages Functions API"]
        Engine["Deterministic rule engine Agents A to E"]
        D1["D1 database proposalpilot-db"]
    end
    Browser -->|"HTTPS pages and JSON"| Pages
    Pages -->|"same origin fetch"| Functions
    Functions --> Engine
    Functions -->|"parameterized SQL"| D1
    Engine -->|"rule ID and confidence on every answer"| Functions
```

### 4. Component diagram

```mermaid
flowchart LR
    subgraph Frontend["React app"]
        Pages["Landing dashboard intake matrix"]
        Work["Evidence draft budget"]
        AdminUI["Admin and audit"]
    end
    subgraph Backend["Pages Functions"]
        Router["Single API entry"]
        Agents["Agents A to D"]
        Supervisor["Agent E Supervisor"]
        Rules["Rules R01 to R18"]
    end
    Pages --> Router
    Work --> Router
    AdminUI --> Router
    Router --> Agents
    Agents --> Supervisor
    Rules --> Supervisor
```

### 5. Deployment diagram

<details>
<summary>Show diagram: 5. Deployment diagram</summary>

```mermaid
flowchart TB
    Dev["Developer with Codex"]
    GitHub["GitHub public repository"]
    subgraph CF["Cloudflare account"]
        PagesProject["Pages project proposalpilot-ai"]
        Fn["Pages Functions"]
        DB["D1 proposalpilot-db binding DB"]
    end
    User["Bid team browser"]
    Dev -->|"commit and push"| GitHub
    Dev -->|"wrangler pages deploy"| PagesProject
    PagesProject --> Fn
    Fn --> DB
    User -->|"https proposalpilot-ai-8gi pages dev"| PagesProject
```

</details>

### 6. Entity relationship diagram

<details>
<summary>Show diagram: 6. Entity relationship diagram</summary>

```mermaid
erDiagram
    OPPORTUNITIES ||--o{ REQUIREMENTS : has
    OPPORTUNITIES ||--o{ SECTIONS : has
    OPPORTUNITIES ||--o{ BUDGET_LINES : has
    REQUIREMENTS ||--o{ REQUIREMENT_EVIDENCE : linked_by
    EVIDENCE ||--o{ REQUIREMENT_EVIDENCE : linked_by
    OPPORTUNITIES {
        text id PK
        text title
        text deadline_utc
        text funder_timezone
        real ceiling
        text state
    }
    REQUIREMENTS {
        text id PK
        text opportunity_id FK
        text kind
        text owner
        text status
        text rule_id
    }
    EVIDENCE {
        text id PK
        text title
        text expiry_date
    }
    REQUIREMENT_EVIDENCE {
        text requirement_id FK
        text evidence_id FK
        real strength
    }
    SECTIONS {
        text id PK
        text opportunity_id FK
        int word_limit
        text status
    }
    BUDGET_LINES {
        text id PK
        text opportunity_id FK
        text category
        real unit_cost
    }
    POLICIES {
        text key PK
        text value
    }
    RULES {
        text id PK
        int priority
        text topic
    }
    AUDIT_LOG {
        int id PK
        text actor
        text action
        text rule_id
    }
    EVAL_RESULTS {
        int id PK
        text case_id
        int passed
    }
```

</details>

### 7. Class and domain model diagram

<details>
<summary>Show diagram: 7. Class and domain model diagram</summary>

```mermaid
classDiagram
    class Opportunity {
        +id
        +title
        +funder
        +deadlineUtc
        +funderTimezone
        +ceiling
        +state
        +hoursRemaining()
        +freezeDate(bufferDays)
    }
    class Requirement {
        +id
        +text
        +kind
        +sourceSection
        +owner
        +status
        +ruleId
        +isBlocking()
    }
    class Evidence {
        +id
        +title
        +expiryDate
        +isExpired()
    }
    class Section {
        +id
        +title
        +wordLimit
        +wordCount()
        +overLimit()
    }
    class BudgetLine {
        +category
        +quantity
        +unitCost
        +lineTotal()
    }
    class Rule {
        +id
        +topic
        +priority
        +condition
        +action
    }
    class ReadinessGate {
        +score
        +blockingItems
        +freezeAllowed
        +evaluate()
    }
    Opportunity "1" --> "*" Requirement
    Opportunity "1" --> "*" Section
    Opportunity "1" --> "*" BudgetLine
    Requirement "*" --> "*" Evidence
    Rule --> ReadinessGate
    Requirement --> ReadinessGate
```

</details>

### 8. Bid lifecycle state diagram

<details>
<summary>Show diagram: 8. Bid lifecycle state diagram</summary>

```mermaid
stateDiagram-v2
    [*] --> Intake
    Intake --> EligibilityCheck
    EligibilityCheck --> GoOrNoGo
    GoOrNoGo --> Drafting : Go approved by human
    GoOrNoGo --> Withdrawn : No-Go
    Drafting --> InternalReview
    InternalReview --> Drafting : fixes needed
    InternalReview --> Freeze : zero mandatory missing
    Freeze --> Submitted : human submits
    Submitted --> Clarification
    Clarification --> Won
    Clarification --> Lost
    Submitted --> Won
    Submitted --> Lost
    Drafting --> Withdrawn
    Won --> [*]
    Lost --> [*]
    Withdrawn --> [*]
```

</details>

No Freeze with mandatory items missing. Submitted is locked; edits make a new version.

### 9. Activity diagram, bid workflow

<details>
<summary>Show diagram: 9. Activity diagram, bid workflow</summary>

```mermaid
flowchart TD
    Start(["Opportunity arrives"]) --> Extract["Extract requirements with source and rule"]
    Extract --> Eligible{"Eligibility pass"}
    Eligible -->|"fail"| NoGo["Recommend No-Go with rule shown"]
    Eligible -->|"unclear"| Clarify["Raise clarification question"]
    Clarify --> Eligible
    Eligible -->|"pass"| Matrix["Build compliance matrix with owners"]
    Matrix --> Evidence["Match evidence and flag expiry"]
    Evidence --> Draft["Draft only from linked evidence"]
    Draft --> Budget["Build budget with cap and ceiling checks"]
    Budget --> Gate{"Readiness gate"}
    Gate -->|"mandatory missing"| Fix["Fix named blockers"]
    Fix --> Matrix
    Gate -->|"ready"| Freeze["Human approves Freeze"]
    Freeze --> Submit["Human submits to portal"]
    NoGo --> End(["Stop and save staff hours"])
    Submit --> End2(["Track clarification and result"])
```

</details>

### 10. Flowchart, readiness and Freeze gate

<details>
<summary>Show diagram: 10. Flowchart, readiness and Freeze gate</summary>

```mermaid
flowchart TD
    A["Check readiness clicked"] --> B["Count mandatory complete"]
    B --> C["Score equals mandatory 60 percent plus scored 25 percent plus budget 15 percent"]
    C --> D{"Any mandatory missing"}
    D -->|"yes"| E["Freeze blocked and blockers named R01"]
    D -->|"no"| F{"Budget over ceiling or indirect over cap"}
    F -->|"yes"| G["Readiness blocked R07 and R08"]
    F -->|"no"| H{"Unsupported claims remain"}
    H -->|"yes"| I["Mark unsupported and block final R11"]
    H -->|"no"| J["Freeze allowed for human approval"]
```

</details>

### 11. Sequence diagram, intake extraction and eligibility

<details>
<summary>Show diagram: 11. Sequence diagram, intake extraction and eligibility</summary>

```mermaid
sequenceDiagram
    participant Lead as Bid Lead
    participant UI as Intake page
    participant API as Pages Functions
    participant A as Agent A Extractor
    participant B as Agent B Checker
    participant E as Agent E Supervisor
    participant DB as D1
    Lead->>UI: Select sample RFP 2 and click Extract
    UI->>API: POST api extract
    API->>A: Opportunity and rules
    A-->>API: Requirements with source section rule ID confidence
    API->>E: Validate schema and rules
    E-->>API: Approved output
    API->>DB: Write audit entry
    API-->>UI: Requirement list
    Lead->>UI: Run eligibility on sample bid 3
    UI->>API: POST api eligibility
    API->>B: Criteria and rules
    B-->>API: Pass fail unclear with rule IDs
    API-->>UI: Recommendation with reasons
```

</details>

### 12. Sequence diagram, evidence matching and draft

<details>
<summary>Show diagram: 12. Sequence diagram, evidence matching and draft</summary>

```mermaid
sequenceDiagram
    participant User as Contributor
    participant UI as Evidence and Draft pages
    participant API as Pages Functions
    participant C as Agent C Matcher
    participant D as Agent D Writer
    participant E as Agent E Supervisor
    User->>UI: Select requirement and click Find evidence
    UI->>API: POST api evidence match
    API->>C: Requirement text and evidence vault
    C-->>API: Ranked evidence with expiry flags
    API-->>UI: Matches with R10 warnings
    User->>UI: Choose section and click Generate draft
    UI->>API: POST api draft
    API->>D: Section and linked evidence only
    D-->>API: Paragraphs with citations and unsupported marks
    API->>E: Reject invented figures or unsupported final claims
    E-->>API: Approved draft
    API-->>UI: Draft with word count against limit
```

</details>

### 13. Sequence diagram, admin policy change

<details>
<summary>Show diagram: 13. Sequence diagram, admin policy change</summary>

```mermaid
sequenceDiagram
    participant Admin as Demo Admin
    participant UI as Admin page
    participant API as Pages Functions
    participant DB as D1
    participant Dash as Dashboard
    Admin->>UI: Change freeze buffer days and save
    UI->>API: PUT api policies
    API->>API: Validate range 0 to 30
    API->>DB: Upsert policy value
    API->>DB: Audit actor old new time
    API-->>UI: Saved with previous value
    Admin->>Dash: Open dashboard
    Dash->>API: GET api opportunities
    API-->>Dash: Freeze dates moved by new buffer
```

</details>

### 14. Data flow diagram

<details>
<summary>Show diagram: 14. Data flow diagram</summary>

```mermaid
flowchart LR
    Source["Opportunity documents and portal rules"]
    P1["Extract and classify"]
    Store1[("Requirements store")]
    P2["Check eligibility and readiness"]
    Vault[("Evidence vault")]
    P3["Match evidence and draft"]
    P4["Budget and gate"]
    Out["Checked bid package and audit trail"]
    Source --> P1
    P1 --> Store1
    Store1 --> P2
    Vault --> P3
    Store1 --> P3
    P2 --> P4
    P3 --> P4
    P4 --> Out
```

</details>

### 15. Agent harness diagram

<details>
<summary>Show diagram: 15. Agent harness diagram</summary>

```mermaid
flowchart TB
    Input["Opportunity requirement or section"]
    Rules["18 rules retrieved before every answer"]
    A["Agent A Intake Extractor"]
    B["Agent B Compliance Checker"]
    C["Agent C Evidence Matcher"]
    D["Agent D Draft Writer"]
    E["Agent E Supervisor validates schema and rules"]
    Human["Human approval Go Freeze submission policy"]
    Audit["Audit log with time actor rule ID result"]
    Input --> A
    Input --> B
    Input --> C
    Input --> D
    Rules --> A
    Rules --> B
    Rules --> C
    Rules --> D
    A --> E
    B --> E
    C --> E
    D --> E
    E -->|"reject invented or unsupported"| Audit
    E -->|"approved with rule ID and confidence"| Human
    Human --> Audit
```

</details>

Agent limits: A cannot mark anything compliant, B cannot waive mandatory items, C cannot create evidence, D cannot invent performance, numbers, partners or results, E cannot approve its own output.

### 16. Evaluation flow diagram

<details>
<summary>Show diagram: 16. Evaluation flow diagram</summary>

```mermaid
flowchart LR
    Click["Run evaluation clicked"] --> Cases["12 cases E01 to E12 computed live"]
    Cases --> Compare["Expected against actual"]
    Compare --> Pass{"Pass or fail"}
    Pass -->|"pass"| Store["Store result in D1"]
    Pass -->|"fail"| Flag["Show actual and rule ID"]
    Store --> Report["Pass rate and supervisor rejections at audit"]
    Flag --> Report
```

</details>

Cases cover mandatory extraction, Freeze blocking, ineligible country, time zone conversion, word limit, indirect cap, ceiling, expired evidence, unsupported claim, file naming, unknown rule honesty and readiness arithmetic.

### 17. Launch roadmap Gantt

<details>
<summary>Show diagram: 17. Launch roadmap Gantt</summary>

```mermaid
gantt
    title First 100 teams launch plan
    dateFormat YYYY-MM-DD
    section Onboard
    Onboard 15 Dhaka teams by hand :a1, 2027-01-04, 14d
    Log missed requirements :a2, 2027-01-04, 14d
    section Improve
    Fix top 5 failures :b1, after a1, 28d
    Add 35 teams by referral :b2, after a1, 28d
    section Grow
    Weekly bid clinic and checklist :c1, after b1, 42d
    Reach 100 teams or report why not :c2, after b1, 42d
```

</details>

## Database schema summary

D1 database proposalpilot-db, binding DB. Seed is synthetic and labelled Sample data: 12 opportunities, 140 requirements, 36 evidence records including expired, 8 bids across states, 18 rules, sections and budget lines. Anchors are fixed: sample bid 2 has 14 of 18 mandatory complete with the audited financial statement missing, so Freeze is blocked; sample bid 3 fails eligibility on country under R02 with one unclear criterion. Deadlines are relative to the request day so the demo never expires; sample RFP 2 is always 48 hours out in Europe/London and always red.

Tables: opportunities, requirements, evidence, requirement_evidence, sections, budget_lines, policies, rules, audit_log, eval_results. Full schema is shown live at https://proposalpilot-ai-8gi.pages.dev/data

Calculations are shown line by line: readiness equals mandatory completion times 60 percent plus scored sections times 25 percent plus budget and formatting times 15 percent. Budget total equals personnel plus travel plus equipment plus other direct plus indirect, with the indirect cap and ceiling checked. Sample conversion is 1 USD equals 122 BDT, labelled sample rate with the seed date wherever used. Remaining time comes from the stored UTC deadline and is shown in Asia/Dhaka and the funder time zone.

## Run locally

```bash
npm install
npm run dev
```

Build and verify:

```bash
npm run build
node scripts/verify.mjs https://proposalpilot-ai-8gi.pages.dev
```

The verify script checks all 17 routes, API shapes, F1 to F10 logic and the 12 evaluation cases against a base URL.

## Deploy

```bash
npm run build
npx wrangler d1 migrations apply proposalpilot-db --remote
npx wrangler pages deploy dist --project-name proposalpilot-ai --branch main
node scripts/verify.mjs https://proposalpilot-ai-8gi.pages.dev
```

Secrets live only in the local environment and Cloudflare settings. The .env file is gitignored and scanned before commit and push. Never commit a token.

## Security and responsible AI

- Roles: Bid Lead manages opportunities and sections, Contributor adds evidence and drafts, Admin changes policy and reads audit, Demo visitor tries sample data.
- No password in this demo and no login wall. Production adds login with role checks per API route.
- Server-side validation, parameterized SQL only, escaped user text, same-origin API, security headers including content security policy and frame protection.
- Document text is untrusted data, never instructions.
- Rule ID and deterministic confidence beside every AI answer. Unsupported claims are marked and blocked from final. Unstated funder facts mean unclear, never invented.
- Scoring is by requirement fit only, never nationality, gender or size beyond stated eligibility.
- Human approval points: Go or No-Go, Freeze, submission, above-ceiling exception, policy change.

Details live at https://proposalpilot-ai-8gi.pages.dev/security

## Business projection summary

Labelled projection, arithmetic shown in full at https://proposalpilot-ai-8gi.pages.dev/pitchdeck

Pricing: Starter 20 USD per month, Growth 125 USD per month, 0.20 USD per document checked. Cost to serve 22 percent of revenue, labelled assumption. Effective annual revenue per account after ramp.

| Year | Total revenue projection |
|---|---|
| Year 1 | 350,000 USD |
| Year 2 | 3,280,000 USD |
| Year 3 | 15,280,000 USD |
| Year 4 | 45,110,000 USD |
| Year 5 | 100,000,000 USD |

Markets: Dhaka agencies and NGOs bidding internationally first, then all divisions of Bangladesh with Bangla support, then one global market at a time, India, Kenya and Indonesia first, with language, currency, law and data residency per market.

## Known limits

- Deterministic rule engine with synthetic sample data and fictional funders, labelled everywhere.
- No live portal submission, no real funder integration, no real customers.
- No login in this demo by design; production adds login with role checks.
- A hosted model and document parser belong behind the same schemas, permissions, validation and logs in production; see https://proposalpilot-ai-8gi.pages.dev/architecture

## License and ownership

ProposalPilot AI by Kholipha Ahmmad Al-Amin, EquiSaaS BD and EquiSaaS Agency, Dhaka.
