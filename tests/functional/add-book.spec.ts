import { test, expect } from '../fixtures/library.fixture';
import { createBookData, expectedBookId } from '../../src/data/book.factory';
import {
  expectAddBookContract,
  expectFastResponse,
  expectJsonContentType,
  safeResponseBody
} from '../../src/assertions/library.assertions';
import type { AddBookResponse } from '../../src/models/book.models';
import { env } from '../../src/config/env';

test.describe('POST /Addbook.php - pruebas funcionales', () => {
  test('agrega un libro y valida status, contrato, tiempo e ID concatenado', async ({
    libraryClient
  }) => {
    const book = createBookData();

    const { response, durationMs } = await libraryClient.addBook(book);
    const body = (await response.json()) as AddBookResponse;

    expect(response.status()).toBe(200);
    expectJsonContentType(response);
    expectFastResponse(durationMs);
    expectAddBookContract(body, book);
    expect(body.ID).toBe(expectedBookId(book));

    // Limpieza para que la prueba sea repetible.
    await libraryClient.deleteBook({ ID: body.ID });
  });

  test('retorna 500 cuando aisle contiene un valor no numérico', async ({
    libraryClient
  }) => {
    const invalidBook = createBookData({ aisle: 'ABC-NOT-NUMERIC' });

    const { response, durationMs } = await libraryClient.addBook(invalidBook);
    const body = await safeResponseBody(response);

    expect(response.status()).toBe(env.invalidAisleStatus);
    expectFastResponse(durationMs);
    expect(String(body).length).toBeGreaterThan(0);
  });
});
