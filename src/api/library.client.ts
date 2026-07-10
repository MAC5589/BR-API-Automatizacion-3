import type { APIRequestContext, APIResponse } from '@playwright/test';
import type {
  AddBookRequest,
  DeleteBookRequest
} from '../models/book.models';

export interface TimedResponse {
  response: APIResponse;
  durationMs: number;
}

export class LibraryClient {
  constructor(private readonly request: APIRequestContext) {}

  private async measure(
    operation: () => Promise<APIResponse>
  ): Promise<TimedResponse> {
    const start = performance.now();
    const response = await operation();
    const durationMs = performance.now() - start;

    return { response, durationMs };
  }

  addBook(payload: AddBookRequest): Promise<TimedResponse> {
    return this.measure(() =>
      this.request.post('Addbook.php', {
        data: payload,
        failOnStatusCode: false
      })
    );
  }

  getBookById(id: string): Promise<TimedResponse> {
    return this.measure(() =>
      this.request.get('GetBook.php', {
        params: { ID: id },
        failOnStatusCode: false
      })
    );
  }

  deleteBook(payload: DeleteBookRequest): Promise<TimedResponse> {
    return this.measure(() =>
      this.request.post('DeleteBook.php', {
        data: payload,
        failOnStatusCode: false
      })
    );
  }
}
