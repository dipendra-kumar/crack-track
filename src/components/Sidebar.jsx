import { useState } from "react";
import {
  ChevronDown, Code2, Server, BookOpen,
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

const COURSE_OPTIONS = [
  { id: "dsa", label: "DS & Algo", icon: Code2, full: "Data Structures & Algorithms" },
  { id: "system-design", label: "System Design", icon: Server, full: "System Design" },
];

export default function Sidebar({
  activeCourse,
  onCourseChange,
  phases,
  activeView,
  onViewSelect,
  progress,
}) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const currentCourse = COURSE_OPTIONS.find((c) => c.id === activeCourse);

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

  return (
    <aside className="w-[280px] min-w-[280px] h-screen bg-white border-r border-[#e2e8f0] flex flex-col">
      {/* Course Switcher */}
      <div className="px-4 pt-4 pb-3 border-b border-[#e2e8f0]">
        <div className="relative">
          <button
            onClick={() => setSwitcherOpen(!switcherOpen)}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#f1f5f9] transition-all cursor-pointer"
          >
            {currentCourse && (
              <>
                <currentCourse.icon className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.5} />
                <span className="flex-1 text-[14px] font-semibold text-[#0f172a] text-left truncate">
                  {currentCourse.label}
                </span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 text-[#94a3b8] transition-transform shrink-0",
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
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-lg border border-[#e2e8f0] shadow-xl z-50 overflow-hidden py-1">
                {COURSE_OPTIONS.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => {
                      onCourseChange(course.id);
                      setSwitcherOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-3.5 py-2.5 transition-colors cursor-pointer",
                      activeCourse === course.id ? "bg-[#e2e8f0]" : "hover:bg-[#f1f5f9]"
                    )}
                  >
                    <course.icon className="w-4 h-4 text-[#475569] shrink-0" strokeWidth={1.5} />
                    <span className={cn(
                      "flex-1 text-[13px] text-left",
                      activeCourse === course.id ? "font-semibold text-[#0f172a]" : "font-medium text-[#475569]"
                    )}>
                      {course.full}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] px-3 mb-3">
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
                  "w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all cursor-pointer",
                  isActive
                    ? "bg-[#f1f5f9] text-[#0f172a]"
                    : "text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]"
                )}
              >
                {PhaseIcon && (
                  <PhaseIcon className="w-4 h-4 shrink-0 text-[#64748b]" strokeWidth={1.5} />
                )}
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
                    "text-[11px] font-mono tabular-nums shrink-0",
                    allDone ? "text-[#22c55e] font-semibold" : "text-[#94a3b8]"
                  )}
                >
                  {done}/{total}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Resources link + Footer */}
      <div className="border-t border-[#e2e8f0]">
        <button
          onClick={() => onViewSelect("resources")}
          className={cn(
            "w-full flex items-center gap-3 px-7 py-3.5 text-left transition-all cursor-pointer",
            activeView === "resources"
              ? "bg-[#f1f5f9] text-[#0f172a]"
              : "text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]"
          )}
        >
          <BookOpen className="w-4 h-4 shrink-0 text-[#64748b]" strokeWidth={1.5} />
          <span
            className={cn(
              "text-[13px]",
              activeView === "resources" ? "font-semibold" : "font-medium"
            )}
          >
            Resources
          </span>
        </button>
        <div className="px-7 py-3 border-t border-[#e2e8f0]">
          <p className="text-[11px] text-[#94a3b8]">&copy; {new Date().getFullYear()} Dipendra Kumar Bhatt</p>
        </div>
      </div>
    </aside>
  );
}
