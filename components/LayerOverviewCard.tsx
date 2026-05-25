import type { LayerResult } from "@/lib/types";

type LayerOverviewCardProps = {
  layer: LayerResult;
};

export function LayerOverviewCard({ layer }: LayerOverviewCardProps) {
  return (
    <div className="tension-card p-6 border border-outline-variant/30 bg-surface-container-low">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-primary">{layer.label}</h3>
        <span className="font-label-caps text-primary text-[11px] normal-case tracking-wide">
          {layer.levelLabel}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{layer.summary}</p>
    </div>
  );
}
