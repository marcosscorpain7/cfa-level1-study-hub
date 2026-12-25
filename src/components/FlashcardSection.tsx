import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  RotateCcw,
} from 'lucide-react';
import type { RecallQuestion } from '../types/study';
import {
  getFlashcardStates,
  resetModuleFlashcards,
  setFlashcardStatus,
  type FlashcardStateMap,
  type FlashcardStatus,
} from '../utils/storage';
import { RichText } from './MathBlock';

interface FlashcardSectionProps {
  moduleId: string;
  questions: RecallQuestion[];
}

export function FlashcardSection({
  moduleId,
  questions,
}: FlashcardSectionProps) {
  const [statuses, setStatuses] = useState<FlashcardStateMap>(() =>
    getFlashcardStates(),
  );
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>(
    {},
  );

  useEffect(() => {
    setStatuses(getFlashcardStates());
    setOpenHints({});
    setRevealed({});
    setSelectedChoices({});
  }, [moduleId]);

  const confidentCount = questions.filter(
    (q) => statuses[q.id] === 'confident',
  ).length;
  const reviewCount = questions.filter(
    (q) => statuses[q.id] === 'review',
  ).length;

  const handleMark = (questionId: string, status: FlashcardStatus) => {
    const next = setFlashcardStatus(questionId, status);
    setStatuses(next);
  };

  const handleReset = () => {
    const next = resetModuleFlashcards(questions.map((q) => q.id));
    setStatuses(next);
    setOpenHints({});
    setRevealed({});
    setSelectedChoices({});
  };

  return (
    <section
      data-section="flashcards"
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
            6. Self-Check Active Recall Flashcards ({questions.length} Questions)
          </h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
            Test yourself before checking the hint or revealing the Bottom Answer Key. Progress saves automatically.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
            {confidentCount}/{questions.length} Confident
          </span>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
            {reviewCount}/{questions.length} Needs Review
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {questions.map((q, index) => {
          const status = statuses[q.id] ?? 'unseen';
          const hintOpen = !!openHints[q.id];
          const isRevealed = !!revealed[q.id];
          const picked = selectedChoices[q.id];

          return (
            <article
              key={q.id}
              data-question-id={q.id}
              className="print-break-avoid rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  Recall Question {index + 1}
                </div>
                <span
                  data-testid={`flashcard-status-${q.id}`}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    status === 'confident'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                      : status === 'review'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {status === 'confident'
                    ? 'Confident'
                    : status === 'review'
                      ? 'Needs Review'
                      : 'Unseen'}
                </span>
              </div>

              <div className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100 sm:text-base">
                <RichText text={q.prompt} />
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {q.choices.map((choice, cIdx) => {
                  const isPicked = picked === cIdx;
                  const isCorrect = cIdx === q.correctChoiceIndex;
                  let choiceStyle =
                    'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                  if (isRevealed) {
                    if (isCorrect) {
                      choiceStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
                    } else if (isPicked) {
                      choiceStyle =
                        'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                    }
                  } else if (isPicked) {
                    choiceStyle =
                      'border-sky-500 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/40 dark:text-sky-100';
                  }

                  return (
                    <button
                      key={`${q.id}-choice-${cIdx}`}
                      type="button"
                      onClick={() => {
                        setSelectedChoices((prev) => ({
                          ...prev,
                          [q.id]: cIdx,
                        }));
                        setRevealed((prev) => ({ ...prev, [q.id]: true }));
                      }}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition sm:text-sm ${choiceStyle}`}
                    >
                      <span className="mr-1.5 font-bold">
                        {String.fromCharCode(65 + cIdx)}.
                      </span>
                      <RichText text={choice} />
                    </button>
                  );
                })}
              </div>

              <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-sky-500" />
                  {hintOpen ? 'Hide Hint' : 'Show Hint'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Hide Answer
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Reveal Answer &amp; Explanation
                    </>
                  )}
                </button>

                <div className="ml-auto flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMark(q.id, 'confident')}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      status === 'confident'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Confident
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMark(q.id, 'review')}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      status === 'review'
                        ? 'border-amber-600 bg-amber-600 text-white'
                        : 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                    }`}
                  >
                    Needs Review
                  </button>
                </div>
              </div>

              {hintOpen && (
                <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs text-sky-900 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-200 sm:text-sm">
                  <span className="font-semibold">Hint: </span>
                  <RichText text={q.hint} />
                </div>
              )}

              {isRevealed && (
                <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100 sm:text-sm">
                  <div className="font-bold">
                    Answer: <RichText text={q.correctAnswerDisplay} />
                  </div>
                  <div className="mt-1 leading-relaxed">
                    <RichText text={q.explanation} />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Non-interactive Printable Bottom Answer Key */}
      <div
        id="answer-key"
        data-section="answer-key"
        className="print-expand rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60 sm:p-5"
      >
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
          <KeyRound className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Bottom Answer Key (Printable Reference)
          </h3>
        </div>
        <ol className="mt-3 space-y-3">
          {questions.map((q, idx) => (
            <li
              key={`key-${q.id}`}
              className="print-break-avoid text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm"
            >
              <span className="font-bold text-slate-900 dark:text-slate-100">
                Q{idx + 1} ({String.fromCharCode(65 + q.correctChoiceIndex)}):{' '}
                <RichText text={q.correctAnswerDisplay} />
              </span>{' '}
              — <RichText text={q.explanation} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
