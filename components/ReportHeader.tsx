import Image from "next/image";

type ReportHeaderProps = {
  titleLabel: string;
  title: string;
  summary: string;
  scopeNotice: string;
  imageUrl: string;
  primaryTension?: string;
  usedPortrait?: boolean;
  isFallbackTitle?: boolean;
  philosophers?: string[];
};

export function ReportHeader({
  titleLabel,
  title,
  summary,
  scopeNotice,
  imageUrl,
  primaryTension,
  usedPortrait,
  isFallbackTitle,
  philosophers = [],
}: ReportHeaderProps) {
  const validPhilosophers = philosophers.filter((p) => p && !p.includes("待补充"));
  return (
    <section className="mb-12">
      <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 py-4 mb-8">
        <p className="text-sm leading-relaxed text-on-surface-variant">{scopeNotice}</p>
      </div>
      <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
        <div className="relative w-full md:w-72 aspect-[4/3] overflow-hidden bg-surface-container-high shrink-0 rounded-sm">
          <Image
            src={imageUrl}
            alt=""
            width={288}
            height={216}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>
        <div className="flex-1">
          {isFallbackTitle ? (
            <>
              <span className="font-label-caps text-outline mb-3 block normal-case tracking-wide">
                当前倾向概览
              </span>
              <h1 className="font-display text-3xl md:text-4xl text-primary mb-3 leading-[1.15]">
                {title}
              </h1>
              <p className="text-sm text-on-surface-variant/80 mb-4 leading-relaxed border-l-2 border-outline-variant/50 pl-4">
                尚未匹配到固定类型画像。下方「次级倾向」来自维度分析，不代表最终类型定义。
              </p>
            </>
          ) : (
            <>
              <span className="font-label-caps text-outline mb-3 block normal-case tracking-wide">
                {titleLabel}
              </span>
              <h1 className="font-display text-4xl md:text-5xl text-primary mb-4 leading-[1.1]">
                {title}
              </h1>
              {usedPortrait && primaryTension && (
                <p className="text-sm text-primary/80 mb-4 leading-relaxed border-l-2 border-primary/30 pl-4">
                  {primaryTension}
                </p>
              )}
            </>
          )}
          <p className="text-lg text-on-surface-variant italic leading-relaxed mb-6">
            {summary}
          </p>
          {validPhilosophers.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-label-caps text-outline/60 normal-case tracking-wide shrink-0">
                参照哲学家
              </span>
              {validPhilosophers.map((p, i) => (
                <span
                  key={i}
                  className="text-xs text-outline border border-outline-variant/40 px-2 py-0.5 rounded-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
