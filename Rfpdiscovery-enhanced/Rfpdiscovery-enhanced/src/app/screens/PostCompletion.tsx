import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Search,
  Download,
  RefreshCw,
  Play,
  Award,
  Target,
  Zap,
  Users,
  Calendar,
  ArrowRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const kpiData = [
  {
    label: "Total RFPs Processed",
    value: "247",
    change: "+12%",
    trend: "up",
    sparkline: [45, 52, 48, 61, 58, 67, 73],
    color: "#3b82f6",
  },
  {
    label: "Passed Rule Engine",
    value: "168",
    change: "+8%",
    trend: "up",
    sparkline: [30, 35, 38, 42, 45, 48, 52],
    color: "#10b981",
  },
  {
    label: "Rejected / Failed",
    value: "79",
    change: "-3%",
    trend: "down",
    sparkline: [35, 32, 30, 28, 26, 25, 23],
    color: "#ef4444",
  },
  {
    label: "Avg Confidence Score",
    value: "84%",
    change: "+5%",
    trend: "up",
    sparkline: [75, 78, 79, 81, 82, 83, 84],
    color: "#8b5cf6",
  },
  {
    label: "HIL Decisions Completed",
    value: "156",
    change: "+15%",
    trend: "up",
    sparkline: [28, 32, 35, 40, 43, 47, 52],
    color: "#f59e0b",
  },
  {
    label: "Error Rate",
    value: "2.3%",
    change: "-1.2%",
    trend: "down",
    sparkline: [5, 4.5, 4, 3.5, 3, 2.5, 2.3],
    color: "#06b6d4",
  },
];

const pipelineStages = [
  { name: "Discovery", count: 247, completion: 100, color: "#3b82f6" },
  { name: "Analysis", count: 168, completion: 100, color: "#8b5cf6" },
  { name: "Decision", count: 156, completion: 100, color: "#f59e0b" },
  { name: "Feedback", count: 142, completion: 91, color: "#10b981" },
];

const passFailData = [
  { name: "Passed", value: 168, color: "#10b981" },
  { name: "Failed", value: 79, color: "#ef4444" },
];

const confidenceDistribution = [
  { range: "0-20%", count: 5 },
  { range: "21-40%", count: 12 },
  { range: "41-60%", count: 28 },
  { range: "61-80%", count: 89 },
  { range: "81-100%", count: 113 },
];

const errorTrend = [
  { week: "W1", errors: 8 },
  { week: "W2", errors: 6 },
  { week: "W3", errors: 5 },
  { week: "W4", errors: 4 },
];

const recentDecisions = [
  {
    title: "Federal Cloud Migration Initiative",
    decision: "Approved",
    confidence: 92,
    tags: ["Cloud", "Security", "DoD"],
    time: "2h ago",
  },
  {
    title: "State Healthcare Data Platform",
    decision: "Rejected",
    confidence: 45,
    tags: ["Healthcare", "HIPAA"],
    time: "4h ago",
  },
  {
    title: "Municipal IoT Infrastructure",
    decision: "Approved",
    confidence: 78,
    tags: ["IoT", "Smart City"],
    time: "6h ago",
  },
  {
    title: "Defense Communication Systems",
    decision: "Approved",
    confidence: 89,
    tags: ["Defense", "Communications"],
    time: "1d ago",
  },
];

const topCertifications = [
  { name: "AWS Solutions Architect", count: 45, icon: "☁️" },
  { name: "CISSP", count: 38, icon: "🔒" },
  { name: "PMP", count: 32, icon: "📋" },
  { name: "CCNA", count: 28, icon: "🌐" },
  { name: "ISO 27001", count: 24, icon: "✓" },
  { name: "CISM", count: 22, icon: "🛡️" },
];

const insights = [
  {
    title: "Top Skill Demand",
    value: "Cloud Architecture",
    detail: "45% of RFPs require cloud expertise",
    icon: Target,
    color: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    title: "Most Frequent Category",
    value: "Defense & Security",
    detail: "32% of total opportunities",
    icon: Zap,
    color: "bg-purple-50 border-purple-200 text-purple-700",
  },
  {
    title: "High-Risk Opportunities",
    value: "23 RFPs",
    detail: "Require certification gaps to be filled",
    icon: AlertCircle,
    color: "bg-amber-50 border-amber-200 text-amber-700",
  },
];

const MiniSparkline = ({ data, color }: { data: number[]; color: string }) => (
  <ResponsiveContainer width="100%" height={40}>
    <AreaChart data={data.map((value, i) => ({ value, i }))}>
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area
        type="monotone"
        dataKey="value"
        stroke={color}
        strokeWidth={2}
        fill={`url(#gradient-${color})`}
        isAnimationActive={false}
      />
    </AreaChart>
  </ResponsiveContainer>
);

