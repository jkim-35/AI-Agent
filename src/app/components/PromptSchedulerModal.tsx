import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  Calendar,
  Timer,
  CalendarClock,
  Repeat,
  X,
  Check,
  Trash2,
  Send,
  Mail,
  Tag,
  Loader2,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "./ThemeContext";

type ScheduleFrequency = "once" | "daily" | "weekly" | "monthly";

export interface ScheduledPrompt {
  id: string;
  prompt: string;
  sessionName: string;
  alertEmail: string;
  frequency: ScheduleFrequency;
  date: string;
  time: string;
}

const FREQUENCY_OPTIONS: {
  value: ScheduleFrequency;
  label: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  { value: "once", label: "One-time", description: "Runs once at the scheduled time", icon: <Calendar size={16} /> },
  { value: "daily", label: "Daily", description: "Runs every day at the scheduled time", icon: <Timer size={16} /> },
  { value: "weekly", label: "Weekly", description: "Runs once per week", icon: <CalendarClock size={16} /> },
  { value: "monthly", label: "Monthly", description: "Runs once per month", icon: <Repeat size={16} /> },
];

interface PromptSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  scheduledPrompts: ScheduledPrompt[];
  onSchedule: (scheduled: ScheduledPrompt) => void;
  onDeleteScheduled: (id: string) => void;
  initialPrompt: string;
}

