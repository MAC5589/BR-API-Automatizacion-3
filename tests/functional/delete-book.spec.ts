import { test, expect } from '../fixtures/library.fixture';
import {
  createBookData,
  expectedBookId,
  nonexistentBookId
} from '../../src/data/book.factory';
import {
  expectDeleteBookContract,
  expectFastResponse,
  expectJsonContentType,
  extractMessage,
  safeResponseBody
} from '../../src/assertions/library.assertions';
import type { MessageResponse } from '../../src/models/book.models';
import { env } from '../../src/config/env';

test.describe('POST /DeleteBook.php - pruebas funcionales', () => {
  test('elimina un libro y valida status, contrato y tiempo', async ({
    libraryClient
  }) => {
    const book = createBookData();
    const id = expectedBookId(book);

    const creation = await libraryClient.addBook(book);
    expect(creation.response.status()).toBe(200);

    const { response, durationMs } =
      await libraryClient.deleteBook({ ID: id });
    const body = (await response.json()) as MessageResponse;

    expect(response.status()).toBe(200);
    expectJsonContentType(response);
    expectFastResponse(durationMs);
    expectDeleteBookContract(body);
  });

  test('retorna status y mensaje esperados al eliminar un libro inexistente', async ({
    libraryClient
  }) => {
    const { response, durationMs } = await libraryClient.deleteBook({
      ID: nonexistentBookId()
    });
    const body = await safeResponseBody(response);

    expect(response.status()).toBe(env.deleteNotFoundStatus);
    expectFastResponse(durationMs);
    expect(extractMessage(body)).toBe(env.deleteNotFoundMessage);
  });
});
