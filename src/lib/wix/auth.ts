import type { RefreshToken, Tokens } from '@wix/sdk';

export const WIX_REFRESH_TOKEN = 'wix_refreshToken';

export function getWixClientId(): string {
  const clientId = process.env.NEXT_PUBLIC_WIX_CLIENT_ID;

  if (!clientId) {
    throw new Error(
      'NEXT_PUBLIC_WIX_CLIENT_ID is required to use the Wix integration'
    );
  }

  return clientId;
}

export function parseRefreshToken(value?: string): RefreshToken | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const parsed: unknown = JSON.parse(value);
    const candidate = parsed as { value?: unknown };

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof candidate.value === 'string'
    ) {
      return parsed as RefreshToken;
    }
  } catch {
    // A malformed visitor cookie should be treated as a new visitor session.
  }

  return undefined;
}

export function getVisitorTokens(refreshToken?: RefreshToken):
  | Pick<Tokens, 'refreshToken' | 'accessToken'>
  | undefined {
  return refreshToken
    ? {
        refreshToken,
        accessToken: { value: '', expiresAt: 0 },
      }
    : undefined;
}

export function serializeRefreshToken(refreshToken: RefreshToken): string {
  return JSON.stringify(refreshToken);
}
