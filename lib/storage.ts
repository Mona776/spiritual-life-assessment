import type { AnswerValue, LayerKey, TestMode, UserTestSession } from "./types";

const STORAGE_KEY = "spiritual_assessment_session";

export function loadSession(): UserTestSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserTestSession;
  } catch {
    return null;
  }
}

export function saveSession(session: UserTestSession): void {
  if (typeof window === "undefined") return;
  const payload: UserTestSession = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function initSession(
  selectedLayers: LayerKey[],
  testMode: TestMode,
  existing?: UserTestSession | null
): UserTestSession {
  return {
    selectedLayers,
    completedLayers: existing?.completedLayers ?? [],
    answers: { ...(existing?.answers ?? {}) },
    currentQuestionIndex: 0,
    testMode,
  };
}

/** 开启新一轮测试（保留已完成层面与历史作答） */
export function beginTestRun(
  layersToTest: LayerKey[],
  testMode: TestMode,
  existing?: UserTestSession | null
): UserTestSession {
  return initSession(layersToTest, testMode, existing);
}

export function updateAnswer(
  session: UserTestSession,
  questionId: string,
  value: AnswerValue
): UserTestSession {
  return {
    ...session,
    answers: { ...session.answers, [questionId]: value },
  };
}

export function completeTest(session: UserTestSession): UserTestSession {
  const merged = [
    ...new Set([...session.completedLayers, ...session.selectedLayers]),
  ];
  return {
    ...session,
    completedLayers: merged,
  };
}
