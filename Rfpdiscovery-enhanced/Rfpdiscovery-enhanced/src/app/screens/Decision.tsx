import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { Check, X, Edit3, ChevronLeft, ChevronRight, Calendar, DollarSign, Building2, FileText, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Award } from "lucide-react";
import { usePipeline } from "../components/Layout";

const pendingRFPs = [
  {
    id: 1,
    title: "Federal Cloud Migration Initiative",
    agency: "Department of Defense",
    deadline: "2026-05-15",
    budget: "$2.5M - $3.2M",
    confidence: 92,
    description: "Comprehensive cloud infrastructure migration for defense systems, including secure data transfer, compliance implementation, and staff training.",
    requirements: [
      "Active Secret clearance for all team members",
      "AWS Solutions Architect certification required",
      "Minimum 5 years cloud migration experience",
      "NIST 800-53 compliance expertise",
      "24/7 support capability during migration",
    ],
    deliverables: [
      "Fully migrated cloud infrastructure",
      "Security compliance documentation",
      "Staff training materials and sessions",
      "90-day post-migration support",
      "Performance monitoring dashboard",
    ],
    tasks: ["Cloud infrastructure setup", "Security compliance", "Data migration & validation", "Staff training", "Performance monitoring"],
    skills: [
      { name: "AWS",                   match: 95 },
      { name: "Security & Compliance", match: 88 },
      { name: "DevOps",                match: 92 },
      { name: "Data Migration",        match: 85 },
    ],
    certifications: ["AWS Solutions Architect", "CISSP", "ISO 27001"],
    risks: [
      { level: "Low",    desc: "Team holds required AWS certifications", type: "success" },
      { level: "Medium", desc: "Tight deadline may require overtime",    type: "warning" },
      { level: "Low",    desc: "All compliance requirements met",         type: "success" },
    ],
    timeline: "6 months",
    eligibilityNotes: "Strong match. Minor resource concern.",
    matchScore: { technical: 95, experience: 90, certifications: 88, resources: 85 },
  },
  {
    id: 2,
    title: "Municipal IoT Infrastructure",
    agency: "City Public Works",
    deadline: "2026-05-10",
    budget: "$800K - $1.1M",
    confidence: 78,
    description: "Design and deploy IoT sensor network for city-wide infrastructure monitoring including traffic, utilities, and environmental systems.",
    requirements: [
      "IoT platform development experience",
      "Smart city project portfolio",
      "Real-time data processing expertise",
      "Mobile app development capability",
      "Local presence preferred",
    ],
    deliverables: [
      "IoT sensor network deployment",
      "Central monitoring platform",
      "Mobile applications for city staff",
      "Data analytics dashboard",
      "12-month warranty and support",
    ],
    tasks: ["IoT sensor deployment", "Monitoring platform", "Mobile apps", "Analytics dashboard", "12-month support"],
    skills: [
      { name: "IoT Development",     match: 82 },
      { name: "Real-time Processing",match: 75 },
      { name: "Mobile Development",  match: 68 },
      { name: "Data Analytics",      match: 80 },
    ],
    certifications: ["IoT Security Certification", "PMP"],
    risks: [
      { level: "Medium", desc: "Limited IoT deployment portfolio",  type: "warning" },
      { level: "Low",    desc: "Strong data analytics capability",   type: "success" },
      { level: "Medium", desc: "Mobile team at capacity through May",type: "warning" },
    ],
    timeline: "8 months",
    eligibilityNotes: "Viable but requires resource planning.",
    matchScore: { technical: 82, experience: 75, certifications: 70, resources: 85 },
  },
];

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full" style={{ backgroundColor: color }} />
    </div>
  );
}

