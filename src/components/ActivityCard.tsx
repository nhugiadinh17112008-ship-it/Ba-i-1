import type { ReactNode } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface ActivityCardProps {
  id: string;
  code: string;
  title: string;
  duration: number;
  period: 1 | 2;
  goal: string;
  contentSummary: string;
  product: string;
  steps: { phase: string; teacher: string; student: string }[];
  completed: boolean;
  onToggleComplete: (id: string) => void;
  expanded: boolean;
  onToggleExpand: (id: string) => void;
  children?: ReactNode;
}

export function ActivityCard({
  id,
  code,
  title,
  duration,
  period,
  goal,
  contentSummary,
  product,
  steps,
  completed,
  onToggleComplete,
  expanded,
  onToggleExpand,
  children,
}: ActivityCardProps) {
  return (
    <article
      id={id}
      className={`rounded-xl border transition-colors bg-white print-card ${
        completed ? 'border-emerald-300/80' : 'border-slate-200'
      }`}
    >
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => onToggleExpand(id)}
          aria-expanded={expanded}
          className="flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer group"
        >
          <span
            className={`mt-0.5 inline-flex h-8 min-w-[44px] items-center justify-center rounded-lg px-2 font-mono text-xs font-semibold shrink-0 transition-colors ${
              completed
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-[#EFF4FB] text-[#0F3A7D] group-hover:bg-[#0F3A7D] group-hover:text-white'
            }`}
          >
            {code}
          </span>
          <div className="min-w-0 flex-1">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
              {title}
            </h4>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              Tiết {period}
              <span className="mx-1.5" aria-hidden="true">·</span>
              Thời gian: {duration} phút
              {completed && (
                <>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-medium">Đã hoàn thành</span>
                </>
              )}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center no-print">
          <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer select-none whitespace-nowrap transition-colors">
            <input
              type="checkbox"
              checked={completed}
              onChange={() => onToggleComplete(id)}
              className="sr-only"
            />
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                completed
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white'
              }`}
              aria-hidden="true"
            >
              {completed && <Check className="h-3 w-3 stroke-[2.5]" />}
            </span>
            <span>Đã hoàn thành</span>
          </label>

          <button
            type="button"
            onClick={() => onToggleExpand(id)}
            aria-label={expanded ? 'Thu gọn hoạt động' : 'Mở rộng hoạt động'}
            aria-expanded={expanded}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        className={`border-t border-slate-100 px-4 sm:px-5 py-5 space-y-5 print-accordion-body ${
          expanded ? 'block' : 'hidden'
        }`}
      >
        {/* 4-cell pedagogical summary grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-lg bg-slate-50/80 p-3.5 print-avoid-break">
            <p className="text-xs font-semibold text-[#0F3A7D] mb-1">a) Mục tiêu</p>
            <p className="text-slate-700 leading-relaxed">{goal}</p>
          </div>

          <div className="rounded-lg bg-slate-50/80 p-3.5 print-avoid-break">
            <p className="text-xs font-semibold text-[#0F3A7D] mb-1">b) Nội dung</p>
            <p className="text-slate-700 leading-relaxed">{contentSummary}</p>
          </div>

          <div className="rounded-lg bg-[#FFF7ED]/70 p-3.5 md:col-span-2 print-avoid-break">
            <p className="text-xs font-semibold text-[#C2410C] mb-1">c) Sản phẩm học tập</p>
            <p className="text-slate-800 leading-relaxed">{product}</p>
          </div>
        </div>

        {/* Custom interactive content or textbook tables/examples */}
        {children && <div className="space-y-4">{children}</div>}

        {/* d) Tổ chức thực hiện */}
        <div className="pt-1 print-avoid-break">
          <p className="text-xs font-semibold text-[#0F3A7D] mb-2.5">d) Tổ chức thực hiện</p>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                  <th className="py-2.5 px-3 w-[18%]">Bước thực hiện</th>
                  <th className="py-2.5 px-3 w-[41%]">Hoạt động của giáo viên</th>
                  <th className="py-2.5 px-3 w-[41%]">Hoạt động của học sinh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {steps.map((step) => (
                  <tr key={step.phase} className="align-top">
                    <td className="py-2.5 px-3 font-semibold text-slate-900 text-xs sm:text-sm">
                      {step.phase}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 leading-relaxed">{step.teacher}</td>
                    <td className="py-2.5 px-3 text-slate-700 leading-relaxed">{step.student}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </article>
  );
}
