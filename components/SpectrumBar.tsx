type SpectrumBarProps = {
  label: string;
  levelLabel: string;
  leftLabel: string;
  rightLabel: string;
  value: number;
  description: string;
};

export function SpectrumBar({
  label,
  levelLabel,
  leftLabel,
  rightLabel,
  value,
  description,
}: SpectrumBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-lg text-primary">{label}</h4>
        <span className="font-label-caps text-[10px] text-on-surface-variant/60 italic normal-case tracking-normal">
          {levelLabel}
        </span>
      </div>
      <div className="flex justify-between font-label-caps text-[11px] tracking-[0.15em] text-outline">
        <span>{leftLabel}</span>
        <span className="text-primary font-bold">{rightLabel}</span>
      </div>
      <div className="spectrum-track">
        <div className="spectrum-fill" style={{ width: `${clamped}%` }} />
        <div className="spectrum-marker" style={{ left: `${clamped}%` }} />
      </div>
      <p className="text-sm leading-relaxed text-on-surface-variant">{description}</p>
    </div>
  );
}
