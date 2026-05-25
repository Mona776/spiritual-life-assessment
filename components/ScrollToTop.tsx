"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToTop } from "@/lib/scroll";

/** 路由切换时滚到页面顶部，避免从长页跳转后仍停在原滚动位置 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    scrollToTop();
    const id = requestAnimationFrame(() => scrollToTop());
    const t = window.setTimeout(() => scrollToTop(), 50);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
