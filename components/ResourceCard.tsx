import type { DimensionResult } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";

type ResourceCardProps = {
  title: string;
  items: DimensionResult[];
  variant: "resource" | "blocked";
};

export function ResourceCard({ title, items, variant }: ResourceCardProps) {
  const isResource = variant === "resource";

  return (
    <div className={`p-8 md:p-10 ${!isResource ? "bg-surface-container/30" : ""}`}>
      <div
        className={`flex items-center gap-4 mb-8 ${
          isResource ? "text-primary" : "text-on-surface"
        }`}
      >
        <MaterialIcon
          name={isResource ? "eco" : "block"}
          filled={isResource}
          size={32}
        />
        <h3 className="font-display text-2xl">{title}</h3>
      </div>
      <ul className="space-y-6">
        {items.map((item, i) => (
          <li
            key={item.key}
            className="flex gap-5 border-b border-outline-variant/20 pb-6 last:border-0 last:pb-0"
          >
            <span
              className={`font-display text-xl italic shrink-0 ${
                isResource ? "text-primary/40" : "text-outline/30"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h4 className="font-label-caps text-primary mb-1.5 normal-case tracking-wide">
                {item.label}
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {item.interpretation}
              </p>
              <span className="text-[10px] text-on-surface-variant/60 mt-1 inline-block">
                {item.levelLabel}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
