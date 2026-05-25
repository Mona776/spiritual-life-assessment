"use client";

import type { ReactNode } from "react";

/** 全站统一 v1.0 主题，无需再传 theme */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return <div className="min-h-full flex flex-col">{children}</div>;
}
