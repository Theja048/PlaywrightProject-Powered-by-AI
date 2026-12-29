const { spawnSync } = require('node:child_process');
const { existsSync, mkdirSync, readdirSync, rmSync } = require('node:fs');
const path = require('node:path');
const { createExtentReport } = require('./utils/create-extent-report.cjs');

const reportDirectory = path.resolve(__dirname, '..', 'reports');
const allureResultsDirectory = path.join(reportDirectory, 'allure-results');
const allureReportDirectory = path.join(reportDirectory, 'allure-report');
const cucumberResultsPath = path.join(reportDirectory, 'cucumber-results.json');
const extentReportPath = path.join(reportDirectory, 'extent-report.html');
const cucumberCliPath = path.join(
  __dirname,
  'node_modules',
  '@cucumber',
  'cucumber',
  'bin',
  'cucumber.js',
);
const allureCliPath = path.join(
  __dirname,
  'node_modules',
  'allure-commandline',
  'bin',
  'allure',
);

mkdirSync(reportDirectory, { recursive: true });
rmSync(allureResultsDirectory, { recursive: true, force: true });
rmSync(allureReportDirectory, { recursive: true, force: true });
rmSync(cucumberResultsPath, { force: true });
rmSync(extentReportPath, { force: true });
mkdirSync(allureResultsDirectory, { recursive: true });

const cucumberRun = spawnSync(
  process.execPath,
  [cucumberCliPath, '--config', 'cucumber.runner.cjs', ...process.argv.slice(2)],
  {
    cwd: __dirname,
    stdio: 'inherit',
  },
);

let exitCode = cucumberRun.status ?? 1;
if (cucumberRun.error) {
  console.error('Failed to start Cucumber:', cucumberRun.error);
  exitCode = 1;
}

if (existsSync(cucumberResultsPath)) {
  try {
    createExtentReport(reportDirectory);
  } catch (error) {
    console.error('Failed to generate the Extent-style HTML report:', error);
    exitCode = 1;
  }
} else if (cucumberRun.status === 0) {
  console.error('Cucumber passed without producing JSON results; no Extent-style report was generated.');
  exitCode = 1;
}

const hasAllureResults =
  existsSync(allureResultsDirectory) && readdirSync(allureResultsDirectory).length > 0;
if (hasAllureResults) {
  const allureRun = spawnSync(
    process.execPath,
    [allureCliPath, 'generate', allureResultsDirectory, '--clean', '-o', allureReportDirectory],
    {
      cwd: __dirname,
      stdio: 'inherit',
    },
  );
  if (allureRun.error) {
    console.error('Failed to generate the Allure report:', allureRun.error);
    exitCode = 1;
  } else if (allureRun.status !== 0) {
    console.error('Allure report generation failed.');
    exitCode = allureRun.status ?? 1;
  } else {
    console.log(`Allure HTML report generated at ${allureReportDirectory}`);
  }
} else if (cucumberRun.status === 0) {
  console.error('Cucumber passed without producing Allure results; no report was generated.');
  exitCode = 1;
} else {
  console.error(
    `Allure report generation skipped: Cucumber exited with status ${cucumberRun.status ?? 'unknown'} before producing results.`,
  );
}

if (cucumberRun.status !== 0) {
  exitCode = cucumberRun.status ?? 1;
}
process.exitCode = exitCode;
