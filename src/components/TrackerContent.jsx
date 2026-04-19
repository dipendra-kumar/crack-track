import { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  Circle,
  CircleDot,
  CircleCheckBig,
  ExternalLink,
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle,
};

const DIFFICULTY_COLORS = {
  Easy: { bg: "#dcfce7", fg: "#15803d" },
  Medium: { bg: "#fef3c7", fg: "#b45309" },
  Hard: { bg: "#fecaca", fg: "#b91c1c" },
};

const STATUS_OPTIONS = [
  { value: "not_started", label: "Todo", icon: Circle, color: "#64748b", bg: "#f1f5f9" },
  { value: "in_progress", label: "In Progress", icon: CircleDot, color: "#d97706", bg: "#fffbeb" },
  { value: "done", label: "Done", icon: CircleCheckBig, color: "#16a34a", bg: "#f0fdf4" },
];

function StatusDropdown({ status, onChangeStatus, compact = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
  const CurrentIcon = current.icon;

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className={cn(
          "flex items-center gap-1.5 rounded-md border transition-all cursor-pointer select-none",
          compact ? "px-1.5 py-1" : "px-2.5 py-1.5"
        )}
        style={{
          backgroundColor: current.bg,
          color: current.color,
          borderColor: current.color + "30",
        }}
      >
        <CurrentIcon size={compact ? 13 : 14} strokeWidth={1.5} />
        {!compact && <span className="text-[12px] font-medium">{current.label}</span>}
        <ChevronDown size={compact ? 10 : 12} strokeWidth={2} className="opacity-50" />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1.5 bg-white rounded-lg border border-[#e2e8f0] shadow-xl z-50 py-1 min-w-[140px]">
          {STATUS_OPTIONS.map((opt) => {
            const OptIcon = opt.icon;
            const isActive = opt.value === status;
            return (
              <button
                key={opt.value}
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeStatus(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors cursor-pointer",
                  isActive ? "bg-[#f1f5f9]" : "hover:bg-[#f8fafc]"
                )}
              >
                <OptIcon size={14} strokeWidth={1.5} style={{ color: opt.color }} />
                <span className="text-[13px] font-medium text-[#1e293b]">{opt.label}</span>
                {isActive && <div className="w-1.5 h-1.5 rounded-full ml-auto" style={{ backgroundColor: opt.color }} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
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
}) {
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
      <div className="shrink-0 bg-white border-b border-[#e2e8f0] px-8 py-4 flex items-center justify-between">
        <h1 className="text-[20px] font-bold tracking-tight text-[#0f172a]">
          {courseLabel}
        </h1>

        {/* Progress pill */}
        <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-5 py-2.5 min-w-[200px]">
          <div className="bg-[#cbd5e1] rounded-full h-[6px] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${pct}%`,
                background: pct === 100 ? "#16a34a" : "linear-gradient(90deg, #3b82f6, #8b5cf6)",
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[11px] text-[#64748b] font-mono">
              {doneCount}/{totalCount} completed
            </span>
            <span
              className="text-[13px] font-bold font-mono"
              style={{ color: pct === 100 ? "#16a34a" : "#3b82f6" }}
            >
              {pct}%
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[860px] mx-auto px-10 py-8">
          {/* Phase Header — title left, progress pill right */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {PhaseIcon && (
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: phase.color + "12" }}
                >
                  <PhaseIcon className="w-[18px] h-[18px]" style={{ color: phase.color }} strokeWidth={1.5} />
                </div>
              )}
              <h2 className="text-[18px] font-semibold text-[#0f172a]">{phase.title}</h2>
            </div>

            <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-4 py-2 min-w-[170px]">
              <div className="bg-[#cbd5e1] rounded-full h-[5px] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${phasePct}%`, backgroundColor: phase.color }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[10px] text-[#64748b] font-mono">
                  {phaseDone}/{phaseItems.length} completed
                </span>
                <span className="text-[12px] font-bold font-mono" style={{ color: phase.color }}>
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
                    "rounded-lg bg-white transition-all border",
                    isExpanded
                      ? "border-[#cbd5e1] shadow-sm"
                      : "border-[#e2e8f0] hover:border-[#94a3b8]"
                  )}
                >
                  <div
                    onClick={() => onTopicSelect(isExpanded ? null : topic.id)}
                    className="flex items-center px-5 py-4 gap-4 cursor-pointer hover:bg-[#f1f5f9] transition-colors rounded-lg"
                  >
                    <StatusDropdown
                      status={status}
                      onChangeStatus={(val) => onSetStatus(topic.id, val)}
                    />
                    <span
                      className={cn(
                        "flex-1 text-[15px] font-medium leading-snug",
                        status === "done"
                          ? "text-[#94a3b8] line-through decoration-[#cbd5e1]"
                          : "text-[#0f172a]"
                      )}
                    >
                      {topic.title}
                    </span>
                    {topic.problems && (
                      <span className="text-[11px] font-mono text-[#94a3b8] bg-[#f1f5f9] px-2.5 py-1 rounded-md font-medium">
                        {topic.problems.filter((p) => progress[p.id] === "done").length}/
                        {topic.problems.length}
                      </span>
                    )}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#94a3b8] transition-transform shrink-0",
                        isExpanded && "rotate-180"
                      )}
                      strokeWidth={1.5}
                    />
                  </div>

                  {isExpanded && (
                    <div className="px-5 pb-6 pt-0">
                      <div className="text-[14px] leading-[1.8] text-[#475569] mb-6 pl-1">
                        {topic.details}
                      </div>

                      {topic.problems && topic.problems.length > 0 && (
                        <div>
                          <p className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] mb-3 pl-1">
                            Practice Problems
                          </p>
                          <div className="space-y-1">
                            {topic.problems.map((problem) => {
                              const pStatus = progress[problem.id] || "not_started";
                              const diff = DIFFICULTY_COLORS[problem.difficulty] || DIFFICULTY_COLORS.Medium;
                              const lcUrl = problem.url || null;
                              return (
                                <div
                                  key={problem.id}
                                  className="flex items-center gap-3 py-2.5 px-3 rounded-md hover:bg-[#eef2f7] transition-all"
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
                                        "flex-1 text-[14px] hover:underline",
                                        pStatus === "done" ? "text-[#94a3b8] line-through" : "text-[#1e293b]"
                                      )}
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {problem.title}
                                      <ExternalLink size={11} strokeWidth={1.5} className="inline ml-1.5 -mt-0.5 text-[#94a3b8]" />
                                    </a>
                                  ) : (
                                    <span
                                      className={cn(
                                        "flex-1 text-[14px]",
                                        pStatus === "done" ? "text-[#94a3b8] line-through" : "text-[#1e293b]"
                                      )}
                                    >
                                      {problem.title}
                                    </span>
                                  )}
                                  <span
                                    className="text-[10px] font-semibold px-2.5 py-1 rounded-md"
                                    style={{ backgroundColor: diff.bg, color: diff.fg }}
                                  >
                                    {problem.difficulty}
                                  </span>
                                  {lcUrl ? (
                                    <a
                                      href={lcUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[11px] font-mono text-[#94a3b8] hover:text-[#3b82f6] transition-colors min-w-[60px] text-right"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {problem.source}
                                    </a>
                                  ) : (
                                    <span className="text-[11px] font-mono text-[#94a3b8] min-w-[60px] text-right">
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
          <div className="text-center mt-10 mb-12">
            <button
              onClick={onResetAll}
              className="bg-transparent border-none text-[#cbd5e1] text-[12px] cursor-pointer px-5 py-2.5 hover:text-[#64748b] transition-colors"
            >
              Reset all progress
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
