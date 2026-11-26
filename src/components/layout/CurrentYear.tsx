"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Server par fallback (2026) dikhta hai, browser mein asli current year
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return <>{year}</>;
}