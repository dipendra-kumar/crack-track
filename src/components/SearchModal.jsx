import { useState, useEffect, useRef, useMemo } from "react";
import { Search, X, ExternalLink, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SearchModal({ open, onClose, allPhases, progress, onNavigate }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Keyboard shortcut to open
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) onClose();
        else onNavigate("__open_search__");
      }
      if (e.key === "/" && !open && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        onNavigate("__open_search__");
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose, onNavigate]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const matches = [];

    allPhases.forEach((phase) => {
      // Match phase title
      if (phase.title.toLowerCase().includes(q)) {
        matches.push({
          type: "phase",
          phaseId: phase.id,
          title: phase.title,
          subtitle: null,
        });
      }

      phase.topics.forEach((topic) => {
        // Match topic title
        if (topic.title.toLowerCase().includes(q)) {
          matches.push({
            type: "topic",
            phaseId: phase.id,
            topicId: topic.id,
            title: topic.title,
            subtitle: phase.title,
            status: progress[topic.id] || "not_started",
          });
        }

        // Match problems
        if (topic.problems) {
          topic.problems.forEach((problem) => {
            if (problem.title.toLowerCase().includes(q)) {
              matches.push({
                type: "problem",
                phaseId: phase.id,
                topicId: topic.id,
                title: problem.title,
                subtitle: topic.title,
                difficulty: problem.difficulty,
                url: problem.url,
                status: progress[problem.id] || "not_started",
              });
            }
          });
        }
      });
    });

    return matches.slice(0, 20);
  }, [query, allPhases, progress]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      handleSelect(results[selectedIndex]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  const handleSelect = (result) => {
    onClose();
    onNavigate(result.phaseId, result.topicId);
  };

  if (!open) return null;

  const statusDot = (status) => {
    const colors = { done: "#22c55e", in_progress: "#f59e0b", not_started: "#94a3b8" };
    return (
      <div
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: colors[status] || colors.not_started }}
      />
    );
  };

  const diffBadge = (diff) => {
    const colors = { Easy: "#15803d", Medium: "#b45309", Hard: "#b91c1c" };
    return (
      <span className="text-[9px] font-semibold uppercase" style={{ color: colors[diff] }}>
        {diff}
      </span>
    );
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[100] animate-fade-in" onClick={onClose} />
      <div className="fixed inset-x-4 top-[15%] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-[520px] z-[101] animate-scale-in">
        <div className="bg-[var(--ct-bg-surface)] rounded-xl border border-[var(--ct-border)] overflow-hidden" style={{ boxShadow: "var(--ct-shadow)" }}>
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--ct-border)]">
            <Search className="w-4 h-4 text-[var(--ct-text-muted)] shrink-0" strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search topics, problems..."
              className="flex-1 bg-transparent text-[14px] text-[var(--ct-text-primary)] placeholder:text-[var(--ct-text-muted)] outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-[var(--ct-text-muted)] bg-[var(--ct-bg-badge)] rounded border border-[var(--ct-border)]">
              ESC
            </kbd>
          </div>

          {/* Results */}
          <div className="max-h-[360px] overflow-y-auto">
            {query.trim() && results.length === 0 && (
              <div className="px-4 py-8 text-center text-[13px] text-[var(--ct-text-muted)]">
                No results for "{query}"
              </div>
            )}

            {!query.trim() && (
              <div className="px-4 py-6 text-center text-[13px] text-[var(--ct-text-muted)]">
                Type to search across all topics and problems
              </div>
            )}

            {results.map((result, idx) => (
              <button
                key={`${result.type}-${result.title}-${idx}`}
                onClick={() => handleSelect(result)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-100 cursor-pointer",
                  idx === selectedIndex ? "bg-[var(--ct-bg-active)]" : "hover:bg-[var(--ct-bg-hover)]"
                )}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                {result.status && statusDot(result.status)}
                <div className="flex-1 min-w-0">
                  <span className={cn(
                    "text-[13px] font-medium block truncate",
                    result.status === "done" ? "text-[var(--ct-text-muted)] line-through" : "text-[var(--ct-text-primary)]"
                  )}>
                    {result.title}
                  </span>
                  {result.subtitle && (
                    <span className="text-[11px] text-[var(--ct-text-muted)] block truncate mt-0.5">
                      {result.subtitle}
                    </span>
                  )}
                </div>
                {result.difficulty && diffBadge(result.difficulty)}
                {result.url && (
                  <ExternalLink size={11} className="text-[var(--ct-text-faint)] shrink-0" strokeWidth={1.5} />
                )}
                <ArrowRight size={12} className="text-[var(--ct-text-faint)] shrink-0" strokeWidth={1.5} />
              </button>
            ))}
          </div>

          {/* Footer hint */}
          <div className="px-4 py-2.5 border-t border-[var(--ct-border)] flex items-center gap-4 text-[10px] text-[var(--ct-text-muted)]">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 bg-[var(--ct-bg-badge)] rounded text-[9px] font-mono border border-[var(--ct-border)]">&uarr;&darr;</kbd>
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 bg-[var(--ct-bg-badge)] rounded text-[9px] font-mono border border-[var(--ct-border)]">&crarr;</kbd>
              select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 bg-[var(--ct-bg-badge)] rounded text-[9px] font-mono border border-[var(--ct-border)]">/</kbd>
              open
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
