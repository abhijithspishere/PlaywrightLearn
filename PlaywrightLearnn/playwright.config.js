// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',//what test to run (folder name of tests)
  timeout:40*1000, //default timeout for each test
  expect:{
    timeout:40*1000,//default timeout for expect assertions
  },
  reporter:'html', //reporter type, can be 'list', 'json', 'html', etc.
  use: {
    browserName: 'chromium', //default browser to use
    headless: false,
    //screeshot : 'on',
    //trace : 'on',

  },

  

});

module.exports = config;

