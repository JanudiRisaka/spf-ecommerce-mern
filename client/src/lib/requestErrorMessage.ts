import axios from 'axios';

export function requestErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    const response = error.response;
    if (!response) return 'Could not reach the server. Check your connection and try again.';
    if (response.status < 500 && typeof response.data?.message === 'string' && response.data.message.trim()) {
      return response.data.message;
    }
    return fallback;
  }
  return error instanceof Error && error.message ? error.message : fallback;
}
