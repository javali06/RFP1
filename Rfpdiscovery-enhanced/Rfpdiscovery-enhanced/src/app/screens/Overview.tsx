import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowRight, TrendingUp, CheckCircle, AlertCircle, Clock, Search } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const sparklineData = [45, 52, 48, 61, 58, 67, 73];

const kpis = [
  { label: "Total RFPs",       value: "247", change: "+12%", color: "#5929d0", spark: [45,52,48,61,58,67,73] },
  { label: "Pass Rate",        value: "68%", change: "+5%",  color: "#16A34A", spark: [55,58,60,63,65,66,68] },
  { label: "Avg. Confidence",  value: "84%", change: "+2%",  color: "#8b5cf6", spark: [79,80,81,82,83,84,84] },
  { label: "Pending Reviews",  value: "14",  change: "3 urgent", color: "#E4902E", spark: [20,18,17,16,15,15,14] },
];

const recentActivity = [
  { rfp: "Federal Cloud Migration Initiative", status: "Approved", time: "2 hours ago", confidence: 92 },
  { rfp: "State Healthcare Data Platform",     status: "Rejected", time: "4 hours ago", confidence: 45 },
  { rfp: "Municipal IoT Infrastructure",       status: "Pending",  time: "6 hours ago", confidence: 78 },
  { rfp: "Defense Communication Systems",      status: "Approved", time: "1 day ago",   confidence: 89 },
];

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const mapped = data.map((v, i) => ({ v, i }));
  return (
    <ResponsiveContainer width="100%" height={36}>
      <AreaChart data={mapped} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`grad-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2}
          fill={`url(#grad-${color.replace("#","")})`} isAnimationActive={false} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item      = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export function Overview() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-5xl tracking-tight mb-2 font-bold">
            RFP Discovery
          </motion.h1>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="text-muted-foreground text-base">
            Intelligent pipeline for opportunity analysis and decision support
          </motion.p>
        </div>

        {/* Global search */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search RFPs by title, skills, keywords, source, certifications…"
            className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </motion.div>

        {/* KPI cards with sparklines */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-4 gap-5 mb-10">
          {kpis.map((kpi) => (
            <motion.div key={kpi.label} variants={item} className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs text-muted-foreground">{kpi.label}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${kpi.change.startsWith("+") ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                  {kpi.change}
                </span>
              </div>
              <div className="text-3xl font-bold mb-3" style={{ color: kpi.color }}>{kpi.value}</div>
              <MiniSparkline data={kpi.spark} color={kpi.color} />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA cards */}
        <div className="grid grid-cols-2 gap-6 mb-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="rounded-xl p-8 h-full flex flex-col justify-between min-h-[260px]" style={{ background: "linear-gradient(135deg, #5929d0 0%, #3d1a8c 100%)" }}>
              <div>
                <h2 className="text-2xl mb-2 text-white font-bold">Continue Pipeline</h2>
                <p className="text-white/70 text-sm mb-6">Resume the automated discovery and analysis workflow step by step</p>
              </div>
              <button
                onClick={() => navigate("/discovery")}
                className="bg-white px-6 py-3 rounded-lg hover:bg-white/90 transition-colors flex items-center justify-between group w-full font-semibold text-sm"
                style={{ color: "#5929d0" }}
              >
                <span>Start Discovery</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-8 h-full flex flex-col justify-between min-h-[260px]">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <h2 className="text-2xl font-bold">Pending Review</h2>
                </div>
                <p className="text-muted-foreground text-sm mb-4">14 RFPs require human validation before proceeding</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 border border-amber-100">
                    <div className="text-xl font-bold text-red-600">3</div>
                    <div className="text-xs text-muted-foreground">Urgent — deadline &lt;48h</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-amber-100">
                    <div className="text-xl font-bold text-amber-600">11</div>
                    <div className="text-xs text-muted-foreground">Standard queue</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate("/decision")}
                className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors flex items-center justify-between group w-full font-semibold text-sm mt-4"
              >
                <span>Review Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Recent activity */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold mb-5">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.08 }}
                className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  {/* Mini donut */}
                  <svg width="40" height="40" viewBox="0 0 40 40" className="-rotate-90 shrink-0">
                    <circle cx="20" cy="20" r="15" stroke="#e5e7eb" strokeWidth="5" fill="none" />
                    <circle cx="20" cy="20" r="15"
                      stroke={activity.confidence >= 70 ? "#16A34A" : activity.confidence >= 50 ? "#E4902E" : "#DC2626"}
                      strokeWidth="5" fill="none"
                      strokeDasharray={`${activity.confidence * 0.942} 94.2`} strokeLinecap="round"
                    />
                    <text x="20" y="24" textAnchor="middle" className="rotate-90" style={{ fontSize: 9, fontWeight: 700, fill: "#0f172a", transformOrigin: "20px 20px", transform: "rotate(90deg)" }}>
                      {activity.confidence}
                    </text>
                  </svg>
                  <div>
                    <h3 className="font-semibold text-sm mb-0.5">{activity.rfp}</h3>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <div className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                  activity.status === "Approved" ? "bg-green-100 text-green-700"
                  : activity.status === "Rejected" ? "bg-red-100 text-red-700"
                  : "bg-amber-100 text-amber-700"}`}>
                  {activity.status}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
