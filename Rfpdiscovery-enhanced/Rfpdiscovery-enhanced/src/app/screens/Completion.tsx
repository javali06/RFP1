import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { CheckCircle2, XCircle, Calendar, TrendingUp, ArrowLeft, Download, ArrowRight, ThumbsUp, ThumbsDown } from "lucide-react";
import { useState } from "react";
import { usePipeline } from "../components/Layout";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const completedRFPs = [
  { id: 1, title: "Federal Cloud Migration Initiative", status: "Approved", confidence: 92, decidedAt: "2026-04-23 10:30", decidedBy: "System + Human Review", estimatedValue: "$2.8M",  nextSteps: ["Prepare proposal", "Schedule kickoff meeting", "Assign project team"] },
  { id: 2, title: "State Healthcare Data Platform",     status: "Rejected", confidence: 45, decidedAt: "2026-04-23 09:15", decidedBy: "System Recommendation", reason: "Missing HIPAA certification and limited healthcare experience", nextSteps: ["Pursue HIPAA certification", "Build healthcare portfolio"] },
  { id: 3, title: "Municipal IoT Infrastructure",       status: "Approved", confidence: 78, decidedAt: "2026-04-22 16:45", decidedBy: "Human Review",           estimatedValue: "$950K",   nextSteps: ["Conduct site survey", "Draft technical proposal", "Engage local partners"] },
  { id: 4, title: "Defense Communication Systems",      status: "Approved", confidence: 89, decidedAt: "2026-04-22 14:20", decidedBy: "System + Human Review", estimatedValue: "$4.2M",  nextSteps: ["Verify clearances", "Prepare security documentation", "Form project team"] },
  { id: 5, title: "Educational Technology Platform",    status: "Rejected", confidence: 52, decidedAt: "2026-04-21 11:30", decidedBy: "Human Review",           reason: "Overlapping timeline with higher-priority projects", nextSteps: ["Monitor for future opportunities"] },
];

const passFailData  = [{ name: "Passed", value: 108, color: "#16A34A" }, { name: "Failed", value: 139, color: "#DC2626" }];
const accuracyTrend = [{ w: "W1", acc: 76 }, { w: "W2", acc: 79 }, { w: "W3", acc: 82 }, { w: "W4", acc: 85 }, { w: "W5", acc: 84 }, { w: "W6", acc: 88 }, { w: "W7", acc: 91 }];
const sparkData     = [45, 52, 48, 61, 58, 67, 73];

function MiniSpark({ data, color }: { data: number[]; color: string }) {
  const mapped = data.map((v, i) => ({ v, i }));
  return (
    <ResponsiveContainer width="100%" height={32}>
      <AreaChart data={mapped} margin={{ top: 1, right: 0, bottom: 0, left: 0 }}>
        <defs><linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.25} /><stop offset="100%" stopColor={color} stopOpacity={0} /></linearGradient></defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#sg-${color.replace("#","")})`} isAnimationActive={false} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const auditLog = [
  { time: "08:14", event: "Crawl completed",          detail: "247 listings from 3 sources",       type: "success" },
  { time: "08:22", event: "Rule engine executed",     detail: "108 RFPs passed all 5 filters",     type: "success" },
  { time: "08:35", event: "Documents downloaded",     detail: "108 documents indexed",             type: "success" },
  { time: "09:10", event: "AI extraction complete",   detail: "Tasks, skills, certifications mapped",type:"success"},
  { time: "09:15", event: "Risk assessment done",     detail: "2 high-risk items flagged",         type: "warning" },
  { time: "09:20", event: "JSON export ready",        detail: "108 records serialized",            type: "success" },
  { time: "10:30", event: "HIL review complete",      detail: "3 approved, 2 rejected",            type: "success" },
  { time: "10:45", event: "Feedback submitted",       detail: "91% accuracy confirmed",            type: "success" },
];

