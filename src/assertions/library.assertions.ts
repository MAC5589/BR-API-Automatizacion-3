import { expect, type APIResponse } from '@playwright/test';
import type {
  AddBookRequest,
  AddBookResponse,
  Book,
  MessageResponse
} from '../models/book.models';
import { expectedBookId } from '../data/book.factory';
import { env } from '../config/env';

export const expectFastResponse = (durationMs: number): void => {
  expect(
    durationMs,
    `Tiempo de respuesta ${durationMs.toFixed(2)} ms; máximo permitido ${env.maxResponseTimeMs} ms`
  ).toBeLessThan(env.maxResponseTimeMs);
};

export const expectJsonContentType = (response: APIResponse): void => {
  expect(response.headers()['content-type'] ?? '').toContain('application/json');
};

export const expectAddBookContract = (
  body: AddBookResponse,
  request: AddBookRequest
): void => {
  expect(Object.keys(body).sort()).toEqual(['ID', 'Msg']);
  expect(typeof body.Msg).toBe('string');
  expect(typeof body.ID).toBe('string');
  expect(body.Msg.toLowerCase()).toContain('successfully added');
  expect(body.ID).toBe(expectedBookId(request));
};

export const expectGetBookContract = (
  body: Book[],
  expected: AddBookRequest
): void => {
  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBeGreaterThan(0);

  const book = body[0];

  expect(Object.keys(book).sort()).toEqual(
    ['aisle', 'author', 'book_name', 'isbn'].sort()
  );

  expect(typeof book.book_name).toBe('string');
  expect(typeof book.isbn).toBe('string');
  expect(typeof book.aisle).toBe('string');
  expect(typeof book.author).toBe('string');

  expect(book.book_name).toBe(expected.name);
  expect(book.isbn).toBe(expected.isbn);
  expect(String(book.aisle)).toBe(String(expected.aisle));
  expect(book.author).toBe(expected.author);
};

export const expectDeleteBookContract = (
  body: MessageResponse
): void => {
  const keys = Object.keys(body);

  expect(keys.length).toBeGreaterThan(0);
  expect(keys.every((key) => key === 'msg' || key === 'Msg')).toBe(true);

  const message = body.msg ?? body.Msg;

  expect(typeof message).toBe('string');
  expect(message?.toLowerCase()).toContain('successfully deleted');
};

export const extractMessage = (body: unknown): string => {
  if (typeof body === 'string') {
    return body.trim();
  }

  if (Array.isArray(body)) {
    if (body.length === 0) return '';

    return extractMessage(body[0]);
  }

  if (body && typeof body === 'object') {
    const object = body as Record<string, unknown>;
    const value = object.msg ?? object.Msg ?? object.message;

    return typeof value === 'string'
      ? value.trim()
      : JSON.stringify(body);
  }

  return body == null ? '' : String(body);
};

export const safeResponseBody = async (
  response: APIResponse
): Promise<unknown> => {
  const rawBody = await response.text();

  if (!rawBody.trim()) {
    return '';
  }

  const contentType = response.headers()['content-type'] ?? '';

  if (contentType.includes('application/json')) {
    try {
      return JSON.parse(rawBody);
    } catch {
      return rawBody;
    }
  }

  return rawBody;
};
