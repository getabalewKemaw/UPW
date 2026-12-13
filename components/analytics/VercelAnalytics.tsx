"use client";

import { useSyncExternalStore } from "react";
import { Analytics } from "@vercel/analytics/next";

const emptySubscribe = () => () => {};

export function VercelAnalytics() {
  const shouldRender = useSyncExternalStore(
    emptySubscribe,
    () =>
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1",
    () => false
  );

  if (!shouldRender) return null;
  return <Analytics />;
}
