"use client";

import { TamboProvider } from "@tambo-ai/react";

export function TamboClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const apiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY;

  if (!apiKey) {
    console.error("NEXT_PUBLIC_TAMBO_API_KEY is not set");
  }

  return <TamboProvider apiKey={apiKey}>{children}</TamboProvider>;
}
