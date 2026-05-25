type TestProgressProps = {
  current: number;
  total: number;
  layerLabel?: string;
};

export function TestProgress({ current, total, layerLabel }: TestProgressProps) {
  const pct = total > 0 ? (current / total) * 100 : 0;

  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-3">
        <div>
          <span className="font-label-caps text-on-surface-variant mb-2 block">
            当前模块
          </span>
          <h1 className="font-display text-3xl text-primary">
            {layerLabel ?? "测试中"}
          </h1>
        </div>
        <div className="text-right">
          <span className="font-label-caps text-on-surface-variant">进度</span>
          <div className="font-display text-3xl text-primary mt-1">
            {current} / {total}
          </div>
        </div>
      </div>
      <div className="h-1 w-full bg-outline-variant/30 relative overflow-hidden rounded-full">
        <div
          className="absolute top-0 left-0 h-full bg-primary-container transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </section>
  );
}
