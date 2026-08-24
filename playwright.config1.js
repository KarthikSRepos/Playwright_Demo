// @ts-check

const { devices } = require('@playwright/test');
const { worker } = require('node:cluster');
const { trace } = require('node:console');
const config = {
  testDir: './tests',
  timeout: 30 * 1000,
  workers:3,
  expect: {
    timeout: 5000
  },
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot : 'on',
        trace : 'on'
        /* Base URL to use in actions like `await page.goto('')`. */
        // baseURL: 'http://localhost:3000',
      }
    },
        {
      name: 'Safari',
      use: {
        browserName: 'webkit',
        headless: false
        /* Base URL to use in actions like `await page.goto('')`. */
        // baseURL: 'http://localhost:3000',
      }      
    }
  ]

  
};

module.exports = config

