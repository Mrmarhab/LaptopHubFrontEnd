let inMemoryAccessToken: string | null = null;

export const authTransport = {
  getAccessToken(): string | null {
    return inMemoryAccessToken;
  },
  setAccessToken(token: string | null): void {
    inMemoryAccessToken = token;
  },
  clearSession(): void {
    inMemoryAccessToken = null;
  },
};
