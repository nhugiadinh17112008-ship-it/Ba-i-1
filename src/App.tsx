import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  Eye,
  EyeOff,
  FileText,
  Gamepad2,
  HardDrive,
  Laptop,
  Menu,
  Presentation,
  Printer,
  RotateCcw,
  Target,
  Wifi,
  X,
} from 'lucide-react';
import {
  ACTIVITY_LIST,
  DEVICES_IMAGE,
  HERO_IMAGE,
  PHOTO_LIST,
  SAMPLE_GRADES,
  STORAGE_TABLE_ROWS,
  STUDENT_OPINIONS,
} from './data/lessonData';
import { ActivityCard } from './components/ActivityCard';
import { StorageConverter } from './components/StorageConverter';
import { FloatingTimer } from './components/FloatingTimer';
import { QuizContent, QuizModal } from './components/QuizPanel';
import {
  BitToggleDemo,
  DataProcessingFlow,
  DeviceClassifierGame,
  TemperatureContextSwitcher,
} from './components/InteractiveActivities';

const STORAGE_KEY = 'tin10-bai1-completed-activities';

const NAV_SECTIONS = [
  { id: 'muc-tieu', label: 'I. Mục tiêu bài học', icon: Target },
  { id: 'thiet-bi', label: 'II. Thiết bị & Học liệu', icon: Laptop },
  { id: 'tien-trinh', label: 'III. Tiến trình dạy học', icon: Clock },
  { id: 'cong-cu', label: 'IV. Công cụ tương tác', icon: Calculator },
  { id: 'phu-luc', label: 'V. Phụ lục & Bài tập', icon: FileText },
];

