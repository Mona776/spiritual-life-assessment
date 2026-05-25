"use client";

import type { AnswerValue, Question } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";
import { LikertScale } from "./LikertScale";

type QuestionCardProps = {
  question: Question;
  value?: AnswerValue;
  onChange: (value: AnswerValue) => void;
};

export function QuestionCard({ question, value, onChange }: QuestionCardProps) {
  return (
    <div className="tension-card bg-surface-container-lowest border border-outline-variant/50 rounded-lg p-8 md:p-12 mb-8 flex flex-col items-center text-center">
      <div className="mb-6 opacity-60 text-primary-container">
        <MaterialIcon name="auto_stories" size={48} />
      </div>
      <p className="font-label-caps text-on-surface-variant mb-4">
        第 {question.index} 题
      </p>
      <h2 className="font-display text-2xl md:text-3xl text-on-surface max-w-[600px] leading-relaxed mb-10">
        {question.text}
      </h2>
      <LikertScale value={value} onChange={onChange} />
    </div>
  );
}
