"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ASSESSMENT_NAME } from "@/lib/brand";
import {
  LayerSelectionCard,
  type LayerCardStatus,
} from "@/components/LayerSelectionCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HERO_DECOR_URL } from "@/lib/layerIcons";
import { LAYER_LABELS, LAYER_ORDER, TEST_MODULES } from "@/lib/modules";
import { scrollToTop } from "@/lib/scroll";
import { beginTestRun, loadSession, saveSession } from "@/lib/storage";
import type { LayerKey } from "@/lib/types";

export default function StartPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [completedLayers, setCompletedLayers] = useState<LayerKey[]>([]);
  const [selected, setSelected] = useState<LayerKey[]>([]);
  const [confirmRetakeOpen, setConfirmRetakeOpen] = useState(false);

  useEffect(() => {
    scrollToTop();
    const session = loadSession();
    const done = (session?.completedLayers ?? []).filter((l): l is LayerKey =>
      LAYER_ORDER.includes(l)
    );
    setCompletedLayers(done);
    setSelected([]);
    setReady(true);
  }, []);

  const missingLayers = useMemo(
    () => LAYER_ORDER.filter((l) => !completedLayers.includes(l)),
    [completedLayers]
  );

  const selectedCompleted = useMemo(
    () => selected.filter((l) => completedLayers.includes(l)),
    [selected, completedLayers]
  );

  const selectedPending = useMemo(
    () => selected.filter((l) => !completedLayers.includes(l)),
    [selected, completedLayers]
  );

  const hasProgress = completedLayers.length > 0;
  const isRetakeMode =
    selectedCompleted.length > 0 && selectedPending.length === 0;
  const isStartMode = selectedPending.length > 0;

  const primaryButtonLabel = useMemo(() => {
    if (selected.length === 0) {
      return hasProgress ? "开始补测所选层面" : "开始所选测试";
    }
    if (isRetakeMode) {
      if (selectedCompleted.length === 1) {
        return `重新测试${LAYER_LABELS[selectedCompleted[0]]}`;
      }
      return "重新测试所选层面";
    }
    return hasProgress ? "开始补测所选层面" : "开始所选测试";
  }, [selected.length, isRetakeMode, selectedCompleted, hasProgress]);

  const getCardStatus = (layer: LayerKey): LayerCardStatus =>
    completedLayers.includes(layer) ? "completed" : "pending";

  const toggle = (layer: LayerKey) => {
    setSelected((prev) => {
      const next = prev.includes(layer)
        ? prev.filter((l) => l !== layer)
        : [...prev, layer];
      return LAYER_ORDER.filter((l) => next.includes(l));
    });
  };

  const startPartial = () => {
    const layers = LAYER_ORDER.filter((l) => selectedPending.includes(l));
    if (layers.length === 0) return;
    const session = beginTestRun(layers, "partial", loadSession());
    saveSession(session);
    router.push("/test");
    scrollToTop();
  };

  const confirmAndRetake = () => {
    const layers = LAYER_ORDER.filter((l) => selectedCompleted.includes(l));
    if (layers.length === 0) return;
    const session = beginTestRun(layers, "partial", loadSession());
    saveSession(session);
    setConfirmRetakeOpen(false);
    router.push("/test");
    scrollToTop();
  };

  const handlePrimaryAction = () => {
    if (selected.length === 0) return;
    if (isRetakeMode) {
      setConfirmRetakeOpen(true);
      return;
    }
    startPartial();
  };

  const startFull = () => {
    const session = beginTestRun([...LAYER_ORDER], "full", loadSession());
    saveSession(session);
    router.push("/test");
    scrollToTop();
  };

  const viewLayerReport = (layer: LayerKey) => {
    router.push(`/report?layer=${layer}`);
  };

  if (!ready) {
    return (
      <ThemeProvider>
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-center text-on-surface-variant">
          加载中…
        </div>
      </ThemeProvider>
    );
  }

  const retakeConfirmNames = selectedCompleted
    .map((l) => LAYER_LABELS[l])
    .join("、");

  return (
    <ThemeProvider>
      <SiteHeader showCta={false} />
      <main className="pt-28 pb-16 px-6 md:px-10">
        <section className="max-w-[1280px] mx-auto text-center mb-16">
          <p className="font-label-caps text-on-surface-variant/70 mb-4">
            {ASSESSMENT_NAME}
          </p>
          <h1 className="font-display text-4xl md:text-5xl mb-4 text-primary tracking-tight">
            {hasProgress ? "继续补测未完成层面" : "你想先了解自己的哪一部分？"}
          </h1>
          {hasProgress ? (
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto opacity-80 leading-relaxed">
              已完成{" "}
              <span className="text-primary font-medium">
                {completedLayers.map((l) => LAYER_LABELS[l]).join("、")}
              </span>
              。选中未完成层面可开始补测；选中已完成层面可重新测试，或在卡片内查看该层面报告。
            </p>
          ) : (
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto opacity-80 leading-relaxed">
              选择一个或多个层面开始测试。你可以先完成一个切片，也可以完成全部测试，生成完整的精神生活结构画像。
              <span className="mt-4 block text-sm text-on-surface-variant/80">
                精神生活不是单一分数。它由价值、认知、生命与社会关系共同构成。
              </span>
            </p>
          )}
        </section>

        <section className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {TEST_MODULES.map((mod) => (
            <LayerSelectionCard
              key={mod.layer}
              module={mod}
              selected={selected.includes(mod.layer)}
              status={getCardStatus(mod.layer)}
              onToggle={toggle}
              onViewReport={
                completedLayers.includes(mod.layer) ? viewLayerReport : undefined
              }
            />
          ))}
        </section>

        {selected.length > 0 && (
          <p className="max-w-[1280px] mx-auto text-center text-sm text-on-surface-variant mb-6">
            {isRetakeMode ? (
              <>
                将重新测试{" "}
                {selectedCompleted.map((l) => LAYER_LABELS[l]).join("、")}
              </>
            ) : isStartMode && selectedCompleted.length > 0 ? (
              <>
                将开始测试{" "}
                {selectedPending.map((l) => LAYER_LABELS[l]).join("、")}
                （已跳过选中的已完成层面）
              </>
            ) : (
              <>
                本次将测试 {selectedPending.length} 个层面，共{" "}
                {selectedPending.length * 15} 题
              </>
            )}
          </p>
        )}

        <section className="max-w-[1280px] mx-auto text-center space-y-6">
          <button
            type="button"
            onClick={handlePrimaryAction}
            disabled={selected.length === 0 || (!isRetakeMode && !isStartMode)}
            className="bg-primary text-on-primary px-12 py-5 font-label-caps tracking-[0.2em] hover:opacity-90 transition-all shadow-md active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {primaryButtonLabel}
          </button>
          {missingLayers.length > 0 && (
            <div>
              <button
                type="button"
                onClick={startFull}
                className="text-on-surface-variant font-label-caps tracking-widest hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
              >
                或：做完整测试（60 题，约 30 分钟）
              </button>
            </div>
          )}
          {hasProgress && missingLayers.length === 0 && selected.length === 0 && (
            <p className="text-sm text-on-surface-variant">
              四个层面均已完成。
              <Link href="/report" className="text-primary ml-1 hover:underline">
                查看完整报告
              </Link>
            </p>
          )}
        </section>

        <section className="max-w-[1280px] mx-auto mt-16 opacity-40 grayscale flex justify-center">
          <Image
            src={HERO_DECOR_URL}
            alt=""
            width={192}
            height={48}
            className="w-48 h-12 object-cover mask-image-linear-fade"
            unoptimized
          />
        </section>
      </main>
      <SiteFooter />

      {confirmRetakeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="retake-dialog-title"
        >
          <div className="max-w-md w-full bg-surface-bright border border-outline-variant p-8 shadow-xl">
            <h2
              id="retake-dialog-title"
              className="font-display text-2xl text-primary mb-4"
            >
              确认重新测试？
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-8">
              你将重新作答「{retakeConfirmNames}」。新结果会覆盖该层面的原有作答，其他已完成层面的结果仍会保留。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onClick={() => setConfirmRetakeOpen(false)}
                className="px-6 py-3 border border-outline-variant font-label-caps text-on-surface-variant hover:bg-surface-container-low transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmAndRetake}
                className="px-6 py-3 bg-primary text-on-primary font-label-caps hover:opacity-90 transition-opacity"
              >
                确认重新测试
              </button>
            </div>
          </div>
        </div>
      )}
    </ThemeProvider>
  );
}

