import { test, expect } from '../fixtures/library.fixture';
import {
  createBookData,
  expectedBookId
} from '../../src/data/book.factory';
import {
  expectAddBookContract,
  expectDeleteBookContract,
  expectFastResponse,
  expectGetBookContract,
  expectJsonContentType,
  extractMessage,
  safeResponseBody
} from '../../src/assertions/library.assertions';
import type {
  AddBookResponse,
  Book,
  MessageResponse
} from '../../src/models/book.models';
import { env } from '../../src/config/env';

test.describe('Flujo integrado CRUD de dos libros', () => {
  test('crea, consulta, elimina y confirma inexistencia de ambos libros', async ({
    libraryClient
  }) => {
    const books = [
      createBookData({ name: 'Clean Architecture for Quality Engineers' }),
      createBookData({ name: 'Reliable API Automation Practices' })
    ];

    const ids: string[] = [];

    await test.step('Crear los dos libros', async () => {
      for (const book of books) {
        const { response, durationMs } = await libraryClient.addBook(book);
        const body = (await response.json()) as AddBookResponse;

        expect(response.status()).toBe(200);
        expectJsonContentType(response);
        expectFastResponse(durationMs);
        expectAddBookContract(body, book);
        expect(body.ID).toBe(expectedBookId(book));

        ids.push(body.ID);
      }
    });

    await test.step('Consultar los dos libros creados', async () => {
      for (let index = 0; index < books.length; index += 1) {
        const { response, durationMs } =
          await libraryClient.getBookById(ids[index]);
        const body = (await response.json()) as Book[];

        expect(response.status()).toBe(200);
        expectJsonContentType(response);
        expectFastResponse(durationMs);
        expectGetBookContract(body, books[index]);
      }
    });

    await test.step('Eliminar los dos libros', async () => {
      for (const id of ids) {
        const { response, durationMs } =
          await libraryClient.deleteBook({ ID: id });
        const body = (await response.json()) as MessageResponse;

        expect(response.status()).toBe(200);
        expectJsonContentType(response);
        expectFastResponse(durationMs);
        expectDeleteBookContract(body);
      }
    });

    await test.step('Confirmar que los dos libros ya no existen', async () => {
      for (const id of ids) {
        const { response, durationMs } =
          await libraryClient.getBookById(id);
        const body = await safeResponseBody(response);

        expect(response.status()).toBe(env.getNotFoundStatus);
        expectFastResponse(durationMs);
        expect(extractMessage(body)).toBe(env.getNotFoundMessage);
      }
    });
  });
});
