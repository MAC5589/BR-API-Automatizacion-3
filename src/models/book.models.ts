export interface AddBookRequest {
  name: string;
  isbn: string;
  aisle: string;
  author: string;
}

export interface AddBookResponse {
  Msg: string;
  ID: string;
}

export interface Book {
  book_name: string;
  isbn: string;
  aisle: string;
  author: string;
}

export interface DeleteBookRequest {
  ID: string;
}

export interface MessageResponse {
  msg?: string;
  Msg?: string;
}
