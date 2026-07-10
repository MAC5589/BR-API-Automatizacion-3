const numberFromEnv = (name: string, fallback: number): number => {
  const raw = process.env[name];
  if (!raw) return fallback;

  const parsed = Number(raw);
  if (Number.isNaN(parsed)) {
    throw new Error(`La variable ${name} debe ser numérica. Valor recibido: ${raw}`);
  }
  return parsed;
};

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://rahulshettyacademy.com/Library',
  maxResponseTimeMs: numberFromEnv('MAX_RESPONSE_TIME_MS', 500),
  invalidAisleStatus: numberFromEnv('INVALID_AISLE_STATUS', 500),
  getNotFoundStatus: numberFromEnv('GET_NOT_FOUND_STATUS', 404),
  getNotFoundMessage:
    process.env.GET_NOT_FOUND_MESSAGE ??
    'The book by requested bookid / author name does not exists!',
  deleteNotFoundStatus: numberFromEnv('DELETE_NOT_FOUND_STATUS', 404),
  deleteNotFoundMessage:
    process.env.DELETE_NOT_FOUND_MESSAGE ??
    'Delete Book operation failed, looks like the book doesnt exists'
};
