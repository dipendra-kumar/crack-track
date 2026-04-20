import { useState, useEffect } from "react";
import { X, Trophy, Flame, Target, PartyPopper } from "lucide-react";

const MILESTONES = [
  { pct: 25, icon: Target, message: "Quarter way there! You're building momentum.", color: "#3b82f6" },
  { pct: 50, icon: Flame, message: "Halfway done! Keep the streak alive.", color: "#f59e0b" },
  { pct: 75, icon: Trophy, message: "75% complete! The finish line is in sight.", color: "#8b5cf6" },
  { pct: 100, icon: PartyPopper, message: "You did it! Every single item completed!", color: "#22c55e" },
];

const DISMISSED_KEY = "crack-track-dismissed-milestones";

export default function MilestoneBanner({ pct, courseId }) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      const raw = localStorage.getItem(DISMISSED_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const milestone = MILESTONES.filter((m) => pct >= m.pct)
    .pop();

  const key = milestone ? `${courseId}-${milestone.pct}` : null;
  const show = milestone && !dismissed[key];

  const handleDismiss = () => {
    const next = { ...dismissed, [key]: true };
    setDismissed(next);
    try {
      localStorage.setItem(DISMISSED_KEY, JSON.stringify(next));
    } catch {}
  };

  if (!show) return null;

  const Icon = milestone.icon;

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-lg border mb-5 animate-fade-in"
      style={{
        backgroundColor: milestone.color + "10",
        borderColor: milestone.color + "30",
      }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: milestone.color + "20" }}
      >
        <Icon className="w-4 h-4" style={{ color: milestone.color }} strokeWidth={1.5} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-[var(--ct-text-primary)]">
          {milestone.pct}% Milestone!
        </p>
        <p className="text-[12px] text-[var(--ct-text-secondary)] mt-0.5">
          {milestone.message}
        </p>
      </div>
      <button
        onClick={handleDismiss}
        className="p-1 rounded-md hover:bg-[var(--ct-bg-active)] transition-colors cursor-pointer shrink-0"
      >
        <X className="w-3.5 h-3.5 text-[var(--ct-text-muted)]" strokeWidth={1.5} />
      </button>
    </div>
  );
}
