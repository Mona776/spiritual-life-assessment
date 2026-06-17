"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { fillMockSession, MOCK_PRESETS } from "@/lib/devMockAnswers";

export function DevToolbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleFill = (code: string) => {
    fillMockSession(code);
    router.push("/report");
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-2">
      {open && (
        <div className="bg-surface-bright border border-outline-variant shadow-xl p-4 w-72 max-h-[70vh] overflow-y-auto">
          <p className="text-xs font-mono text-on-surface-variant mb-3 uppercase tracking-widest">
            Dev · 快速填充画像
          </p>
          <div className="flex flex-col gap-1.5">
            {MOCK_PRESETS.map((preset) => (
              <button
                key={preset.code}
                type="button"
                onClick={() => handleFill(preset.code)}
                className="text-left text-xs px-3 py-2 bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 font-mono transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="bg-primary text-on-primary text-xs font-mono px-3 py-2 shadow-md hover:opacity-90 transition-opacity"
      >
        {open ? "收起" : "DEV"}
      </button>
    </div>
  );
}
