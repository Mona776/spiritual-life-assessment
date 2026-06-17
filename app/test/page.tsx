"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ASSESSMENT_NAME } from "@/lib/brand";
import { MaterialIcon } from "@/components/MaterialIcon";
import { QuestionCard } from "@/components/QuestionCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TestProgress } from "@/components/TestProgress";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LAYER_LABELS } from "@/lib/modules";
import { getQuestionsForLayers } from "@/lib/questions";
import { scrollToTop } from "@/lib/scroll";
import {
  completeTest,
  loadSession,
  saveSession,
  updateAnswer,
} from "@/lib/storage";
import type { AnswerValue, Question, UserTestSession } from "@/lib/types";

export default function TestPage() {
  const router = useRouter();
  const [session, setSession] = useState<UserTestSession | null>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    scrollToTop();
    const raf = requestAnimationFrame(() => scrollToTop());
    const t = window.setTimeout(() => scrollToTop(), 50);
    const s = loadSession();
    if (!s || s.selectedLayers.length === 0) {
      router.replace("/start");
      return;
    }
    setSession(s);
    setIndex(s.currentQuestionIndex ?? 0);
    setReady(true);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [router]);

  const questions: Question[] = useMemo(() => {
    if (!session) return [];
    return getQuestionsForLayers(session.selectedLayers);
  }, [session]);

  const current = questions[index];
  const currentLayer = current?.layer;
  const layerLabel = currentLayer ? LAYER_LABELS[currentLayer] : undefined;

  const chapterInfo = useMemo(() => {
    if (!session || !currentLayer) return null;
    if (session.testMode === "full") {
      const layers = session.selectedLayers;
      const chapterIndex = layers.indexOf(currentLayer) + 1;
      return `第 ${chapterIndex} / ${layers.length} 章`;
    }
    // 顺序单层测试：显示整体完成进度
    const ALL_LAYER_COUNT = 4;
    const done = session.completedLayers?.length ?? 0;
    if (done > 0) {
      return `已完成 ${done} / ${ALL_LAYER_COUNT} 个层面`;
    }
    return null;
  }, [session, currentLayer]);

  const persist = useCallback(
    (next: UserTestSession, nextIndex: number) => {
      const updated = { ...next, currentQuestionIndex: nextIndex };
      saveSession(updated);
      setSession(updated);
    },
    []
  );

  const handleAnswer = (value: AnswerValue) => {
    if (!session || !current) return;
    const next = updateAnswer(session, current.id, value);
    persist(next, index);
  };

  const goNext = () => {
    if (!session || !current) return;
    const answer = session.answers[current.id];
    if (!answer) return;
    if (index < questions.length - 1) {
      const nextIndex = index + 1;
      setIndex(nextIndex);
      persist(session, nextIndex);
    }
  };

  const goPrev = () => {
    if (!session || index <= 0) return;
    const nextIndex = index - 1;
    setIndex(nextIndex);
    persist(session, nextIndex);
  };

  const submit = () => {
    if (!session || !current) return;
    const answer = session.answers[current.id];
    if (!answer) return;
    const allAnswered = questions.every((q) => session.answers[q.id]);
    if (!allAnswered) return;
    const finished = completeTest(session);
    saveSession(finished);
    router.push("/report");
  };

  if (!ready || !session || !current) {
    return (
      <ThemeProvider>
        <div className="mx-auto max-w-[800px] px-5 py-20 text-center text-on-surface-variant">
          加载中…
        </div>
      </ThemeProvider>
    );
  }

  const currentAnswer = session.answers[current.id];
  const isLast = index === questions.length - 1;
  const allAnswered = questions.every((q) => session.answers[q.id]);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col relative">
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute inset-0 parchment-texture" />
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-surface-container-high rounded-full blur-[120px] opacity-40" />
        </div>

        <SiteHeader showCta={false} />

        <main className="flex-grow pt-28 pb-16 relative z-10 w-full max-w-[800px] mx-auto px-5">
          <p className="font-label-caps text-on-surface-variant/70 text-xs mb-1">
            {ASSESSMENT_NAME}
          </p>
          <p className="text-sm text-on-surface-variant mb-2">
            {session.testMode === "full" ? "完整测试" : "所选层面测试"}
            {chapterInfo && ` · ${chapterInfo}`}
          </p>
          <p className="text-xs text-on-surface-variant/70 mb-8 leading-relaxed">
            请根据你最近半年的真实状态作答。没有标准答案，也不需要选择看起来更好的答案。
          </p>

          <TestProgress
            current={index + 1}
            total={questions.length}
            layerLabel={layerLabel}
          />

          <QuestionCard
            question={current}
            value={currentAnswer}
            onChange={handleAnswer}
          />

          <div className="flex justify-between items-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={index === 0}
              className="flex items-center gap-2 px-6 py-3 border border-outline text-primary font-label-caps hover:bg-surface-container-low transition-all rounded disabled:opacity-40"
            >
              <MaterialIcon name="arrow_back" size={18} />
              上一题
            </button>
            {!isLast ? (
              <button
                type="button"
                onClick={goNext}
                disabled={!currentAnswer}
                className="flex items-center gap-2 px-10 py-3 bg-primary text-on-primary font-label-caps hover:opacity-90 transition-all rounded disabled:opacity-40"
              >
                下一题
                <MaterialIcon name="arrow_forward" size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={!allAnswered}
                className="flex items-center gap-2 px-10 py-3 bg-primary text-on-primary font-label-caps hover:opacity-90 transition-all rounded disabled:opacity-40"
              >
                提交并查看报告
                <MaterialIcon name="arrow_forward" size={18} />
              </button>
            )}
          </div>

          <div className="mt-16 text-center opacity-50">
            <p className="font-display italic text-lg text-primary">
              「阻碍行动的障碍，本身会成为行动的道路。」
            </p>
            <p className="font-label-caps text-[11px] mt-2 text-on-surface-variant">
              — 马可·奥勒留
            </p>
          </div>

          <p className="mt-8 text-center">
            <Link
              href="/start"
              className="text-xs text-on-surface-variant/60 hover:text-primary"
            >
              返回选择页（进度已保存）
            </Link>
          </p>
        </main>

        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}
