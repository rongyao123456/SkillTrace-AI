"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { questions } from "@/lib/demo-data";
import type { TeacherDecisionType } from "@/lib/types";

type EditableQuestion = { stem: string; optionTexts: string[]; explanation: string };
type PersistedState = {
  materialsAnalyzed: boolean;
  generated: boolean;
  qualityRan: boolean;
  decisions: Record<string, TeacherDecisionType>;
  edits: Record<string, EditableQuestion>;
  published: boolean;
  practiceAnswers: Record<string, string[]>;
  practiceSubmitted: boolean;
};

const initialState: PersistedState = {
  materialsAnalyzed: false,
  generated: false,
  qualityRan: false,
  decisions: Object.fromEntries(questions.filter((q) => q.setId === "set-01").map((q) => [q.id, "pending"])),
  edits: {},
  published: false,
  practiceAnswers: {},
  practiceSubmitted: false,
};

type AppStateValue = PersistedState & {
  hydrated: boolean;
  setMaterialsAnalyzed: (value: boolean) => void;
  setGenerated: (value: boolean) => void;
  setQualityRan: (value: boolean) => void;
  decide: (questionId: string, decision: TeacherDecisionType) => void;
  approveAllPassed: () => void;
  updateQuestion: (questionId: string, edit: EditableQuestion) => void;
  publish: () => void;
  answer: (questionId: string, optionId: string, multiple: boolean) => void;
  submitPractice: () => void;
  resetPractice: () => void;
  resetDemo: () => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);
const storageKey = "skilltrace-ai-demo-v1";

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(initialState);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    queueMicrotask(() => {
      if (saved) {
        try { setState({ ...initialState, ...JSON.parse(saved) as PersistedState }); } catch { /* retain safe defaults */ }
      }
      setHydrated(true);
    });
  }, []);
  useEffect(() => { if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify(state)); }, [state, hydrated]);

  const patch = useCallback((value: Partial<PersistedState>) => setState((current) => ({ ...current, ...value })), []);
  const value = useMemo<AppStateValue>(() => ({
    ...state,
    hydrated,
    setMaterialsAnalyzed: (materialsAnalyzed) => patch({ materialsAnalyzed }),
    setGenerated: (generated) => patch({ generated }),
    setQualityRan: (qualityRan) => patch({ qualityRan }),
    decide: (questionId, decision) => setState((current) => ({ ...current, decisions: { ...current.decisions, [questionId]: decision } })),
    approveAllPassed: () => setState((current) => ({ ...current, decisions: { ...current.decisions, ...Object.fromEntries(questions.filter((q) => q.setId === "set-01" && q.qualityReview.overallStatus === "passed").map((q) => [q.id, "approved"])) } })),
    updateQuestion: (questionId, edit) => setState((current) => ({ ...current, edits: { ...current.edits, [questionId]: edit } })),
    publish: () => patch({ published: true }),
    answer: (questionId, optionId, multiple) => setState((current) => {
      const existing = current.practiceAnswers[questionId] ?? [];
      const next = multiple ? (existing.includes(optionId) ? existing.filter((id) => id !== optionId) : [...existing, optionId]) : [optionId];
      return { ...current, practiceAnswers: { ...current.practiceAnswers, [questionId]: next } };
    }),
    submitPractice: () => patch({ practiceSubmitted: true }),
    resetPractice: () => patch({ practiceAnswers: {}, practiceSubmitted: false }),
    resetDemo: () => setState(initialState),
  }), [state, hydrated, patch]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used within AppStateProvider");
  return value;
}
