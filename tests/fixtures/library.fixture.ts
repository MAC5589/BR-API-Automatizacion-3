import { test as base } from '@playwright/test';
import { LibraryClient } from '../../src/api/library.client';

type LibraryFixtures = {
  libraryClient: LibraryClient;
};

export const test = base.extend<LibraryFixtures>({
  libraryClient: async ({ request }, use) => {
    await use(new LibraryClient(request));
  }
});

export { expect } from '@playwright/test';
