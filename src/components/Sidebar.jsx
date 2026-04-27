import { useState } from "react";
import {
  ChevronDown, Code2, Server, BookOpen, X, CircleCheckBig,
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle, Zap, ScrollText, Map, ChevronRight,
  Calculator, ArrowUpDown, Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle, Calculator, ArrowUpDown, Cpu,
};

const COURSE_OPTIONS = [
  { id: "dsa", label: "DS & Algo", icon: Code2, full: "Data Structures & Algorithms" },
  { id: "system-design", label: "System Design", icon: Server, full: "System Design" },
];

const PRACTICE_SET_ICONS = {
  blind75: Zap,
  strivers: ScrollText,
  neetcode150: Target,
};

export default function Sidebar({
  activeCourse,
  onCourseChange,
  phases,
  activeView,
  onViewSelect,
  progress,
  mobileOpen,
  onMobileClose,
  practiceSets = [],
}) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [expandedSets, setExpandedSets] = useState({});
  const currentCourse = COURSE_OPTIONS.find((c) => c.id === activeCourse);

  const toggleSet = (setId) => {
    setExpandedSets((prev) => ({ ...prev, [setId]: !prev[setId] }));
  };

  const getPhaseCompletion = (phase) => {
    let total = 0;
    let done = 0;
    phase.topics.forEach((topic) => {
      total++;
      if (progress[topic.id] === "done") done++;
      if (topic.problems) {
        topic.problems.forEach((p) => {
          total++;
          if (progress[p.id] === "done") done++;
        });
      }
    });
    return { done, total };
  };

  const sidebarContent = (
    <>
      {/* Course Switcher */}
      <div className="px-4 pt-4 pb-3 border-b border-[var(--ct-border)]">
        <div className="flex items-center justify-between md:justify-start">
          <div className="relative flex-1">
            <button
              onClick={() => setSwitcherOpen(!switcherOpen)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[var(--ct-bg-input)] border border-[var(--ct-border)] hover:border-[var(--ct-border-active)] hover:bg-[var(--ct-bg-active)] transition-all duration-150 cursor-pointer"
            >
              {currentCourse && (
                <>
                  <currentCourse.icon className="w-4 h-4 text-[var(--ct-text-secondary)] shrink-0" strokeWidth={1.5} />
                  <span className="flex-1 text-[14px] font-semibold text-[var(--ct-text-primary)] text-left truncate">
                    {currentCourse.label}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 text-[var(--ct-text-muted)] transition-transform duration-200 shrink-0",
                      switcherOpen && "rotate-180"
                    )}
                    strokeWidth={2}
                  />
                </>
              )}
            </button>

            {switcherOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSwitcherOpen(false)} />
                <div
                  className="absolute top-full left-0 right-0 mt-1.5 bg-[var(--ct-bg-surface)] rounded-lg border border-[var(--ct-border)] z-50 overflow-hidden py-1 animate-scale-in"
                  style={{ boxShadow: "var(--ct-shadow)" }}
                >
                  {COURSE_OPTIONS.map((course) => (
                    <button
                      key={course.id}
                      onClick={() => {
                        onCourseChange(course.id);
                        setSwitcherOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-2.5 px-3.5 py-2.5 transition-colors duration-150 cursor-pointer",
                        activeCourse === course.id ? "bg-[var(--ct-bg-active)]" : "hover:bg-[var(--ct-bg-hover)]"
                      )}
                    >
                      <course.icon className="w-4 h-4 text-[var(--ct-text-secondary)] shrink-0" strokeWidth={1.5} />
                      <span className={cn(
                        "flex-1 text-[13px] text-left",
                        activeCourse === course.id ? "font-semibold text-[var(--ct-text-primary)]" : "font-medium text-[var(--ct-text-secondary)]"
                      )}>
                        {course.full}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          {/* Close button — mobile only */}
          <button
            onClick={onMobileClose}
            className="md:hidden ml-3 p-1.5 rounded-md hover:bg-[var(--ct-bg-active)] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5 text-[var(--ct-text-muted)]" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <p className="text-[10px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] px-3 mb-3">
          {activeCourse === "dsa" ? "Patterns" : "Phases"}
        </p>
        <div className="space-y-1">
          {phases.map((phase) => {
            const { done, total } = getPhaseCompletion(phase);
            const isActive = activeView === phase.id;
            const allDone = done === total && total > 0;
            const PhaseIcon = ICON_MAP[phase.icon];

            return (
              <button
                key={phase.id}
                onClick={() => onViewSelect(phase.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all duration-150 cursor-pointer",
                  isActive
                    ? "bg-[var(--ct-bg-active)] text-[var(--ct-text-primary)]"
                    : "text-[var(--ct-text-secondary)] hover:bg-[var(--ct-bg-hover)] hover:text-[var(--ct-text-primary)]"
                )}
              >
                {allDone ? (
                  <CircleCheckBig className="w-4 h-4 shrink-0 text-[#22c55e]" strokeWidth={1.5} />
                ) : PhaseIcon ? (
                  <PhaseIcon className="w-4 h-4 shrink-0 text-[var(--ct-text-detail)]" strokeWidth={1.5} />
                ) : null}
                <span
                  className={cn(
                    "flex-1 text-[13px] truncate leading-tight",
                    isActive ? "font-semibold" : "font-medium"
                  )}
                >
                  {phase.title}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-mono tabular-nums shrink-0 transition-colors duration-300",
                    allDone ? "text-[#22c55e] font-semibold" : "text-[var(--ct-text-muted)]"
                  )}
                >
                  {done}/{total}
                </span>
              </button>
            );
          })}
        </div>

        {/* Roadmap button — DSA only */}
        {activeCourse === "dsa" && (
          <div className="mt-4">
            <button
              onClick={() => onViewSelect("roadmap")}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all duration-150 cursor-pointer",
                activeView === "roadmap"
                  ? "bg-[var(--ct-bg-active)] text-[var(--ct-text-primary)]"
                  : "text-[var(--ct-text-secondary)] hover:bg-[var(--ct-bg-hover)] hover:text-[var(--ct-text-primary)]"
              )}
            >
              <Map className="w-4 h-4 shrink-0 text-[var(--ct-text-detail)]" strokeWidth={1.5} />
              <span className={cn(
                "flex-1 text-[13px] truncate leading-tight",
                activeView === "roadmap" ? "font-semibold" : "font-medium"
              )}>
                Roadmap
              </span>
            </button>
          </div>
        )}

        {/* Practice Sets — DSA only */}
        {practiceSets.length > 0 && (
          <div className="mt-5">
            <p className="text-[10px] font-semibold text-[var(--ct-text-muted)] uppercase tracking-[0.08em] px-3 mb-3">
              Practice Sets
            </p>
            <div className="space-y-1">
              {practiceSets.map((set) => {
                const isExpanded = expandedSets[set.id];
                const SetIcon = PRACTICE_SET_ICONS[set.id] || Target;
                const setDone = set.phases.reduce((acc, p) => {
                  const { done } = getPhaseCompletion(p);
                  return acc + done;
                }, 0);
                const setTotal = set.phases.reduce((acc, p) => {
                  const { total } = getPhaseCompletion(p);
                  return acc + total;
                }, 0);
                const allSetDone = setDone === setTotal && setTotal > 0;

                return (
                  <div key={set.id}>
                    <button
                      onClick={() => toggleSet(set.id)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 cursor-pointer text-[var(--ct-text-secondary)] hover:bg-[var(--ct-bg-hover)] hover:text-[var(--ct-text-primary)]"
                    >
                      <ChevronRight
                        className={cn(
                          "w-3.5 h-3.5 shrink-0 text-[var(--ct-text-muted)] transition-transform duration-200",
                          isExpanded && "rotate-90"
                        )}
                        strokeWidth={2}
                      />
                      {allSetDone ? (
                        <CircleCheckBig className="w-4 h-4 shrink-0 text-[#22c55e]" strokeWidth={1.5} />
                      ) : (
                        <SetIcon className="w-4 h-4 shrink-0 text-[var(--ct-text-detail)]" strokeWidth={1.5} />
                      )}
                      <span className="flex-1 text-[13px] font-medium truncate leading-tight">
                        {set.label}
                      </span>
                      <span
                        className={cn(
                          "text-[11px] font-mono tabular-nums shrink-0",
                          allSetDone ? "text-[#22c55e] font-semibold" : "text-[var(--ct-text-muted)]"
                        )}
                      >
                        {setDone}/{setTotal}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="ml-3 pl-3 border-l border-[var(--ct-border)] space-y-0.5 mt-0.5 mb-1">
                        {set.phases.map((phase) => {
                          const { done, total } = getPhaseCompletion(phase);
                          const isActive = activeView === phase.id;
                          const allDone = done === total && total > 0;

                          return (
                            <button
                              key={phase.id}
                              onClick={() => onViewSelect(phase.id)}
                              className={cn(
                                "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-all duration-150 cursor-pointer text-[12px]",
                                isActive
                                  ? "bg-[var(--ct-bg-active)] text-[var(--ct-text-primary)] font-semibold"
                                  : "text-[var(--ct-text-secondary)] hover:bg-[var(--ct-bg-hover)] hover:text-[var(--ct-text-primary)] font-medium"
                              )}
                            >
                              {allDone && (
                                <CircleCheckBig className="w-3 h-3 shrink-0 text-[#22c55e]" strokeWidth={1.5} />
                              )}
                              <span className="flex-1 truncate leading-tight">{phase.title}</span>
                              <span
                                className={cn(
                                  "text-[10px] font-mono tabular-nums shrink-0",
                                  allDone ? "text-[#22c55e] font-semibold" : "text-[var(--ct-text-muted)]"
                                )}
                              >
                                {done}/{total}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Resources link + Footer */}
      <div className="border-t border-(--ct-border)">
        <button
          onClick={() => onViewSelect("resources")}
          className={cn(
            "w-full flex items-center gap-3 px-7 py-3.5 text-left transition-all duration-150 cursor-pointer",
            activeView === "resources"
              ? "bg-(--ct-bg-active) text-(--ct-text-primary)"
              : "text-(--ct-text-secondary) hover:bg-(--ct-bg-hover) hover:text-(--ct-text-primary)"
          )}
        >
          <BookOpen className="w-4 h-4 shrink-0 text-(--ct-text-detail)" strokeWidth={1.5} />
          <span
            className={cn(
              "text-[13px]",
              activeView === "resources" ? "font-semibold" : "font-medium"
            )}
          >
          Recommended Resources
          </span>
        </button>
        <div className="px-7 py-3 border-t border-(--ct-border) safe-bottom">
          <p className="text-[11px] text-(--ct-text-muted)">&copy; {new Date().getFullYear()} Dipendra Kumar Bhatt</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-[280px] min-w-[280px] h-screen bg-[var(--ct-bg-surface)] border-r border-[var(--ct-border)] flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden animate-fade-in"
            onClick={onMobileClose}
          />
          <aside className="fixed inset-y-0 left-0 w-[280px] bg-[var(--ct-bg-surface)] border-r border-[var(--ct-border)] flex flex-col z-50 md:hidden animate-slide-in-left">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
