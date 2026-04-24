import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Globe, RefreshCw, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Plus, X, ToggleLeft, ToggleRight } from "lucide-react";
import { useState } from "react";
import { usePipeline } from "../components/Layout";

const initialSources = [
  { id: 1, url: "sam.gov/opportunities",    category: "Federal",   freq: "Daily",  enabled: true,  credential: "••••••••", listings: 142, passed: 89, discarded: 53, errors: 2, startTime: "08:00", endTime: "08:14" },
  { id: 2, url: "state-procurement.gov",    category: "State",     freq: "Weekly", enabled: true,  credential: "••••••••", listings: 67,  passed: 41, discarded: 26, errors: 0, startTime: "08:15", endTime: "08:22" },
  { id: 3, url: "city-rfps.municipal.org",  category: "Municipal", freq: "Daily",  enabled: false, credential: "",         listings: 38,  passed: 20, discarded: 18, errors: 1, startTime: "08:23", endTime: "08:27" },
];

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 bg-muted rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.7 }} className="h-full rounded-full" style={{ backgroundColor: color }} />
    </div>
  );
}

export function Discovery() {
  const navigate = useNavigate();
  const { markComplete } = usePipeline();

  const [sources, setSources]           = useState(initialSources);
  const [isCrawling, setIsCrawling]     = useState(false);
  const [crawlComplete, setCrawlComplete] = useState(false);
  const [showAdd, setShowAdd]           = useState(false);
  const [newUrl, setNewUrl]             = useState("");
  const [newCred, setNewCred]           = useState("");
  const [validating, setValidating]     = useState<number | null>(null);

  const enabled       = sources.filter(s => s.enabled);
  const totalListings = enabled.reduce((a, s) => a + s.listings, 0);
  const totalPassed   = enabled.reduce((a, s) => a + s.passed, 0);
  const totalErrors   = enabled.reduce((a, s) => a + s.errors, 0);
  const passRate      = totalListings ? Math.round((totalPassed / totalListings) * 100) : 0;

  const handleCrawl = () => {
    setIsCrawling(true);
    setTimeout(() => { setIsCrawling(false); setCrawlComplete(true); markComplete("discovery"); }, 2400);
  };

  const handleValidate = (id: number) => { setValidating(id); setTimeout(() => setValidating(null), 1400); };

  const toggleSource = (id: number) => setSources(s => s.map(x => x.id === id ? { ...x, enabled: !x.enabled } : x));

  const addSource = () => {
    if (!newUrl.trim()) return;
    setSources(s => [...s, { id: Date.now(), url: newUrl, category: "Custom", freq: "Daily", enabled: true, credential: newCred || "••••••••", listings: 0, passed: 0, discarded: 0, errors: 0, startTime: "—", endTime: "—" }]);
    setNewUrl(""); setNewCred(""); setShowAdd(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl tracking-tight font-bold mb-1">Discovery</h2>
          <p className="text-muted-foreground text-sm">Crawl configured sources and collect RFP listings</p>
        </div>
        {crawlComplete && (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" /> Stage Complete — {totalListings} listings collected
          </div>
        )}
      </motion.div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Active Sources", val: enabled.length,                           color: "#5929d0" },
          { label: "Listings Found", val: crawlComplete ? totalListings : "—",      color: "#8b5cf6" },
          { label: "Passed Filters", val: crawlComplete ? totalPassed   : "—",      color: "#16A34A" },
          { label: "Error Count",    val: crawlComplete ? totalErrors   : "—",      color: "#E4902E" },
        ].map(k => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-5">
            <div className="text-xs text-muted-foreground mb-2">{k.label}</div>
            <div className="text-3xl font-bold" style={{ color: k.color }}>{k.val}</div>
          </motion.div>
        ))}
      </div>

      {/* Source & Credential Management */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-5">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" style={{ color: "#5929d0" }} />
            <h3 className="font-semibold text-sm">Crawl Source & Credential Management</h3>
          </div>
          <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-border rounded-lg hover:bg-muted transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Source
          </button>
        </div>

        {showAdd && (
          <div className="p-4 border-b border-border bg-purple-50 flex gap-3 items-end flex-wrap">
            <div className="flex-1 min-w-40">
              <label className="text-xs text-muted-foreground mb-1 block">Source URL</label>
              <input value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="https://portal.gov/rfps" className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="w-48">
              <label className="text-xs text-muted-foreground mb-1 block">Credential (masked)</label>
              <input type="password" value={newCred} onChange={e => setNewCred(e.target.value)} placeholder="API key or password" className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <button onClick={addSource} className="px-4 py-2 text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-colors" style={{ background: "#5929d0" }}>Add</button>
            <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-muted rounded-lg transition-colors"><X className="w-4 h-4" /></button>
          </div>
        )}

        <div className="divide-y divide-border">
          {sources.map(src => (
            <div key={src.id} className="p-4 flex items-center gap-4 flex-wrap">
              <button onClick={() => toggleSource(src.id)} className="shrink-0">
                {src.enabled ? <ToggleRight className="w-8 h-8 text-green-600" /> : <ToggleLeft className="w-8 h-8 text-muted-foreground" />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{src.url}</div>
                <div className="text-xs text-muted-foreground">{src.category} · {src.freq}</div>
              </div>
              <div className="w-36 hidden sm:block">
                <div className="text-xs text-muted-foreground mb-0.5">Credential</div>
                <div className="text-sm font-mono">{src.credential || <span className="italic text-muted-foreground">none</span>}</div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${src.enabled ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}>
                {src.enabled ? "Active" : "Disabled"}
              </span>
              <button onClick={() => handleValidate(src.id)} disabled={validating === src.id} className="px-3 py-1.5 text-xs border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50">
                {validating === src.id ? "Testing…" : "Validate ↗"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Crawl Activity Monitor */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-8">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RefreshCw className={`w-4 h-4 ${isCrawling ? "animate-spin" : ""}`} style={{ color: "#5929d0" }} />
            <h3 className="font-semibold text-sm">Crawl Activity Monitor</h3>
          </div>
          <button
            onClick={handleCrawl}
            disabled={isCrawling || crawlComplete}
            className="flex items-center gap-2 px-4 py-2 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50"
            style={{ background: crawlComplete ? "#16A34A" : "#5929d0" }}
          >
            {isCrawling ? <><RefreshCw className="w-4 h-4 animate-spin" /> Crawling…</>
              : crawlComplete ? <><CheckCircle2 className="w-4 h-4" /> Crawl Complete</>
              : "🚀 Trigger Crawl"}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                {["Source URL","Start Time","End Time","Listings","Passed","Discarded","Errors","Status"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sources.map(src => (
                <tr key={src.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium">{src.url}</td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{crawlComplete ? src.startTime : "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{crawlComplete ? src.endTime : "—"}</td>
                  <td className="px-4 py-3 font-bold">{crawlComplete ? src.listings : "—"}</td>
                  <td className="px-4 py-3 font-bold text-green-600">{crawlComplete ? src.passed : "—"}</td>
                  <td className="px-4 py-3 text-red-500">{crawlComplete ? src.discarded : "—"}</td>
                  <td className="px-4 py-3">{crawlComplete ? <span className={src.errors > 0 ? "text-amber-600 font-semibold" : "text-green-600"}>{src.errors}</span> : "—"}</td>
                  <td className="px-4 py-3">
                    {!crawlComplete ? <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">Pending</span>
                      : src.errors > 0 ? <span className="flex items-center gap-1 text-amber-600 text-xs font-semibold"><AlertTriangle className="w-3.5 h-3.5" />Warning</span>
                      : <span className="flex items-center gap-1 text-green-600 text-xs font-semibold"><CheckCircle2 className="w-3.5 h-3.5" />OK</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {crawlComplete && (
          <div className="p-5 border-t border-border bg-green-50">
            <div className="grid grid-cols-4 gap-6">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Pass Rate</div>
                <div className="font-bold text-lg text-green-700 mb-2">{passRate}%</div>
                <ProgressBar value={passRate} color="#16A34A" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Sources Active</div>
                <div className="font-bold text-lg mb-2">{enabled.length}/{sources.length}</div>
                <ProgressBar value={(enabled.length / sources.length) * 100} color="#5929d0" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Processing Time</div>
                <div className="font-bold text-lg text-purple-700">27 min</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Next Crawl</div>
                <div className="font-bold text-sm text-amber-700">Tomorrow 08:00</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Overview
        </button>
        <button
          onClick={() => navigate("/analysis")}
          disabled={!crawlComplete}
          className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg transition-colors text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: "#5929d0" }}
          title={!crawlComplete ? "Trigger crawl first to proceed" : ""}
        >
          Continue to Analysis <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
