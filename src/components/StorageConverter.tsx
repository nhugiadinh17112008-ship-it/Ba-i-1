import { useMemo, useState } from 'react';
import { ArrowLeftRight, Calculator, RotateCcw } from 'lucide-react';
import { CONVERTER_UNITS, type ConverterUnitKey } from '../data/lessonData';

function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-6)) {
    return value.toExponential(4).replace('.', ',');
  }
  if (Number.isInteger(value)) {
    return value.toLocaleString('vi-VN');
  }
  return value.toLocaleString('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6,
  });
}

interface PresetExample {
  label: string;
  value: string;
  from: ConverterUnitKey;
  to: ConverterUnitKey;
}

const PRESETS: PresetExample[] = [
  { label: '1 B → bit', value: '1', from: 'B', to: 'bit' },
  { label: '3 MB → KB', value: '3', from: 'MB', to: 'KB' },
  { label: '16 GB → KB', value: '16', from: 'GB', to: 'KB' },
  { label: '100 000 MB → GB', value: '100000', from: 'MB', to: 'GB' },
];

export function StorageConverter() {
  const [rawInput, setRawInput] = useState<string>('3');
  const [fromUnit, setFromUnit] = useState<ConverterUnitKey>('MB');
  const [toUnit, setToUnit] = useState<ConverterUnitKey>('KB');

  const calculation = useMemo(() => {
    const cleaned = rawInput.replace(',', '.').trim();
    const numeric = Number(cleaned);
    if (cleaned === '' || Number.isNaN(numeric) || numeric < 0) {
      return { valid: false, result: 0, steps: [] as string[], formulaSummary: '' };
    }

    const fromMeta = CONVERTER_UNITS.find((u) => u.key === fromUnit)!;
    const toMeta = CONVERTER_UNITS.find((u) => u.key === toUnit)!;

    const totalBits = numeric * fromMeta.factorToBit;
    const result = totalBits / toMeta.factorToBit;

    const steps: string[] = [];

    if (fromUnit === toUnit) {
      steps.push(`Đơn vị gốc và đơn vị đích giống nhau (${fromMeta.shortLabel}), giá trị không đổi.`);
      return {
        valid: true,
        result,
        steps,
        formulaSummary: `${formatNumber(numeric)} ${fromMeta.shortLabel} = ${formatNumber(result)} ${toMeta.shortLabel}`,
      };
    }

    // Build human-readable step-by-step path using 8 (bit <-> B) and 1024 (B <-> KB <-> MB <-> GB <-> TB)
    if (fromMeta.stepIndex < toMeta.stepIndex) {
      // Converting smaller -> larger (division)
      let currentVal = numeric;
      let idx = fromMeta.stepIndex;
      while (idx < toMeta.stepIndex) {
        const curUnit = CONVERTER_UNITS[idx].shortLabel;
        const nextUnit = CONVERTER_UNITS[idx + 1].shortLabel;
        const divisor = idx === 0 ? 8 : 1024;
        const nextVal = currentVal / divisor;
        steps.push(
          `${formatNumber(currentVal)} ${curUnit} ÷ ${divisor.toLocaleString('vi-VN')} = ${formatNumber(nextVal)} ${nextUnit}`
        );
        currentVal = nextVal;
        idx += 1;
      }
    } else {
      // Converting larger -> smaller (multiplication)
      let currentVal = numeric;
      let idx = fromMeta.stepIndex;
      while (idx > toMeta.stepIndex) {
        const curUnit = CONVERTER_UNITS[idx].shortLabel;
        const prevUnit = CONVERTER_UNITS[idx - 1].shortLabel;
        const multiplier = idx === 1 ? 8 : 1024;
        const nextVal = currentVal * multiplier;
        steps.push(
          `${formatNumber(currentVal)} ${curUnit} × ${multiplier.toLocaleString('vi-VN')} = ${formatNumber(nextVal)} ${prevUnit}`
        );
        currentVal = nextVal;
        idx -= 1;
      }
    }

    const ratio = fromMeta.factorToBit / toMeta.factorToBit;
    const formulaSummary =
      ratio >= 1
        ? `${formatNumber(numeric)} ${fromMeta.shortLabel} × ${formatNumber(ratio)} = ${formatNumber(result)} ${toMeta.shortLabel}`
        : `${formatNumber(numeric)} ${fromMeta.shortLabel} ÷ ${formatNumber(1 / ratio)} = ${formatNumber(result)} ${toMeta.shortLabel}`;

    return { valid: true, result, steps, formulaSummary };
  }, [rawInput, fromUnit, toUnit]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F3A7D] text-white shrink-0">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h5 className="text-sm font-semibold text-slate-900">
              Công cụ quy đổi đơn vị lưu trữ dữ liệu
            </h5>
            <p className="text-xs text-slate-500">
              Hệ số quy đổi chuẩn: 1 Byte = 8 bit · các đơn vị tiếp theo hơn kém nhau 2¹⁰ = 1 024 lần
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 no-print">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setRawInput(preset.value);
                setFromUnit(preset.from);
                setToUnit(preset.to);
              }}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_1fr] gap-3 items-end">
        <div>
          <label htmlFor="conv-input" className="block text-xs font-medium text-slate-600 mb-1.5">
            Giá trị cần đổi
          </label>
          <input
            id="conv-input"
            type="number"
            min="0"
            step="any"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Nhập số dương..."
            className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-mono tabular-nums text-slate-900 focus:border-[#0F3A7D] focus:outline-none focus:ring-2 focus:ring-[#0F3A7D]/15"
          />
        </div>

        <div>
          <label htmlFor="conv-from" className="block text-xs font-medium text-slate-600 mb-1.5">
            Đơn vị gốc
          </label>
          <select
            id="conv-from"
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value as ConverterUnitKey)}
            className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F3A7D] focus:outline-none focus:ring-2 focus:ring-[#0F3A7D]/15 cursor-pointer"
          >
            {CONVERTER_UNITS.map((unit) => (
              <option key={unit.key} value={unit.key}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-center no-print">
          <button
            type="button"
            onClick={handleSwap}
            title="Hoán đổi đơn vị gốc và đích"
            aria-label="Hoán đổi đơn vị gốc và đích"
            className="h-11 w-11 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:border-[#0F3A7D] hover:bg-[#EFF4FB] hover:text-[#0F3A7D] transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div>
          <label htmlFor="conv-to" className="block text-xs font-medium text-slate-600 mb-1.5">
            Đơn vị đích
          </label>
          <select
            id="conv-to"
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value as ConverterUnitKey)}
            className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#0F3A7D] focus:outline-none focus:ring-2 focus:ring-[#0F3A7D]/15 cursor-pointer"
          >
            {CONVERTER_UNITS.map((unit) => (
              <option key={unit.key} value={unit.key}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result panel */}
      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-3">
        {calculation.valid ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs font-medium text-slate-500 block">Kết quả quy đổi</span>
                <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#0F3A7D] break-all">
                  {formatNumber(calculation.result)}{' '}
                  <span className="text-base sm:text-lg font-semibold text-slate-700">
                    {CONVERTER_UNITS.find((u) => u.key === toUnit)?.shortLabel}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRawInput('1');
                  setFromUnit('MB');
                  setToUnit('KB');
                }}
                className="no-print inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Đặt lại
              </button>
            </div>

            <div className="rounded-lg bg-white border border-slate-200 p-3.5">
              <div className="text-xs font-semibold text-slate-700 mb-2">
                Giải thích từng bước
              </div>
              <ol className="space-y-1.5 text-sm font-mono tabular-nums text-slate-700">
                {calculation.steps.map((step, idx) => (
                  <li key={`${step}-${idx}`} className="flex items-start gap-2">
                    <span className="text-xs font-sans font-semibold text-[#C2410C] pt-0.5 shrink-0">
                      Bước {idx + 1}:
                    </span>
                    <span className="break-words">{step}</span>
                  </li>
                ))}
              </ol>
              {calculation.steps.length > 1 && (
                <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs font-sans text-slate-600">
                  Công thức rút gọn:{' '}
                  <span className="font-mono font-medium text-[#0F3A7D] tabular-nums">
                    {calculation.formulaSummary}
                  </span>
                </div>
              )}
            </div>
          </>
        ) : (
          <p className="text-sm text-[#C2410C] font-medium">
            Vui lòng nhập một số không âm hợp lệ để thực hiện quy đổi.
          </p>
        )}
      </div>
    </div>
  );
}
