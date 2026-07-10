import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const rawBaseUrl =
  process.env.BASE_URL ?? 'https://rahulshettyacademy.com/Library';

const baseURL = rawBaseUrl.endsWith('/')
  ? rawBaseUrl
  : `${rawBaseUrl}/`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  retries: process.env.CI ? 1 : 0,

  // Es una API pública. Un solo worker evita sobrecargarla y reduce ruido
  // en las mediciones del requisito de 500 ms.
  workers: 1,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright', open: 'never' }],
    ['junit', { outputFile: 'reports/playwright/results.xml' }],
    ['json', { outputFile: 'reports/playwright/results.json' }]
  ],
  use: {
    baseURL,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    }
  }
});
