// @ts-check

const { defineConfig } = require('@playwright/test');
const config = {
  testDir: './tests',
  timeout: 60 * 1000,
  workers:3,
  expect: {
    timeout : 5000
  },
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    browserName : 'chromium',
    channel: 'chrome',
    headless : true,
    screenshot: 'on',
    trace : 'off'
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
  }

  
};

module.exports=config

