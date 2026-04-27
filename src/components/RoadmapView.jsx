import { useState, useRef, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import {
  Menu, Search, Sun, Moon, Flame, ChevronDown, ExternalLink,
  Circle, CircleDot, CircleCheckBig,
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Lightbulb, Target, Puzzle, Calculator, ArrowUpDown, Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Layers, Settings, Database, Network, Building2, FileText, Rocket,
  LayoutList, Hash, RotateCcw, Link, Rows3, GitFork, Mountain, Waypoints,
  Search, Lightbulb, Target, Puzzle, Calculator, ArrowUpDown, Cpu,
};

/*
  NeetCode-style roadmap layout:
  Topics are arranged in rows. Each row can have 1-3 nodes.
  Vertical and diagonal lines connect parent → child topics.
  The layout defines which topics connect to which.
*/
const ROADMAP_LAYOUT = [
  // Row 0 — starting point
  { row: 0, col: 1, phaseId: "dsa-phase1" },   // Arrays & Strings
  // Row 1 — branches from Arrays
  { row: 1, col: 0, phaseId: "dsa-phase2" },    // Hashing
  { row: 1, col: 2, phaseId: "dsa-phase3" },    // Recursion & Backtracking
  // Row 2 — fundamentals continue
  { row: 2, col: 0, phaseId: "dsa-phase4" },    // Linked Lists
  { row: 2, col: 2, phaseId: "dsa-phase5" },    // Stacks & Queues
  // Row 3 — tree structures
  { row: 3, col: 0, phaseId: "dsa-phase6" },    // Trees
  { row: 3, col: 2, phaseId: "dsa-phase7" },    // Heaps & Priority Queues
  // Row 4 — advanced data structures
  { row: 4, col: 0, phaseId: "dsa-phase8" },    // Graphs
  { row: 4, col: 1, phaseId: "dsa-phase9" },    // Binary Search
  // Row 5 — algorithmic techniques
  { row: 5, col: 0, phaseId: "dsa-phase10" },   // Dynamic Programming
  { row: 5, col: 2, phaseId: "dsa-phase11" },   // Greedy Algorithms
  // Row 6 — mastery
  { row: 6, col: 0, phaseId: "dsa-phase12" },   // Tries & Advanced Patterns
  { row: 6, col: 2, phaseId: "dsa-phase13" },   // Math & Geometry
  // Row 7 — sorting & bit manipulation
  { row: 7, col: 0, phaseId: "dsa-phase14" },   // Sorting Algorithms
  { row: 7, col: 2, phaseId: "dsa-phase15" },   // Bit Manipulation
];

// Connections: [fromIndex, toIndex] in the layout array
const CONNECTIONS = [
  [0, 1], [0, 2],   // Arrays → Hashing, Recursion
  [1, 3], [2, 4],   // Hashing → LL, Recursion → Stacks
  [3, 5], [4, 6],   // LL → Trees, Stacks → Heaps
  [4, 5],           // Stacks → Trees
  [5, 7], [6, 7],   // Trees → Graphs, Heaps → Graphs
  [5, 8],           // Trees → Binary Search
  [7, 9], [8, 10],  // Graphs → DP, Binary Search → Greedy
  [7, 10],          // Graphs → Greedy
  [9, 11], [10, 11], // DP → Advanced, Greedy → Advanced
  [9, 12], [10, 12], // DP → Math & Geometry, Greedy → Math & Geometry
  [11, 13], [12, 13], // Advanced → Sorting, Math & Geometry → Sorting
  [11, 14], [12, 14], // Advanced → Bit Manipulation, Math & Geometry → Bit Manipulation
];

const DIFFICULTY_COLORS = {
  Easy: { bg: "#dcfce7", fg: "#15803d", darkBg: "#14532d", darkFg: "#86efac" },
  Medium: { bg: "#fef3c7", fg: "#b45309", darkBg: "#78350f", darkFg: "#fcd34d" },
  Hard: { bg: "#fecaca", fg: "#b91c1c", darkBg: "#7f1d1d", darkFg: "#fca5a5" },
};

function getPhaseProgress(phase, progress) {
  let total = 0;
  let done = 0;
  phase.topics.forEach((t) => {
    total++;
    if (progress[t.id] === "done") done++;
    if (t.problems) {
      t.problems.forEach((p) => {
        total++;
        if (progress[p.id] === "done") done++;
      });
    }
  });
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

function RoadmapNode({ phase, progress, isSelected, onClick, isDark }) {
  const { done, total, pct } = getPhaseProgress(phase, progress);
  const isComplete = pct === 100;
  const PhaseIcon = ICON_MAP[phase.icon];

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-[220px] sm:w-[250px] rounded-xl border-2 p-4 sm:p-5 transition-all duration-200 cursor-pointer text-left group",
        isSelected
          ? "border-[color:var(--node-color)] shadow-lg scale-[1.03]"
          : "border-[var(--ct-border)] hover:border-[color:var(--node-color)] hover:shadow-md"
      )}
      style={{
        "--node-color": phase.color,
        backgroundColor: isSelected
          ? (isDark ? phase.color + "15" : phase.color + "08")
          : "var(--ct-bg-surface)",
      }}
    >
      {/* Progress ring */}
      <div className="flex items-start gap-3">
        <div className="relative w-9 h-9 shrink-0">
          <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18" cy="18" r="15.5"
              fill="none"
              stroke={isDark ? "#334155" : "#e2e8f0"}
              strokeWidth="3"
            />
            <circle
              cx="18" cy="18" r="15.5"
              fill="none"
              stroke={isComplete ? "#22c55e" : phase.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${pct * 0.975} 100`}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {isComplete ? (
              <CircleCheckBig className="w-4 h-4 text-[#22c55e]" strokeWidth={2} />
            ) : PhaseIcon ? (
              <PhaseIcon className="w-3.5 h-3.5" style={{ color: phase.color }} strokeWidth={1.5} />
            ) : null}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] sm:text-[14px] font-semibold text-[var(--ct-text-primary)] leading-tight truncate">
            {phase.title}
          </p>
          <p className={cn(
            "text-[11px] font-mono mt-1 transition-colors duration-300",
            isComplete ? "text-[#22c55e] font-semibold" : "text-[var(--ct-text-muted)]"
          )}>
            {done}/{total} completed
          </p>
        </div>
      </div>

      {/* Pct bar */}
      <div className="mt-2.5 rounded-full h-[4px] overflow-hidden" style={{ backgroundColor: isDark ? "#1e293b" : "#e2e8f0" }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: isComplete ? "#22c55e" : phase.color,
          }}
        />
      </div>
    </button>
  );
}

function ExpandedPanel({ phase, progress, onSetStatus, onNavigate, isDark }) {
  return (
    <div className="mt-4 mb-6 mx-auto max-w-[700px] bg-[var(--ct-bg-surface)] rounded-xl border border-[var(--ct-border)] shadow-lg overflow-hidden animate-expand-down">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[var(--ct-border)] flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: phase.color + "15" }}
        >
          {ICON_MAP[phase.icon] && (() => {
            const Icon = ICON_MAP[phase.icon];
            return <Icon className="w-4 h-4" style={{ color: phase.color }} strokeWidth={1.5} />;
          })()}
        </div>
        <h3 className="text-[15px] font-semibold text-[var(--ct-text-primary)]">{phase.title}</h3>
        <button
          onClick={() => onNavigate(phase.id)}
          className="ml-auto text-[12px] font-medium text-[var(--ct-text-secondary)] hover:text-[var(--ct-text-primary)] transition-colors cursor-pointer flex items-center gap-1"
        >
          View full <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      {/* Topics + Problems */}
      <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
        {phase.topics.map((topic) => (
          <div key={topic.id}>
            <p className="text-[12px] font-semibold text-[var(--ct-text-secondary)] mb-2">{topic.title}</p>
            {topic.problems && (
              <div className="space-y-1">
                {topic.problems.map((problem) => {
                  const pStatus = progress[problem.id] || "not_started";
                  const diff = DIFFICULTY_COLORS[problem.difficulty] || DIFFICULTY_COLORS.Medium;
                  const StatusIcon = pStatus === "done" ? CircleCheckBig : pStatus === "in_progress" ? CircleDot : Circle;
                  const statusColor = pStatus === "done" ? "#22c55e" : pStatus === "in_progress" ? "#f59e0b" : (isDark ? "#64748b" : "#94a3b8");

                  return (
                    <div
                      key={problem.id}
                      className="flex items-center gap-2.5 py-2 px-3 rounded-md hover:bg-[var(--ct-bg-hover)] transition-colors duration-150"
                    >
                      <button
                        onClick={() => {
                          const next = pStatus === "not_started" ? "in_progress" : pStatus === "in_progress" ? "done" : "not_started";
                          onSetStatus(problem.id, next);
                        }}
                        className="cursor-pointer shrink-0"
                      >
                        <StatusIcon className="w-4 h-4" style={{ color: statusColor }} strokeWidth={1.5} />
                      </button>
                      <span className={cn(
                        "flex-1 text-[13px] min-w-0 truncate",
                        pStatus === "done"
                          ? "text-[var(--ct-text-muted)] line-through"
                          : "text-[var(--ct-text-primary)]"
                      )}>
                        {problem.title}
                      </span>
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: isDark ? diff.darkBg : diff.bg,
                          color: isDark ? diff.darkFg : diff.fg,
                        }}
                      >
                        {problem.difficulty}
                      </span>
                      {problem.url && (
                        <a
                          href={problem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--ct-text-muted)] hover:text-[var(--ct-text-primary)] transition-colors shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RoadmapView({
  phases,
  progress,
  onSetStatus,
  onNavigate,
  onMenuToggle,
  onSearchOpen,
  streak,
  courseLabel,
}) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [selectedPhaseId, setSelectedPhaseId] = useState(null);
  const containerRef = useRef(null);
  const nodeRefs = useRef({});
  const [lines, setLines] = useState([]);

  // Map phaseId → phase object
  const phaseMap = {};
  phases.forEach((p) => { phaseMap[p.id] = p; });

  // Filter layout to only include phases that exist
  const validLayout = ROADMAP_LAYOUT.filter((n) => phaseMap[n.phaseId]);

  // Calculate connecting lines after render
  const calcLines = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const scrollTop = containerRef.current.scrollTop;
    const scrollLeft = containerRef.current.scrollLeft;
    const newLines = [];

    CONNECTIONS.forEach(([fromIdx, toIdx]) => {
      const fromNode = validLayout[fromIdx];
      const toNode = validLayout[toIdx];
      if (!fromNode || !toNode) return;

      const fromEl = nodeRefs.current[fromNode.phaseId];
      const toEl = nodeRefs.current[toNode.phaseId];
      if (!fromEl || !toEl) return;

      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();

      const x1 = fromRect.left + fromRect.width / 2 - containerRect.left + scrollLeft;
      const y1 = fromRect.bottom - containerRect.top + scrollTop;
      const x2 = toRect.left + toRect.width / 2 - containerRect.left + scrollLeft;
      const y2 = toRect.top - containerRect.top + scrollTop;

      // Check if both nodes are complete
      const fromPhase = phaseMap[fromNode.phaseId];
      const toPhase = phaseMap[toNode.phaseId];
      const fromComplete = fromPhase && getPhaseProgress(fromPhase, progress).pct === 100;
      const toComplete = toPhase && getPhaseProgress(toPhase, progress).pct === 100;

      newLines.push({ x1, y1, x2, y2, complete: fromComplete && toComplete });
    });

    setLines(newLines);
  }, [progress, validLayout, phaseMap]);

  useEffect(() => {
    // Recalc after DOM settles
    const t = setTimeout(calcLines, 100);
    window.addEventListener("resize", calcLines);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", calcLines);
    };
  }, [calcLines]);

  // Recalc when selected changes (expanded panel changes layout)
  useEffect(() => {
    const t = setTimeout(calcLines, 50);
    return () => clearTimeout(t);
  }, [selectedPhaseId, calcLines]);

  // Group layout by row
  const rows = [];
  validLayout.forEach((node) => {
    while (rows.length <= node.row) rows.push([]);
    rows[node.row].push(node);
  });

  // Overall progress
  const allItems = [];
  phases.forEach((p) => {
    p.topics.forEach((t) => {
      allItems.push(t.id);
      if (t.problems) t.problems.forEach((pr) => allItems.push(pr.id));
    });
  });
  const totalCount = allItems.length;
  const doneCount = allItems.filter((id) => progress[id] === "done").length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const selectedPhase = selectedPhaseId ? phaseMap[selectedPhaseId] : null;

  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="shrink-0 bg-[var(--ct-bg-surface)] border-b border-[var(--ct-border)] px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onMenuToggle}
            className="md:hidden p-1.5 -ml-1 rounded-lg hover:bg-[var(--ct-bg-active)] transition-colors duration-150 cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5 text-[var(--ct-text-secondary)]" strokeWidth={1.5} />
          </button>
          <h1 className="text-[16px] sm:text-[20px] font-bold tracking-tight text-[var(--ct-text-primary)] truncate">
            {courseLabel} — Roadmap
          </h1>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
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

          <button
            onClick={onSearchOpen}
            className="p-2 rounded-lg border border-[var(--ct-border)] hover:bg-[var(--ct-bg-active)] transition-all duration-150 cursor-pointer group"
            title="Search (Ctrl+K or /)"
          >
            <Search className="w-4 h-4 text-[var(--ct-text-muted)] group-hover:text-[var(--ct-text-secondary)] transition-colors duration-150" strokeWidth={1.5} />
          </button>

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

      {/* Roadmap content */}
      <div ref={containerRef} className="flex-1 overflow-y-auto overflow-x-auto relative" onScroll={calcLines}>
        {/* SVG layer for connecting lines */}
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{ width: "100%", height: "100%", minHeight: "100%" }}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="line-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? "#475569" : "#94a3b8"} />
              <stop offset="100%" stopColor={isDark ? "#475569" : "#94a3b8"} />
            </linearGradient>
            <linearGradient id="line-grad-done" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>
          {lines.map((line, i) => {
            const midY = (line.y1 + line.y2) / 2;
            return (
              <path
                key={i}
                d={`M ${line.x1} ${line.y1} C ${line.x1} ${midY}, ${line.x2} ${midY}, ${line.x2} ${line.y2}`}
                fill="none"
                stroke={line.complete ? "#22c55e" : (isDark ? "#334155" : "#cbd5e1")}
                strokeWidth="2"
                strokeDasharray={line.complete ? "none" : "6 4"}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>

        <div className="relative z-10" style={{ padding: "60px 24px 80px" }}>
          {rows.map((rowNodes, rowIdx) => {
            // Find if any node in this row is selected
            const selectedInRow = rowNodes.find((n) => n.phaseId === selectedPhaseId);

            return (
              <div key={rowIdx} style={{ marginBottom: 80 }}>
                <div
                  className="flex items-start justify-center flex-wrap"
                  style={{ gap: "40px 80px" }}
                >
                  {rowNodes
                    .sort((a, b) => a.col - b.col)
                    .map((node) => {
                      const phase = phaseMap[node.phaseId];
                      if (!phase) return null;
                      return (
                        <div
                          key={node.phaseId}
                          ref={(el) => (nodeRefs.current[node.phaseId] = el)}
                        >
                          <RoadmapNode
                            phase={phase}
                            progress={progress}
                            isSelected={selectedPhaseId === node.phaseId}
                            isDark={isDark}
                            onClick={() => setSelectedPhaseId(
                              selectedPhaseId === node.phaseId ? null : node.phaseId
                            )}
                          />
                        </div>
                      );
                    })}
                </div>
                {/* Expanded panel below the row */}
                {selectedInRow && phaseMap[selectedInRow.phaseId] && (
                  <ExpandedPanel
                    phase={phaseMap[selectedInRow.phaseId]}
                    progress={progress}
                    onSetStatus={onSetStatus}
                    onNavigate={onNavigate}
                    isDark={isDark}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