export function Decision() {
  const navigate = useNavigate();
  const { markComplete } = usePipeline();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [decisions, setDecisions]       = useState<Record<number, string>>({});
  const [feedback, setFeedback]         = useState<Record<number, string>>({});
  const [notes, setNotes]               = useState<Record<number, string>>({});
  const [allDecided, setAllDecided]     = useState(false);

  const currentRFP = pendingRFPs[currentIndex];

  const handleDecision = (decision: "approve" | "reject") => {
    const newDecisions = { ...decisions, [currentRFP.id]: decision };
    setDecisions(newDecisions);

    const allDone = pendingRFPs.every(r => newDecisions[r.id]);
    if (allDone) {
      setAllDecided(true);
      markComplete("decision");
    } else if (currentIndex < pendingRFPs.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl tracking-tight font-bold mb-1">HIL Review Queue</h2>
            <p className="text-muted-foreground text-sm">
              {allDecided ? "All decisions recorded." : `Reviewing RFP ${currentIndex + 1} of ${pendingRFPs.length} — complete all to proceed`}
            </p>
          </div>
          {allDecided && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" /> All Decisions Recorded
            </div>
          )}
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentIndex(i => Math.max(0, i - 1))} disabled={currentIndex === 0} className="p-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-30">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrentIndex(i => Math.min(pendingRFPs.length - 1, i + 1))} disabled={currentIndex === pendingRFPs.length - 1} className="p-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-30">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress bars */}
        <div className="flex gap-2">
          {pendingRFPs.map((rfp, index) => (
            <div key={rfp.id} className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${index === currentIndex ? "bg-purple-600" : decisions[rfp.id] === "approve" ? "bg-green-500" : decisions[rfp.id] === "reject" ? "bg-red-500" : "bg-border"}`}
              onClick={() => setCurrentIndex(index)} />
          ))}
        </div>

        {/* Decision badges */}
        <div className="flex gap-3 mt-3">
          {pendingRFPs.map((rfp, i) => (
            <button key={rfp.id} onClick={() => setCurrentIndex(i)} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${i === currentIndex ? "ring-2 ring-purple-400" : ""} ${decisions[rfp.id] === "approve" ? "bg-green-100 text-green-700" : decisions[rfp.id] === "reject" ? "bg-red-100 text-red-700" : "bg-muted text-muted-foreground"}`}>
              {rfp.title.split(" ").slice(0, 2).join(" ")} {decisions[rfp.id] === "approve" ? "✓" : decisions[rfp.id] === "reject" ? "✗" : "·"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* RFP Full Detail Card — FULL DETAILS FIRST */}
      <motion.div key={currentRFP.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-card border border-border rounded-xl overflow-hidden mb-6">
        {/* Hero */}
        <div className="p-7 text-white" style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)" }}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-3">{currentRFP.title}</h3>
              <div className="flex items-center gap-5 text-white/80 text-sm flex-wrap">
                <div className="flex items-center gap-1.5"><Building2 className="w-4 h-4" /> {currentRFP.agency}</div>
                <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Due {currentRFP.deadline}</div>
                <div className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" /> {currentRFP.budget}</div>
                <div className="flex items-center gap-1.5"><FileText className="w-4 h-4" /> Timeline: {currentRFP.timeline}</div>
              </div>
            </div>
            <div className="text-right ml-6">
              <div className="text-5xl font-bold">{currentRFP.confidence}%</div>
              <div className="text-white/70 text-sm">Confidence Score</div>
              <div className="mt-2 text-xs font-semibold px-3 py-1 rounded-full bg-white/20">{currentRFP.eligibilityNotes}</div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h4 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Description</h4>
            <p className="text-sm leading-relaxed">{currentRFP.description}</p>
          </div>

          {/* Tasks & Skills side by side */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2 text-sm"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Tasks</h4>
              <ul className="space-y-1.5">
                {currentRFP.tasks.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm p-2 bg-muted/40 rounded-lg">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Skills Match</h4>
              <div className="space-y-3">
                {currentRFP.skills.map((sk, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{sk.name}</span>
                      <span className="font-bold">{sk.match}%</span>
                    </div>
                    <ProgressBar value={sk.match} color={sk.match >= 70 ? "#16A34A" : sk.match >= 50 ? "#E4902E" : "#DC2626"} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Requirements & Deliverables */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-sm">Requirements</h4>
              <ul className="space-y-1.5">
                {currentRFP.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0" /> {req}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Deliverables</h4>
              <ul className="space-y-1.5">
                {currentRFP.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-1.5 shrink-0" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-sm"><Award className="w-4 h-4" style={{ color: "#5929d0" }} /> Certifications Required</h4>
            <div className="flex gap-2 flex-wrap">
              {currentRFP.certifications.map((cert, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border" style={{ background: "#ede8fb", color: "#5929d0", borderColor: "#c4b5fd" }}>
                  🪪 {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Risk */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-sm"><AlertTriangle className="w-4 h-4 text-amber-600" /> Risk Summary</h4>
            <div className="space-y-2">
              {currentRFP.risks.map((r, i) => (
                <div key={i} className={`p-3 rounded-lg border-l-4 flex items-center gap-3 text-sm ${r.type === "success" ? "bg-green-50 border-green-500" : r.type === "warning" ? "bg-amber-50 border-amber-500" : "bg-red-50 border-red-500"}`}>
                  {r.type === "success" ? <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /> : <AlertTriangle className={`w-4 h-4 shrink-0 ${r.type === "warning" ? "text-amber-600" : "text-red-600"}`} />}
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded mr-1 ${r.type === "success" ? "bg-green-200 text-green-800" : r.type === "warning" ? "bg-amber-200 text-amber-800" : "bg-red-200 text-red-800"}`}>{r.level}</span>
                  {r.desc}
                </div>
              ))}
            </div>
          </div>

          {/* Match scores */}
          <div>
            <h4 className="font-semibold mb-3 text-sm">Match Score Analysis</h4>
            <div className="grid grid-cols-4 gap-4">
              {Object.entries(currentRFP.matchScore).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="relative w-14 h-14 mx-auto mb-2">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="28" cy="28" r="24" stroke="#e5e7eb" strokeWidth="6" fill="none" />
                      <circle cx="28" cy="28" r="24" stroke={value >= 80 ? "#16A34A" : value >= 60 ? "#E4902E" : "#DC2626"} strokeWidth="6" fill="none" strokeDasharray={`${value * 1.508} 150.8`} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">{value}</span>
                  </div>
                  <div className="text-xs font-medium capitalize">{key}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h4 className="font-semibold mb-2 text-sm">Reviewer Notes</h4>
            <textarea
              value={notes[currentRFP.id] || ""}
              onChange={e => setNotes(n => ({ ...n, [currentRFP.id]: e.target.value }))}
              placeholder="Add notes, concerns, or supporting evidence for this decision…"
              className="w-full px-3 py-2 text-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring resize-y min-h-[80px]"
            />
          </div>

          {/* Feedback loop */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border">
            <h4 className="font-semibold mb-3 text-sm">AI Decision Feedback — Was the AI recommendation correct?</h4>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm">AI suggested: <strong>{currentRFP.confidence >= 70 ? "Approve" : "Review"}</strong></span>
              <button onClick={() => setFeedback(f => ({ ...f, [currentRFP.id]: "correct" }))} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${feedback[currentRFP.id] === "correct" ? "bg-green-600 text-white border-green-600" : "border-border hover:bg-muted"}`}>
                ✓ Correct
              </button>
              <button onClick={() => setFeedback(f => ({ ...f, [currentRFP.id]: "incorrect" }))} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${feedback[currentRFP.id] === "incorrect" ? "bg-red-600 text-white border-red-600" : "border-border hover:bg-muted"}`}>
                ✗ Incorrect
              </button>
              {feedback[currentRFP.id] === "incorrect" && (
                <select className="text-xs border border-border rounded-lg px-2 py-1.5">
                  <option>Tag error type…</option>
                  <option>Missing skills</option>
                  <option>Wrong classification</option>
                  <option>Low confidence</option>
                  <option>Other</option>
                </select>
              )}
            </div>
          </div>

          {/* Decision actions — AT BOTTOM */}
          <div className="border-t border-border pt-5">
            <h4 className="font-semibold mb-4">Your Decision</h4>
            {decisions[currentRFP.id] ? (
              <div className={`flex items-center gap-3 p-4 rounded-xl font-semibold ${decisions[currentRFP.id] === "approve" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {decisions[currentRFP.id] === "approve" ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                Decision recorded: {decisions[currentRFP.id] === "approve" ? "Approved" : "Rejected"}
              </div>
            ) : (
              <div className="flex gap-4">
                <button onClick={() => handleDecision("reject")} className="flex-1 px-5 py-3.5 bg-red-50 text-red-700 border-2 border-red-200 rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 font-semibold">
                  <X className="w-5 h-5" /> Reject Opportunity
                </button>
                <button className="px-5 py-3.5 bg-muted border-2 border-border rounded-xl hover:bg-muted/80 transition-colors flex items-center justify-center gap-2 font-semibold">
                  <Edit3 className="w-5 h-5" /> Edit Assessment
                </button>
                <button onClick={() => handleDecision("approve")} className="flex-1 px-5 py-3.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2 font-semibold">
                  <Check className="w-5 h-5" /> Approve & Pursue
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate("/analysis")} className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Analysis
        </button>
        <button
          onClick={() => navigate("/completion")}
          disabled={!allDecided}
          className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg transition-colors text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: "#5929d0" }}
          title={!allDecided ? "Complete all decisions to proceed" : ""}
        >
          View Results <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
