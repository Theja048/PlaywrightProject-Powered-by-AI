module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    import: ['fixtures/cucumber-world.ts', 'step-definitions/**/*.ts'],
    format: ['progress', 'allure-cucumberjs/reporter', 'json:../reports/cucumber-results.json'],
    formatOptions: { resultsDir: '../reports/allure-results' },
    parallel: 1,
  },
};
