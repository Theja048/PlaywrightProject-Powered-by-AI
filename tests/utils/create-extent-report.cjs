const { readFileSync, writeFileSync } = require('node:fs');
const path = require('node:path');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createExtentReport(reportDirectory) {
  const resultsPath = path.join(reportDirectory, 'cucumber-results.json');
  const features = JSON.parse(readFileSync(resultsPath, 'utf8'));
  const scenarios = [];

  for (const feature of features) {
    for (const scenario of feature.elements ?? []) {
      if (scenario.type !== 'scenario') continue;
      const steps = (scenario.steps ?? []).map((step) => ({
        name: `${step.keyword ?? ''}${step.name ?? ''}`,
        status: step.result?.status ?? 'unknown',
        error: step.result?.error_message ?? '',
      }));
      const passed = steps.every((step) => step.status === 'passed');
      scenarios.push({
        feature: feature.name ?? 'Feature',
        name: scenario.name ?? 'Scenario',
        status: passed ? 'Passed' : 'Failed',
        steps,
      });
    }
  }

  const passedCount = scenarios.filter((scenario) => scenario.status === 'Passed').length;
  const failedCount = scenarios.length - passedCount;
  const rows = scenarios.map((scenario) => `
    <article class="scenario ${scenario.status.toLowerCase()}">
      <h2>${escapeHtml(scenario.name)} <span>${scenario.status}</span></h2>
      <p>${escapeHtml(scenario.feature)}</p>
      <ul>${scenario.steps.map((step) => `<li><strong>${escapeHtml(step.status)}</strong> ${escapeHtml(step.name)}${step.error ? `<pre>${escapeHtml(step.error)}</pre>` : ''}</li>`).join('')}</ul>
    </article>`).join('');
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Scripted QA Extent Report</title>
  <style>
    body{font:15px/1.5 Arial,sans-serif;margin:2rem auto;max-width:900px;padding:0 1rem;color:#202124;background:#f6f8fa}
    header,.scenario{background:#fff;border:1px solid #dadce0;border-radius:8px;padding:1rem 1.25rem;margin:1rem 0}
    .summary{display:flex;gap:1rem}.summary strong{color:#137333}.summary .failed{color:#b3261e}
    .scenario h2{display:flex;justify-content:space-between;font-size:1.1rem}.scenario.passed h2 span{color:#137333}.scenario.failed h2 span{color:#b3261e}
    li{margin:.6rem 0}pre{white-space:pre-wrap;color:#b3261e}
  </style>
</head>
<body>
  <header><h1>Scripted QA Extent Report</h1><div class="summary"><span>Scenarios: ${scenarios.length}</span><strong>Passed: ${passedCount}</strong><strong class="failed">Failed: ${failedCount}</strong></div></header>
  ${rows || '<p>No scenarios were reported.</p>'}
</body>
</html>`;

  writeFileSync(path.join(reportDirectory, 'extent-report.html'), html, 'utf8');
}

module.exports = { createExtentReport };
