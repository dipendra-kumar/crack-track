import { useState, useEffect, useCallback, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import TrackerContent from "@/components/TrackerContent";
import ResourcesView from "@/components/ResourcesView";
import RoadmapView from "@/components/RoadmapView";
import SearchModal from "@/components/SearchModal";
import { SYSTEM_DESIGN_PHASES } from "@/data/system-design";
import { DSA_PHASES } from "@/data/dsa";
import { BLIND75_PHASES } from "@/data/blind75";
import { STRIVERS_PHASES } from "@/data/strivers";
import { NEETCODE150_PHASES } from "@/data/neetcode150";
import { DSA_RESOURCES, SYSTEM_DESIGN_RESOURCES } from "@/data/resources";
import { getStreak, recordActivity } from "@/lib/streak";
import { fireMilestoneConfetti, firePhaseConfetti } from "@/lib/confetti";

const STORAGE_KEY = "crack-track-progress";
const COURSE_KEY = "crack-track-active-course";

const COURSE_DATA = {
  dsa: {
    phases: DSA_PHASES,
    resources: DSA_RESOURCES,
    label: "Data Structures & Algorithms",
    defaultPhase: "dsa-phase1",
    practiceSets: [
      { id: "blind75", label: "Blind 75", phases: BLIND75_PHASES },
      { id: "neetcode150", label: "NeetCode 150", phases: NEETCODE150_PHASES },
      { id: "strivers", label: "Striver's DSA Sheet", phases: STRIVERS_PHASES },
    ],
  },
  "system-design": {
    phases: SYSTEM_DESIGN_PHASES,
    resources: SYSTEM_DESIGN_RESOURCES,
    label: "System Design",
    defaultPhase: "phase1",
  },
};

function getAllItems(phases) {
  const items = [];
  phases.forEach((p) => {
    p.topics.forEach((t) => {
      items.push(t.id);
      if (t.problems) t.problems.forEach((pr) => items.push(pr.id));
    });
  });
  return items;
}

function getPhaseItems(phase) {
  const items = [];
  phase.topics.forEach((t) => {
    items.push(t.id);
    if (t.problems) t.problems.forEach((p) => items.push(p.id));
  });
  return items;
}

const MILESTONE_THRESHOLDS = [25, 50, 75, 100];

export default function App() {
  const [activeCourse, setActiveCourse] = useState(() => {
    try {
      return localStorage.getItem(COURSE_KEY) || "dsa";
    } catch {
      return "dsa";
    }
  });

  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const [activeView, setActiveView] = useState(() => {
    const data = COURSE_DATA[activeCourse || "dsa"];
    return data?.defaultPhase || data?.phases[0]?.id || null;
  });

  const [activeTopicId, setActiveTopicId] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [streak, setStreak] = useState(() => getStreak());

  const prevPctRef = useRef(null);
  const prevPhasePctRef = useRef({});

  useEffect(() => {
    setLoaded(true);
  }, []);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(COURSE_KEY, activeCourse);
    } catch {}
  }, [activeCourse]);

  // Confetti on milestone crossings
  const data = COURSE_DATA[activeCourse];
  const allItems = getAllItems(data.phases);
  const totalCount = allItems.length;
  const doneCount = allItems.filter((id) => progress[id] === "done").length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  useEffect(() => {
    if (prevPctRef.current === null) {
      prevPctRef.current = pct;
      return;
    }
    const prev = prevPctRef.current;
    prevPctRef.current = pct;

    // Check if we crossed a milestone threshold
    for (const threshold of MILESTONE_THRESHOLDS) {
      if (prev < threshold && pct >= threshold) {
        fireMilestoneConfetti();
        break;
      }
    }
  }, [pct]);

  // Confetti on phase completion
  useEffect(() => {
    data.phases.forEach((phase) => {
      const items = getPhaseItems(phase);
      const done = items.filter((id) => progress[id] === "done").length;
      const phasePct = items.length ? Math.round((done / items.length) * 100) : 0;
      const prevPhasePct = prevPhasePctRef.current[phase.id];

      if (prevPhasePct !== undefined && prevPhasePct < 100 && phasePct === 100) {
        firePhaseConfetti();
      }
      prevPhasePctRef.current[phase.id] = phasePct;
    });
  }, [progress, data.phases]);

  const setStatus = useCallback((id, value) => {
    setProgress((prev) => ({ ...prev, [id]: value }));
    if (value === "done") {
      const newCount = recordActivity();
      setStreak({ count: newCount, activeToday: true });
    }
  }, []);

  const handleCourseChange = (courseId) => {
    setActiveCourse(courseId);
    const data = COURSE_DATA[courseId];
    setActiveView(data?.defaultPhase || data?.phases[0]?.id || null);
    setActiveTopicId(null);
  };

  const resetAll = () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      setProgress({});
    }
  };

  const handleSearchNavigate = (phaseId, topicId) => {
    if (phaseId === "__open_search__") {
      setSearchOpen(true);
      return;
    }
    setActiveView(phaseId);
    setActiveTopicId(topicId || null);
    setSidebarOpen(false);
  };

  const isResourcesView = activeView === "resources";
  const isRoadmapView = activeView === "roadmap";

  // Search main phases first, then practice set phases
  const findPhase = (viewId) => {
    const mainPhase = data.phases.find((p) => p.id === viewId);
    if (mainPhase) return mainPhase;
    if (data.practiceSets) {
      for (const set of data.practiceSets) {
        const found = set.phases.find((p) => p.id === viewId);
        if (found) return found;
      }
    }
    return null;
  };

  const activePhase = (isResourcesView || isRoadmapView)
    ? null
    : findPhase(activeView) || data.phases[0];

  // Collect all phases including practice sets for progress calculation
  const allPhasesIncludingSets = [
    ...data.phases,
    ...(data.practiceSets || []).flatMap((s) => s.phases),
  ];

  if (!loaded) {
    return (
      <div className="h-screen flex items-center justify-center text-[var(--ct-text-muted)]" style={{ background: "var(--ct-bg-page)" }}>
        Loading tracker...
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        activeCourse={activeCourse}
        onCourseChange={handleCourseChange}
        phases={data.phases}
        activeView={activeView}
        onViewSelect={(id) => {
          setActiveView(id);
          setActiveTopicId(null);
          setSidebarOpen(false);
        }}
        progress={progress}
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
        practiceSets={data.practiceSets || []}
      />
      {isResourcesView ? (
        <ResourcesView
          resources={data.resources}
          courseLabel={data.label}
          onMenuToggle={() => setSidebarOpen(true)}
        />
      ) : isRoadmapView ? (
        <RoadmapView
          phases={data.phases}
          progress={progress}
          onSetStatus={setStatus}
          onNavigate={(phaseId, topicId) => {
            setActiveView(phaseId);
            setActiveTopicId(topicId || null);
          }}
          onMenuToggle={() => setSidebarOpen(true)}
          onSearchOpen={() => setSearchOpen(true)}
          streak={streak}
          courseLabel={data.label}
        />
      ) : (
        <TrackerContent
          phase={activePhase}
          allPhases={data.phases}
          progress={progress}
          onSetStatus={setStatus}
          activeTopicId={activeTopicId}
          onTopicSelect={setActiveTopicId}
          onResetAll={resetAll}
          courseLabel={data.label}
          onMenuToggle={() => setSidebarOpen(true)}
          onSearchOpen={() => setSearchOpen(true)}
          streak={streak}
          courseId={activeCourse}
        />
      )}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        allPhases={data.phases}
        progress={progress}
        onNavigate={handleSearchNavigate}
      />
    </div>
  );
}
