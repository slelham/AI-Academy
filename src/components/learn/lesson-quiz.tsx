"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LessonQuiz } from "@/types/content";
import { saveLessonProgress } from "@/lib/progress";

interface LessonQuizProps {
  quiz: LessonQuiz;
  courseSlug: string;
  lessonSlug: string;
  isFinalLesson?: boolean;
}

export function LessonQuizComponent({
  quiz,
  courseSlug,
  lessonSlug,
  isFinalLesson = false,
}: LessonQuizProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const correctId = quiz.options.find((o) => o.correct)?.id;
  const isCorrect = selected === correctId;

  const submit = () => {
    if (!selected) return;
    setSubmitted(true);
    if (selected === correctId) {
      saveLessonProgress(courseSlug, lessonSlug, {
        completed: true,
        quizPassed: true,
      });
    }
  };

  return (
    <div className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--card)] p-6">
      <h3 className="text-lg font-semibold mb-1">
        {isFinalLesson ? "Course Final Quiz" : "Lesson Quiz"}
      </h3>
      <p className="text-sm text-[var(--muted-foreground)] mb-4">
        {isFinalLesson
          ? "Pass this quiz to complete the course and save your progress."
          : "Check your understanding before moving on."}
      </p>
      <p className="mb-4">{quiz.question}</p>
      <div className="space-y-2" role="radiogroup" aria-label="Quiz options">
        {quiz.options.map((opt) => {
          let style = "border-[var(--border)] hover:bg-[var(--muted)]";
          if (submitted && opt.correct) style = "border-green-500 bg-green-500/10";
          else if (submitted && selected === opt.id && !opt.correct)
            style = "border-red-500 bg-red-500/10";
          else if (selected === opt.id) style = "border-[var(--primary)] bg-[var(--muted)]";

          return (
            <button
              key={opt.id}
              type="button"
              disabled={submitted}
              onClick={() => setSelected(opt.id)}
              className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors ${style}`}
              role="radio"
              aria-checked={selected === opt.id}
            >
              {opt.text}
            </button>
          );
        })}
      </div>
      {!submitted ? (
        <Button className="mt-4" onClick={submit} disabled={!selected}>
          Check answer
        </Button>
      ) : (
        <div className="mt-4 flex gap-2 items-start">
          {isCorrect ? (
            <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
          ) : (
            <XCircle className="h-5 w-5 text-red-500 shrink-0" />
          )}
          <p className="text-sm text-[var(--muted-foreground)]">
            {isCorrect ? "Correct! " : "Not quite. "}
            {quiz.explanation}
          </p>
        </div>
      )}
    </div>
  );
}