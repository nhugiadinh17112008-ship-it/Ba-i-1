import { useState } from 'react';
import { CheckCircle2, RotateCcw, X, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/lessonData';

interface QuizContentProps {
  compact?: boolean;
}

export function QuizContent({ compact = false }: QuizContentProps) {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctKey).length;

  const handleSelect = (questionId: number, optionKey: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="text-sm text-slate-600 tabular-nums">
          Đã trả lời:{' '}
          <strong className="text-slate-900">
            {answeredCount}/{QUIZ_QUESTIONS.length}
          </strong>{' '}
          câu
          {answeredCount > 0 && (
            <>
              <span className="mx-2 text-slate-300">·</span>
              Đúng:{' '}
              <strong className="text-[#0F3A7D]">
                {correctCount}/{QUIZ_QUESTIONS.length}
              </strong>
            </>
          )}
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Làm lại
          </button>
        )}
      </div>

      <div className={compact ? 'space-y-5' : 'space-y-6'}>
        {QUIZ_QUESTIONS.map((q, index) => {
          const selected = answers[q.id];
          const isAnswered = Boolean(selected);
          const isCorrect = selected === q.correctKey;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#EFF4FB] font-mono text-xs font-semibold text-[#0F3A7D] shrink-0">
                  {index + 1}
                </span>
                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  {q.question}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const isThisSelected = selected === opt.key;
                  const isThisCorrect = opt.key === q.correctKey;

                  let buttonStyle =
                    'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-[#0F3A7D]/60 hover:bg-[#EFF4FB]/60';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      buttonStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isThisSelected && !isThisCorrect) {
                      buttonStyle = 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412]';
                    } else {
                      buttonStyle = 'border-slate-200 bg-white text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => handleSelect(q.id, opt.key)}
                      className={`w-full text-left rounded-lg border px-3.5 py-2.5 text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${buttonStyle}`}
                    >
                      <span className="font-mono font-semibold shrink-0">{opt.key}.</span>
                      <span className="flex-1 leading-snug">{opt.text}</span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle
                          className="h-4 w-4 text-[#C2410C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3.5 rounded-lg border p-3 text-sm ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                      : 'border-[#FED7AA] bg-[#FFF7ED] text-[#9A3412]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold mb-1">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        Chính xác!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                        Chưa chính xác (Đáp án đúng: {q.correctKey})
                      </>
                    )}
                  </div>
                  <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {answeredCount === QUIZ_QUESTIONS.length && (
        <div className="rounded-xl border border-[#0F3A7D]/20 bg-[#EFF4FB] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#0F3A7D]">
              Hoàn thành kiểm tra nhanh: {correctCount}/{QUIZ_QUESTIONS.length} câu đúng
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {correctCount === QUIZ_QUESTIONS.length
                ? 'Xuất sắc! Học sinh đã nắm vững các khái niệm trọng tâm Bài 1.'
                : 'Giáo viên có thể giải thích lại những câu chưa đúng để củng cố kiến thức.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="no-print rounded-lg bg-[#0F3A7D] px-4 py-2 text-xs font-medium text-white hover:bg-[#0A2A5C] transition-colors cursor-pointer"
          >
            Thử lại cả lớp
          </button>
        </div>
      )}
    </div>
  );
}

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuizModal({ open, onClose }: QuizModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium text-[#C2410C]">Hoạt động củng cố nhanh</p>
            <h3 id="quiz-modal-title" className="text-xl font-bold text-slate-900 mt-0.5">
              Trắc nghiệm nhanh – Bài 1: Thông tin và xử lí thông tin
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ trắc nghiệm"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <QuizContent compact />
      </div>
    </div>
  );
}
