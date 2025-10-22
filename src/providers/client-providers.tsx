"use client";

import type { PropsWithChildren } from "react";
import { SessionProvider } from "next-auth/react";
import { RouteProvider } from "@/providers/router-provider";
import { Theme } from "@/providers/theme";

export function ClientProviders({ children }: PropsWithChildren) {
  return (
    <RouteProvider>
      <SessionProvider>
        <Theme>{children}</Theme>
      </SessionProvider>
    </RouteProvider>
  );
}
