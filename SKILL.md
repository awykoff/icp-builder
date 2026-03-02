---
name: icp-builder
description: |
  Build and refine Ideal Customer Profiles (ICPs) from agency client intake data. Use this skill whenever:
  - A user has completed a marketing agency client intake form (Google Forms, Notion, ServiceNow, etc.)
  - You need to extract target audience characteristics (industry, company size, job titles, pain points, geographies)
  - You're structuring customer profile data for LinkedIn B2B campaigns, cold email sequences, or account-based marketing
  - You need to generate actionable ICP documents for sales/marketing alignment
  - You're analyzing competitor benchmarks, psychographics, or buying decision workflows
  This skill parses intake responses, identifies patterns across firmographics & psychographics, and outputs ICPs in both structured JSON (for APIs/automations) and human-readable Markdown (for campaigns/proposals).
---

# ICP Builder for Marketing Agencies

Extract, structure, and generate **Ideal Customer Profiles** from agency intake forms. This skill processes raw client intake data and transforms it into actionable ICPs suitable for B2B marketing campaigns, lead scoring, and account selection.

**Location:** `~/Documents/Claude/Claude Code/Claude Skills/icp-builder/`

## Quick Access

On your Mac, navigate to:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
```

Or in Finder: `Documents > Claude > Claude Code > Claude Skills > icp-builder`

## Core Workflow

1. **Ingest intake form data** — Accept responses from Google Forms, Notion, ServiceNow, or raw text
2. **Extract profile components** — Parse firmographics, psychographics, buying signals, and pain points
3. **Synthesize ICP definitions** — Combine data into structured persona profiles
4. **Generate outputs** — Produce both JSON (API-ready) and Markdown (human-readable)
5. **Map to campaign strategies** — Link ICPs to LinkedIn, email, and account-based tactics

---

## When to Use This Skill

**Triggers:**
- "Build an ICP from this intake form"
- "Extract target audience profiles from client responses"
- "I need an ICP for our LinkedIn B2B campaign"
- "Parse this Notion client intake and structure the target market"
- "Create buyer personas from our intake data"
- "Generate firmographic & psychographic profiles for account selection"

**Non-triggers:**
- General marketing strategy questions (use broader marketing guidance)
- Form creation/design (use form-building skills)
- Email template drafting (use email composition skills)

---

## Input Formats Accepted

### Intake Form Data
- **Google Forms responses** — JSON export or CSV
- **Notion database rows** — Exported as JSON or CSV
- **ServiceNow Creator Studio submissions** — JSON or structured text
- **Raw text** — Semi-structured or unstructured responses
- **CSV/Excel uploads** — Multiple rows of intake data

### Data Structure Expected
Intake forms should include responses to questions like:
- Company info (name, size, industry, location)
- Ideal customer profile (target buyer, job titles, industries)
- Campaign goals & KPIs
- Messaging preferences & pain points
- Content preferences & buying process
- Existing tools & compliance requirements

---

## Output Formats

### 1. JSON ICP Profile (Structured)
```json
{
  "icp_id": "generated-id",
  "company_name": "Client Company Name",
  "primary_icebreaker_segment": "Firmographic group 1",
  "segments": [
    {
      "segment_name": "High-Intent Enterprise",
      "firmographics": {
        "industries": ["SaaS", "FinTech"],
        "company_size_range": "500-5000",
        "annual_revenue_range": "$50M+",
        "geographies": ["US", "Canada"]
      },
      "psychographics": {
        "core_values": ["efficiency", "innovation"],
        "pain_points": ["lead gen bottleneck", "sales cycle length"],
        "job_titles": ["VP Sales", "Sales Director"],
        "decision_makers_vs_influencers": "VP Sales (maker), SDRs (influencers)"
      },
      "buying_signals": [
        "Recently hired VP Sales",
        "Expanded headcount",
        "Competitive positioning"
      ],
      "content_preferences": {
        "formats": ["case studies", "ROI calculators"],
        "tone": "Professional but conversational",
        "topics_to_avoid": ["cost-cutting", "layoffs"]
      },
      "campaign_fit": {
        "linkedin_readiness": "High",
        "email_readiness": "High",
        "campaign_velocity": "Quick win (3-month deal cycle)"
      }
    }
  ],
  "go_to_market": {
    "primary_channels": ["LinkedIn", "Cold Email"],
    "messaging_angle": "Extracted from intake",
    "kpi_targets": {
      "open_rate": "25%",
      "response_rate": "5%",
      "booking_rate": "2%"
    }
  },
  "generated_at": "ISO timestamp",
  "confidence_score": 0.85
}
```

### 2. Markdown ICP Document (Human-Readable)
```markdown
# ICP Profile: [Company Name]

