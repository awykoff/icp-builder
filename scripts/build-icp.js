#!/usr/bin/env node

/**
 * ICP Builder: Intake Form Parser & ICP Generator
 */

const fs = require('fs');
const path = require('path');

class ICPBuilder {
  constructor(options = {}) {
    this.options = options;
  }

  parseIntake(data, format = 'json') {
    if (format === 'json') {
      return typeof data === 'string' ? JSON.parse(data) : data;
    }
    if (format === 'csv') {
      return this.parseCSV(data);
    }
    return data;
  }

  parseCSV(csvString) {
    const lines = csvString.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const obj = {};
      const values = lines[i].split(',');
      headers.forEach((header, idx) => {
        obj[header] = values[idx] ? values[idx].trim() : '';
      });
      rows.push(obj);
    }
    return rows;
  }

  extractFirmographics(intake) {
    return {
      company_name: intake.company_name || intake['Company Name'] || 'Unknown',
      company_size: this.normalizeCompanySize(intake.company_size || intake['Company Size']),
      industries: this.normalizeArray(intake.industry || intake['Primary Industry/Industries']),
      revenue_range: intake.revenue || intake['Annual Revenue'] || null,
      geographies: this.normalizeArray(intake.location || intake['Geographical Location(s)']),
    };
  }

  extractPsychographics(intake) {
    return {
      pain_points: this.normalizeArray(intake.pain_points || intake['Pain Points']),
      core_values: this.normalizeArray(intake.core_values || intake['Psychographics']),
      job_titles: this.normalizeArray(intake.job_titles || intake['Key Job Titles/Roles']),
      decision_makers: intake.decision_makers || intake['Buying Decision-Makers vs. Influencers'],
      messaging_tone: intake.tone || intake['Messaging Preferences -- Tone and Style'] || 'Professional',
    };
  }

  normalizeCompanySize(sizeInput) {
    if (!sizeInput) return null;
    const size = sizeInput.toString().toLowerCase();
    if (size.includes('1-50') || size.includes('startup')) return '1-50';
    if (size.includes('51-200')) return '51-200';
    if (size.includes('201-500')) return '201-500';
    if (size.includes('501-1000')) return '501-1000';
    if (size.includes('1000-5000')) return '1000-5000';
    if (size.includes('5000+') || size.includes('enterprise')) return '5000+';
    return size;
  }

  normalizeArray(input) {
    if (!input) return [];
    if (Array.isArray(input)) return input.filter(i => i).map(i => i.trim());
    if (typeof input === 'string') {
      return input.split(/[,;]/).map(i => i.trim()).filter(i => i.length > 0);
    }
    return [];
  }

  scoreCompleteness(firmographics, psychographics) {
    let score = 0, maxScore = 0;
    const firmFields = ['company_name', 'company_size', 'industries', 'geographies'];
    firmFields.forEach(field => {
      maxScore += 1;
      if (firmographics[field] && firmographics[field].length > 0) score += 1;
    });
    const psychFields = ['pain_points', 'core_values', 'job_titles'];
    psychFields.forEach(field => {
      maxScore += 1;
      if (psychographics[field] && psychographics[field].length > 0) score += 1;
    });
    return Math.round((score / maxScore) * 100) / 100;
  }

  buildICPJSON(intake) {
    const firmographics = this.extractFirmographics(intake);
    const psychographics = this.extractPsychographics(intake);
    const confidenceScore = this.scoreCompleteness(firmographics, psychographics);

    return {
      icp_id: `icp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      company_name: firmographics.company_name,
      firmographics: firmographics,
      psychographics: psychographics,
      confidence_score: confidenceScore,
      generated_at: new Date().toISOString()
    };
  }

  buildMarkdown(icpJSON) {
    let markdown = `# ICP Profile: ${icpJSON.company_name}\n\n`;
    markdown += `**Generated:** ${new Date(icpJSON.generated_at).toLocaleDateString()}\n`;
    markdown += `**Confidence Score:** ${(icpJSON.confidence_score * 100).toFixed(0)}%\n\n`;

    markdown += `## Firmographics\n`;
    markdown += `- **Industries:** ${icpJSON.firmographics.industries.join(', ') || 'TBD'}\n`;
    markdown += `- **Company Size:** ${icpJSON.firmographics.company_size || 'TBD'}\n`;
    markdown += `- **Geographies:** ${icpJSON.firmographics.geographies.join(', ') || 'TBD'}\n\n`;

    markdown += `## Psychographics\n`;
    markdown += `- **Pain Points:** ${icpJSON.psychographics.pain_points.join(', ') || 'TBD'}\n`;
    markdown += `- **Values:** ${icpJSON.psychographics.core_values.join(', ') || 'TBD'}\n`;
    markdown += `- **Target Job Titles:** ${icpJSON.psychographics.job_titles.join(', ') || 'TBD'}\n`;
    markdown += `- **Decision Makers:** ${icpJSON.psychographics.decision_makers || 'TBD'}\n`;

    return markdown;
  }

  process(intakeData, format = 'json') {
    const parsed = this.parseIntake(intakeData, format);
    const intakeList = Array.isArray(parsed) ? parsed : [parsed];

    const results = {
      summary: { total_intakes: intakeList.length, generated_at: new Date().toISOString(), profiles: [] },
      profiles: []
    };

    intakeList.forEach(intake => {
      const icpJSON = this.buildICPJSON(intake);
      const icpMarkdown = this.buildMarkdown(icpJSON);
      results.profiles.push({ json: icpJSON, markdown: icpMarkdown });
      results.summary.profiles.push({
        company: icpJSON.company_name,
        confidence: icpJSON.confidence_score
      });
    });

    return results;
  }
}

function main() {
  const args = process.argv.slice(2);
  let inputFile, outputFile, format = 'json', markdown = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--input') inputFile = args[++i];
    if (args[i] === '--output') outputFile = args[++i];
    if (args[i] === '--format') format = args[++i];
    if (args[i] === '--markdown') markdown = true;
  }

  if (!inputFile) {
    console.error('Usage: node build-icp.js --input <file> [--output <file>] [--format json|csv] [--markdown]');
    process.exit(1);
  }

  try {
    const data = fs.readFileSync(inputFile, 'utf-8');
    const builder = new ICPBuilder();
    const results = builder.process(data, format);

    if (outputFile) {
      fs.writeFileSync(outputFile, JSON.stringify(results.profiles.map(p => p.json), null, 2));
      console.log(`✅ JSON output: ${outputFile}`);
    } else {
      console.log(JSON.stringify(results, null, 2));
    }

    if (markdown && outputFile) {
      const mdFile = outputFile.replace('.json', '.md');
      let mdContent = `# ICP Profiles\n\n${results.profiles.map((_, idx) => results.profiles[idx].markdown).join('\n\n---\n\n')}`;
      fs.writeFileSync(mdFile, mdContent);
      console.log(`✅ Markdown output: ${mdFile}`);
    }

    console.log(`\n📊 Summary:\n${JSON.stringify(results.summary, null, 2)}`);
  } catch (err) {
    console.error(`❌ Error: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { ICPBuilder };
if (require.main === module) {
  main();
}