export function PostCompletion() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-[1600px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl tracking-tight">Pipeline Complete</h1>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  All Stages Completed
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Last updated: April 24, 2026 at 10:30 AM
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>System Health: Optimal</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button
                onClick={() => navigate("/")}
                className="px-5 py-2.5 bg-black text-white rounded-lg hover:bg-black/90 transition-colors flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                Restart Pipeline
              </button>
            </div>
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search RFPs, skills, keywords, certifications..."
              className="w-full pl-12 pr-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 py-8">
        <div className="grid grid-cols-6 gap-4 mb-8">
          {kpiData.map((kpi, index) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    kpi.trend === "up"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {kpi.trend === "up" ? (
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> {kpi.change}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <TrendingDown className="w-3 h-3" /> {kpi.change}
                    </span>
                  )}
                </span>
              </div>
              <div className="text-3xl font-semibold mb-1">{kpi.value}</div>
              <div className="text-xs text-muted-foreground mb-3">{kpi.label}</div>
              <MiniSparkline data={kpi.sparkline} color={kpi.color} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-xl p-6 mb-8"
        >
          <h3 className="text-xl font-semibold mb-6">Pipeline Summary</h3>
          <div className="space-y-4">
            {pipelineStages.map((stage, index) => (
              <div key={stage.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold"
                      style={{ backgroundColor: stage.color }}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-semibold">{stage.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {stage.count} items processed
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-semibold">{stage.completion}%</span>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stage.completion}%` }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.8 }}
                    className="h-full"
                    style={{ backgroundColor: stage.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Pass vs Fail Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={passFailData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {passFailData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              {passFailData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-sm text-muted-foreground">({item.value})</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Confidence Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={confidenceDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card border border-border rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Error Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={errorTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="errors"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ fill: "#ef4444", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="col-span-2 bg-card border border-border rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4">Recent Decisions</h3>
            <div className="space-y-3">
              {recentDecisions.map((decision, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">{decision.title}</h4>
                    <div className="flex items-center gap-2">
                      {decision.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-muted text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-xs text-muted-foreground">• {decision.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 ml-6">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground mb-1">Confidence</div>
                      <div className="font-semibold">{decision.confidence}%</div>
                    </div>
                    <div
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        decision.decision === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {decision.decision}
                    </div>
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-xl p-6"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Feedback Loop Insights
            </h3>
            <div className="space-y-4">
              <div className="bg-white/80 rounded-lg p-4 border border-purple-100">
                <div className="text-3xl font-semibold mb-1 text-purple-700">18%</div>
                <div className="text-sm text-muted-foreground">Human Corrections</div>
              </div>
              <div className="bg-white/80 rounded-lg p-4 border border-purple-100">
                <div className="text-2xl font-semibold mb-2 text-green-600">+12%</div>
                <div className="text-sm text-muted-foreground">Model Improvement This Week</div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-muted-foreground uppercase">
                  Common Errors
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Missing skills</span>
                    <span className="font-semibold">42%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Wrong classification</span>
                    <span className="font-semibold">31%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Low confidence</span>
                    <span className="font-semibold">27%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className={`border-2 rounded-xl p-6 ${insight.color}`}
              >
                <Icon className="w-8 h-8 mb-3" />
                <div className="text-sm font-semibold mb-1">{insight.title}</div>
                <div className="text-2xl font-bold mb-2">{insight.value}</div>
                <div className="text-xs opacity-80">{insight.detail}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-card border border-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              Top Required Certifications
            </h3>
            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              View All
            </button>
          </div>
          <div className="grid grid-cols-6 gap-4">
            {topCertifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + index * 0.05 }}
                className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{cert.icon}</div>
                <div className="text-xs font-medium mb-1 line-clamp-2 h-8">{cert.name}</div>
                <div className="text-lg font-semibold text-purple-700">{cert.count}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-8 bg-gradient-to-r from-black to-neutral-800 text-white rounded-xl p-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Ready for Next Steps?</h3>
              <p className="text-white/70">
                Continue analyzing new opportunities or review pending items
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center gap-2">
                <RefreshCw className="w-5 h-5" />
                Re-run Analysis
              </button>
              <button
                onClick={() => navigate("/decision")}
                className="px-6 py-3 bg-white text-black rounded-lg hover:bg-white/90 transition-colors flex items-center gap-2"
              >
                Go to HIL Review
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
