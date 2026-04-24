import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowRight, ArrowLeft, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, Award, Search } from "lucide-react";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import { usePipeline } from "../components/Layout";

const mockAnalysisData = [
  {
    id: 1,
    rfpTitle: "Federal Cloud Migration Initiative",
    confidence: 92,
    tasks: [
      "Cloud infrastructure setup and migration",
      "Security compliance implementation",
      "Data migration and validation",
      "Staff training and documentation",
      "Performance monitoring setup",
    ],
    skills: [
      { name: "AWS",                  level: "Expert",   match: 95, effort: "High",   priority: "Critical" },
      { name: "Security & Compliance",level: "Advanced", match: 88, effort: "High",   priority: "High"     },
      { name: "DevOps",               level: "Expert",   match: 92, effort: "Medium", priority: "High"     },
      { name: "Data Migration",       level: "Advanced", match: 85, effort: "Medium", priority: "Medium"   },
    ],
    certifications: ["AWS Solutions Architect", "CISSP", "ISO 27001"],
    risks: [
      { level: "Low",    description: "Team has required AWS certifications",  type: "success" },
      { level: "Medium", description: "Tight deadline may require overtime",   type: "warning" },
      { level: "Low",    description: "All compliance requirements met",        type: "success" },
    ],
    eligibility: "Eligible",
    eligibilityNotes: "Strong match across technical skills. Minor resource concern.",
  },
  {
    id: 2,
    rfpTitle: "State Healthcare Data Platform",
    confidence: 45,
    tasks: [
      "HIPAA-compliant database design",
      "Patient data integration",
      "Healthcare analytics implementation",
      "Mobile application development",
    ],
    skills: [
      { name: "HIPAA Compliance", level: "Required",  match: 30, effort: "High",   priority: "Critical" },
      { name: "Healthcare IT",    level: "Required",  match: 40, effort: "High",   priority: "Critical" },
      { name: "Database Design",  level: "Advanced",  match: 75, effort: "Medium", priority: "High"     },
      { name: "Mobile Dev",       level: "Advanced",  match: 65, effort: "Medium", priority: "Medium"   },
    ],
    certifications: ["HIPAA Certification", "Healthcare IT Certification"],
    risks: [
      { level: "High",   description: "Missing HIPAA certification",        type: "danger"  },
      { level: "High",   description: "Limited healthcare IT experience",   type: "danger"  },
      { level: "Medium", description: "No prior healthcare projects",       type: "warning" },
    ],
    eligibility: "At Risk",
    eligibilityNotes: "Critical skill gaps. Certification required before bidding.",
  },
  {
    id: 3,
    rfpTitle: "Municipal IoT Infrastructure",
    confidence: 78,
    tasks: [
      "IoT sensor network deployment",
      "Central monitoring platform",
      "Mobile app development",
      "Data analytics dashboard",
      "12-month warranty and support",
    ],
    skills: [
      { name: "IoT Development",    level: "Advanced",     match: 82, effort: "High",   priority: "Critical" },
      { name: "Real-time Processing",level: "Advanced",    match: 75, effort: "High",   priority: "High"     },
      { name: "Mobile Development", level: "Intermediate", match: 68, effort: "Medium", priority: "Medium"   },
      { name: "Data Analytics",     level: "Advanced",     match: 80, effort: "Low",    priority: "Medium"   },
    ],
    certifications: ["IoT Security Certification", "PMP"],
    risks: [
      { level: "Medium", description: "Limited IoT deployment portfolio",        type: "warning" },
      { level: "Low",    description: "Strong data analytics capability",         type: "success" },
      { level: "Medium", description: "Mobile team at capacity through May",      type: "warning" },
    ],
    eligibility: "Conditional",
    eligibilityNotes: "Viable but requires resource planning. Local presence preferred.",
  },
];

