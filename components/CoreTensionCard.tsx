import type { CoreTension } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";

const TENSION_ICONS = ["balance", "shield_person", "psychology", "groups"];

type CoreTensionCardProps = {
  tension: CoreTension;
  index?: number;
};

export function CoreTensionCard({ tension, index = 0 }: CoreTensionCardProps) {
  const icon = TENSION_ICONS[index % TENSION_ICONS.length];

  return (
    <div className="tension-card p-8 md:p-10 flex flex-col gap-6">
      <div className="flex items-center gap-4 text-primary">
        <MaterialIcon name={icon} size={32} />
        <h3 className="font-display text-2xl">{tension.title}</h3>
      </div>
      <p className="text-on-surface-variant leading-relaxed">{tension.description}</p>
    </div>
  );
}
