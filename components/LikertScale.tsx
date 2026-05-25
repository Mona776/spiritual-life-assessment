"use client";

import type { AnswerValue } from "@/lib/types";

type LikertScaleProps = {
  value?: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function LikertScale({ value, onChange }: LikertScaleProps) {
  return (
    <div className="w-full max-w-[600px] mx-auto">
      <div className="flex justify-between mb-4 px-2">
        <span className="font-label-caps text-on-surface-variant">非常不符合</span>
        <span className="font-label-caps text-on-surface-variant">非常符合</span>
      </div>
      <div className="flex justify-between items-center gap-2 md:gap-4">
        {([1, 2, 3, 4, 5] as AnswerValue[]).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`flex-1 aspect-square md:aspect-auto md:h-16 border rounded flex items-center justify-center text-lg font-semibold transition-all duration-200 ${
              value === v
                ? "bg-primary-container text-on-primary border-primary-container scale-105"
                : "border-outline-variant hover:bg-surface-container text-on-surface"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
