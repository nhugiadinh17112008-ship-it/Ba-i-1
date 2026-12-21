import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play, RotateCcw, Timer, Volume2, VolumeX } from 'lucide-react';

const PRESET_MINUTES = [2, 5, 10];

function playCompletionBeep() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.55);
  } catch {
    // Audio playback may be blocked by browser policy
  }
}

export function FloatingTimer() {
  const [totalSeconds, setTotalSeconds] = useState(5 * 60);
  const [remainingSeconds, setRemainingSeconds] = useState(5 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setIsRunning(false);
          setFinished(true);
          if (!muted) {
            playCompletionBeep();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, muted]);

  const handleSelectPreset = (minutes: number) => {
    setIsRunning(false);
    setFinished(false);
    setTotalSeconds(minutes * 60);
    setRemainingSeconds(minutes * 60);
  };

  const handleToggleRun = () => {
    if (remainingSeconds === 0) {
      setRemainingSeconds(totalSeconds);
      setFinished(false);
      setIsRunning(true);
      return;
    }
    setFinished(false);
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setFinished(false);
    setRemainingSeconds(totalSeconds);
  };

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progressPct = totalSeconds > 0 ? Math.min(100, Math.max(0, (remainingSeconds / totalSeconds) * 100)) : 0;

  if (!isExpanded) {
    return (
      <div className="no-print fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label="Mở đồng hồ đếm ngược thảo luận"
          className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer ${
            finished
              ? 'border-[#C2410C] bg-[#FFF7ED] text-[#C2410C]'
              : isRunning
                ? 'border-[#0F3A7D] bg-[#0F3A7D] text-white'
                : 'border-slate-200 bg-white text-slate-900 hover:border-[#0F3A7D]/40'
          }`}
        >
          <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="font-mono text-sm font-semibold tabular-nums whitespace-nowrap">
            {formattedTime}
          </span>
          <span className="text-xs font-medium whitespace-nowrap">
            {finished ? 'Hết giờ' : isRunning ? 'Đang chạy' : 'Đồng hồ'}
          </span>
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Bộ đếm ngược thời gian thảo luận"
      className="no-print fixed bottom-4 right-4 z-40 w-[280px] sm:w-[300px] rounded-xl border border-slate-200 bg-white shadow-xl p-4"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Timer className="h-4 w-4 text-[#0F3A7D]" aria-hidden="true" />
          <span>Thời gian thảo luận</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            title={muted ? 'Bật âm báo' : 'Tắt âm báo'}
            aria-label={muted ? 'Bật âm báo' : 'Tắt âm báo'}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            title="Thu gọn đồng hồ"
            aria-label="Thu gọn đồng hồ"
            className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Countdown display */}
      <div className="text-center py-2">
        <div
          className={`font-mono text-4xl font-semibold tabular-nums tracking-tight ${
            finished ? 'text-[#C2410C]' : 'text-[#0F3A7D]'
          }`}
        >
          {formattedTime}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          {finished
            ? 'Hết thời gian thảo luận! Mời đại diện các nhóm trình bày.'
            : isRunning
              ? 'Đang đếm ngược...'
              : 'Sẵn sàng điều phối hoạt động nhóm'}
        </p>
      </div>

      {/* Progress track */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 my-3">
        <div
          className={`h-full transition-all duration-300 ${
            finished || remainingSeconds <= 30 ? 'bg-[#C2410C]' : 'bg-[#0F3A7D]'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Preset buttons */}
      <div className="grid grid-cols-3 gap-1.5 mb-3">
        {PRESET_MINUTES.map((min) => {
          const active = totalSeconds === min * 60;
          return (
            <button
              key={min}
              type="button"
              onClick={() => handleSelectPreset(min)}
              className={`h-9 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'border-[#0F3A7D] bg-[#EFF4FB] text-[#0F3A7D]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {min} phút
            </button>
          );
        })}
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <button
          type="button"
          onClick={handleToggleRun}
          className={`h-10 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium text-white transition-colors cursor-pointer ${
            isRunning
              ? 'bg-[#C2410C] hover:bg-[#9A3412]'
              : 'bg-[#0F3A7D] hover:bg-[#0A2A5C]'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              Tạm dừng
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              {remainingSeconds < totalSeconds && remainingSeconds > 0 ? 'Tiếp tục' : 'Bắt đầu'}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          title="Đặt lại thời gian"
          aria-label="Đặt lại thời gian"
          className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
