import { test, expect } from '../fixtures/library.fixture';
import {
  createBookData,
  expectedBookId,
  nonexistentBookId
} from '../../src/data/book.factory';
import {
  expectFastResponse,
  expectGetBookContract,
  expectJsonContentType,
  extractMessage,
  safeResponseBody
} from '../../src/assertions/library.assertions';
import type { Book } from '../../src/models/book.models';
import { env } from '../../src/config/env';

test.describe('GET /GetBook.php - pruebas funcionales', () => {
  test('obtiene un libro y valida status, contrato y tiempo', async ({
    libraryClient
  }) => {
    const book = createBookData();
    const id = expectedBookId(book);

    const creation = await libraryClient.addBook(book);
    expect(creation.response.status()).toBe(200);

    const { response, durationMs } = await libraryClient.getBookById(id);
    const body = (await response.json()) as Book[];

    expect(response.status()).toBe(200);
    expectJsonContentType(response);
    expectFastResponse(durationMs);
    expectGetBookContract(body, book);

    await libraryClient.deleteBook({ ID: id });
  });

  test('retorna status y mensaje esperados para un libro inexistente', async ({
    libraryClient
  }) => {
    const { response, durationMs } =
      await libraryClient.getBookById(nonexistentBookId());
    const body = await safeResponseBody(response);

    expect(response.status()).toBe(env.getNotFoundStatus);
    expectFastResponse(durationMs);
    expect(extractMessage(body)).toBe(env.getNotFoundMessage);
  });
});