const CERT_REGISTRY = [
  { name: "AWS Solutions Architect", freq: 45, known: true },
  { name: "CISSP",                   freq: 38, known: true },
  { name: "PMP",                     freq: 32, known: true },
  { name: "HIPAA Certification",     freq: 18, known: true },
  { name: "ISO 27001",               freq: 24, known: true },
  { name: "NIST-RMF Practitioner",   freq: 12, known: false },
  { name: "FedRAMP Expert",          freq: 9,  known: false },
  { name: "Healthcare IT Cert",      freq: 8,  known: false },
];

const RULE_ENGINE_LOG = [
  { filter: "Budget > $500K",               input: 247, passed: 198, failed: 49,  time: "0.12s" },
  { filter: "Keywords: cloud/security/IoT", input: 198, passed: 156, failed: 42,  time: "0.08s" },
  { filter: "Deadline > 21 days",           input: 156, passed: 134, failed: 22,  time: "0.04s" },
  { filter: "Agency whitelist match",        input: 134, passed: 112, failed: 22, time: "0.03s" },
  { filter: "Duplicate detection",           input: 112, passed: 108, failed: 4,  time: "0.15s" },
];

const chartData = [
  { name: "Technical",  value: 92, color: "#16A34A" },
  { name: "Experience", value: 88, color: "#5929d0" },
  { name: "Resources",  value: 85, color: "#8b5cf6" },
  { name: "Timeline",   value: 78, color: "#E4902E" },
];

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 bg-muted rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full" style={{ backgroundColor: color }} />
    </div>
  );
}

