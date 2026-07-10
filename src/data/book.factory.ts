import type { AddBookRequest } from '../models/book.models';

const compactTimestamp = (): string =>
  `${Date.now()}${Math.floor(Math.random() * 10_000)}`;

export const createBookData = (
  overrides: Partial<AddBookRequest> = {}
): AddBookRequest => {
  const unique = compactTimestamp();

  return {
    name: `Automated Testing Book ${unique}`,
    isbn: `qa${unique}`,
    aisle: `${Math.floor(100000 + Math.random() * 899999)}`,
    author: 'Quality Engineering Team',
    ...overrides
  };
};

export const expectedBookId = (book: AddBookRequest): string =>
  `${book.isbn}${book.aisle}`;

export const nonexistentBookId = (): string =>
  `missing-${compactTimestamp()}`;