export function Completion() {
  const navigate = useNavigate();
  const { markComplete } = usePipeline();
  const [feedback, setFeedback] = useState<Record<number, string>>({});

  const approved = completedRFPs.filter(r => r.status === "Approved");
  const rejected = completedRFPs.filter(r => r.status === "Rejected");

  const handleFinish = () => { markComplete("completion"); navigate("/post-completion"); };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl tracking-tight font-bold mb-1">Pipeline Complete</h2>
            <p className="text-muted-foreground text-sm">Review summary, validate AI accuracy, and export results</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/")} className="px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 text-sm">
              <ArrowLeft className="w-4 h-4" /> Overview
            </button>
            <button className="px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2 text-sm">
              <Download className="w-4 h-4" /> Export Report
            </button>
            <button onClick={handleFinish} className="px-5 py-2.5 text-white rounded-lg hover:opacity-90 transition-colors flex items-center gap-2 text-sm font-semibold" style={{ background: "#5929d0" }}>
              Full Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* KPI cards */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Reviewed",       val: completedRFPs.length, color: "#5929d0", spark: sparkData },
          { label: "Approved",             val: approved.length,       color: "#16A34A", spark: [1,2,2,3,3,3,3] },
          { label: "Rejected",             val: rejected.length,       color: "#DC2626", spark: [3,2,2,2,2,2,2] },
          { label: "Est. Pipeline Value",  val: "$7.95M",              color: "#E4902E", spark: [4,5,5,6,7,7,8] },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.07 }} className="bg-card border border-border rounded-xl p-5">
            <div className="text-xs text-muted-foreground mb-2">{s.label}</div>
            <div className="text-3xl font-bold mb-3" style={{ color: s.color }}>{s.val}</div>
            <MiniSpark data={s.spark} color={s.color} />
          </motion.div>
        ))}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-sm mb-4">Pass / Fail Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={passFailData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                {passFailData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-5 mt-2">
            {passFailData.map(d => <span key={d.name} className="text-xs font-semibold flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />{d.name}: {d.value}</span>)}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-sm mb-4">AI Accuracy Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={accuracyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="w" tick={{ fontSize: 10 }} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 10 }} />
              <Tooltip />
              <defs><linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5929d0" stopOpacity={0.2} /><stop offset="100%" stopColor="#5929d0" stopOpacity={0} /></linearGradient></defs>
              <Area type="monotone" dataKey="acc" stroke="#5929d0" strokeWidth={2.5} fill="url(#accGrad)" dot={{ fill: "#5929d0", r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-sm mb-3">Feedback Loop Insights</h3>
          <div className="space-y-3">
            <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
              <div className="text-2xl font-bold text-purple-700 mb-0.5">91%</div>
              <div className="text-xs text-muted-foreground">AI Accuracy This Week</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 border border-green-100">
              <div className="text-2xl font-bold text-green-700 mb-0.5">+5%</div>
              <div className="text-xs text-muted-foreground">Improvement vs Last Week</div>
            </div>
            <div className="text-xs font-semibold text-muted-foreground uppercase mt-1 mb-1">Common Errors</div>
            {[["Missing skills","42%"],["Wrong classification","31%"],["Low confidence","27%"]].map(([l,v]) => (
              <div key={l} className="flex justify-between text-xs"><span>{l}</span><span className="font-semibold">{v}</span></div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Approved / Rejected */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" /> Approved ({approved.length})
          </h3>
          <div className="space-y-3">
            {approved.map((rfp, i) => (
              <motion.div key={rfp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }} className="bg-green-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-base pr-3">{rfp.title}</h4>
                  <span className="text-green-700 font-bold shrink-0">{rfp.confidence}%</span>
                </div>
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {rfp.decidedAt}</div>
                <div className="text-xs text-muted-foreground mb-2">By: {rfp.decidedBy}</div>
                {rfp.estimatedValue && <div className="text-sm font-semibold text-green-700 mb-3">Est. Value: {rfp.estimatedValue}</div>}
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1.5">Next Steps</div>
                <ul className="space-y-1">
                  {rfp.nextSteps.map((s, j) => <li key={j} className="flex items-start gap-1.5 text-xs"><div className="w-1 h-1 rounded-full bg-green-600 mt-1.5" />{s}</li>)}
                </ul>
                {/* AI Feedback */}
                <div className="mt-3 pt-3 border-t border-green-200 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">AI correct?</span>
                  <button onClick={() => setFeedback(f => ({ ...f, [rfp.id]: "yes" }))} className={`p-1.5 rounded-lg border transition-colors ${feedback[rfp.id] === "yes" ? "bg-green-600 text-white border-green-600" : "border-green-300 hover:bg-green-100"}`}><ThumbsUp className="w-3 h-3" /></button>
                  <button onClick={() => setFeedback(f => ({ ...f, [rfp.id]: "no" }))}  className={`p-1.5 rounded-lg border transition-colors ${feedback[rfp.id] === "no"  ? "bg-red-600 text-white border-red-600"   : "border-green-300 hover:bg-green-100"}`}><ThumbsDown className="w-3 h-3" /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-600" /> Rejected ({rejected.length})
          </h3>
          <div className="space-y-3">
            {rejected.map((rfp, i) => (
              <motion.div key={rfp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07 }} className="bg-red-50 border border-red-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-base pr-3">{rfp.title}</h4>
                  <span className="text-red-700 font-bold shrink-0">{rfp.confidence}%</span>
                </div>
                <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {rfp.decidedAt}</div>
                <div className="text-xs text-muted-foreground mb-2">By: {rfp.decidedBy}</div>
                {rfp.reason && <div className="text-sm font-medium text-red-700 mb-3">Reason: {rfp.reason}</div>}
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-1.5">Improvement Areas</div>
                <ul className="space-y-1">
                  {rfp.nextSteps.map((s, j) => <li key={j} className="flex items-start gap-1.5 text-xs"><div className="w-1 h-1 rounded-full bg-red-600 mt-1.5" />{s}</li>)}
                </ul>
                <div className="mt-3 pt-3 border-t border-red-200 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">AI correct?</span>
                  <button onClick={() => setFeedback(f => ({ ...f, [rfp.id]: "yes" }))} className={`p-1.5 rounded-lg border transition-colors ${feedback[rfp.id] === "yes" ? "bg-green-600 text-white border-green-600" : "border-red-300 hover:bg-red-100"}`}><ThumbsUp className="w-3 h-3" /></button>
                  <button onClick={() => setFeedback(f => ({ ...f, [rfp.id]: "no" }))}  className={`p-1.5 rounded-lg border transition-colors ${feedback[rfp.id] === "no"  ? "bg-red-600 text-white border-red-600"   : "border-red-300 hover:bg-red-100"}`}><ThumbsDown className="w-3 h-3" /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Audit log */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-card border border-border rounded-xl p-5 mb-6">
        <h3 className="font-semibold text-sm mb-4">Pipeline Audit Log</h3>
        <div className="space-y-2">
          {auditLog.map((log, i) => (
            <div key={i} className="flex gap-3 items-center py-1.5 border-b border-border last:border-0">
              <span className="text-xs font-mono text-muted-foreground w-12 shrink-0">{log.time}</span>
              <span className="text-sm">{log.type === "success" ? "✅" : "⚠️"}</span>
              <span className="text-sm font-semibold flex-1">{log.event}</span>
              <span className="text-xs text-muted-foreground">{log.detail}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="text-white rounded-xl p-7 flex items-center justify-between" style={{ background: "linear-gradient(135deg, #5929d0 0%, #3d1a8c 100%)" }}>
        <div>
          <h3 className="text-xl font-bold mb-1">Ready for Next Steps?</h3>
          <p className="text-white/70 text-sm">Continue analyzing new opportunities or view the full analytics dashboard</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate("/discovery")} className="px-5 py-2.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-colors">
            New Pipeline Run
          </button>
          <button onClick={handleFinish} className="px-5 py-2.5 bg-white rounded-lg text-sm font-semibold hover:bg-white/90 transition-colors flex items-center gap-2" style={{ color: "#5929d0" }}>
            Full Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
