"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CoreTensionCard } from "@/components/CoreTensionCard";
import { DetailDataAccordion } from "@/components/DetailDataAccordion";
import { LayerOverviewCard } from "@/components/LayerOverviewCard";
import { PracticeCard } from "@/components/PracticeCard";
import { ReportHeader } from "@/components/ReportHeader";
import { SecondaryTendencies } from "@/components/SecondaryTendencies";
import { ResourceCard } from "@/components/ResourceCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpectrumBar } from "@/components/SpectrumBar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LAYER_LABELS, LAYER_ORDER } from "@/lib/modules";
import { generateReport } from "@/lib/reportGenerator";
import { loadSession } from "@/lib/storage";
import type { LayerKey, Report } from "@/lib/types";

function parseFocusLayer(search: string): LayerKey | null {
  const value = new URLSearchParams(search).get("layer");
  if (!value || !LAYER_ORDER.includes(value as LayerKey)) return null;
  return value as LayerKey;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8 md:mb-10">
      <h2 className="font-display text-3xl text-primary shrink-0">{children}</h2>
      <div className="editorial-divider flex-1" />
    </div>
  );
}

export default function ReportPage() {
  const router = useRouter();
  const [report, setReport] = useState<Report | null>(null);
  const [focusLayer, setFocusLayer] = useState<LayerKey | null>(null);

  useEffect(() => {
    const session = loadSession();
    if (!session?.completedLayers?.length && !session?.selectedLayers?.length) {
      router.replace("/start");
      return;
    }

    const layer = parseFocusLayer(window.location.search);
    const done =
      session.completedLayers.length > 0
        ? session.completedLayers
        : session.selectedLayers;

    if (layer && !done.includes(layer)) {
      router.replace("/start");
      return;
    }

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
  }, [router]);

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
              正在查看「{LAYER_LABELS[focusLayer]}」报告
            </p>
            <Link
              href="/start"
              className="text-sm font-label-caps text-primary hover:underline shrink-0"
            >
              返回选择层面
            </Link>
          </div>
        )}
      <ReportHeader
        titleLabel={report.profileTitleLabel}
        title={report.profileTitle}
        summary={report.profileSummary}
        scopeNotice={report.scopeNotice}
        imageUrl={report.profileImageUrl}
        primaryTension={report.portrait?.primaryTension}
        usedPortrait={report.usedPortrait}
        isFallbackTitle={report.isFallbackTitle}
      />

        <SecondaryTendencies items={report.secondaryTendencies} />

        {report.layerResults.length > 0 && (
          <section className="mb-12">
            <SectionTitle>
              {report.scope === "full" ? "四层结构概览" : "已完成层面概览"}
            </SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {report.layerResults.map((layer) => (
                <LayerOverviewCard key={layer.key} layer={layer} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <SectionTitle>倾向光谱</SectionTitle>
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
        </section>

        {report.coreTensions.length > 0 && (
          <section className="mb-12">
            <SectionTitle>核心张力</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {report.coreTensions.map((t, i) => (
                <CoreTensionCard key={t.id} tension={t} index={i} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <div className="bg-surface-container-low border border-outline-variant/50 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/50">
              <ResourceCard
                title="精神资源"
                items={report.resources}
                variant="resource"
              />
              <ResourceCard
                title="当前受阻区域"
                items={report.blockedAreas}
                variant="blocked"
              />
            </div>
          </div>
        </section>

        <PracticeCard
          practices={report.practices}
          philosophyLens={report.philosophyLens}
        />

        {report.missingLayers.length > 0 && !focusLayer && (
          <section className="mb-12 border border-dashed border-outline-variant p-8 text-center">
            <h3 className="font-display text-xl text-primary mb-3">继续补测</h3>
            <p className="text-sm text-primary/90 font-label-caps tracking-wider mb-4">
              已完成：
              {report.completedLayers.map((l) => LAYER_LABELS[l]).join("、")}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
              完成{" "}
              {report.missingLayers.map((l) => LAYER_LABELS[l]).join("、")}{" "}
              后，可获得更完整的精神生活结构分析。
            </p>
            <Link
              href="/start"
              scroll
              className="inline-block bg-primary-container text-on-primary px-8 py-3 font-label-caps hover:opacity-90 transition-opacity"
            >
              继续补测未完成层面
            </Link>
          </section>
        )}

        <DetailDataAccordion
          layerResults={report.layerResults}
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
