import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import {
  ChevronDown,
  Circle,
  CircleDot,
  CircleCheckBig,
  ExternalLink,
  Sun, Moon, Menu, Search, Flame,
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Lightbulb, Target, Puzzle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import MilestoneBanner from "@/components/MilestoneBanner";

const ICON_MAP = {
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle,
};

const DIFFICULTY_COLORS = {
  Easy: { bg: "#dcfce7", fg: "#15803d", darkBg: "#14532d", darkFg: "#86efac" },
  Medium: { bg: "#fef3c7", fg: "#b45309", darkBg: "#78350f", darkFg: "#fcd34d" },
  Hard: { bg: "#fecaca", fg: "#b91c1c", darkBg: "#7f1d1d", darkFg: "#fca5a5" },
};

const STATUS_OPTIONS = [
  { value: "not_started", label: "Todo", icon: Circle, color: "#475569", bg: "#e2e8f0", darkColor: "#94a3b8", darkBg: "#334155" },
  { value: "in_progress", label: "In Progress", icon: CircleDot, color: "#d97706", bg: "#fffbeb", darkColor: "#f59e0b", darkBg: "#422006" },
  { value: "done", label: "Done", icon: CircleCheckBig, color: "#16a34a", bg: "#f0fdf4", darkColor: "#22c55e", darkBg: "#052e16" },
];

function StatusDropdown({ status, onChangeStatus, compact = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const btnRef = useRef(null);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const current = STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
  const CurrentIcon = current.icon;
  const activeColor = isDark ? current.darkColor : current.color;

  const updatePosition = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const dropdownHeight = 130;
      const placeAbove = spaceBelow < dropdownHeight && rect.top > dropdownHeight;
      setDropdownPos({
        top: placeAbove ? rect.top - dropdownHeight - 4 : rect.bottom + 6,
        left: rect.left,
        width: Math.max(rect.width, 140),
      });
    }
  };

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (
        ref.current &&
        !ref.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const handleScroll = () => setOpen(false);
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, [open]);

  useEffect(() => {
    if (open) updatePosition();
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className={cn(
          "flex items-center gap-1.5 rounded-md border transition-all duration-150 cursor-pointer select-none",
          compact ? "px-1.5 py-1" : "px-2 py-1 sm:px-2.5 sm:py-1.5"
        )}
        style={{
          backgroundColor: isDark ? current.darkBg : current.bg,
          color: activeColor,
          borderColor: activeColor + "30",
        }}
      >
        <CurrentIcon size={compact ? 13 : 14} strokeWidth={1.5} />
        {!compact && <span className="text-[12px] font-medium hidden sm:inline">{current.label}</span>}
        <ChevronDown
          size={compact ? 10 : 12}
          strokeWidth={2}
          className={cn("opacity-50 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open &&
        createPortal(
          <div
            ref={ref}
            className="bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] z-[9999] py-1 min-w-[140px] animate-scale-in shadow-lg"
            style={{
              position: "fixed",
              top: dropdownPos.top,
              left: dropdownPos.left,
              minWidth: dropdownPos.width,
              boxShadow: "var(--ct-shadow)",
            }}
          >
            {STATUS_OPTIONS.map((opt) => {
              const OptIcon = opt.icon;
              const isActive = opt.value === status;
              const activeBg = isDark ? opt.darkBg : opt.bg;
              return (
                <button
                  key={opt.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChangeStatus(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors duration-150 cursor-pointer",
                    isActive
                      ? "bg-[var(--ct-bg-active)]"
                      : isDark
                        ? "hover:bg-slate-800"
                        : "hover:bg-blue-50"
                  )}
                  style={
                    isActive
                      ? { backgroundColor: activeBg }
                      : { }
                  }
                >
                  <OptIcon size={14} strokeWidth={1.5} style={{ color: opt.color }} />
                  <span className="text-[13px] font-medium text-[var(--ct-text-body)]">{opt.label}</span>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full ml-auto" style={{ backgroundColor: opt.color }} />}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
}

export default function TrackerContent({
  phase,
  allPhases,
  progress,
  onSetStatus,
  activeTopicId,
  onTopicSelect,
  onResetAll,
  courseLabel,
  onMenuToggle,
  onSearchOpen,
  streak,
  courseId,
}) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const topicRefs = useRef({});

  useEffect(() => {
    if (activeTopicId && topicRefs.current[activeTopicId]) {
      topicRefs.current[activeTopicId].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeTopicId]);

  // Overall stats
  const allItems = [];
  allPhases.forEach((p) => {
    p.topics.forEach((t) => {
      allItems.push(t.id);
      if (t.problems) t.problems.forEach((pr) => allItems.push(pr.id));
    });
  });
  const totalCount = allItems.length;
  const doneCount = allItems.filter((id) => progress[id] === "done").length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  // Current phase stats
  const phaseItems = [];
  phase.topics.forEach((t) => {
    phaseItems.push(t.id);
    if (t.problems) t.problems.forEach((p) => phaseItems.push(p.id));
  });
  const phaseDone = phaseItems.filter((id) => progress[id] === "done").length;
  const phasePct = phaseItems.length ? Math.round((phaseDone / phaseItems.length) * 100) : 0;

  const PhaseIcon = ICON_MAP[phase.icon];

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Fixed top bar — full width */}
      <div className="shrink-0 bg-[var(--ct-bg-surface)] border-b border-[var(--ct-border)] px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Hamburger — mobile only */}
          <button
            onClick={onMenuToggle}
            className="md:hidden p-1.5 -ml-1 rounded-lg hover:bg-[var(--ct-bg-active)] transition-colors duration-150 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5 text-[var(--ct-text-secondary)]" strokeWidth={1.5} />
          </button>
          <h1 className="text-[16px] sm:text-[20px] font-bold tracking-tight text-[var(--ct-text-primary)] truncate">
            {courseLabel}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Streak */}
          {streak && streak.count > 0 && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--ct-border)] text-[12px] font-semibold tabular-nums"
              title={`${streak.count} day streak${streak.activeToday ? " (active today)" : ""}`}
            >
              <Flame
                className={cn(
                  "w-3.5 h-3.5",
                  streak.activeToday ? "text-orange-500" : "text-[var(--ct-text-muted)]"
                )}
                strokeWidth={1.5}
              />
              <span className={streak.activeToday ? "text-orange-500" : "text-[var(--ct-text-muted)]"}>
                {streak.count}
              </span>
            </div>
          )}

          {/* Search */}
          <button
            onClick={onSearchOpen}
            className="p-2 rounded-lg border border-[var(--ct-border)] hover:bg-[var(--ct-bg-active)] transition-all duration-150 cursor-pointer group"
            title="Search (Ctrl+K or /)"
          >
            <Search className="w-4 h-4 text-[var(--ct-text-muted)] group-hover:text-[var(--ct-text-secondary)] transition-colors duration-150" strokeWidth={1.5} />
          </button>

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg border border-[var(--ct-border)] hover:bg-[var(--ct-bg-active)] transition-all duration-150 cursor-pointer group"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[var(--ct-text-muted)] group-hover:rotate-45 transition-transform duration-300" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4 text-[var(--ct-text-muted)] group-hover:-rotate-12 transition-transform duration-300" strokeWidth={1.5} />
            )}
          </button>

          {/* Progress pill */}
          <div className="bg-[var(--ct-bg-input)] border border-[var(--ct-border)] rounded-lg px-3 sm:px-5 py-2 sm:py-2.5 min-w-[120px] sm:min-w-[200px]">
            <div className="rounded-full h-[5px] sm:h-[6px] overflow-hidden" style={{ backgroundColor: "var(--ct-progress-empty)" }}>
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${pct}%`,
                  background: pct === 100 ? "#16a34a" : "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5 sm:mt-2">
              <span className="text-[10px] sm:text-[11px] text-[var(--ct-text-detail)] font-mono">
                {doneCount}/{totalCount}
              </span>
              <span
                className="text-[11px] sm:text-[13px] font-bold font-mono transition-colors duration-300"
                style={{ color: pct === 100 ? "#16a34a" : "#3b82f6" }}
              >
                {pct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[860px] mx-auto px-4 sm:px-10 py-5 sm:py-8">
          {/* Milestone Banner */}
          <MilestoneBanner pct={pct} courseId={courseId} />

          {/* Phase Header — title left, progress pill right */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 mb-5 sm:mb-6">
            <div className="flex items-center gap-3">
              {PhaseIcon && (
                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: phase.color + "12" }}
                >
                  <PhaseIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" style={{ color: phase.color }} strokeWidth={1.5} />
                </div>
              )}
              <h2 className="text-[16px] sm:text-[18px] font-semibold text-[var(--ct-text-primary)]">{phase.title}</h2>
            </div>

            <div className="bg-[var(--ct-bg-input)] border border-[var(--ct-border)] rounded-lg px-3 sm:px-4 py-2 min-w-[140px] sm:min-w-[170px] self-stretch sm:self-auto">
              <div className="rounded-full h-[4px] sm:h-[5px] overflow-hidden" style={{ backgroundColor: "var(--ct-progress-empty)" }}>
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${phasePct}%`, backgroundColor: phase.color }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[10px] text-[var(--ct-text-detail)] font-mono">
                  {phaseDone}/{phaseItems.length} completed
                </span>
                <span className="text-[11px] sm:text-[12px] font-bold font-mono" style={{ color: phase.color }}>
                  {phasePct}%
                </span>
              </div>
            </div>
          </div>

          {/* Topics */}
          <div className="space-y-2">
            {phase.topics.map((topic) => {
              const status = progress[topic.id] || "not_started";
              const isExpanded = activeTopicId === topic.id;

              return (
                <div
                  key={topic.id}
                  ref={(el) => (topicRefs.current[topic.id] = el)}
                  className={cn(
                    "rounded-lg bg-[var(--ct-bg-surface)] transition-all duration-200 border",
                    isExpanded
                      ? "border-[var(--ct-border-active)] shadow-sm"
                      : "border-[var(--ct-border)] hover:border-[var(--ct-border-hover)]"
                  )}
                >
                  <div
                    onClick={() => onTopicSelect(isExpanded ? null : topic.id)}
                    className="flex items-center px-3 sm:px-5 py-3 sm:py-4 gap-2.5 sm:gap-4 cursor-pointer hover:bg-[var(--ct-bg-active)] transition-colors duration-150 rounded-lg"
                  >
                    <StatusDropdown
                      status={status}
                      onChangeStatus={(val) => onSetStatus(topic.id, val)}
                    />
                    <span
                      className={cn(
                        "flex-1 text-[13px] sm:text-[15px] font-medium leading-snug min-w-0 truncate transition-colors duration-200",
                        status === "done"
                          ? "text-[var(--ct-text-muted)] line-through decoration-[var(--ct-text-faint)]"
                          : "text-[var(--ct-text-primary)]"
                      )}
                    >
                      {topic.title}
                    </span>
                    {topic.problems && (
                      <span className="text-[10px] sm:text-[11px] font-mono text-[var(--ct-text-muted)] bg-[var(--ct-bg-badge)] px-2 sm:px-2.5 py-1 rounded-md font-medium shrink-0 transition-colors duration-300">
                        {topic.problems.filter((p) => progress[p.id] === "done").length}/
                        {topic.problems.length}
                      </span>
                    )}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[var(--ct-text-muted)] transition-transform duration-200 shrink-0",
                        isExpanded && "rotate-180"
                      )}
                      strokeWidth={1.5}
                    />
                  </div>

                  {isExpanded && (
                    <div
                      className="px-3 sm:px-5 pb-5 sm:pb-6 pt-0 animate-expand-down"
                      style={{ overflow: 'visible', position: 'relative', zIndex: 1 }}
                    >
                      <div className="text-[13px] sm:text-[14px] leading-[1.8] text-[var(--ct-text-secondary)] mb-5 sm:mb-6 pl-1">
                        {topic.details}
                      </div>

                      {topic.problems && topic.problems.length > 0 && (
                        <div>
                          <p className="text-[10px] sm:text-[11px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] mb-3 pl-1">
                            Practice Problems
                          </p>
                          <div className="space-y-1">
                            {topic.problems.map((problem, idx) => {
                              const pStatus = progress[problem.id] || "not_started";
                              const diff = DIFFICULTY_COLORS[problem.difficulty] || DIFFICULTY_COLORS.Medium;
                              const lcUrl = problem.url || null;
                              return (
                                <div
                                  key={problem.id}
                                  className="flex items-center gap-2 sm:gap-3 py-2 sm:py-2.5 px-2 sm:px-3 rounded-md hover:bg-[var(--ct-bg-problem-hover)] transition-all duration-150 animate-fade-in"
                                  style={{ animationDelay: `${idx * 30}ms`, animationFillMode: "both" }}
                                >
                                  <StatusDropdown
                                    status={pStatus}
                                    onChangeStatus={(val) => onSetStatus(problem.id, val)}
                                    compact
                                  />
                                  {lcUrl ? (
                                    <a
                                      href={lcUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={cn(
                                        "flex-1 text-[13px] sm:text-[14px] hover:underline min-w-0 truncate transition-colors duration-200",
                                        pStatus === "done" ? "text-[var(--ct-text-muted)] line-through" : "text-[var(--ct-text-body)]"
                                      )}
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {problem.title}
                                      <ExternalLink size={11} strokeWidth={1.5} className="inline ml-1.5 -mt-0.5 text-[var(--ct-text-muted)]" />
                                    </a>
                                  ) : (
                                    <span
                                      className={cn(
                                        "flex-1 text-[13px] sm:text-[14px] min-w-0 truncate transition-colors duration-200",
                                        pStatus === "done" ? "text-[var(--ct-text-muted)] line-through" : "text-[var(--ct-text-body)]"
                                      )}
                                    >
                                      {problem.title}
                                    </span>
                                  )}
                                  <span
                                    className="text-[9px] sm:text-[10px] font-semibold px-2 sm:px-2.5 py-1 rounded-md shrink-0"
                                    style={{
                                      backgroundColor: isDark ? diff.darkBg : diff.bg,
                                      color: isDark ? diff.darkFg : diff.fg,
                                    }}
                                  >
                                    {problem.difficulty}
                                  </span>
                                  {lcUrl ? (
                                    <a
                                      href={lcUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[10px] sm:text-[11px] font-mono text-[var(--ct-text-muted)] hover:text-[#3b82f6] transition-colors duration-150 min-w-[50px] sm:min-w-[60px] text-right hidden sm:block shrink-0"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {problem.source}
                                    </a>
                                  ) : (
                                    <span className="text-[10px] sm:text-[11px] font-mono text-[var(--ct-text-muted)] min-w-[50px] sm:min-w-[60px] text-right hidden sm:block shrink-0">
                                      {problem.source}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Reset */}
          <div className="text-center mt-8 sm:mt-10 mb-10 sm:mb-12">
            <button
              onClick={onResetAll}
              className="bg-transparent border-none text-[var(--ct-text-faint)] text-[12px] cursor-pointer px-5 py-2.5 hover:text-[var(--ct-text-detail)] transition-colors duration-200"
            >
              Reset all progress
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