## Primary Segments
- **Segment 1:** High-Intent Enterprise
- **Segment 2:** Mid-Market Growth (optional)

## Segment 1: High-Intent Enterprise

### Firmographics
- **Industries:** SaaS, FinTech, B2B Services
- **Company Size:** 500–5000 employees
- **Annual Revenue:** $50M+
- **Geographies:** US, Canada (East Coast priority)
- **Recent Signals:** VP Sales hire, 20%+ headcount growth

### Psychographics
- **Core Values:** Efficiency, Innovation, Data-Driven
- **Pain Points:** Long sales cycles, low pipeline generation
- **Decision Makers:** VP Sales, CRO
- **Influencers:** Sales Directors, SDRs
- **Professional Goals:** Reduce sales cycle by 30%, improve forecast accuracy

### Messaging & Content Strategy
- **Tone:** Professional but conversational
- **Angles:** ROI-focused, efficiency gains, competitive advantage
- **Avoid:** Cost-cutting, generic "growth" messaging
- **Content Formats:** Case studies, ROI calculators, competitive benchmarks

## Campaign Strategy

### LinkedIn
- **Connection Message Type:** Custom (reference recent hiring or market moves)
- **Follow-Up Cadence:** Day 1: Connect → Day 3: Value message → Day 7: Calendar link
- **Content Topics:** Sales efficiency, ABM best practices, deal velocity

### Cold Email
- **Email List:** Prospect CSV (VP Sales, Sales Director titles)
- **Subject Line Hook:** Efficiency angle ("3 ways to cut your sales cycle")
- **Platform:** HubSpot / Lemlist
- **Frequency:** 1x/week, 5 follow-ups

### Account-Based Marketing
- **Account Selection:** Target accounts from segment profile
- **Team Deployment:** 1-2 SDRs per account
- **Cadence:** Multi-touch over 2-3 months
```

---

## Processing Steps

### Step 1: Parse Intake Form
Extract responses into structured fields:
- **Company profile** (name, size, location, industry)
- **Target audience** (ICP description, job titles, pain points)
- **Campaign context** (goals, KPIs, channels, messaging)
- **Resources & constraints** (assets, compliance, approval process)

### Step 2: Identify Firmographic Patterns
Extract from responses:
- Company size ranges, industries, geographies
- Revenue/funding stage indicators
- Hiring patterns, growth signals
- Compliance requirements (GDPR, CAN-SPAM, etc.)

### Step 3: Extract Psychographic Insights
Map responses to:
- Core values & professional goals
- Pain points & decision criteria
- Content preferences & messaging tone
- Buying cycle & decision-maker hierarchy
- Competitor considerations

### Step 4: Synthesize Segments
Group related profiles into 1–3 primary segments (e.g., "Enterprise High-Intent", "Mid-Market Growth", "Emerging Tech"):
- **Segment 1** (70% focus): Primary target
- **Segment 2** (20% focus): Secondary opportunity
- **Segment 3** (10% focus): Stretch/expansion play

### Step 5: Generate Campaign Mapping
Link each segment to GTM tactics:
- **LinkedIn strategy** — Connection messaging, follow-up cadence, content angles
- **Email strategy** — List targeting, messaging, frequency
- **Messaging** — Value props, avoiding landmines, tone/style
- **KPI targets** — Expected open/response/booking rates

### Step 6: Output & Iterate
Generate:
- **JSON** for API integration, Zapier automation, or CRM import
- **Markdown** for stakeholder review, campaign briefs, sales/marketing alignment
- **Confidence score** (0–1.0) based on intake completeness

---

## Usage Examples

### Example 1: Parse Google Forms Export
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

# Single company (JSON)
node scripts/build-icp.js \
  --input my-intake.json \
  --output icp-profiles.json \
  --markdown

# Multiple companies (CSV)
node scripts/build-icp.js \
  --input intakes.csv \
  --format csv \
  --output icp-batch.json \
  --markdown

# Output to console (no file)
node scripts/build-icp.js --input intake.json
```

---

## Extraction Rules & Priorities

### Firmographics Priority
1. **Company size** — Extract from "Company Size" field or infer from "annual revenue"
2. **Industry** — Pull from "Industry" field or infer from "Ideal Customer Profile" description
3. **Geography** — Extract from "Locations Served" or "Company Address"
4. **Revenue stage** — Infer from funding signals, hiring, or revenue ranges mentioned