export default function App() {
  const [presentationMode, setPresentationMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);

  // Completed activities stored in localStorage
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return {};
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedMap));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [completedMap]);

  // Expanded accordions (default first 2 expanded so page feels clean & rich)
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({
    'act-1': true,
    'act-2-1': true,
    'act-2-2': true,
    'act-2-3': false,
    'act-3': false,
    'act-4': false,
  });

  // Reveal states for classroom discussion answers
  const [showOpinionConclusion, setShowOpinionConclusion] = useState(false);
  const [showEx1Answer, setShowEx1Answer] = useState(false);
  const [showEx2Answer, setShowEx2Answer] = useState(false);
  const [showAppAnswer, setShowAppAnswer] = useState(false);

  // Active nav highlight
  const [activeNav, setActiveNav] = useState('muc-tieu');

  // Image fallback flags
  const [heroImgError, setHeroImgError] = useState(false);
  const [devicesImgError, setDevicesImgError] = useState(false);

  const toggleComplete = (id: string) => {
    setCompletedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    ACTIVITY_LIST.forEach((a) => {
      next[a.id] = true;
    });
    setExpandedMap(next);
  };

  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    ACTIVITY_LIST.forEach((a) => {
      next[a.id] = false;
    });
    setExpandedMap(next);
  };

  const resetProgress = () => {
    setCompletedMap({});
  };

  const completedCount = ACTIVITY_LIST.filter((a) => completedMap[a.id]).length;
  const completedMinutes = ACTIVITY_LIST.reduce(
    (sum, a) => sum + (completedMap[a.id] ? a.duration : 0),
    0
  );
  const progressPct = Math.round((completedCount / ACTIVITY_LIST.length) * 100);

  const totalPhotoKB = PHOTO_LIST.reduce((sum, p) => sum + p.sizeKB, 0); // 39488
  const avgPhotoKB = totalPhotoKB / PHOTO_LIST.length; // 9872
  const card16GBinKB = 16 * 1024 * 1024; // 16777216
  const exactMaxPhotos = Math.floor(card16GBinKB / avgPhotoKB); // 1699

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    if (ACTIVITY_LIST.some((a) => a.id === id)) {
      setExpandedMap((prev) => ({ ...prev, [id]: true }));
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    // Expand everything before printing as a backup to CSS print rules
    expandAll();
    setShowOpinionConclusion(true);
    setShowEx1Answer(true);
    setShowEx2Answer(true);
    setShowAppAnswer(true);
    window.setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 h-16 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand zone */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <a
              href="#top"
              className="text-base sm:text-lg font-bold tracking-tight text-[#0F3A7D] whitespace-nowrap truncate"
            >
              Bài 1. Thông tin và xử lí thông tin
            </a>
          </div>

          {/* Primary metadata (desktop) */}
          <div className="hidden xl:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap shrink-0">
            <span>Tin học 10 (KNTT)</span>
            <span aria-hidden="true">·</span>
            <span>Chủ đề 1</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">2 tiết (90 phút)</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPresentationMode((prev) => !prev)}
              className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                presentationMode
                  ? 'border-[#0F3A7D] bg-[#0F3A7D] text-white hover:bg-[#0A2A5C]'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F3A7D]/50 hover:text-[#0F3A7D]'
              }`}
            >
              <Presentation className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {presentationMode ? 'Thoát trình chiếu' : 'Chế độ trình chiếu'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#0F3A7D] px-3.5 text-xs font-medium text-white hover:bg-[#0A2A5C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">In / Xuất PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main layout wrapper */}
      <div
        id="top"
        className={`mx-auto flex w-full ${
          presentationMode ? 'max-w-[1280px]' : 'max-w-[1600px]'
        } print-full-width`}
      >
        {/* Mobile sidebar backdrop */}
        {mobileMenuOpen && (
          <div
            className="no-print fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar Navigation */}
        {!presentationMode && (
          <aside
            aria-label="Điều hướng kế hoạch bài giảng"
            className={`no-print fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white transition-transform duration-200 lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:translate-x-0 lg:shrink-0 overflow-y-auto ${
              mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
            }`}
          >
            <div className="p-4 sm:p-5 space-y-6">
              {/* Mobile drawer close header */}
              <div className="flex items-center justify-between lg:hidden pb-3 border-b border-slate-100">
                <span className="text-sm font-bold text-[#0F3A7D]">Mục lục giáo án</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Section links */}
              <nav className="space-y-1">
                <p className="px-2.5 pb-1.5 text-xs font-semibold text-slate-500">
                  Nội dung bài giảng
                </p>
                {NAV_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeNav === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EFF4FB] text-[#0F3A7D]'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#0F3A7D]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{sec.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Teaching progress tracker */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-700">Tiến độ tiết dạy</span>
                  <span className="font-mono text-xs font-semibold text-[#0F3A7D] tabular-nums">
                    {completedCount}/{ACTIVITY_LIST.length}
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-[#0F3A7D] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-500 tabular-nums">
                  Đã dạy: {completedMinutes}/90 phút ({progressPct}%)
                </p>

                <ul className="mt-3 space-y-1">
                  {ACTIVITY_LIST.map((act) => {
                    const done = Boolean(completedMap[act.id]);
                    return (
                      <li key={act.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(act.id)}
                          className="w-full flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border shrink-0 ${
                                done
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                            </span>
                            <span
                              className={`truncate ${
                                done ? 'text-slate-400 line-through' : 'text-slate-700'
                              }`}
                            >
                              {act.label}
                            </span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                            {act.duration}&apos;
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#C2410C] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Đặt lại tiến độ
                  </button>
                )}
              </div>

              {/* Quick Quiz Trigger */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setQuizModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-3 py-2.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5] transition-colors cursor-pointer"
                >
                  <Gamepad2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Mở Trò chơi trắc nghiệm
                </button>
              </div>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main
          className={`flex-1 min-w-0 px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-8 print-full-width ${
            presentationMode ? 'text-[106%]' : ''
          }`}
        >
          {/* Hero Card */}
          <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0A2552] text-white print-hero">
            {!heroImgError && (
              <img
                src={HERO_IMAGE}
                alt="Minh họa luồng xử lí thông tin và dữ liệu số"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="no-print absolute inset-0 h-full w-full object-cover object-center opacity-55"
              />
            )}
            <div className="no-print absolute inset-0 bg-gradient-to-r from-[#071D42]/95 via-[#0F3A7D]/82 to-[#0F3A7D]/45" />

            <div className="relative z-10 p-6 sm:p-8 lg:p-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-blue-100/95 print-hero-muted">
                <span>Kế hoạch bài giảng (Giáo án điện tử)</span>
                <span aria-hidden="true">·</span>
                <span>Tin học 10</span>
                <span aria-hidden="true">·</span>
                <span>Kết nối tri thức với cuộc sống</span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight leading-tight headline-balance print-hero-text">
                Bài 1. Thông tin và xử lí thông tin
              </h1>

              <p className="mt-3 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl print-hero-muted">
                Chủ đề 1: Máy tính và xã hội tri thức
                <span className="mx-2" aria-hidden="true">·</span>
                Thời lượng: <strong className="text-white print-hero-text tabular-nums">2 tiết (90 phút)</strong>
              </p>

              <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('tien-trinh')}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#EA580C] px-5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Bắt đầu tiến trình dạy học
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setQuizModalOpen(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white/15 border border-white/30 px-4 text-sm font-medium text-white hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-xs"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  Trò chơi trắc nghiệm cuối bài
                </button>
              </div>
            </div>
          </section>

          {/* I. MỤC TIÊU BÀI HỌC */}
          <section
            id="muc-tieu"
            className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-card print-avoid-break"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF4FB] text-[#0F3A7D] shrink-0">
                <Target className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">I. Mục tiêu bài học</h2>
            </div>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-[#0F3A7D] mb-2.5">1. Về kiến thức</h3>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  <li>Phân biệt được <strong>thông tin</strong> và <strong>dữ liệu</strong>.</li>
                  <li>Chuyển đổi được giữa các <strong>đơn vị lưu trữ dữ liệu</strong>.</li>
                  <li>
                    Nêu được sự ưu việt của việc <strong>lưu trữ, xử lí và truyền thông tin</strong>{' '}
                    bằng thiết bị số.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0F3A7D] mb-2.5">2. Về năng lực</h3>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>Năng lực Tin học:</strong> Nhận diện được mối quan hệ giữa dữ liệu, vật
                    mang tin và thông tin; vận dụng quy tắc 1 024 để ước lượng dung lượng lưu trữ
                    thực tế.
                  </li>
                  <li>
                    <strong>Năng lực chung:</strong> Tự chủ tự học, giao tiếp và hợp tác khi thảo
                    luận nhóm, giải quyết vấn đề và sáng tạo.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0F3A7D] mb-2.5">3. Về phẩm chất</h3>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                  <li>
                    <strong>Chăm chỉ:</strong> Tích cực tham gia các tình huống thảo luận và bài tập
                    quy đổi.
                  </li>
                  <li>
                    <strong>Trách nhiệm:</strong> Sử dụng và bảo quản thiết bị số, cẩn trọng khi
                    tiếp nhận thông tin từ dữ liệu chưa đầy đủ.
                  </li>
                  <li>
                    <strong>Trung thực:</strong> Báo cáo đúng kết quả tính toán và thảo luận nhóm.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU */}
          <section
            id="thiet-bi"
            className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-card print-avoid-break"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF4FB] text-[#0F3A7D] shrink-0">
                <Laptop className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                II. Thiết bị dạy học và học liệu
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">1. Giáo viên</h3>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  <li>Máy tính kết nối máy chiếu hoặc tivi tương tác (tỉ lệ 16:9).</li>
                  <li>Giáo án điện tử tương tác, bộ đếm ngược thời gian thảo luận.</li>
                  <li>Phiếu học tập số 1 (tình huống An – Minh – Khoa) và số 2 (phân loại thiết bị).</li>
                  <li>Hình ảnh minh họa thiết bị số và thiết bị không dùng dữ liệu số.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">2. Học sinh</h3>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  <li>Sách giáo khoa <strong>Tin học 10 – Kết nối tri thức với cuộc sống</strong>.</li>
                  <li>Vở ghi, bút viết, máy tính cầm tay (hỗ trợ kiểm tra phép tính).</li>
                  <li>Ôn lại kiến thức lớp dưới về biểu diễn thông tin bằng dãy bit (0 và 1).</li>
                </ul>
              </div>
            </div>

            {/* Period allocation */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">
                3. Phân bổ thời lượng giảng dạy (2 tiết – 90 phút)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-slate-50/80 border border-slate-200 p-3.5">
                  <div className="font-semibold text-[#0F3A7D] mb-1.5 tabular-nums">
                    Tiết 1 (45 phút)
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    Hoạt động 1: Khởi động (5&apos;) · HĐ 2.1: Thông tin và dữ liệu (20&apos;) ·
                    HĐ 2.2: Đơn vị lưu trữ dữ liệu (20&apos;).
                  </p>
                </div>
                <div className="rounded-lg bg-[#FFF7ED]/70 border border-[#FED7AA] p-3.5">
                  <div className="font-semibold text-[#C2410C] mb-1.5 tabular-nums">
                    Tiết 2 (45 phút)
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    HĐ 2.3: Thiết bị số (20&apos;) · Hoạt động 3: Luyện tập (15&apos;) · Hoạt động
                    4: Vận dụng &amp; Củng cố (10&apos;).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* III. TIẾN TRÌNH DẠY HỌC */}
          <section id="tien-trinh" className="scroll-mt-20 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F3A7D] text-white shrink-0">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    III. Tiến trình dạy học (90 phút)
                  </h2>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Đánh dấu &quot;Đã hoàn thành&quot; để lưu tiến độ dạy học vào trình duyệt
                  </p>
                </div>
              </div>

              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors cursor-pointer"
                >
                  Mở tất cả
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors cursor-pointer"
                >
                  Thu gọn tất cả
                </button>
              </div>
            </div>

            {/* Hoạt động 1: Khởi động */}
            <ActivityCard
              id="act-1"
              code="HĐ 1"
              title="Khởi động: Từ dãy bit đến thông tin"
              duration={5}
              period={1}
              completed={Boolean(completedMap['act-1'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-1'])}
              onToggleExpand={toggleExpand}
              goal="Kết nối kiến thức lớp dưới về biểu diễn thông tin trong máy tính bằng dãy bit (0, 1); khơi gợi hứng thú và đặt vấn đề phân biệt dữ liệu với thông tin."
              contentSummary="Giáo viên nhắc lại cách máy tính dùng hai kí hiệu 0 và 1 để mã hóa dữ liệu, sau đó đặt câu hỏi trung tâm: “Dữ liệu và thông tin khác nhau như thế nào?”"
              product="Câu trả lời ban đầu của học sinh về ý nghĩa của dãy bit và dự đoán sự khác nhau giữa dữ liệu với thông tin."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher:
                    'Chiếu dãy bit 01000001 trên màn hình (hoặc mời học sinh thao tác công cụ bật/tắt bit). Hỏi: Máy tính nhìn thấy chữ A hay dãy số 0 và 1? Vậy dữ liệu và thông tin khác nhau thế nào?',
                  student: 'Quan sát màn hình, lắng nghe câu hỏi gợi mở và huy động kiến thức cũ.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher: 'Cho học sinh suy nghĩ cá nhân và trao đổi nhanh với bạn cùng bàn trong 1–2 phút.',
                  student: 'Thử nghiệm bật/tắt các bit để quan sát giá trị thập phân và kí tự tương ứng.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Mời 2–3 học sinh phát biểu nhanh ý kiến của mình.',
                  student: 'Trình bày dự đoán: dãy bit là cách lưu trữ trong máy, còn chữ/ý nghĩa con người hiểu là thông tin.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher:
                    'Ghi nhận ý kiến, chưa chốt đáp án ngay mà dẫn dắt vào Bài 1: Thông tin và xử lí thông tin để làm rõ khái niệm.',
                  student: 'Mở vở ghi tên bài học mới.',
                },
              ]}
            >
              <BitToggleDemo />
            </ActivityCard>

            {/* Hoạt động 2.1: Thông tin và dữ liệu */}
            <ActivityCard
              id="act-2-1"
              code="HĐ 2.1"
              title="Hình thành kiến thức — Mục 1: Thông tin và dữ liệu"
              duration={20}
              period={1}
              completed={Boolean(completedMap['act-2-1'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-2-1'])}
              onToggleExpand={toggleExpand}
              goal="Hiểu rõ 3 bước của quá trình xử lí thông tin; phân biệt được thông tin và dữ liệu; nêu được tính độc lập tương đối và yêu cầu toàn vẹn của thông tin qua tình huống thực tế."
              contentSummary="Quá trình xử lí thông tin của máy tính (3 bước), tình huống thảo luận Hoạt động 1 SGK (An, Minh, Khoa) và ví dụ số 39°C trong thời tiết / bệnh án."
              product="Sơ đồ 3 bước xử lí thông tin trong vở ghi và kết luận phân biệt thông tin – dữ liệu."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher:
                    'Giới thiệu sơ đồ 3 bước xử lí thông tin của máy tính. Chia nhóm thực hiện Hoạt động 1 SGK (ý kiến của An, Minh, Khoa) trên Phiếu học tập số 1 trong 5 phút.',
                  student: 'Đọc tình huống SGK và nhận phiếu học tập nhóm.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher: 'Bật đồng hồ đếm ngược 5 phút, quan sát và gợi ý các nhóm phân tích vật mang tin của từng bạn.',
                  student: 'Thảo luận nhóm, chỉ ra điểm đúng và điểm khác nhau giữa 3 dạng dữ liệu.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Mời đại diện 2 nhóm trình bày; các nhóm khác nhận xét bổ sung. Trình chiếu ví dụ số 39°C.',
                  student: 'Phân tích vì sao cùng con số 39°C nhưng ở bản tin thời tiết và bệnh án lại cho thông tin khác nhau.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher:
                    'Chốt kiến thức: Thông tin là ý nghĩa rút ra từ dữ liệu; cùng một thông tin có thể thể hiện bằng nhiều loại dữ liệu (tính độc lập tương đối), nhưng thiếu ngữ cảnh sẽ không đầy đủ (tính toàn vẹn).',
                  student: 'Ghi chép kết luận trọng tâm vào vở.',
                },
              ]}
            >
              {/* 3-step Data Processing Diagram */}
              <DataProcessingFlow />

              {/* Hoạt động 1 SGK: An, Minh, Khoa */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <div>
                    <h5 className="text-sm font-semibold text-slate-900">
                      Tình huống thảo luận (Hoạt động 1 SGK): Dữ liệu của bài giảng Tin học là gì?
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ba bạn An, Minh, Khoa đưa ra ba câu trả lời khác nhau. Theo em, bạn nào đúng?
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOpinionConclusion((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {showOpinionConclusion ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Ẩn kết luận
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Xem kết luận SGK
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {STUDENT_OPINIONS.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-sm font-bold text-[#0F3A7D]">{item.name}</span>
                        <span className="text-xs text-slate-500">{item.role}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 leading-relaxed">
                        &ldquo;{item.opinion}&rdquo;
                      </p>
                      {(showOpinionConclusion) && (
                        <div className="mt-2.5 pt-2.5 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                          <p className="font-semibold text-slate-800">{item.dataType}</p>
                          <p className="mt-1">{item.explanation}</p>
                        </div>
                      )}
                      <div className="hidden print:block mt-2 pt-2 border-t border-slate-200 text-xs text-slate-600">
                        <strong>{item.dataType}</strong> {item.explanation}
                      </div>
                    </div>
                  ))}
                </div>

                {showOpinionConclusion && (
                  <div className="mt-3.5 rounded-lg border border-[#0F3A7D]/20 bg-[#EFF4FB] p-3.5 text-sm text-slate-800 leading-relaxed">
                    <strong>Kết luận:</strong> Cả ba bạn An, Minh, Khoa đều có ý đúng ở những góc độ
                    khác nhau — cùng một thông tin (<em>nội dung bài giảng Tin học</em>) có thể được
                    ghi lại dưới nhiều dạng dữ liệu khác nhau (chữ viết trên giấy, tệp văn bản Word,
                    video âm thanh – hình ảnh).
                  </div>
                )}
              </div>

              {/* 39°C interactive context */}
              <TemperatureContextSwitcher />
            </ActivityCard>

            {/* Hoạt động 2.2: Đơn vị lưu trữ dữ liệu */}
            <ActivityCard
              id="act-2-2"
              code="HĐ 2.2"
              title="Hình thành kiến thức — Mục 2: Đơn vị lưu trữ dữ liệu"
              duration={20}
              period={1}
              completed={Boolean(completedMap['act-2-2'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-2-2'])}
              onToggleExpand={toggleExpand}
              goal="Nắm được khái niệm bit, Byte (1 Byte = 8 bit), quy tắc hơn kém nhau 2¹⁰ = 1 024 lần giữa các đơn vị kế tiếp và thực hiện quy đổi thành thạo."
              contentSummary="Bảng 1.1 các đơn vị lưu trữ dữ liệu (bit, B, KB, MB, GB, TB, PB, EB, ZB, YB) kết hợp công cụ quy đổi tương tác trực tiếp trên màn hình."
              product="Ghi chép Bảng 1.1 và kết quả thực hành quy đổi các đơn vị lưu trữ."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher:
                    'Giới thiệu đơn vị bit (0 hoặc 1) và Byte (= 8 bit). Giải thích vì sao trong hệ nhị phân các bội số tăng theo lũy thừa của 2 (2¹⁰ = 1 024) chứ không phải 1 000.',
                  student: 'Theo dõi Bảng 1.1 trong SGK và trên màn hình trình chiếu.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher:
                    'Yêu cầu học sinh tự tính nhanh: 1 B = ? bit; 3 MB = ? KB; 2 GB = ? MB; sau đó mời học sinh lên kiểm chứng bằng công cụ quy đổi.',
                  student: 'Thực hiện tính toán vào nháp và thao tác kiểm chứng trên widget quy đổi.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Gọi 2 học sinh đọc kết quả và giải thích cách nhân/chia với 8 và 1 024.',
                  student: 'Trình bày công thức từng bước, nhận xét câu trả lời của bạn.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher:
                    'Chốt quy tắc nhớ nhanh: đổi từ đơn vị lớn → nhỏ thì NHÂN; đổi từ nhỏ → lớn thì CHIA (hệ số 8 giữa Byte và bit; 1 024 giữa các đơn vị tiếp theo).',
                  student: 'Ghi nhớ quy tắc vào vở.',
                },
              ]}
            >
              {/* Bảng 1.1 */}
              <div className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                  <h5 className="text-sm font-semibold text-slate-900">
                    Bảng 1.1. Các đơn vị lưu trữ dữ liệu
                  </h5>
                  <span className="text-xs text-slate-500">
                    1 Byte = 8 bit · đơn vị sau gấp 2¹⁰ = 1 024 lần đơn vị liền trước
                  </span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0F3A7D] text-white text-xs font-semibold">
                        <th className="py-2.5 px-3">Đơn vị</th>
                        <th className="py-2.5 px-3">Kí hiệu</th>
                        <th className="py-2.5 px-3">Tên tiếng Anh</th>
                        <th className="py-2.5 px-3">Quy đổi theo đơn vị liền trước</th>
                        <th className="py-2.5 px-3">Quy đổi theo Byte</th>
                        <th className="py-2.5 px-3 hidden md:table-cell">Ví dụ trực quan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {STORAGE_TABLE_ROWS.map((row) => (
                        <tr key={row.symbol} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-2 px-3 font-medium text-slate-900">{row.name}</td>
                          <td className="py-2 px-3 font-mono font-semibold text-[#0F3A7D]">
                            {row.symbol}
                          </td>
                          <td className="py-2 px-3 text-slate-600">{row.english}</td>
                          <td className="py-2 px-3 font-mono tabular-nums text-slate-800">
                            {row.relative}
                          </td>
                          <td className="py-2 px-3 font-mono tabular-nums text-slate-800">
                            {row.inBytes}
                          </td>
                          <td className="py-2 px-3 text-xs text-slate-500 hidden md:table-cell">
                            {row.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Integrated Storage Converter Widget */}
              <StorageConverter />
            </ActivityCard>

            {/* Hoạt động 2.3: Thiết bị số */}
            <ActivityCard
              id="act-2-3"
              code="HĐ 2.3"
              title="Hình thành kiến thức — Mục 3: Lưu trữ, xử lí và truyền thông bằng thiết bị số"
              duration={20}
              period={2}
              completed={Boolean(completedMap['act-2-3'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-2-3'])}
              onToggleExpand={toggleExpand}
              goal="Phân biệt được thiết bị số và thiết bị không dùng dữ liệu số; nêu được ưu điểm vượt trội của thiết bị số trong lưu trữ, xử lí và truyền thông tin."
              contentSummary="Hoạt động 2 SGK (phân loại thẻ nhớ, bộ thu phát Wi-Fi, máy tính xách tay, đồng hồ cơ, đĩa hát) và 3 ưu điểm cốt lõi của thiết bị số."
              product="Bảng phân loại thiết bị chính xác và sơ đồ tóm tắt 3 ưu thế của thiết bị số."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher:
                    'Chiếu hình ảnh các thiết bị trong Hoạt động 2 SGK. Yêu cầu học sinh thảo luận nhóm trong 5 phút để phân loại thiết bị số và thiết bị không dùng dữ liệu số.',
                  student: 'Quan sát hình ảnh và thảo luận phân loại theo tiêu chí “có xử lí/lưu trữ dữ liệu số (bit) hay không”.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher: 'Bật đồng hồ 5 phút, hỗ trợ các nhóm phân tích đĩa hát và đồng hồ cơ.',
                  student: 'Hoàn thành bảng phân loại trên Phiếu học tập số 2.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Mời đại diện nhóm lên thao tác trực tiếp trên bảng phân loại tương tác, kiểm tra đáp án và lấy thêm ví dụ tốc độ cáp quang so với máy telex.',
                  student: 'Phân tích ưu điểm về dung lượng, chi phí, tốc độ và độ tin cậy của thiết bị số.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher: 'Tổng kết 3 khía cạnh ưu việt: Lưu trữ – Xử lí – Truyền thông bằng thiết bị số.',
                  student: 'Hoàn thiện nội dung trọng tâm Tiết 2 vào vở ghi.',
                },
              ]}
            >
              {/* Visual comparison image */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 print-avoid-break">
                {!devicesImgError ? (
                  <img
                    src={DEVICES_IMAGE}
                    alt="So sánh thiết bị số (máy tính xách tay, bộ phát Wi-Fi, thẻ nhớ) và thiết bị không dùng dữ liệu số (đĩa hát, đồng hồ cơ)"
                    referrerPolicy="no-referrer"
                    onError={() => setDevicesImgError(true)}
                    className="w-full h-56 sm:h-72 object-cover object-center"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-slate-100 text-sm text-slate-500 px-4 text-center">
                    Minh họa trực quan: Thiết bị số (Laptop, Wi-Fi, Thẻ nhớ) đối chiếu Thiết bị không dùng dữ liệu số (Đĩa hát, Đồng hồ cơ)
                  </div>
                )}
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 bg-white text-xs sm:text-sm">
                  <div className="px-3.5 py-2.5 text-center font-medium text-[#0F3A7D]">
                    Thiết bị số (xử lí, lưu trữ, truyền dãy bit)
                  </div>
                  <div className="px-3.5 py-2.5 text-center font-medium text-[#C2410C]">
                    Không dùng dữ liệu số (cơ học / tương tự)
                  </div>
                </div>
              </div>

              {/* Interactive classifier */}
              <DeviceClassifierGame />

              {/* 3 advantages of digital devices */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 print-avoid-break">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#0F3A7D] font-semibold text-sm mb-2">
                    <HardDrive className="h-4 w-4 shrink-0" aria-hidden="true" />
                    1. Lưu trữ
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4 leading-relaxed">
                    <li>Dung lượng lưu trữ rất lớn trong kích thước nhỏ gọn.</li>
                    <li>Giá thành lưu trữ ngày càng rẻ.</li>
                    <li>Dễ dàng sao chép, phân loại và tìm kiếm nhanh.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#0F3A7D] font-semibold text-sm mb-2">
                    <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />
                    2. Xử lí
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4 leading-relaxed">
                    <li>Tốc độ tính toán cực nhanh (hàng tỉ phép tính/giây).</li>
                    <li>Độ chính xác cao, ít sai sót do mệt mỏi.</li>
                    <li>Hoạt động liên tục, ổn định và tự động hóa.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2 text-[#0F3A7D] font-semibold text-sm mb-2">
                    <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
                    3. Truyền thông
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4 leading-relaxed">
                    <li>Tốc độ truyền dữ liệu rất lớn và độ tin cậy cao.</li>
                    <li>
                      Ví dụ: Đường truyền cáp quang hiện đại đạt hàng trăm Gbps, vượt xa tốc độ máy
                      điện báo/telex truyền thống (vài chục kí tự/giây).
                    </li>
                  </ul>
                </div>
              </div>
            </ActivityCard>

            {/* Hoạt động 3: Luyện tập */}
            <ActivityCard
              id="act-3"
              code="HĐ 3"
              title="Luyện tập: Rút thông tin và tính dung lượng lưu trữ"
              duration={15}
              period={2}
              completed={Boolean(completedMap['act-3'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-3'])}
              onToggleExpand={toggleExpand}
              goal="Vận dụng kiến thức để rút ra thông tin từ bảng dữ liệu điểm học tập và tính số lượng ảnh tối đa thẻ nhớ 16 GB có thể chứa."
              contentSummary="Bài tập 1 (rút thông tin từ bảng điểm các môn học) và Bài tập 2 (ước lượng số ảnh lưu trên thẻ nhớ 16 GB từ bảng danh sách 4 ảnh DSC)."
              product="Lời giải đúng của Bài tập 1 và Bài tập 2 trong vở bài tập."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher: 'Chiếu đề Bài tập 1 và Bài tập 2 lên màn hình. Hướng dẫn học sinh cách đổi cùng đơn vị (GB → KB hoặc KB → MB) trước khi chia.',
                  student: 'Đọc kĩ đề bài và ghi các số liệu dung lượng của 4 tệp ảnh.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher: 'Quan sát lớp, gợi ý học sinh tính dung lượng trung bình của 1 ảnh từ 4 ảnh mẫu.',
                  student: 'Làm bài tập cá nhân/cặp đôi trong 7 phút.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Mời 2 học sinh lên bảng trình bày; mở đáp án từng bước để cả lớp đối chiếu.',
                  student: 'Nhận xét cách làm, phát hiện và sửa lỗi làm tròn hoặc quên đổi đơn vị 1 024.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher: 'Chốt đáp số chuẩn và lưu ý: trong thực tế dung lượng khả dụng của thẻ nhớ có thể thấp hơn 16 GB một chút do định dạng hệ thống.',
                  student: 'Hoàn thiện lời giải vào vở.',
                },
              ]}
            >
              {/* Bài tập 1 */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h5 className="text-sm font-semibold text-slate-900">
                    Bài tập 1: Rút thông tin từ dữ liệu điểm các môn học
                  </h5>
                  <button
                    type="button"
                    onClick={() => setShowEx1Answer((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors cursor-pointer"
                  >
                    {showEx1Answer ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {showEx1Answer ? 'Ẩn gợi ý' : 'Hiện gợi ý & đáp án'}
                  </button>
                </div>
                <p className="text-sm text-slate-600 mb-3">
                  Quan sát bảng dữ liệu điểm minh họa dưới đây và nêu ít nhất 3 thông tin có ý nghĩa
                  rút ra được để giúp học sinh điều chỉnh kế hoạch học tập.
                </p>

                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                        <th className="py-2 px-3">Môn học</th>
                        <th className="py-2 px-3 text-right">ĐĐGtx 1</th>
                        <th className="py-2 px-3 text-right">ĐĐGtx 2</th>
                        <th className="py-2 px-3 text-right">Giữa kì</th>
                        <th className="py-2 px-3 text-right">Cuối kì</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 tabular-nums font-mono">
                      {SAMPLE_GRADES.map((row) => (
                        <tr key={row.subject}>
                          <td className="py-2 px-3 font-sans font-medium text-slate-900">
                            {row.subject}
                          </td>
                          <td className="py-2 px-3 text-right text-slate-700">{row.tx1.toFixed(1)}</td>
                          <td className="py-2 px-3 text-right text-slate-700">{row.tx2.toFixed(1)}</td>
                          <td className="py-2 px-3 text-right text-slate-700">{row.midTerm.toFixed(1)}</td>
                          <td className="py-2 px-3 text-right text-slate-700">{row.finalTerm.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {(showEx1Answer) && (
                  <div className="mt-3.5 rounded-lg border border-[#0F3A7D]/20 bg-[#EFF4FB] p-3.5 text-sm text-slate-800 space-y-1.5">
                    <p className="font-semibold text-[#0F3A7D]">Thông tin rút ra (tham khảo):</p>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      <li>Môn học thế mạnh nổi bật nhất là <strong>Tin học</strong> (ổn định từ 9,5–10,0 điểm) và <strong>Toán</strong> (8,5–9,0 điểm).</li>
                      <li>Môn cần ưu tiên cải thiện là <strong>Vật lí</strong> (7,0–7,5 điểm) và <strong>Ngữ văn</strong> (7,5–8,0 điểm).</li>
                      <li>Hầu hết các môn đều có xu hướng ổn định hoặc tăng nhẹ điểm cuối kì so với đầu kì.</li>
                    </ul>
                  </div>
                )}
                <div className="hidden print:block mt-2.5 text-xs text-slate-600">
                  <strong>Đáp án gợi ý:</strong> Môn thế mạnh là Tin học (9,5–10) và Toán (8,5–9); môn cần đầu tư thêm là Vật lí (7,0–7,5) và Ngữ văn; điểm cuối kì có xu hướng tiến bộ đều.
                </div>
              </div>

              {/* Bài tập 2 */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h5 className="text-sm font-semibold text-slate-900">
                    Bài tập 2: Tính số ảnh tối đa thẻ nhớ 16 GB chứa được
                  </h5>
                  <button
                    type="button"
                    onClick={() => setShowEx2Answer((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5] transition-colors cursor-pointer"
                  >
                    {showEx2Answer ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {showEx2Answer ? 'Ẩn lời giải' : 'Hiện lời giải chi tiết'}
                  </button>
                </div>

                <p className="text-sm text-slate-600 mb-3">
                  Cho bảng dung lượng 4 bức ảnh chụp từ cùng một máy ảnh số. Giả sử các bức ảnh sau
                  đó cũng có dung lượng xấp xỉ như vậy, hỏi một thẻ nhớ <strong>16 GB</strong> có
                  thể chứa tối đa khoảng bao nhiêu ảnh?
                </p>

                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                        <th className="py-2 px-3">Tên tệp ảnh</th>
                        <th className="py-2 px-3">Loại tệp</th>
                        <th className="py-2 px-3 text-right">Kích thước (KB)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                      {PHOTO_LIST.map((photo) => (
                        <tr key={photo.name}>
                          <td className="py-2 px-3 font-semibold text-slate-900">{photo.name}</td>
                          <td className="py-2 px-3 font-sans text-slate-600">{photo.type}</td>
                          <td className="py-2 px-3 text-right text-[#0F3A7D]">
                            {photo.sizeKB.toLocaleString('vi-VN')} KB
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {showEx2Answer && (
                  <div className="mt-3.5 rounded-lg border border-[#FED7AA] bg-[#FFF7ED] p-4 text-sm text-slate-800 space-y-2">
                    <p className="font-semibold text-[#C2410C]">Lời giải chi tiết từng bước:</p>
                    <ol className="list-decimal pl-5 space-y-1.5 font-mono text-[13px] sm:text-sm tabular-nums leading-relaxed">
                      <li>
                        <span className="font-sans">Tổng dung lượng 4 ảnh: </span>
                        10 144 + 9 888 + 10 016 + 9 440 = <strong>39 488 KB</strong>
                      </li>
                      <li>
                        <span className="font-sans">Dung lượng trung bình 1 ảnh: </span>
                        39 488 ÷ 4 = <strong>9 872 KB</strong>
                      </li>
                      <li>
                        <span className="font-sans">Đổi dung lượng thẻ nhớ 16 GB ra KB: </span>
                        16 × 1 024 × 1 024 = <strong>16 777 216 KB</strong>
                      </li>
                      <li>
                        <span className="font-sans">Số ảnh tối đa chứa được: </span>
                        16 777 216 ÷ 9 872 ≈ <strong>{exactMaxPhotos.toLocaleString('vi-VN')} ảnh</strong>
                        <span className="font-sans text-xs text-slate-600 block mt-0.5">
                          (Ghi chú ước lượng nhanh: trung bình ≈ 10 000 KB ≈ 10 MB/ảnh → 16 384 ÷ 10 ≈ 1 638 ảnh; dùng số chính xác 9 872 KB được {exactMaxPhotos.toLocaleString('vi-VN')} ảnh.)
                        </span>
                      </li>
                    </ol>
                  </div>
                )}

                <div className="hidden print:block mt-2.5 text-xs text-slate-600">
                  <strong>Lời giải:</strong> TB 1 ảnh = (10 144 + 9 888 + 10 016 + 9 440) / 4 = 9 872 KB. Đổi 16 GB = 16 777 216 KB. Số ảnh ≈ 16 777 216 / 9 872 ≈ 1 699 ảnh.
                </div>
              </div>
            </ActivityCard>

            {/* Hoạt động 4: Vận dụng */}
            <ActivityCard
              id="act-4"
              code="HĐ 4"
              title="Vận dụng: Thiết bị số trong đời sống hiện đại"
              duration={10}
              period={2}
              completed={Boolean(completedMap['act-4'])}
              onToggleComplete={toggleComplete}
              expanded={Boolean(expandedMap['act-4'])}
              onToggleExpand={toggleExpand}
              goal="Liên hệ kiến thức bài học với hai ứng dụng thực tế nổi bật: thẻ Căn cước công dân (CCCD) gắn chip + mã QR và sự thay đổi của hoạt động chụp ảnh nhờ thiết bị số."
              contentSummary="Thảo luận nhanh 2 câu hỏi vận dụng SGK và làm bài trắc nghiệm củng cố cuối tiết."
              product="Câu trả lời ngắn gọn, lập luận rõ ràng cho 2 câu hỏi vận dụng và kết quả trò chơi trắc nghiệm cuối bài."
              steps={[
                {
                  phase: 'Chuyển giao nhiệm vụ',
                  teacher: 'Nêu 2 câu hỏi vận dụng về thẻ CCCD gắn chip/mã QR và việc chụp ảnh bằng thiết bị số.',
                  student: 'Liên hệ trải nghiệm cá nhân và gia đình.',
                },
                {
                  phase: 'Thực hiện nhiệm vụ',
                  teacher: 'Mời học sinh suy nghĩ nhanh 3 phút, khuyến khích liên hệ cả 3 yếu tố: lưu trữ – xử lí – truyền thông.',
                  student: 'Ghi nhanh các ý chính vào vở.',
                },
                {
                  phase: 'Báo cáo, thảo luận',
                  teacher: 'Gọi 2–3 học sinh chia sẻ; sau đó mở Trò chơi trắc nghiệm 3 câu cuối bài.',
                  student: 'Trình bày ý kiến và tham gia trả lời trắc nghiệm nhanh cả lớp.',
                },
                {
                  phase: 'Kết luận, nhận định',
                  teacher: 'Nhận xét, biểu dương học sinh tích cực và giao nhiệm vụ chuẩn bị Bài 2.',
                  student: 'Ghi dặn dò về nhà.',
                },
              ]}
            >
              <div className="space-y-3 print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="text-sm font-semibold text-slate-900">
                    Câu hỏi thảo luận vận dụng thực tế
                  </h5>
                  <button
                    type="button"
                    onClick={() => setShowAppAnswer((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0F3A7D] hover:text-[#0F3A7D] transition-colors cursor-pointer"
                  >
                    {showAppAnswer ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {showAppAnswer ? 'Ẩn gợi ý trả lời' : 'Xem gợi ý trả lời'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <p className="text-sm font-semibold text-[#0F3A7D] mb-1.5">
                      Câu 1: Thẻ CCCD in thông tin kết hợp mã QR và chip nhớ
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Việc kết hợp cả chữ in, mã QR và chip điện tử trên cùng một thẻ Căn cước công
                      dân mang lại những lợi ích gì?
                    </p>
                    {(showAppAnswer) && (
                      <ul className="mt-2.5 pt-2.5 border-t border-slate-200 text-xs text-slate-700 list-disc pl-4 space-y-1 leading-relaxed">
                        <li>Con người vẫn đọc trực tiếp thông tin cơ bản in trên thẻ.</li>
                        <li><strong>Chip nhớ &amp; mã QR</strong> lưu trữ lượng dữ liệu lớn (sinh trắc học, lịch sử cư trú...) trong kích thước nhỏ.</li>
                        <li>Thiết bị số quét và xác thực tự động nhanh, chính xác, hạn chế làm giả và giảm giấy tờ thủ công.</li>
                      </ul>
                    )}
                    <p className="hidden print:block mt-2 text-xs text-slate-600">
                      Gợi ý: Kết hợp đọc trực tiếp (chữ in) và đọc/xác thực tự động nhanh, bảo mật cao, lưu trữ lớn (mã QR và chip nhớ).
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <p className="text-sm font-semibold text-[#C2410C] mb-1.5">
                      Câu 2: Vai trò của thiết bị số thay đổi việc chụp ảnh
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Thiết bị số (máy ảnh số, điện thoại thông minh) đã làm thay đổi thói quen chụp
                      ảnh của con người so với máy ảnh phim truyền thống như thế nào?
                    </p>
                    {(showAppAnswer) && (
                      <ul className="mt-2.5 pt-2.5 border-t border-slate-200 text-xs text-slate-700 list-disc pl-4 space-y-1 leading-relaxed">
                        <li>Xem ảnh ngay lập tức, chụp lại nếu chưa ưng ý, tiết kiệm chi phí in phim.</li>
                        <li>Lưu trữ hàng nghìn bức ảnh trên thẻ nhớ hoặc đám mây, dễ tìm kiếm theo ngày/địa điểm.</li>
                        <li>Dễ dàng chỉnh sửa và chia sẻ tức thời qua Internet đến mọi người.</li>
                      </ul>
                    )}
                    <p className="hidden print:block mt-2 text-xs text-slate-600">
                      Gợi ý: Xem ngay không tốn phim, lưu trữ hàng nghìn ảnh gọn nhẹ, dễ chỉnh sửa và chia sẻ tức thời qua mạng.
                    </p>
                  </div>
                </div>
              </div>
            </ActivityCard>
          </section>

          {/* IV. CÔNG CỤ TƯƠNG TÁC */}
          <section
            id="cong-cu"
            className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 print-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#C2410C] shrink-0">
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    IV. Công cụ tương tác &amp; Kiểm tra nhanh cuối bài
                  </h2>
                  <p className="text-xs text-slate-500">
                    3 câu hỏi trắc nghiệm tương tác lấy từ phần kiểm tra nhanh trong SGK Tin học 10
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setQuizModalOpen(true)}
                className="no-print inline-flex h-9 items-center gap-2 rounded-lg bg-[#C2410C] px-4 text-xs font-semibold text-white hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Presentation className="h-4 w-4" aria-hidden="true" />
                Phóng to để trình chiếu
              </button>
            </div>

            <QuizContent />
          </section>

          {/* V. PHỤ LỤC & PHIẾU HỌC TẬP */}
          <section
            id="phu-luc"
            className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 print-card"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF4FB] text-[#0F3A7D] shrink-0">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                V. Phụ lục: Tóm tắt kiến thức &amp; Phiếu học tập
              </h2>
            </div>

            {/* Quick Comparison Table */}
            <div className="print-avoid-break">
              <h3 className="text-sm font-semibold text-slate-900 mb-2.5">
                1. Bảng phân biệt nhanh Thông tin và Dữ liệu
              </h3>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                      <th className="py-2.5 px-3 w-[22%]">Tiêu chí</th>
                      <th className="py-2.5 px-3 w-[39%]">Dữ liệu (Data)</th>
                      <th className="py-2.5 px-3 w-[39%]">Thông tin (Information)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-2.5 px-3 font-medium text-slate-900">Bản chất</td>
                      <td className="py-2.5 px-3 text-slate-700">
                        Văn bản, con số, hình ảnh, âm thanh, dãy bit được ghi lại trên vật mang tin.
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        Ý nghĩa, hiểu biết mà con người rút ra được từ dữ liệu trong ngữ cảnh cụ thể.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium text-slate-900">Tính chất</td>
                      <td className="py-2.5 px-3 text-slate-700">
                        Đầu vào để máy tính lưu trữ, xử lí và truyền đi; tồn tại độc lập tương đối với ý nghĩa.
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        Cần tính toàn vẹn và đầy đủ ngữ cảnh để đảm bảo không hiểu sai lệch.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium text-slate-900">Ví dụ</td>
                      <td className="py-2.5 px-3 text-slate-700">
                        Con số <span className="font-mono">39°C</span> đứng riêng lẻ; bảng điểm thô.
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        “Trời nắng nóng gay gắt 39°C” hoặc “Bệnh nhân đang sốt cao 39°C”.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Worksheets summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print-avoid-break">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-sm font-semibold text-[#0F3A7D] mb-2">
                  2. Phiếu học tập số 1 (Dùng cho HĐ 2.1)
                </h3>
                <p className="text-xs text-slate-600 mb-2">
                  Nhiệm vụ nhóm (5 phút): Phân tích 3 ý kiến của An, Minh, Khoa về “dữ liệu bài giảng
                  Tin học” theo bảng sau:
                </p>
                <ul className="text-sm text-slate-700 list-disc pl-5 space-y-1">
                  <li>Dạng dữ liệu và vật mang tin tương ứng của từng bạn.</li>
                  <li>Điểm mạnh và hạn chế của từng cách lưu trữ.</li>
                  <li>Rút ra nhận xét chung về thông tin và dữ liệu.</li>
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-sm font-semibold text-[#C2410C] mb-2">
                  3. Phiếu học tập số 2 (Dùng cho HĐ 2.3)
                </h3>
                <p className="text-xs text-slate-600 mb-2">
                  Nhiệm vụ nhóm (5 phút): Xếp 5 vật phẩm vào 2 cột và giải thích lý do:
                </p>
                <ul className="text-sm text-slate-700 list-disc pl-5 space-y-1">
                  <li>Thẻ nhớ, Bộ thu phát Wi-Fi, Máy tính xách tay, Đồng hồ cơ, Đĩa hát.</li>
                  <li>Nêu thêm 2 ví dụ thiết bị số em thường dùng hằng ngày.</li>
                </ul>
              </div>
            </div>

            {/* Homework */}
            <div className="pt-4 border-t border-slate-100 text-sm text-slate-700 print-avoid-break">
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                4. Hướng dẫn tự học ở nhà
              </h3>
              <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                <li>Học thuộc quy tắc đổi đơn vị lưu trữ (Bảng 1.1) và làm lại các bài tập trong SGK.</li>
                <li>Tìm hiểu thêm dung lượng bộ nhớ của điện thoại/máy tính cá nhân em đang sử dụng.</li>
                <li>Đọc trước <strong>Bài 2: Vai trò của thiết bị thông minh và tin học đối với xã hội</strong>.</li>
              </ul>
            </div>
          </section>

          {/* Footer */}
          <footer className="pb-10 pt-2 text-center text-xs text-slate-500">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>Kế hoạch bài giảng Tin học 10</span>
              <span aria-hidden="true">·</span>
              <span>Bộ sách Kết nối tri thức với cuộc sống</span>
              <span aria-hidden="true">·</span>
              <span>Bài 1: Thông tin và xử lí thông tin</span>
            </div>
          </footer>
        </main>
      </div>

      {/* Floating Discussion Timer */}
      <FloatingTimer />

      {/* Projector Quiz Modal */}
      <QuizModal open={quizModalOpen} onClose={() => setQuizModalOpen(false)} />
    </div>
  );
}
