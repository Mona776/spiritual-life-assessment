import type { DimensionResult, LayerKey } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";

type LayerGroup = {
  layer: LayerKey;
  layerLabel: string;
  items: DimensionResult[];
};

type ResourceCardProps = {
  title: string;
  groups: LayerGroup[];
  variant: "resource" | "unclear";
  emptyMessage?: string;
  /** 本次新完成的层面，用于在分组标题旁显示未读标识 */
  recentLayer?: LayerKey;
};

function NewBadge() {
  return (
    <span className="badge-glare text-[10px] font-mono bg-primary text-on-primary px-1.5 py-0.5 rounded-sm align-middle ml-1 shrink-0">
      最新
    </span>
  );
}

function DimensionItem({
  item,
  index,
  isResource,
}: {
  item: DimensionResult;
  index: number;
  isResource: boolean;
}) {
  return (
    <li className="flex gap-5 border-b border-outline-variant/20 pb-6 last:border-0 last:pb-0">
      <span
        className={`font-display text-xl italic shrink-0 ${
          isResource ? "text-primary/40" : "text-outline/30"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h4 className="font-label-caps text-primary mb-1.5 normal-case tracking-wide">
          {item.label}
        </h4>
        <span className="text-[10px] text-on-surface-variant/60 mb-2 inline-block">
          {item.levelLabel}
        </span>
        <p className="text-on-surface-variant text-sm leading-relaxed">
          {isResource
            ? item.interpretation
            : item.unclearDescription || item.interpretation}
        </p>
      </div>
    </li>
  );
}

export function ResourceCard({ title, groups, variant, emptyMessage, recentLayer }: ResourceCardProps) {
  const isResource = variant === "resource";
  const isMultiLayer = groups.length > 1;
  const isEmpty = groups.length === 0 || groups.every((g) => g.items.length === 0);

  return (
    <div className={`p-8 md:p-10 ${!isResource ? "bg-surface-container/30" : ""}`}>
      <div
        className={`flex items-center gap-4 mb-8 ${
          isResource ? "text-primary" : "text-on-surface"
        }`}
      >
        <MaterialIcon
          name={isResource ? "eco" : "help"}
          filled={isResource}
          size={32}
        />
        <h3 className="font-display text-2xl">{title}</h3>
      </div>

      {isEmpty ? (
        <p className="text-sm text-on-surface-variant/60 leading-relaxed italic">
          {emptyMessage}
        </p>
      ) : isMultiLayer ? (
        <div className="space-y-8">
          {groups.map(({ layer, layerLabel, items }) =>
            items.length === 0 ? null : (
              <div key={layer}>
                <p className="font-label-caps text-xs text-outline mb-4 normal-case tracking-wide border-b border-outline-variant/30 pb-2 flex items-center gap-1">
                  {layerLabel}
                  {recentLayer === layer && <NewBadge />}
                </p>
                <ul className="space-y-6">
                  {items.map((item, i) => (
                    <DimensionItem
                      key={item.key}
                      item={item}
                      index={i}
                      isResource={isResource}
                    />
                  ))}
                </ul>
              </div>
            )
          )}
        </div>
      ) : (
        <ul className="space-y-6">
          {(groups[0]?.items ?? []).map((item, i) => (
            <DimensionItem
              key={item.key}
              item={item}
              index={i}
              isResource={isResource}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
