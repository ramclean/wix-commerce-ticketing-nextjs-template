import { createClient, OAuthStrategy } from '@wix/sdk';
import { collections, products } from '@wix/stores';
import {
  backInStockNotifications,
  currentCart,
  checkout as ecomCheckout,
  orders,
} from '@wix/ecom';
import {
  wixEventsV2 as wixEvents,
  orders as eventOrders,
  schedule,
} from '@wix/events';
import { redirects } from '@wix/redirects';
import type { RefreshToken, Tokens } from '@wix/sdk';
import { getVisitorTokens, getWixClientId } from './auth';

const browserModules = {
  products,
  collections,
  currentCart,
  backInStockNotifications,
  wixEvents,
  checkout: eventOrders,
  redirects,
};

const serverModules = {
  products,
  collections,
  wixEvents,
  ecomCheckout,
  schedule,
  orders,
  eventOrders,
  currentCart,
  redirects,
};

export function createBrowserWixClient(tokens?: Tokens) {
  return createClient({
    modules: browserModules,
    auth: OAuthStrategy({
      clientId: getWixClientId(),
      tokens,
    }),
  });
}

export function createServerWixClient(refreshToken?: RefreshToken) {
  return createClient({
    modules: serverModules,
    auth: OAuthStrategy({
      clientId: getWixClientId(),
      tokens: getVisitorTokens(refreshToken),
    }),
  });
}

export type BrowserWixClient = ReturnType<typeof createBrowserWixClient>;
export type ServerWixClient = ReturnType<typeof createServerWixClient>;