export function Analysis() {
  const navigate = useNavigate();
  const { markComplete } = usePipeline();

  const [expandedRFP, setExpandedRFP] = useState<number | null>(mockAnalysisData[0].id);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisRun, setAnalysisRun] = useState(false);
  const [ruleExpanded, setRuleExpanded] = useState<number | null>(null);
  const [certSearch, setCertSearch] = useState("");
  const [flagged, setFlagged] = useState<string[]>([]);
  const [editingSkill, setEditingSkill] = useState<{ rfpId: number; skillIdx: number } | null>(null);
  const [rfpData, setRfpData] = useState(mockAnalysisData);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => { setIsAnalyzing(false); setAnalysisRun(true); markComplete("analysis"); }, 2200);
  };

  const filteredCerts = CERT_REGISTRY.filter(c => c.name.toLowerCase().includes(certSearch.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl tracking-tight font-bold mb-1">Analysis</h2>
          <p className="text-muted-foreground text-sm">AI-powered task extraction, skill mapping, certifications, and risk assessment</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleRunAnalysis} disabled={isAnalyzing || analysisRun} className="px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm disabled:opacity-50">
            {isAnalyzing ? "⏳ Analyzing…" : analysisRun ? "✅ Analysis Complete" : "▶ Run Analysis"}
          </button>
          {analysisRun && (
            <button onClick={() => navigate("/decision")} className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg transition-colors text-sm font-semibold" style={{ background: "#5929d0" }}>
              Continue to Decision <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Rule Engine Decision Log */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center gap-2">
          <span className="text-base">⚙️</span>
          <h3 className="font-semibold text-sm">Rule Engine Decision Log</h3>
          {analysisRun && <span className="ml-auto px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">108 passed all filters</span>}
        </div>
        <div className="divide-y divide-border">
          {RULE_ENGINE_LOG.map((rule, i) => (
            <div key={i}>
              <button onClick={() => setRuleExpanded(ruleExpanded === i ? null : i)} className="w-full px-4 py-3 flex items-center gap-3 hover:bg-muted/30 transition-colors text-left">
                <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                <span className="flex-1 text-sm font-medium">{rule.filter}</span>
                <span className="text-xs text-muted-foreground">{analysisRun ? rule.time : "—"}</span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${analysisRun ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>
                  {analysisRun ? `${rule.passed} passed` : "Pending"}
                </span>
                {ruleExpanded === i ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
              {ruleExpanded === i && analysisRun && (
                <div className="px-5 pb-4 bg-muted/20">
                  <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                    <div><span className="text-muted-foreground">Input: </span><strong>{rule.input}</strong></div>
                    <div className="text-green-700"><span className="text-muted-foreground">Passed: </span><strong>{rule.passed}</strong></div>
                    <div className="text-red-600"><span className="text-muted-foreground">Failed: </span><strong>{rule.failed}</strong></div>
                  </div>
                  <ProgressBar value={Math.round((rule.passed / rule.input) * 100)} color="#16A34A" />
                  <div className="text-xs text-muted-foreground mt-1">{Math.round((rule.passed / rule.input) * 100)}% pass rate</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RFP Analysis Cards */}
      <div className="space-y-5 mb-6">
        {rfpData.map((rfp, index) => {
          const isExpanded = expandedRFP === rfp.id;
          return (
            <motion.div key={rfp.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="bg-card border border-border rounded-xl overflow-hidden">
              {/* Collapsed header */}
              <button onClick={() => setExpandedRFP(isExpanded ? null : rfp.id)} className="w-full p-5 flex items-center justify-between hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-5">
                  {/* Donut */}
                  <div className="relative shrink-0">
                    <svg className="w-16 h-16 -rotate-90">
                      <circle cx="32" cy="32" r="26" stroke="#e5e7eb" strokeWidth="7" fill="none" />
                      <circle cx="32" cy="32" r="26"
                        stroke={rfp.confidence >= 70 ? "#16A34A" : rfp.confidence >= 50 ? "#E4902E" : "#DC2626"}
                        strokeWidth="7" fill="none"
                        strokeDasharray={`${rfp.confidence * 1.634} 163.4`} strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{rfp.confidence}%</span>
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold mb-1">{rfp.rfpTitle}</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${rfp.eligibility === "Eligible" ? "bg-green-100 text-green-700" : rfp.eligibility === "At Risk" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                        {rfp.eligibility}
                      </span>
                      <span className="text-sm text-muted-foreground">{rfp.tasks.length} tasks · {rfp.skills.length} skills</span>
                      <span className="text-xs text-muted-foreground">{rfp.eligibilityNotes}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{isExpanded ? "Collapse" : "Expand"}</span>
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-border">
                  <div className="p-6 space-y-7">
                    {/* Tasks */}
                    <div>
                      <h4 className="text-base font-semibold mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600" /> Tasks Identified
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {rfp.tasks.map((task, i) => (
                          <div key={i} className="flex items-start gap-2 p-3 bg-muted/40 rounded-lg text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                            {task}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills — editable */}
                    <div>
                      <h4 className="text-base font-semibold mb-3">Skills Breakdown</h4>
                      <div className="space-y-3">
                        {rfp.skills.map((skill, si) => {
                          const isEditing = editingSkill?.rfpId === rfp.id && editingSkill?.skillIdx === si;
                          return (
                            <div key={si}>
                              <div className="flex items-center justify-between mb-1.5 gap-2 flex-wrap">
                                <div className="flex items-center gap-2 flex-1">
                                  {isEditing ? (
                                    <input
                                      defaultValue={skill.name}
                                      onChange={e => setRfpData(prev => prev.map(r => r.id === rfp.id ? { ...r, skills: r.skills.map((s, j) => j === si ? { ...s, name: e.target.value } : s) } : r))}
                                      className="text-sm font-semibold border border-border rounded px-2 py-0.5 focus:outline-none focus:ring-1"
                                      style={{ borderColor: "#5929d0" }}
                                    />
                                  ) : (
                                    <span className="font-semibold text-sm">{skill.name}</span>
                                  )}
                                  <span className="px-2 py-0.5 bg-muted rounded-full text-xs">{skill.level}</span>
                                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${skill.priority === "Critical" ? "bg-red-100 text-red-700" : skill.priority === "High" ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"}`}>
                                    {skill.priority}
                                  </span>
                                  <span className="px-2 py-0.5 bg-muted rounded-full text-xs">{skill.effort} effort</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold">{skill.match}%</span>
                                  <button
                                    onClick={() => setEditingSkill(isEditing ? null : { rfpId: rfp.id, skillIdx: si })}
                                    className="px-2 py-1 text-xs border border-border rounded hover:bg-muted transition-colors"
                                  >
                                    {isEditing ? "Save" : "✏"}
                                  </button>
                                </div>
                              </div>
                              <ProgressBar value={skill.match} color={skill.match >= 70 ? "#16A34A" : skill.match >= 50 ? "#E4902E" : "#DC2626"} />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Certifications */}
                    <div>
                      <h4 className="text-base font-semibold mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4" style={{ color: "#5929d0" }} /> Certifications Required
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        {rfp.certifications.map((cert, i) => (
                          <div key={i} className="p-3 rounded-lg text-center border" style={{ background: "#ede8fb", borderColor: "#c4b5fd" }}>
                            <Award className="w-6 h-6 mx-auto mb-1.5" style={{ color: "#5929d0" }} />
                            <span className="text-xs font-semibold">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Risk */}
                    <div>
                      <h4 className="text-base font-semibold mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600" /> Risk Analysis
                      </h4>
                      <div className="space-y-2">
                        {rfp.risks.map((risk, i) => (
                          <div key={i} className={`p-3 rounded-lg border-l-4 flex items-start gap-3 ${risk.type === "success" ? "bg-green-50 border-green-500" : risk.type === "warning" ? "bg-amber-50 border-amber-500" : "bg-red-50 border-red-500"}`}>
                            {risk.type === "success" ? <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" /> : <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${risk.type === "warning" ? "text-amber-600" : "text-red-600"}`} />}
                            <div>
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded mr-2 ${risk.type === "success" ? "bg-green-200 text-green-800" : risk.type === "warning" ? "bg-amber-200 text-amber-800" : "bg-red-200 text-red-800"}`}>
                                {risk.level} Risk
                              </span>
                              <span className="text-sm">{risk.description}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Confidence chart */}
                    <div>
                      <h4 className="text-base font-semibold mb-3">Confidence Breakdown</h4>
                      <div className="bg-muted/30 rounded-xl p-4">
                        <ResponsiveContainer width="100%" height={180}>
                          <BarChart data={chartData}>
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                              {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Certification Registry */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-8">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-base">🪪</span>
            <h3 className="font-semibold text-sm">Certification Registry</h3>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={certSearch} onChange={e => setCertSearch(e.target.value)} placeholder="Search certifications…" className="pl-8 pr-3 py-1.5 text-xs border border-border rounded-lg focus:outline-none focus:ring-1 w-48" />
          </div>
        </div>
        <div className="p-4 grid grid-cols-4 gap-3">
          {filteredCerts.map((cert, i) => (
            <div key={i} className={`p-3 rounded-lg border ${cert.known ? "bg-muted/30 border-border" : "border-amber-300"}`} style={!cert.known ? { background: "#fef3c7" } : {}}>
              <div className="font-semibold text-xs mb-1">{cert.name}</div>
              <div className="text-xs text-muted-foreground mb-2">Seen in <strong>{cert.freq}</strong> RFPs</div>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${cert.known ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                  {cert.known ? "Known" : "⚑ Unknown"}
                </span>
                {!cert.known && (
                  <button onClick={() => setFlagged(f => f.includes(cert.name) ? f.filter(x => x !== cert.name) : [...f, cert.name])} className="text-xs border border-border rounded px-2 py-0.5 hover:bg-muted transition-colors">
                    {flagged.includes(cert.name) ? "Flagged ✓" : "Flag"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate("/discovery")} className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Discovery
        </button>
        <button
          onClick={() => navigate("/decision")}
          disabled={!analysisRun}
          className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg transition-colors text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: "#5929d0" }}
          title={!analysisRun ? "Run analysis first to proceed" : ""}
        >
          Continue to Decision <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