export function PromptSchedulerModal({
  isOpen,
  onClose,
  scheduledPrompts,
  onSchedule,
  onDeleteScheduled,
  initialPrompt,
}: PromptSchedulerModalProps) {
  const { isDark } = useTheme();
  const [promptText, setPromptText] = useState("");
  const [sessionName, setSessionName] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [testEmailStatus, setTestEmailStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [frequency, setFrequency] = useState<ScheduleFrequency>("daily");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [showList, setShowList] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Default date to tomorrow on open
  useEffect(() => {
    if (isOpen) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setScheduleDate(tomorrow.toISOString().split("T")[0]);
      setPromptText(initialPrompt);
      setSessionName("");
      setAlertEmail("");
      setTestEmailStatus("idle");
      setShowList(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, initialPrompt]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const handleSchedule = () => {
    if (!promptText.trim()) return;
    onSchedule({
      id: Date.now().toString(),
      prompt: promptText.trim(),
      sessionName: sessionName.trim(),
      alertEmail: alertEmail.trim(),
      frequency,
      date: scheduleDate,
      time: scheduleTime,
    });
    setPromptText("");
    setSessionName("");
    setAlertEmail("");
    setTestEmailStatus("idle");
  };

  const handleSendTestEmail = () => {
    if (!alertEmail.trim()) return;
    setTestEmailStatus("sending");
    // Simulate sending a test email
    setTimeout(() => {
      setTestEmailStatus("sent");
      console.log(`Test email sent to: ${alertEmail}`);
      setTimeout(() => setTestEmailStatus("idle"), 3000);
    }, 1500);
  };

  const formatScheduleDate = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const freqLabel = (f: ScheduleFrequency) =>
    FREQUENCY_OPTIONS.find((o) => o.value === f)?.label ?? f;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center font-['Inter',sans-serif]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/25 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-[520px] mx-4"
          >
            <div className={cn(
              "rounded-2xl shadow-[0px_24px_48px_-12px_rgba(0,0,0,0.18)] overflow-hidden",
              isDark
                ? "bg-[#131f26] border border-white/10"
                : "bg-white border border-black/8"
            )}>
              {/* Header */}
              <div className={cn(
                "flex items-center justify-between px-6 pt-5 pb-4 border-b",
                isDark ? "border-white/8" : "border-[#edf3f5]"
              )}>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #07c881 0%, #00a4e8 100%)",
                    }}
                  >
                    <CalendarClock size={18} className="text-white" />
                  </div>
                  <div>
                    <h3 className={cn(
                      "text-[16px] font-semibold tracking-[-0.3px] leading-5",
                      isDark ? "text-[#e0e8ec]" : "text-[#00171F]"
                    )}>
                      Schedule Prompt
                    </h3>
                    <p className={cn(
                      "text-[12px] leading-4 mt-0.5",
                      isDark ? "text-white/35" : "text-[#00171F]/40"
                    )}>
                      Set prompts to run automatically
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    isDark
                      ? "hover:bg-white/8 text-white/30 hover:text-white/60"
                      : "hover:bg-[#edf3f5] text-[#00171F]/30 hover:text-[#00171F]/60"
                  )}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tabs — New Schedule / View Scheduled */}
              {scheduledPrompts.length > 0 && (
                <div className={cn("flex border-b", isDark ? "border-white/8" : "border-[#edf3f5]")}>
                  <button
                    onClick={() => setShowList(false)}
                    className={cn(
                      "flex-1 py-2.5 text-[13px] font-medium transition-colors border-b-2 -mb-px",
                      !showList
                        ? "text-[#00A1E1] border-[#00A1E1]"
                        : isDark
                          ? "text-white/30 border-transparent hover:text-white/50"
                          : "text-[#00171F]/35 border-transparent hover:text-[#00171F]/50"
                    )}
                  >
                    New Schedule
                  </button>
                  <button
                    onClick={() => setShowList(true)}
                    className={cn(
                      "flex-1 py-2.5 text-[13px] font-medium transition-colors border-b-2 -mb-px flex items-center justify-center gap-1.5",
                      showList
                        ? "text-[#00A1E1] border-[#00A1E1]"
                        : isDark
                          ? "text-white/30 border-transparent hover:text-white/50"
                          : "text-[#00171F]/35 border-transparent hover:text-[#00171F]/50"
                    )}
                  >
                    Scheduled
                    <span className="w-5 h-5 rounded-full bg-[#07c881] text-white text-[10px] font-bold flex items-center justify-center">
                      {scheduledPrompts.length}
                    </span>
                  </button>
                </div>
              )}

              {!showList ? (
                /* ─── New Schedule Form ─── */
                <div className="px-6 py-5 space-y-5 max-h-[calc(100vh-280px)] overflow-y-auto">
                  {/* Session Name */}
                  <div>
                    <label className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                      isDark ? "text-white/35" : "text-[#00171F]/35"
                    )}>
                      Session Name
                    </label>
                    <div className="relative">
                      <Tag size={15} className={cn("absolute left-3.5 top-1/2 -translate-y-1/2", isDark ? "text-white/20" : "text-[#00171F]/20")} />
                      <input
                        type="text"
                        value={sessionName}
                        onChange={(e) => setSessionName(e.target.value)}
                        placeholder="e.g. Daily Permian Basin Report"
                        className={cn(
                          "w-full py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#00A1E1]/30 focus:border-[#00A1E1] transition-all text-[14px] rounded-[10px]",
                          isDark
                            ? "bg-[#1a2830] text-[#e0e8ec] border border-white/10 placeholder:text-white/20"
                            : "bg-[#edf3f5] text-[#00171F] border border-[#d1d9de] placeholder:text-[#00171F]/25"
                        )}
                      />
                    </div>
                  </div>

                  {/* Prompt input */}
                  <div>
                    <label className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                      isDark ? "text-white/35" : "text-[#00171F]/35"
                    )}>
                      Prompt
                    </label>
                    <div className="relative">
                      <input
                        ref={inputRef}
                        type="text"
                        value={promptText}
                        onChange={(e) => setPromptText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && promptText.trim()) {
                            e.preventDefault();
                            handleSchedule();
                          }
                        }}
                        placeholder="e.g. Show daily production summary for all active wells..."
                        className={cn(
                          "w-full py-3 pl-4 pr-4 focus:outline-none focus:ring-2 focus:ring-[#00A1E1]/30 focus:border-[#00A1E1] transition-all text-[14px] rounded-[10px]",
                          isDark
                            ? "bg-[#1a2830] text-[#e0e8ec] border border-white/10 placeholder:text-white/20"
                            : "bg-[#edf3f5] text-[#00171F] border border-[#d1d9de] placeholder:text-[#00171F]/25"
                        )}
                      />
                    </div>
                  </div>

                  {/* Frequency */}
                  <div>
                    <label className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                      isDark ? "text-white/35" : "text-[#00171F]/35"
                    )}>
                      Frequency
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {FREQUENCY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFrequency(opt.value)}
                          className={cn(
                            "flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl text-[12px] font-medium transition-all border",
                            frequency === opt.value
                              ? "bg-[#00A1E1]/8 text-[#00A1E1] border-[#00A1E1]/20 shadow-sm"
                              : isDark
                                ? "bg-[#1a2830] text-white/35 border-transparent hover:text-white/50 hover:bg-[#1e2e38]"
                                : "bg-[#edf3f5] text-[#00171F]/35 border-transparent hover:text-[#00171F]/50 hover:bg-[#e4ebee]"
                          )}
                        >
                          <span className={cn(
                            "transition-colors",
                            frequency === opt.value
                              ? "text-[#00A1E1]"
                              : isDark ? "text-white/25" : "text-[#00171F]/25"
                          )}>
                            {opt.icon}
                          </span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date + Time */}
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className={cn(
                        "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                        isDark ? "text-white/35" : "text-[#00171F]/35"
                      )}>
                        {frequency === "once" ? "Run on" : "Starting from"}
                      </label>
                      <input
                        type="date"
                        value={scheduleDate}
                        onChange={(e) => setScheduleDate(e.target.value)}
                        className={cn(
                          "w-full px-3.5 py-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#00A1E1]/30 focus:border-[#00A1E1] transition-all rounded-[10px]",
                          isDark
                            ? "bg-[#1a2830] text-[#e0e8ec] border border-white/10"
                            : "bg-[#edf3f5] border border-[#d1d9de] text-[#00171F]"
                        )}
                      />
                    </div>
                    <div className="w-[140px]">
                      <label className={cn(
                        "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                        isDark ? "text-white/35" : "text-[#00171F]/35"
                      )}>
                        Time
                      </label>
                      <input
                        type="time"
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className={cn(
                          "w-full px-3.5 py-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#00A1E1]/30 focus:border-[#00A1E1] transition-all rounded-[10px]",
                          isDark
                            ? "bg-[#1a2830] text-[#e0e8ec] border border-white/10"
                            : "bg-[#edf3f5] border border-[#d1d9de] text-[#00171F]"
                        )}
                      />
                    </div>
                  </div>

                  {/* Alert Email */}
                  <div>
                    <label className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.5px] mb-2 block",
                      isDark ? "text-white/35" : "text-[#00171F]/35"
                    )}>
                      Alert Email
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Mail size={15} className={cn("absolute left-3.5 top-1/2 -translate-y-1/2", isDark ? "text-white/20" : "text-[#00171F]/20")} />
                        <input
                          type="email"
                          value={alertEmail}
                          onChange={(e) => {
                            setAlertEmail(e.target.value);
                            if (testEmailStatus === "sent") setTestEmailStatus("idle");
                          }}
                          placeholder="you@company.com"
                          className={cn(
                            "w-full py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#00A1E1]/30 focus:border-[#00A1E1] transition-all text-[14px] rounded-[10px]",
                            isDark
                              ? "bg-[#1a2830] text-[#e0e8ec] border border-white/10 placeholder:text-white/20"
                              : "bg-[#edf3f5] text-[#00171F] border border-[#d1d9de] placeholder:text-[#00171F]/25"
                          )}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendTestEmail}
                        disabled={!alertEmail.trim() || !/\S+@\S+\.\S+/.test(alertEmail) || testEmailStatus === "sending"}
                        className={cn(
                          "flex items-center gap-1.5 px-4 py-3 rounded-xl text-[12px] font-semibold transition-all border whitespace-nowrap shrink-0",
                          testEmailStatus === "sent"
                            ? "bg-[#07c881]/10 text-[#07c881] border-[#07c881]/20"
                            : isDark
                              ? "bg-[#1a2830] text-white/50 border-white/10 hover:text-[#00A1E1] hover:border-[#00A1E1]/30 disabled:opacity-35 disabled:cursor-not-allowed"
                              : "bg-white text-[#00171F]/60 border-[#d1d9de] hover:text-[#00A1E1] hover:border-[#00A1E1]/30 disabled:opacity-35 disabled:cursor-not-allowed"
                        )}
                      >
                        {testEmailStatus === "sending" ? (
                          <>
                            <Loader2 size={13} className="animate-spin" />
                            Sending...
                          </>
                        ) : testEmailStatus === "sent" ? (
                          <>
                            <Check size={13} />
                            Sent!
                          </>
                        ) : (
                          <>
                            <Send size={13} />
                            Send Test Email
                          </>
                        )}
                      </button>
                    </div>
                    <p className={cn("text-[11px] mt-1.5 ml-0.5", isDark ? "text-white/20" : "text-[#00171F]/25")}>
                      Receive results when scheduled prompts complete
                    </p>
                  </div>
                </div>
              ) : (
                /* ─── Scheduled Prompts List ─── */
                <div className="px-6 py-4 max-h-[320px] overflow-y-auto">
                  {scheduledPrompts.length === 0 ? (
                    <div className="py-10 text-center">
                      <CalendarClock size={28} className={cn("mx-auto mb-2", isDark ? "text-white/15" : "text-[#00171F]/15")} />
                      <p className={cn("text-[13px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>No scheduled prompts yet</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {scheduledPrompts.map((sp) => (
                        <div
                          key={sp.id}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-xl group/sched transition-colors",
                            isDark
                              ? "bg-[#1a2830] hover:bg-[#1e2e38]"
                              : "bg-[#edf3f5] hover:bg-[#e8eff2]"
                          )}
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#00A1E1]/10 flex items-center justify-center shrink-0">
                            {sp.frequency === "once" ? (
                              <Calendar size={15} className="text-[#00A1E1]" />
                            ) : sp.frequency === "daily" ? (
                              <Timer size={15} className="text-[#00A1E1]" />
                            ) : sp.frequency === "weekly" ? (
                              <CalendarClock size={15} className="text-[#00A1E1]" />
                            ) : (
                              <Repeat size={15} className="text-[#00A1E1]" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={cn("text-[13px] font-medium truncate leading-5", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>
                              {sp.sessionName || sp.prompt}
                            </p>
                            <p className={cn("text-[12px] truncate leading-4 mt-0.5", isDark ? "text-white/40" : "text-[#00171F]/50")}>
                              {sp.prompt}
                            </p>
                            <p className={cn("text-[11px] mt-0.5 flex items-center gap-1.5", isDark ? "text-white/30" : "text-[#00171F]/35")}>
                              {freqLabel(sp.frequency)} &middot;{" "}
                              {formatScheduleDate(sp.date)} at {sp.time}
                              {sp.alertEmail && (
                                <>
                                  {" "}&middot;{" "}
                                  <span className="inline-flex items-center gap-0.5">
                                    <Mail size={9} /> {sp.alertEmail}
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                          <button
                            onClick={() => onDeleteScheduled(sp.id)}
                            className={cn(
                              "p-2 rounded-lg transition-all opacity-0 group-hover/sched:opacity-100",
                              isDark
                                ? "text-white/15 hover:text-red-400 hover:bg-red-500/10"
                                : "text-[#00171F]/15 hover:text-red-500 hover:bg-red-50"
                            )}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Footer */}
              {!showList && (
                <div className="px-6 pb-5 pt-1 flex items-center justify-between gap-3">
                  <button
                    onClick={onClose}
                    className={cn(
                      "px-5 py-2.5 rounded-xl text-[13px] font-medium transition-colors",
                      isDark
                        ? "text-white/35 hover:text-white/55 hover:bg-white/8"
                        : "text-[#00171F]/40 hover:text-[#00171F]/60 hover:bg-[#edf3f5]"
                    )}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSchedule}
                    disabled={!promptText.trim()}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-[13px] font-semibold disabled:opacity-35 disabled:cursor-not-allowed hover:opacity-90 transition-all shadow-sm bg-[#019EBE]"
                  >
                    <CalendarClock size={15} />
                    Schedule Prompt
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}