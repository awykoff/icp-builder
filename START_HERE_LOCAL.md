# 🎯 ICP Builder Skill — Start Here (Local Mac Setup)

## Where Your Skill Lives

```
~/Documents/Claude/Claude Code/Claude Skills/icp-builder/
```

**In Finder:** `Documents > Claude > Claude Code > Claude Skills > icp-builder`

---

## ✅ What You Have

A production-ready **ICP Builder Skill** (2,500+ lines of code + documentation):

- **SKILL.md** — Detailed workflow for Claude integration
- **README.md** — Full usage guide + examples
- **SETUP.md** — Installation + Google Forms setup
- **scripts/build-icp.js** — Core ICP generation engine
- **scripts/google-forms-intake.js** — Google Forms automation
- **examples/** — Sample test data

---

## 🚀 Quick Start (3 minutes)

### Step 1: Open Terminal
```bash
# Copy-paste this into Terminal:
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Test It Works
```bash
node scripts/build-icp.js --input examples/sample-intake.json --output test-icp.json --markdown
```

### Step 4: Check Results
```bash
cat test-icp.json    # Structured ICP (for systems)
cat test-icp.md      # Readable brief (for teams)
```

**✅ Done!** You now have ICPs generated.

---

## 📊 What It Does

### Input
- Client intake forms (JSON, CSV, Google Forms)
- Marketing questionnaire responses
- Firmographics + psychographics data

### Output
```
test-icp.json → Structured profile (company size, industries, pain points, KPIs)
test-icp.md   → Campaign brief (firmographics, psychographics, GTM strategy)
```

### Example Output
```json
{
  "company_name": "TechFlow Solutions",
  "segments": [{
    "name": "Enterprise High-Intent",
    "firmographics": {"industries": ["SaaS"], "company_size": "201-500"},
    "psychographics": {"pain_points": ["Long sales cycles"], "job_titles": ["VP Sales"]},
    "campaign_fit": "High"
  }],
  "confidence_score": 0.95
}
```

---

## 💡 Common Usage Patterns

### Pattern 1: Single Client
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
node scripts/build-icp.js --input client-intake.json --output client-icp.json --markdown
```

### Pattern 2: Batch Multiple Clients
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
node scripts/build-icp.js --input all-clients.csv --format csv --output icp-library.json --markdown
```

### Pattern 3: Auto-Process Google Forms (Optional)
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
node scripts/google-forms-intake.js --form-id YOUR_FORM_ID --poll --poll-interval 15
```

---

## 📚 Documentation

| File | Purpose | Read When |
|------|---------|-----------|
| **README.md** | Full guide + examples | Want to learn all features |
| **SETUP.md** | Installation + Google Forms | Setting up automation |
| **SKILL.md** | Technical details | Deep dive on workflow |

---

## 🎯 Next Steps (In Order)

### Today (15 min)
- [ ] Open Terminal
- [ ] Navigate to: `~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/`
- [ ] Run: `npm install`
- [ ] Test: `node scripts/build-icp.js --input examples/sample-intake.json --markdown`
- [ ] Review the JSON + Markdown outputs

### This Week (1 hour)
- [ ] Create your own intake file (JSON format)
- [ ] Generate ICP from it
- [ ] Share Markdown brief with your team
- [ ] Discuss findings

### Next Week (Optional, 2-3 hours)
- [ ] Set up Google Forms for automated intake
- [ ] Configure Slack notifications
- [ ] Process 2-3 more clients to build library

---

## ⚡ Quick Commands (Copy & Paste)

```bash
# Navigate to skill
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

# Install (only needed once)
npm install

# Generate single ICP
node scripts/build-icp.js --input my-intake.json --output my-icp.json --markdown

# Batch process CSV
node scripts/build-icp.js --input clients.csv --format csv --output icp-library.json --markdown

# View results
cat my-icp.json
cat my-icp.md

# List files in skill
ls -la
```

---

## ✨ Key Features

✅ Parse intake forms (JSON, CSV, Google Forms)  
✅ Extract firmographics (industry, company size, location)  
✅ Identify psychographics (pain points, values, goals)  
✅ Segment customers (1-3 primary segments)  
✅ Generate campaign strategy (LinkedIn, email, ABM)  
✅ Dual output (JSON + Markdown)  
✅ Confidence scoring (0-1.0 data quality)  
✅ Auto-process Google Forms (optional)  
✅ Slack notifications (optional)  

---

## 🆘 Troubleshooting

### "command not found: node"
→ Install Node.js from nodejs.org

### "npm install" fails
→ Make sure you're in the right directory:
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
pwd  # Should show that path
npm install
```

### Low confidence score?
→ The script will flag missing data. Schedule a discovery call to fill gaps.

### Questions?
→ See README.md, SETUP.md, or SKILL.md for details.

---

## 📍 Your Folder Structure

```
~/Documents/Claude/Claude Code/Claude Skills/
├── icp-builder/          ← You are here
│   ├── README.md
│   ├── SKILL.md
│   ├── SETUP.md
│   ├── package.json
│   ├── scripts/
│   │   ├── build-icp.js
│   │   └── google-forms-intake.js
│   └── examples/
│       ├── sample-intake.json
│       └── sample-intake.csv
└── Claude Skills.md
```

---

## 🎁 You're All Set!

Everything is installed and ready to use. Start with:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
npm install
node scripts/build-icp.js --input examples/sample-intake.json --markdown
```

Then read **README.md** for full features.

---

**Questions?** Check README.md, SETUP.md, or SKILL.md in your skill folder.

**Happy ICP building!** 🚀
