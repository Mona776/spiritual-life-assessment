"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CoreTensionCard } from "@/components/CoreTensionCard";
import { DetailDataAccordion } from "@/components/DetailDataAccordion";
import { PracticeCard } from "@/components/PracticeCard";
import { ReportHeader } from "@/components/ReportHeader";
import { ResourceCard } from "@/components/ResourceCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpectrumBar } from "@/components/SpectrumBar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LAYER_LABELS, LAYER_ORDER } from "@/lib/modules";
import { generateReport } from "@/lib/reportGenerator";
import { getPortraitImage } from "@/lib/portraitImages";
import { loadSession } from "@/lib/storage";
import type { LayerKey, Report } from "@/lib/types";

function parseFocusLayer(layerParam: string | null): LayerKey | null {
  if (!layerParam || !LAYER_ORDER.includes(layerParam as LayerKey)) return null;
  return layerParam as LayerKey;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8 md:mb-10">
      <h2 className="font-display text-3xl text-primary shrink-0">{children}</h2>
      <div className="editorial-divider flex-1" />
    </div>
  );
}

/** 将 recentLayer 对应的项移到数组最前面，其余顺序不变 */
function recentFirst<T>(items: T[], getKey: (item: T) => LayerKey, recentLayer: LayerKey): T[] {
  return [
    ...items.filter((item) => getKey(item) === recentLayer),
    ...items.filter((item) => getKey(item) !== recentLayer),
  ];
}

/** 最新完成层面的「最新」标签 */
function NewBadge() {
  return (
    <span className="badge-glare text-[10px] font-mono bg-primary text-on-primary px-1.5 py-0.5 rounded-sm align-middle ml-1.5 shrink-0">
      最新
    </span>
  );
}

function ReportPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [report, setReport] = useState<Report | null>(null);
  const [portraitExpanded, setPortraitExpanded] = useState(false);
  const [focusLayer, setFocusLayer] = useState<LayerKey | null>(null);
  /** 用户实际完成的全部层面（focusLayer 模式下仍保留，用于判断是否有综合报告可回） */
  const [allCompletedLayers, setAllCompletedLayers] = useState<LayerKey[]>([]);

  useEffect(() => {
    const session = loadSession();
    if (!session?.completedLayers?.length && !session?.selectedLayers?.length) {
      router.replace("/start");
      return;
    }

    const layer = parseFocusLayer(searchParams.get("layer"));
    const done =
      session.completedLayers.length > 0
        ? session.completedLayers
        : session.selectedLayers;

    if (layer && !done.includes(layer)) {
      router.replace("/start");
      return;
    }

    setAllCompletedLayers(done);

    const layersForReport = layer ? [layer] : done;
    const r = generateReport({
      ...session,
      completedLayers: layersForReport,
    });
    if (!r) {
      router.replace("/start");
      return;
    }
    setFocusLayer(layer);
    setReport(r);
  }, [router, searchParams]);

  if (!report) {
    return (
      <ThemeProvider>
        <div className="mx-auto max-w-[1000px] px-5 py-20 text-center text-on-surface-variant">
          生成报告中…
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <SiteHeader showCta={false} />
      <main className="max-w-[1000px] mx-auto px-5 md:px-0 py-12">
        {focusLayer && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-on-surface-variant">
              正在查看「{LAYER_LABELS[focusLayer]}」单层报告
            </p>
            {allCompletedLayers.length > 1 ? (
              <Link
                href="/report"
                className="text-sm font-label-caps text-primary hover:underline shrink-0"
              >
                ← 返回综合报告
              </Link>
            ) : (
              <Link
                href="/start"
                className="text-sm font-label-caps text-primary hover:underline shrink-0"
              >
                返回选择层面
              </Link>
            )}
          </div>
        )}
        {/* full scope：顶部可折叠主画像（默认收起），下方和 multi_layer 布局一致 */}
        {report.scope === "full" ? (
          <>
            {/* scopeNotice */}
            <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 py-4 mb-8">
              <p className="text-sm leading-relaxed text-on-surface-variant">{report.scopeNotice}</p>
            </div>

            {/* 可折叠主画像卡 */}
            <section className="portrait-unlock-card mb-10 border border-outline-variant/50 overflow-hidden">
              {/* 卡片头部（始终显示） */}
              <div className="px-6 pt-5 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-label-caps text-outline text-xs normal-case tracking-wide">主画像</span>
                  <span className="portrait-unlock-badge badge-glare text-[10px] font-mono bg-primary text-on-primary px-2 py-0.5 rounded-sm">
                    ✦ 完整画像已生成
                  </span>
                </div>
                <span className="font-display text-2xl md:text-3xl text-primary leading-tight block">
                  {report.profileTitle}
                </span>
                {report.portrait?.primaryTension && (
                  <span className="text-xs text-primary/70 mt-2 block border-l-2 border-primary/20 pl-2 leading-relaxed">
                    {report.portrait.primaryTension}
                  </span>
                )}
              </div>

              {/* 收起状态：展开 CTA 按钮 */}
              {!portraitExpanded && (
                <div className="px-6 pb-5">
                  <button
                    type="button"
                    onClick={() => setPortraitExpanded(true)}
                    className="cta-breathe w-full bg-primary text-on-primary py-3 px-6 font-label-caps normal-case tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    点击查看主画像
                    <span className="text-base leading-none">↓</span>
                  </button>
                </div>
              )}

              {portraitExpanded && (
                <div className="border-t border-outline-variant/30 px-6 pt-6 pb-6">
                  {/* 画像主体：图片 + 摘要 + 哲学家 */}
                  <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                    <div className="relative w-full md:w-64 aspect-[4/3] overflow-hidden bg-surface-container-high shrink-0">
                      <Image
                        src={report.profileImageUrl}
                        alt=""
                        width={256}
                        height={192}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1">
                      {report.portrait?.primaryTension && (
                        <p className="text-sm text-primary/80 mb-4 leading-relaxed border-l-2 border-primary/30 pl-4">
                          {report.portrait.primaryTension}
                        </p>
                      )}
                      <p className="text-lg text-on-surface-variant italic leading-relaxed mb-4">
                        {report.profileSummary}
                      </p>
                      {(() => {
                        const philosophers = (report.portrait?.philosophyLens ?? []).filter(
                          (p) => p && !p.includes("待补充")
                        );
                        return philosophers.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-label-caps text-outline/60 normal-case tracking-wide shrink-0">
                              参照哲学家
                            </span>
                            {philosophers.map((p, i) => (
                              <span
                                key={i}
                                className="text-xs text-outline border border-outline-variant/40 px-2 py-0.5 rounded-sm"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        ) : null;
                      })()}
                    </div>
                  </div>

                  {/* 画像描述文字 */}
                  {report.portrait?.longSummary && (
                    <div className="space-y-4 mb-8 border-t border-outline-variant/20 pt-6">
                      {report.portrait.longSummary.split("\n\n").map((para, i) => (
                        <p key={i} className="text-base text-on-surface-variant leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* 各层面立场说明 */}
                  {report.layerResults.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-outline-variant/20 pt-6">
                      {report.layerResults.map((lr) => (
                        <div
                          key={lr.key}
                          className="border border-outline-variant/30 bg-surface-container-low p-4"
                        >
                          <span className="font-label-caps text-outline text-xs mb-2 block normal-case tracking-wide">
                            {lr.label}
                          </span>
                          <p className="text-sm text-on-surface-variant leading-relaxed">
                            {lr.stateModifier}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* 收起按钮 */}
                  <div className="mt-8 pt-4 border-t border-outline-variant/20 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setPortraitExpanded(false)}
                      className="text-xs text-outline hover:text-on-surface transition-colors flex items-center gap-1"
                    >
                      <span className="inline-block rotate-180">↓</span>
                      收起
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        ) : (
          /* single_layer / multi_layer：正常主画像 header */
          <ReportHeader
            titleLabel={report.profileTitleLabel}
            title={report.profileTitle}
            summary={report.profileSummary}
            scopeNotice={report.scopeNotice}
            imageUrl={report.profileImageUrl}
            primaryTension={report.portrait?.primaryTension}
            usedPortrait={report.usedPortrait}
            isFallbackTitle={report.isFallbackTitle}
            philosophers={report.portrait?.philosophyLens}
          />
        )}

        {/* 非单层：高亮刚完成的层面结果（full scope 和 multi_layer 均显示） */}
        {report.scope !== "single_layer" && (() => {
          const recentResult = report.layerResults.find(
            (lr) => lr.key === report.recentLayer
          );
          const recentPortrait = report.layerPortraits.find(
            (lp) => lp.layer === report.recentLayer
          );
          if (!recentResult) return null;
          const imageUrl = recentPortrait
            ? getPortraitImage(recentPortrait.portrait.imageKey)
            : null;
          return (
            <section className="mb-12">
              <p className="text-xs font-label-caps text-primary/70 mb-4 normal-case tracking-wide">
                ✓ 本次完成：{recentResult.label}
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {imageUrl && (
                  <div className="relative w-full sm:w-40 aspect-[4/3] overflow-hidden bg-surface-container-high shrink-0">
                    <Image
                      src={imageUrl}
                      alt=""
                      width={160}
                      height={120}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                )}
                <div className="flex-1">
                  {recentPortrait && (
                    <>
                      <h3 className="font-display text-2xl text-primary mb-2 leading-snug">
                        {recentPortrait.portrait.title}
                      </h3>
                      {recentPortrait.portrait.primaryTension && (
                        <p className="text-xs text-primary/70 mb-3 border-l-2 border-primary/20 pl-3 leading-relaxed">
                          {recentPortrait.portrait.primaryTension}
                        </p>
                      )}
                    </>
                  )}
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {recentPortrait?.portrait.shortSummary || recentResult.stateModifier}
                  </p>
                </div>
              </div>
            </section>
          );
        })()}

        {/* multi_layer 且还有未完成层面：顶部引导 CTA */}
        {report.scope !== "full" && report.missingLayers.length > 0 && !focusLayer && (
          <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded border border-outline-variant/50 bg-surface-container-low px-5 py-4">
            <p className="text-sm text-on-surface-variant">
              还差{" "}
              <span className="text-primary font-medium">
                {report.missingLayers.map((l) => LAYER_LABELS[l]).join("、")}
              </span>
              {" "}可生成完整画像。
            </p>
            <Link
              href="/start"
              className="shrink-0 text-sm font-label-caps text-primary border border-primary/40 px-5 py-2 hover:bg-primary/5 transition-colors"
            >
              继续下一层面 →
            </Link>
          </div>
        )}

        {/* multi_layer / full：各层面独立哲学画像 */}
        {report.scope !== "single_layer" && report.layerPortraits.length > 1 && (
          <section className="mb-12">
            <SectionTitle>各层面哲学画像</SectionTitle>
            <div className="grid gap-6 sm:grid-cols-2">
              {recentFirst(report.layerPortraits, (lp) => lp.layer, report.recentLayer).map(({ layer, portrait }) => {
                const isNew = layer === report.recentLayer;
                return (
                  <div
                    key={layer}
                    className={`flex flex-col border bg-surface-container-low p-6 ${isNew ? "border-primary/40" : "border-outline-variant/50"}`}
                  >
                    <span className="font-label-caps text-outline text-xs mb-2 flex items-center gap-1 normal-case tracking-wide">
                      {LAYER_LABELS[layer]}
                      {isNew && <NewBadge />}
                    </span>
                    <h3 className="font-display text-xl text-primary mb-3 leading-snug">
                      {portrait.title}
                    </h3>
                    {portrait.primaryTension && (
                      <p className="text-xs text-primary/70 mb-3 border-l-2 border-primary/20 pl-3 leading-relaxed">
                        {portrait.primaryTension}
                      </p>
                    )}
                    <p className="text-sm text-on-surface-variant leading-relaxed flex-1">
                      {portrait.shortSummary}
                    </p>
                    <div className="mt-5 pt-4 border-t border-outline-variant/30">
                      <Link
                        href={`/report?layer=${layer}`}
                        className="text-xs font-label-caps text-primary hover:underline"
                      >
                        查看{LAYER_LABELS[layer]}详细报告 →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}


        <section className="mb-12">
          <SectionTitle>倾向光谱</SectionTitle>
          {report.scope === "single_layer" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
              {report.dimensionResults.map((dim) => (
                <SpectrumBar
                  key={dim.key}
                  label={dim.label}
                  levelLabel={dim.levelLabel}
                  leftLabel={dim.leftLabel}
                  rightLabel={dim.rightLabel}
                  value={dim.normalizedScore}
                  description={dim.interpretation}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              {recentFirst(report.completedLayers, (l) => l, report.recentLayer).map((layerKey) => {
                const dims = report.dimensionResults.filter(
                  (d) => d.layer === layerKey
                );
                const isNew = layerKey === report.recentLayer;
                return (
                  <div key={layerKey}>
                    <p className="font-label-caps text-xs text-outline mb-6 normal-case tracking-wide border-b border-outline-variant/30 pb-2 flex items-center gap-1">
                      {LAYER_LABELS[layerKey]}
                      {isNew && <NewBadge />}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                      {dims.map((dim) => (
                        <SpectrumBar
                          key={dim.key}
                          label={dim.label}
                          levelLabel={dim.levelLabel}
                          leftLabel={dim.leftLabel}
                          rightLabel={dim.rightLabel}
                          value={dim.normalizedScore}
                          description={dim.interpretation}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {report.coreTensions.length > 0 && (
          <section className="mb-12">
            <SectionTitle>哲学立场的内在矛盾</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {report.coreTensions.map((t, i) => (
                <CoreTensionCard key={t.id} tension={t} index={i} />
              ))}
            </div>
          </section>
        )}

        {report.reflexiveTensions.length > 0 && (
          <section className="mb-12">
            <SectionTitle>你当前立场的内在挑战</SectionTitle>
            <p className="text-sm text-on-surface-variant/70 -mt-4 mb-8 leading-relaxed">
              不存在完美的哲学立场。以下是你当前倾向较强的立场，本身携带的哲学难题。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {report.reflexiveTensions.map((t, i) => (
                <CoreTensionCard key={t.id} tension={t} index={i} />
              ))}
            </div>
          </section>
        )}

        {(() => {
          const orderedLayers =
            report.scope === "multi_layer"
              ? recentFirst(report.completedLayers, (l) => l, report.recentLayer)
              : report.completedLayers;
          const resourceGroups = orderedLayers
            .map((layer) => ({
              layer,
              layerLabel: LAYER_LABELS[layer],
              items: report.resources.filter((r) => r.layer === layer),
            }))
            .filter((g) => g.items.length > 0);
          const unclearGroups = orderedLayers
            .map((layer) => ({
              layer,
              layerLabel: LAYER_LABELS[layer],
              items: report.unclearDimensions.filter((r) => r.layer === layer),
            }))
            .filter((g) => g.items.length > 0);
          return (
            <section className="mb-12">
              <div className="bg-surface-container-low border border-outline-variant/50 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/50">
                  <ResourceCard
                    title="精神资源"
                    groups={resourceGroups}
                    variant="resource"
                    emptyMessage="当前各维度倾向较为均衡，尚未形成特别突出的哲学立场。"
                    recentLayer={report.scope === "multi_layer" ? report.recentLayer : undefined}
                  />
                  <ResourceCard
                    title="未竟之问"
                    groups={unclearGroups}
                    variant="unclear"
                    emptyMessage="当前各维度立场较为清晰，没有处于两极之间的模糊地带。"
                    recentLayer={report.scope === "multi_layer" ? report.recentLayer : undefined}
                  />
                </div>
              </div>
            </section>
          );
        })()}

        <PracticeCard practices={report.practices} />

        {report.missingLayers.length > 0 && !focusLayer && (
          <section className="mb-12 border border-dashed border-outline-variant p-8 text-center">
            <h3 className="font-display text-xl text-primary mb-3">
              {report.completedLayers.length} / 4 层完成
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              完成{" "}
              <span className="text-primary font-medium">
                {report.missingLayers.map((l) => LAYER_LABELS[l]).join("、")}
              </span>{" "}
              后，可生成基于四层结构的完整哲学画像与跨层张力分析。
            </p>
            <Link
              href="/start"
              scroll
              className="inline-block bg-primary text-on-primary px-8 py-3 font-label-caps hover:opacity-90 transition-opacity"
            >
              继续下一层面
            </Link>
          </section>
        )}

        <DetailDataAccordion
          dimensionResults={report.dimensionResults}
        />

        {report.showSafetyNotice && (
          <p className="mt-8 rounded border border-outline-variant bg-surface-container-low px-5 py-4 text-sm leading-relaxed text-on-surface-variant">
            如果你近期持续感到绝望、无意义，或出现伤害自己的想法，请优先寻求可信任的人、专业心理咨询师、医生或当地紧急援助渠道的帮助。
          </p>
        )}

        <p className="mt-10 text-xs leading-relaxed text-on-surface-variant/70 border-t border-outline-variant/30 pt-8">
          本报告基于你的自我作答生成，反映的是当前状态下的自我理解线索，而非固定结论。你可以把它当作一次整理自己的工具，而不是对自己的定义。
        </p>
      </main>
      <SiteFooter />
    </ThemeProvider>
  );
}

export default function ReportPageWrapper() {
  return (
    <Suspense>
      <ReportPage />
    </Suspense>
  );
}
