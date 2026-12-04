'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext, ReactNode } from 'react';
import { ManagedUIContext } from './context';
import Cookies from 'js-cookie';
import { WIX_REFRESH_TOKEN } from '@app/constants';
import { createBrowserWixClient } from '@lib/wix/client';
import { getVisitorTokens, parseRefreshToken } from '@lib/wix/auth';

const queryClient = new QueryClient();
const refreshToken = parseRefreshToken(Cookies.get(WIX_REFRESH_TOKEN));
const wixClient = createBrowserWixClient(getVisitorTokens(refreshToken));

export type WixClient = typeof wixClient;

export const WixClientContext = createContext<WixClient>(wixClient);

export const ClientProvider = ({ children }: { children: ReactNode }) => (
  <WixClientContext.Provider value={wixClient}>
    <ManagedUIContext>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ManagedUIContext>
  </WixClientContext.Provider>
);
