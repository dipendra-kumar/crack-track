import { useState, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import TrackerContent from "@/components/TrackerContent";
import ResourcesView from "@/components/ResourcesView";
import { SYSTEM_DESIGN_PHASES } from "@/data/system-design";
import { DSA_PHASES } from "@/data/dsa";
import { DSA_RESOURCES, SYSTEM_DESIGN_RESOURCES } from "@/data/resources";

const STORAGE_KEY = "crack-track-progress";
const COURSE_KEY = "crack-track-active-course";

const COURSE_DATA = {
  dsa: {
    phases: DSA_PHASES,
    resources: DSA_RESOURCES,
    label: "Data Structures & Algorithms",
    defaultPhase: "dsa-phase1",
  },
  "system-design": {
    phases: SYSTEM_DESIGN_PHASES,
    resources: SYSTEM_DESIGN_RESOURCES,
    label: "System Design",
    defaultPhase: "phase1",
  },
};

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

  const setStatus = useCallback((id, value) => {
    setProgress((prev) => ({ ...prev, [id]: value }));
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

  const data = COURSE_DATA[activeCourse];
  const isResourcesView = activeView === "resources";
  const activePhase = isResourcesView
    ? null
    : data.phases.find((p) => p.id === activeView) || data.phases[0];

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
      />
      {isResourcesView ? (
        <ResourcesView
          resources={data.resources}
          courseLabel={data.label}
          onMenuToggle={() => setSidebarOpen(true)}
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
        />
      )}
    </div>
  );
}
