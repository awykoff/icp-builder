# 🖥️ ICP Builder — Local Mac Setup Instructions

Follow these exact steps to set up the ICP Builder skill on your Mac.

---

## Step 1: Create the Directory

Open **Terminal** on your Mac and paste this command:

```bash
mkdir -p ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder
```

Then verify it was created:

```bash
ls -la ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder
```

You should see an empty folder.

---

## Step 2: Navigate to the Folder

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder
```

Verify you're in the right place:

```bash
pwd
```

Should output: `/Users/infinitekb/Documents/Claude/Claude Code/Claude Skills/icp-builder`

---

## Step 3: Download Files from Claude

I've prepared all the files in your Claude downloads. You need to get these files:

**Download from Claude.ai:**
- The `icp-builder` folder (should be in your downloads or outputs)

**Or manually create them:**

If you can't find them, I'll help you create them manually. For now, copy the following files into your folder:

### 3a. Copy from Downloaded Folder

If you downloaded `icp-builder` folder from Claude:

```bash
# If it's in Downloads:
cp -r ~/Downloads/icp-builder/* ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

# Verify files are there:
ls -la ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
```

You should see:
```
README.md
SKILL.md
SETUP.md
START_HERE.md
package.json
examples/
scripts/
```

---

## Step 4: Install Node.js Dependencies

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

npm install
```

This will download required packages. Wait for it to complete (1-2 minutes).

---

## Step 5: Test Everything Works

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

node scripts/build-icp.js --input examples/sample-intake.json --output my-first-icp.json --markdown
```

You should see output like:
```
{
  "summary": {
    "total_intakes": 1,
    ...
```

---

## Step 6: Check Your Results

```bash
# View the JSON
cat my-first-icp.json

# View the Markdown
cat my-first-icp.md
```

If you see JSON and Markdown content, **you're all set!** ✅

---

## Complete File Checklist

After all steps, your folder should look like this:

```
~/Documents/Claude/Claude Code/Claude Skills/icp-builder/
├── README.md                           ✓
├── SKILL.md                            ✓
├── SETUP.md                            ✓
├── START_HERE.md                       ✓
├── package.json                        ✓
├── node_modules/                       ✓ (created by npm install)
├── scripts/
│   ├── build-icp.js                   ✓
│   └── google-forms-intake.js          ✓
└── examples/
    ├── sample-intake.json              ✓
    └── sample-intake.csv               ✓
```

Run this to verify everything:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
ls -la
ls -la scripts/
ls -la examples/
```

---

## Quick Test Commands

Once everything is set up, you can test with these commands:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

# Test 1: Single JSON intake
node scripts/build-icp.js --input examples/sample-intake.json --markdown

# Test 2: CSV batch
node scripts/build-icp.js --input examples/sample-intake.csv --format csv --markdown

# Test 3: View results
cat examples/sample-intake.md
```

---

## Troubleshooting

### Issue: "command not found: npm"
**Solution:** Install Node.js from https://nodejs.org/

```bash
# Check if Node is installed
node --version
npm --version
```

### Issue: "No such file or directory: examples/sample-intake.json"
**Solution:** Make sure you're in the right folder

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
pwd  # Should end in /icp-builder
ls -la  # Should show all the files
```

### Issue: "npm ERR! code ENOENT"
**Solution:** Run from the skill directory

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
npm install
```

### Issue: Scripts don't run
**Solution:** Make sure Node.js is properly installed

```bash
node --version  # Should be 16+
npm --version   # Should be 7+
```

---

## Using It Daily

Once set up, here's how you'll use it:

### Generate ICP for one client:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

node scripts/build-icp.js \
  --input ~/my-client-intake.json \
  --output ~/my-client-icp.json \
  --markdown

# View results
cat ~/my-client-icp.md
```

### Batch process multiple clients:

```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

node scripts/build-icp.js \
  --input ~/all-clients.csv \
  --format csv \
  --output ~/icp-library.json \
  --markdown
```

---

## Key Paths to Remember

**Skill folder:**
```
~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
```

**Run ICP generation:**
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
node scripts/build-icp.js --input <YOUR_FILE> --output <OUTPUT> --markdown
```

**Read documentation:**
```bash
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/
cat README.md
cat SETUP.md
cat SKILL.md
```

---

## Next Steps

1. ✅ Create directory
2. ✅ Copy files (from Claude downloads or manually)
3. ✅ Run `npm install`
4. ✅ Test with sample data
5. **Now:** Read README.md for all features
6. **Next:** Use with your own client intake data

---

## Terminal Cheat Sheet

```bash
# Navigate to skill
cd ~/Documents/Claude/Claude\ Code/Claude\ Skills/icp-builder/

# Verify location
pwd

# List files
ls -la

# Install dependencies (one-time)
npm install

# Generate ICP
node scripts/build-icp.js --input INPUT.json --output OUTPUT.json --markdown

# View results
cat OUTPUT.json
cat OUTPUT.md

# Read documentation
less README.md
less SETUP.md
less SKILL.md
```

---

**You're all set!** Start by reading **README.md** in your skill folder. 🚀