### Psychographics Priority
1. **Pain points** — Direct from "Pain Points" or "Goals" sections
2. **Job titles** — Extract from "Key Job Titles" or "Decision Makers" field
3. **Values/goals** — Parse from "Ideal Customer Profile" and "Psychographics" responses
4. **Buying process** — Infer from KPI targets (e.g., "5% response rate" → fast mover)

### Red Flags to Note
- Missing pain points (incomplete ICP)
- Conflicting geographies (geographic confusion)
- Vague company sizes (refine with revenue data)
- Unclear decision-maker hierarchy (flag for discovery)
- Compliance gaps (GDPR/CAN-SPAM misalignment)

---

## Integration Points

### Downstream Systems
- **CRM** (Salesforce, HubSpot) — Import ICP segments for lead scoring
- **Sales Engagement** (Outreach, Salesloft) — Map ICPs to campaign cadences
- **LinkedIn Sales Navigator** — Use firmographics for list building
- **Email Platforms** (Lemlist, Clay) — Target based on company attributes
- **Slack/Teams** — Notify sales team of new ICP definitions

### Upstream Inputs
- **Google Forms API** — Automated intake form submission ingestion
- **Notion API** — Sync client databases continuously
- **ServiceNow API** — Pull Creator Studio submissions
- **Apollo.IO** — Enrich intake with external company data (optional)

---

## Tips for Best Results

1. **Complete intake data** — Encourage clients to fill all fields (especially "Ideal Customer Profile" and "Pain Points")
2. **Specific examples** — Ask for named competitor examples, real customer references
3. **Segment clearly** — If client serves multiple verticals, ask them to prioritize primary vs. secondary segments
4. **Validate assumptions** — Cross-reference firmographics with psychographics for consistency
5. **Iterate & refine** — As campaigns launch, update ICP based on actual response patterns

---

## Files & Resources

- **Scripts/** — Node.js utilities for parsing, enriching, and mapping ICPs (optional, built into skill)
- **References/** — Templates for GTM strategy, campaign briefs, LinkedIn messaging examples
- **Examples/** — Sample intake forms, completed ICP JSONs, Markdown briefs

---

## Error Handling

### Common Issues & Solutions

| Issue | Root Cause | Solution |
|-------|-----------|----------|
| Missing firmographics | Incomplete intake form | Ask client to clarify company size, industry, location |
| Vague ICP description | Client unclear on target market | Offer market research, competitor analysis, or discovery call |
| Conflicting segments | Multiple buyer types | Segment separately; prioritize by revenue/fit |
| Compliance gaps | Missing legal review | Flag GDPR/CAN-SPAM requirements; require pre-approval |
| Weak confidence score | Sparse intake data | Suggest enrichment via Apollo.IO or LinkedIn research |

---

## Workflow Summary

```
Intake Form Data
    ↓
Parse & Extract (Firmographics + Psychographics)
    ↓
Identify Segments & Patterns
    ↓
Synthesize ICP Definitions
    ↓
Map to GTM Tactics (LinkedIn, Email, ABM)
    ↓
Generate JSON + Markdown Outputs
    ↓
Output Confidence Score & Next Steps
    ↓
Ready for Campaign Launch
```

---

## Next Steps After ICP Generation

1. **Validate with sales team** — Get VP Sales sign-off on target profiles
2. **Enrich with external data** — Use Apollo.IO to add company attributes, hiring signals
3. **Build prospect lists** — Create CSV for LinkedIn Sales Navigator or lemlist
4. **Draft campaign messaging** — Use ICP insights for LinkedIn/email sequences
5. **Set up tracking** — Monitor open rates, response rates, booking rates vs. ICP KPI targets
6. **Iterate** — Refine ICP based on campaign performance data

---

## Questions to Clarify During Intake Analysis

If intake data is incomplete, ask the client to clarify:

- **Firmographics:** "What annual revenue range are your ideal customers in?"
- **Decision makers:** "Who typically makes the final buying decision?"
- **Pain points:** "What's the #1 problem you solve for them?"
- **Buying cycle:** "How long is a typical deal cycle?"
- **Segment priority:** "If you could pick one segment to focus on first, which would it be?"
- **Message fit:** "What's your biggest differentiator vs. competitors?"

---

## Version History

- **v1.0** (Mar 2026) — Initial release: Parse intake forms → Generate JSON + Markdown ICPs
- **v1.1 (planned)** — Add Apollo.IO enrichment, Google Forms API integration
- **v1.2 (planned)** — Notion API sync, automated ICP refresh cadence

