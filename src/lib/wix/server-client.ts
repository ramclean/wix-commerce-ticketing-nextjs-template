import { cookies } from 'next/headers';
import { WIX_REFRESH_TOKEN, parseRefreshToken } from './auth';
import { createServerWixClient } from './client';

/**
 * Creates a server-side visitor client from the current request cookie.
 * Keep this factory in the Wix integration layer so route components do not
 * need to know how Wix authentication is stored.
 */
export async function getWixServerClient() {
  const refreshToken = parseRefreshToken(
    cookies().get(WIX_REFRESH_TOKEN)?.value
  );

  return createServerWixClient(refreshToken);
}
