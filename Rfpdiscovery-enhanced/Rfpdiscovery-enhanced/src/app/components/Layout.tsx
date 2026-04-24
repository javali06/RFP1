import { Outlet, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { createContext, useContext, useState } from "react";
import { Search } from "lucide-react";

type PipelineState = {
  completedStages: string[];
  markComplete: (stage: string) => void;
  canAccess: (stage: string) => boolean;
};

export const PipelineCtx = createContext<PipelineState>({
  completedStages: [],
  markComplete: () => {},
  canAccess: () => false,
});

export const usePipeline = () => useContext(PipelineCtx);

const STAGE_ORDER = ["discovery", "analysis", "decision", "completion"];

const stages = [
  { id: "discovery", name: "Discovery", path: "/discovery", group: "Discovery", color: "#5929d0" },
  { id: "analysis",  name: "Analysis",  path: "/analysis",  group: "Analysis",  color: "#8b5cf6" },
  { id: "decision",  name: "Decision",  path: "/decision",  group: "Decision",  color: "#16A34A" },
  { id: "completion",name: "Feedback",  path: "/completion",group: "Feedback",  color: "#E4902E" },
];

const STAGE_GROUPS = [
  { label: "Discovery", color: "#5929d0" },
  { label: "Analysis",  color: "#8b5cf6" },
  { label: "Decision",  color: "#16A34A" },
  { label: "Feedback",  color: "#E4902E" },
];

export function Layout() {
  const location = useLocation();
  const navigate  = useNavigate();
  const [completedStages, setCompleted] = useState<string[]>([]);

  const markComplete = (stage: string) =>
    setCompleted(prev => prev.includes(stage) ? prev : [...prev, stage]);

  const canAccess = (stage: string) => {
    const idx = STAGE_ORDER.indexOf(stage);
    if (idx === 0) return true;
    return completedStages.includes(STAGE_ORDER[idx - 1]);
  };

  const getCurrentStage = () => {
    if (location.pathname === "/") return 0;
    const found = stages.findIndex(s => location.pathname.startsWith(s.path));
    return found >= 0 ? found + 1 : 0;
  };

  const currentStage = getCurrentStage();
  const isOverview = location.pathname === "/" || location.pathname === "/post-completion";

  return (
    <PipelineCtx.Provider value={{ completedStages, markComplete, canAccess }}>
      <div className="min-h-screen bg-background">
        {!isOverview && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-b border-border bg-card sticky top-0 z-50"
          >
            <div className="max-w-7xl mx-auto px-6 pt-4 pb-6">
              {/* Top row */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => navigate("/")}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ← Overview
                  </button>
                  <div>
                    <h1 className="text-2xl tracking-tight font-semibold">RFP Discovery Pipeline</h1>
                    <p className="text-muted-foreground text-xs">
                      Stage {currentStage} of {stages.length} · {completedStages.length} completed
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search RFPs, skills, certifications…"
                    className="pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-background w-72 focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Group labels */}
              <div className="flex mb-2">
                {STAGE_GROUPS.map(g => (
                  <div
                    key={g.label}
                    className="flex-1 text-center pb-1 border-b-2 text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: g.color, borderColor: g.color }}
                  >
                    {g.label}
                  </div>
                ))}
              </div>

              {/* Stage tracker */}
              <div className="relative flex items-center justify-between mt-3">
                {stages.map((stage, index) => {
                  const isActive    = currentStage === index + 1;
                  const isCompleted = completedStages.includes(stage.id);
                  const isLocked    = !canAccess(stage.id);

                  return (
                    <div key={stage.id} className="flex items-center flex-1 last:flex-none">
                      <div className="flex flex-col items-center relative">
                        <motion.div
                          initial={false}
                          animate={{
                            scale: isActive ? 1.1 : 1,
                            backgroundColor: isCompleted
                              ? "#16A34A"
                              : isActive
                              ? "#5929d0"
                              : "#e5e5e5",
                          }}
                          onClick={() => { if (!isLocked) navigate(stage.path); }}
                          className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10 ${isLocked ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`}
                          style={{ boxShadow: isActive ? "0 0 0 4px rgba(89,41,208,0.18)" : "none" }}
                          transition={{ duration: 0.3 }}
                          title={isLocked ? "Complete previous stage first" : stage.name}
                        >
                          <span className={`text-sm font-semibold ${isCompleted || isActive ? "text-white" : "text-muted-foreground"}`}>
                            {isCompleted ? "✓" : index + 1}
                          </span>
                        </motion.div>
                        <span
                          className="mt-2 text-[10px] font-semibold absolute top-12 whitespace-nowrap"
                          style={{ color: isActive ? "#5929d0" : isCompleted ? "#16A34A" : "#94a3b8" }}
                        >
                          {stage.name}
                        </span>
                      </div>
                      {index < stages.length - 1 && (
                        <div className="flex-1 h-0.5 bg-border mx-3 relative">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: completedStages.includes(stage.id) ? 1 : 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="absolute inset-0 origin-left"
                            style={{ backgroundColor: "#16A34A" }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
        <main className="min-h-[calc(100vh-200px)]">
          <Outlet />
        </main>
      </div>
    </PipelineCtx.Provider>
  );
}
