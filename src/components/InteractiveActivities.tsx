import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Monitor,
  RotateCcw,
  Thermometer,
  Upload,
  XCircle,
} from 'lucide-react';
import { DEVICE_CLASSIFY_ITEMS } from '../data/lessonData';

/**
 * Interactive 8-bit toggle mini demonstration for Activity 1 (Warm-up)
 */
export function BitToggleDemo() {
  // Default "A" = 65 = 01000001
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]);

  const toggleBit = (index: number) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
  };

  const decimalValue = bits.reduce((acc, bit, idx) => acc + bit * 2 ** (7 - idx), 0);
  const asciiChar =
    decimalValue >= 32 && decimalValue <= 126 ? String.fromCharCode(decimalValue) : 'Kí tự điều khiển';

  return (
    <div className="no-print rounded-xl border border-slate-200 bg-slate-50/70 p-4 mt-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Minh họa nhanh: Bật/tắt 8 bit (1 Byte) để tạo dữ liệu
          </p>
          <p className="text-xs text-slate-500">
            Nhấp vào từng ô bit để thay đổi giá trị 0 hoặc 1 và quan sát mã kí tự ASCII tương ứng
          </p>
        </div>
        <button
          type="button"
          onClick={() => setBits([0, 1, 0, 0, 0, 0, 0, 1])}
          className="text-xs font-medium text-[#0F3A7D] hover:underline cursor-pointer"
        >
          Đặt lại chữ A
        </button>
      </div>

      <div className="grid grid-cols-8 gap-1.5 sm:gap-2 max-w-lg">
        {bits.map((bit, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleBit(idx)}
            className={`flex flex-col items-center justify-center rounded-lg border py-2.5 transition-colors cursor-pointer ${
              bit === 1
                ? 'border-[#0F3A7D] bg-[#0F3A7D] text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F3A7D]/60'
            }`}
          >
            <span className="font-mono text-base sm:text-lg font-semibold tabular-nums">{bit}</span>
            <span
              className={`font-mono text-[10px] mt-0.5 ${
                bit === 1 ? 'text-blue-200' : 'text-slate-400'
              }`}
            >
              2^{7 - idx}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <div>
          <span className="text-slate-500">Dãy bit: </span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            {bits.join('')}
          </span>
        </div>
        <div>
          <span className="text-slate-500">Giá trị thập phân: </span>
          <span className="font-mono font-semibold text-[#0F3A7D] tabular-nums">{decimalValue}</span>
        </div>
        <div>
          <span className="text-slate-500">Kí tự (ASCII): </span>
          <span className="font-mono font-semibold text-[#C2410C]">{asciiChar}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3-step Data Processing Diagram for Activity 2.1
 */
const PROCESS_STEPS = [
  {
    id: 'input',
    title: '1. Tiếp nhận dữ liệu',
    subtitle: 'Đầu vào (Input)',
    icon: Upload,
    detail:
      'Máy tính nhận dữ liệu từ thế giới bên ngoài thông qua các thiết bị vào (bàn phím, chuột, micro, camera, cảm biến, tệp lưu trữ...) và chuyển đổi chúng thành dãy bit.',
    example: 'Ví dụ: Nhập bảng điểm các môn học từ bàn phím hoặc tệp Excel.',
  },
  {
    id: 'process',
    title: '2. Xử lí dữ liệu',
    subtitle: 'Tính toán & phân tích',
    icon: Cpu,
    detail:
      'Bộ xử lí (CPU) biến đổi dữ liệu đầu vào theo các lệnh của chương trình để tạo ra dữ liệu mới có ý nghĩa hơn.',
    example: 'Ví dụ: Tính điểm trung bình, sắp xếp xếp loại học sinh từ cao xuống thấp.',
  },
  {
    id: 'output',
    title: '3. Đưa ra kết quả',
    subtitle: 'Đầu ra (Output)',
    icon: Monitor,
    detail:
      'Máy tính xuất dữ liệu kết quả ra màn hình, loa, máy in hoặc lưu vào ổ đĩa để con người tiếp nhận và rút ra thông tin phục vụ quyết định.',
    example: 'Ví dụ: Hiển thị bảng tổng kết điểm và nhận xét môn học thế mạnh của học sinh.',
  },
];

export function DataProcessingFlow() {
  const [activeStep, setActiveStep] = useState<string>('input');
  const current = PROCESS_STEPS.find((s) => s.id === activeStep) ?? PROCESS_STEPS[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 print-avoid-break">
      <p className="text-xs font-medium text-slate-500 mb-3">
        Sơ đồ 3 bước xử lí thông tin trong máy tính (chọn từng bước để xem giải thích)
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 items-center">
        {PROCESS_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = step.id === activeStep;
          return (
            <div key={step.id} className="contents">
              <button
                type="button"
                onClick={() => setActiveStep(step.id)}
                className={`text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#0F3A7D] bg-[#0F3A7D] text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-[#0F3A7D]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-200' : 'text-[#0F3A7D]'}`}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold leading-tight">{step.title}</div>
                    <div
                      className={`text-xs mt-0.5 ${isActive ? 'text-blue-100' : 'text-slate-500'}`}
                    >
                      {step.subtitle}
                    </div>
                  </div>
                </div>
              </button>

              {idx < PROCESS_STEPS.length - 1 && (
                <div className="hidden md:flex justify-center text-slate-400">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 rounded-lg border border-slate-200 bg-white p-3.5 text-sm">
        <p className="text-slate-800 leading-relaxed">{current.detail}</p>
        <p className="text-xs text-[#C2410C] font-medium mt-2">{current.example}</p>
      </div>
    </div>
  );
}

/**
 * Interactive 39°C context example switcher
 */
export function TemperatureContextSwitcher() {
  const [context, setContext] = useState<'weather' | 'medical'>('weather');

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-2.5">
          <Thermometer className="h-4 w-4 text-[#C2410C] shrink-0" aria-hidden="true" />
          <span className="text-sm font-semibold text-slate-900">
            Ví dụ minh họa: Cùng một dữ liệu{' '}
            <span className="font-mono text-[#0F3A7D]">39°C</span> trong hai ngữ cảnh
          </span>
        </div>

        <div className="no-print inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setContext('weather')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              context === 'weather'
                ? 'bg-white text-[#0F3A7D] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bản tin thời tiết
          </button>
          <button
            type="button"
            onClick={() => setContext('medical')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              context === 'medical'
                ? 'bg-white text-[#C2410C] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bệnh án y tế
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          className={`rounded-lg border p-3.5 transition-colors ${
            context === 'weather'
              ? 'border-[#0F3A7D]/40 bg-[#EFF4FB]/70'
              : 'border-slate-200 bg-slate-50/50'
          }`}
        >
          <p className="text-xs font-semibold text-[#0F3A7D] mb-1">Ngữ cảnh 1: Dự báo thời tiết</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            <strong>39°C</strong> mang thông tin <em>trời nắng nóng gay gắt</em> — mọi người nên hạn
            chế ra đường giữa trưa, bổ sung nước và chống nắng.
          </p>
        </div>
        <div
          className={`rounded-lg border p-3.5 transition-colors ${
            context === 'medical'
              ? 'border-[#FED7AA] bg-[#FFF7ED]'
              : 'border-slate-200 bg-slate-50/50'
          }`}
        >
          <p className="text-xs font-semibold text-[#C2410C] mb-1">Ngữ cảnh 2: Bệnh án y tế</p>
          <p className="text-sm text-slate-800 leading-relaxed">
            <strong>39°C</strong> mang thông tin <em>bệnh nhân đang sốt cao</em> — cần theo dõi y tế,
            hạ sốt và xử trí kịp thời.
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-600 leading-relaxed">
        <strong>Nhận xét:</strong> Dữ liệu chưa đầy đủ ngữ cảnh không xác định được chính xác thông
        tin. Điều này thể hiện <em>tính độc lập tương đối</em> giữa thông tin và dữ liệu, đồng thời
        cho thấy yêu cầu về <em>tính toàn vẹn</em> của thông tin.
      </p>
    </div>
  );
}

/**
 * Interactive classification activity for Hoạt động 2 SGK
 */
export function DeviceClassifierGame() {
  const [selections, setSelections] = useState<Record<string, 'digital' | 'analog'>>({});
  const [checked, setChecked] = useState(false);

  const selectedCount = Object.keys(selections).length;
  const correctCount = DEVICE_CLASSIFY_ITEMS.filter(
    (item) => selections[item.id] === item.category
  ).length;

  const handleChoose = (id: string, cat: 'digital' | 'analog') => {
    setSelections((prev) => ({ ...prev, [id]: cat }));
    if (checked) setChecked(false);
  };

  const handleReset = () => {
    setSelections({});
    setChecked(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h5 className="text-sm font-semibold text-slate-900">
            Tình huống thảo luận (Hoạt động 2 SGK): Phân loại thiết bị
          </h5>
          <p className="text-xs text-slate-500 mt-0.5">
            Chọn xem mỗi thiết bị dưới đây thuộc nhóm <em>Thiết bị số</em> hay{' '}
            <em>Không dùng dữ liệu số</em>
          </p>
        </div>

        <div className="no-print flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChecked(true)}
            disabled={selectedCount === 0}
            className="rounded-lg bg-[#0F3A7D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0A2A5C] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
          >
            Kiểm tra đáp án
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Làm lại phân loại"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white overflow-hidden">
        {DEVICE_CLASSIFY_ITEMS.map((item) => {
          const picked = selections[item.id];
          const isCorrect = checked && picked === item.category;
          const isWrong = checked && picked && picked !== item.category;

          return (
            <div key={item.id} className="p-3.5 sm:px-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">{item.name}</span>
                    {isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Đúng
                      </span>
                    )}
                    {isWrong && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C2410C]">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Chưa đúng
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 no-print">
                  <button
                    type="button"
                    onClick={() => handleChoose(item.id, 'digital')}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      picked === 'digital'
                        ? 'border-[#0F3A7D] bg-[#0F3A7D] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Thiết bị số
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoose(item.id, 'analog')}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      picked === 'analog'
                        ? 'border-[#C2410C] bg-[#C2410C] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Không dùng dữ liệu số
                  </button>
                </div>

                <div className="hidden print:block text-xs font-medium text-slate-700">
                  {item.category === 'digital' ? 'Thiết bị số' : 'Không dùng dữ liệu số'}
                </div>
              </div>

              {checked && (
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  <strong>Giải thích ({item.category === 'digital' ? 'Thiết bị số' : 'Không dùng dữ liệu số'}):</strong>{' '}
                  {item.reason}
                </p>
              )}
              <p className="hidden print:block mt-1.5 text-xs text-slate-600">{item.reason}</p>
            </div>
          );
        })}
      </div>

      {checked && (
        <p className="mt-3 text-xs font-medium text-[#0F3A7D] tabular-nums">
          Kết quả phân loại: {correctCount}/{DEVICE_CLASSIFY_ITEMS.length} thiết bị chính xác.
        </p>
      )}
    </div>
  );
}
