import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, Database, Globe, Zap, ShieldAlert, Users, 
  Share2, Webhook, MapPin, Clock, RefreshCw, ToggleLeft, 
  Mail, FileText, Radio, Layers, AlertTriangle, 
  Image as ImageIcon, Terminal, Bot, CheckCircle, XCircle, ArrowRight
} from 'lucide-react';
import { FeatureDemoProps } from '../types';
import clsx from 'clsx';

// --- 1. MCP Server ---
export const MCPServerDemo: React.FC<FeatureDemoProps> = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { label: "User Query", desc: "How's the weather?" },
    { label: "Agent Router", desc: "Selects: Weather Tool" },
    { label: "MCP Server", desc: "Executes: get_weather('NYC')" },
    { label: "Response", desc: "It is 72°F and sunny." }
  ];

  useEffect(() => {
    if (step > 0 && step < 4) {
      const timer = setTimeout(() => setStep(s => s + 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="w-full max-w-lg flex flex-col items-center">
      <div className="flex justify-between w-full mb-8 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10" />
        <motion.div 
          className="absolute top-1/2 left-0 h-1 bg-emerald-500 -z-10" 
          initial={{ width: "0%" }}
          animate={{ width: `${(step / 3) * 100}%` }}
        />
        {steps.map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <motion.div 
              animate={{ 
                scale: step === i ? 1.2 : 1,
                backgroundColor: step >= i ? "#10b981" : "#1f2937"
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center border-2 border-white/20 text-xs font-bold z-10"
            >
              {i + 1}
            </motion.div>
            <span className="text-[10px] text-gray-400 uppercase font-mono">{s.label}</span>
          </div>
        ))}
      </div>
      
      <div className="h-20 flex items-center justify-center">
        {step === 0 && <button onClick={() => setStep(1)} className="bg-indigo-600 px-4 py-2 rounded text-sm hover:bg-indigo-500">Start Query</button>}
        {step > 0 && (
          <motion.div 
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surfaceHighlight border border-white/10 p-4 rounded-lg text-center"
          >
            <p className="text-emerald-400 font-mono text-sm">{steps[step === 4 ? 3 : step].desc}</p>
          </motion.div>
        )}
      </div>
      {step === 4 && <button onClick={() => setStep(0)} className="mt-4 text-xs text-gray-500 underline">Reset</button>}
    </div>
  );
};

// --- 2. Edge-Cached API ---
export const EdgeCacheDemo: React.FC<FeatureDemoProps> = () => {
  const [latency, setLatency] = useState<number | null>(null);
  const [source, setSource] = useState<"Origin" | "Edge" | null>(null);
  const [cached, setCached] = useState(false);

  const fetchData = () => {
    setLatency(null);
    setSource(null);
    const time = cached ? 40 : 800;
    setTimeout(() => {
      setLatency(time);
      setSource(cached ? "Edge" : "Origin");
      setCached(true);
    }, time);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="flex gap-8 items-center">
        <div className={clsx("flex flex-col items-center transition-opacity", source === 'Origin' ? "opacity-100" : "opacity-40")}>
          <Database size={32} className="text-blue-500 mb-2" />
          <span className="text-xs text-gray-400">Origin DB (US-East)</span>
        </div>
        <div className="h-px w-24 bg-white/10 relative">
          {latency === null && source === null && <div className="absolute inset-0 bg-white/10" />} 
        </div>
        <div className={clsx("flex flex-col items-center transition-opacity", source === 'Edge' ? "opacity-100" : "opacity-40")}>
          <Globe size={32} className="text-emerald-500 mb-2" />
          <span className="text-xs text-gray-400">Edge Node (Local)</span>
        </div>
      </div>

      <div className="h-16 flex items-center justify-center">
        {latency !== null ? (
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{latency}ms</div>
              <div className={clsx("text-xs font-mono px-2 py-0.5 rounded", source === 'Edge' ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400")}>
                Served from {source}
              </div>
            </div>
        ) : (
          <div className="text-sm text-gray-600">Ready to fetch...</div>
        )}
      </div>

      <div className="flex gap-4">
        <button onClick={fetchData} className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm border border-white/5 transition-colors">
          Fetch Data
        </button>
        <button onClick={() => { setCached(false); setLatency(null); setSource(null); }} className="p-2 hover:text-red-400 text-gray-500 transition-colors" title="Clear Cache">
          <RefreshCw size={16} />
        </button>
      </div>
    </div>
  );
};

// --- 3. Streaming AI Responses ---
export const StreamingAIDemo: React.FC<FeatureDemoProps> = () => {
  const [text, setText] = useState("");
  const fullText = "Building scalable backend systems requires understanding distributed patterns.";
  const [isStreaming, setIsStreaming] = useState(false);

  const startStream = () => {
    setText("");
    setIsStreaming(true);
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) {
        clearInterval(interval);
        setIsStreaming(false);
      }
    }, 50);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-black/40 border border-white/10 rounded-lg p-4 h-32 font-mono text-sm text-gray-300 relative overflow-hidden">
        {text}
        {isStreaming && <span className="animate-pulse inline-block w-2 h-4 bg-indigo-500 align-middle ml-1" />}
      </div>
      <button 
        onClick={startStream} 
        disabled={isStreaming}
        className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 rounded text-sm text-white font-medium transition-colors"
      >
        {isStreaming ? "Streaming..." : "Generate Stream"}
      </button>
    </div>
  );
};

// --- 4. Vector Embeddings ---
export const VectorEmbeddingsDemo: React.FC<FeatureDemoProps> = () => {
  const [input, setInput] = useState("");
  const [vector, setVector] = useState<string>("");

  const handleEmbed = () => {
    if (!input) return;
    // Mock hash to float visualization
    const mockVector = Array.from({ length: 5 }, () => (Math.random()).toFixed(4)).join(", ");
    setVector(`[${mockVector}, ...]`);
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex gap-2">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter text to embed..."
          className="flex-1 bg-white/5 border border-white/10 rounded p-2 text-sm text-white"
        />
        <button onClick={handleEmbed} className="bg-indigo-600 px-4 rounded text-white text-sm">
          Embed
        </button>
      </div>
      
      <div className="relative flex items-center justify-center py-4">
         <ArrowRight className="text-gray-600 rotate-90 md:rotate-0" />
      </div>

      <div className="bg-[#111] border border-white/10 p-4 rounded font-mono text-xs text-emerald-400 break-all h-24 overflow-y-auto">
        {vector || "// Vector output will appear here"}
      </div>
    </div>
  );
};

// --- 5. Rate Limiting ---
export const RateLimitDemo: React.FC<FeatureDemoProps> = () => {
  const [count, setCount] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const limit = 5;

  const handleClick = () => {
    if (blocked) return;
    if (count >= limit) {
      setBlocked(true);
      setTimeout(() => {
        setBlocked(false);
        setCount(0);
      }, 3000);
      return;
    }
    setCount(c => c + 1);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1 mb-6 h-8 items-end">
        {Array.from({ length: limit }).map((_, i) => (
          <motion.div 
            key={i}
            initial={false}
            animate={{ 
              height: i < count ? 32 : 8,
              backgroundColor: i < count ? (blocked ? "#ef4444" : "#6366f1") : "#374151"
            }}
            className="w-4 rounded-t-sm"
          />
        ))}
      </div>
      
      {blocked && <div className="text-red-500 font-bold mb-4 animate-bounce">429: Too Many Requests</div>}
      
      <button 
        onClick={handleClick}
        className={clsx(
          "w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center transition-all active:scale-95",
          blocked 
            ? "border-red-500 bg-red-500/10 text-red-500 cursor-not-allowed" 
            : "border-indigo-500 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20"
        )}
      >
        <Zap size={32} className={clsx(blocked && "opacity-50")} />
        <span className="text-xs font-bold mt-2 uppercase">{blocked ? "Cool Down" : "Send Req"}</span>
      </button>
    </div>
  );
};

// --- 6. Multi-Tenant Architecture ---
export const MultiTenantDemo: React.FC<FeatureDemoProps> = () => {
  const [tenant, setTenant] = useState<"A" | "B">("A");

  return (
    <div className="w-full max-w-sm">
      <div className="flex bg-white/5 p-1 rounded-lg mb-6">
        <button 
          onClick={() => setTenant("A")}
          className={clsx("flex-1 py-2 text-sm rounded-md transition-colors", tenant === "A" ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white")}
        >
          Tenant A
        </button>
        <button 
          onClick={() => setTenant("B")}
          className={clsx("flex-1 py-2 text-sm rounded-md transition-colors", tenant === "B" ? "bg-rose-600 text-white" : "text-gray-400 hover:text-white")}
        >
          Tenant B
        </button>
      </div>

      <div className="relative h-40 bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden flex">
        {/* Logic Layer */}
        <div className="w-1/3 border-r border-white/10 flex items-center justify-center bg-white/5">
          <div className="text-center">
            <Server size={24} className="mx-auto mb-2 text-gray-400" />
            <span className="text-[10px] text-gray-500 uppercase">Shared App</span>
          </div>
        </div>

        {/* Data Layer */}
        <div className="w-2/3 flex flex-col">
          <motion.div 
            animate={{ opacity: tenant === "A" ? 1 : 0.2 }}
            className="flex-1 border-b border-white/10 flex items-center px-4 gap-3"
          >
            <Database size={16} className="text-indigo-400" />
            <div className="h-2 w-24 bg-indigo-500/20 rounded" />
            {tenant === "A" && <span className="ml-auto text-[10px] text-indigo-400 font-mono">&lt;Active</span>}
          </motion.div>
          <motion.div 
            animate={{ opacity: tenant === "B" ? 1 : 0.2 }}
            className="flex-1 flex items-center px-4 gap-3"
          >
            <Database size={16} className="text-rose-400" />
            <div className="h-2 w-24 bg-rose-500/20 rounded" />
            {tenant === "B" && <span className="ml-auto text-[10px] text-rose-400 font-mono">&lt;Active</span>}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- 7. GraphQL Federation ---
export const GraphQLFederationDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full flex items-center justify-center gap-4">
      <div className="space-y-4">
        <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded text-xs text-blue-200 w-32">
          <strong>Subgraph A</strong>
          <br/>User Service
        </div>
        <div className="p-3 bg-purple-900/20 border border-purple-500/30 rounded text-xs text-purple-200 w-32">
          <strong>Subgraph B</strong>
          <br/>Product Service
        </div>
      </div>
      
      <div className="flex flex-col items-center justify-center">
        <div className="h-px w-8 bg-white/20 mb-1 rotate-45 origin-left" />
        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center z-10">
          <Share2 size={18} />
        </div>
        <div className="h-px w-8 bg-white/20 mt-1 -rotate-45 origin-left" />
      </div>

      <div className="p-4 bg-emerald-900/20 border border-emerald-500/30 rounded text-sm text-emerald-200 w-40">
        <strong>Supergraph</strong>
        <div className="mt-2 text-[10px] font-mono text-gray-400">
          {`{
  user {
    name
    orders { ... }
  }
}`}
        </div>
      </div>
    </div>
  );
};

// --- 8. Webhooks ---
export const WebhookDemo: React.FC<FeatureDemoProps> = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "received">("idle");

  const trigger = () => {
    setStatus("sending");
    setTimeout(() => setStatus("received"), 1500);
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <div className="w-full max-w-md relative">
      <div className="flex justify-between items-center mb-8">
        <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
                <Server size={24} />
            </div>
            <span className="text-xs mt-2 text-gray-500">Your App</span>
        </div>
        
        {/* Connection Line */}
        <div className="flex-1 mx-4 h-px bg-white/10 relative">
            {status === "sending" && (
                <motion.div 
                    layoutId="packet"
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_orange]"
                    initial={{ left: "0%" }}
                    animate={{ left: "100%" }}
                    transition={{ duration: 1.5, ease: "linear" }}
                />
            )}
        </div>

        <div className="flex flex-col items-center">
             <div className="w-12 h-12 bg-indigo-600/20 rounded-lg flex items-center justify-center border border-indigo-500/50">
                <Webhook size={24} className="text-indigo-400" />
            </div>
            <span className="text-xs mt-2 text-gray-500">External API</span>
        </div>
      </div>

      <div className="text-center">
        <button 
            onClick={trigger} 
            disabled={status !== "idle"}
            className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm transition-colors disabled:opacity-50"
        >
            {status === "idle" ? "Simulate Payment Event" : status === "sending" ? "POST /webhook..." : "200 OK Received"}
        </button>
      </div>
    </div>
  );
};

// --- 9. Geo-Routing ---
export const GeoRoutingDemo: React.FC<FeatureDemoProps> = () => {
  const [userLoc, setUserLoc] = useState<"US" | "EU">("US");

  return (
    <div className="w-full max-w-sm flex flex-col items-center">
       <div className="flex gap-4 mb-6">
         <button onClick={() => setUserLoc("US")} className={clsx("px-3 py-1 rounded text-xs", userLoc === "US" ? "bg-blue-600 text-white" : "bg-white/5")}>User in NY</button>
         <button onClick={() => setUserLoc("EU")} className={clsx("px-3 py-1 rounded text-xs", userLoc === "EU" ? "bg-blue-600 text-white" : "bg-white/5")}>User in London</button>
       </div>
       
       <div className="relative w-full h-40 bg-[#111] rounded-xl border border-white/10 overflow-hidden">
          {/* Mock Map */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center" />
          
          {/* US Node */}
          <div className="absolute top-1/3 left-1/4 flex flex-col items-center">
             <div className={clsx("w-3 h-3 rounded-full transition-colors duration-500", userLoc === "US" ? "bg-green-500 shadow-[0_0_10px_lime]" : "bg-gray-600")} />
             <span className="text-[9px] text-gray-500 mt-1">us-east-1</span>
          </div>

          {/* EU Node */}
          <div className="absolute top-1/4 right-1/3 flex flex-col items-center">
             <div className={clsx("w-3 h-3 rounded-full transition-colors duration-500", userLoc === "EU" ? "bg-green-500 shadow-[0_0_10px_lime]" : "bg-gray-600")} />
             <span className="text-[9px] text-gray-500 mt-1">eu-west-1</span>
          </div>

          {/* User Marker */}
          <motion.div 
            animate={{ left: userLoc === "US" ? "20%" : "55%", top: userLoc === "US" ? "40%" : "30%" }}
            className="absolute"
          >
             <MapPin size={24} className="text-white fill-blue-600 -mt-6 -ml-3" />
          </motion.div>
       </div>
    </div>
  );
};

// --- 10. Automated Cron Jobs ---
export const CronJobDemo: React.FC<FeatureDemoProps> = () => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
        setProgress(p => {
            if (p >= 100) {
                setLogs(l => ["Job 'clean_db' completed at " + new Date().toLocaleTimeString(), ...l.slice(0, 2)]);
                return 0;
            }
            return p + 2;
        });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-between text-xs text-gray-400 mb-2">
        <span>Next Run</span>
        <span>Every 5s</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-6">
        <motion.div 
            className="h-full bg-indigo-500" 
            style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="bg-black/40 border border-white/10 rounded-lg p-3 h-24 font-mono text-[10px] text-emerald-400 overflow-hidden flex flex-col-reverse">
        {logs.map((log, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                &gt; {log}
            </motion.div>
        ))}
        {logs.length === 0 && <span className="text-gray-600 opacity-50">Waiting for scheduler...</span>}
      </div>
    </div>
  );
};

// --- 11. Idempotency Keys ---
export const IdempotencyDemo: React.FC<FeatureDemoProps> = () => {
  const [key, setKey] = useState("ik_12345");
  const [balance, setBalance] = useState(100);
  const [log, setLog] = useState("Ready");

  const charge = () => {
    if (log.includes("Success") && log.includes(key)) {
        setLog(`Ignored duplicate request for ${key}`);
    } else {
        setBalance(b => b - 10);
        setLog(`Success! Charged $10 (Key: ${key})`);
    }
  };

  const newKey = () => {
      setKey("ik_" + Math.floor(Math.random() * 99999));
      setLog("Ready with new key");
  };

  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
        <span className="text-sm text-gray-400">Wallet Balance</span>
        <span className="text-xl font-bold text-white">${balance}</span>
      </div>

      <div className="flex gap-2">
         <div className="flex-1 bg-[#111] border border-white/10 px-3 py-2 rounded text-xs font-mono text-gray-400 flex items-center justify-between">
            {key}
            <button onClick={newKey} className="hover:text-white"><RefreshCw size={12}/></button>
         </div>
         <button onClick={charge} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm">
            Pay $10
         </button>
      </div>

      <div className="text-xs text-center min-h-[20px]" style={{ color: log.includes("Ignored") ? "#fbbf24" : log.includes("Success") ? "#34d399" : "#9ca3af" }}>
          {log}
      </div>
    </div>
  );
};

// --- 12. Feature Flag Service ---
export const FeatureFlagDemo: React.FC<FeatureDemoProps> = () => {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-400">Flag: <code className="text-indigo-400">new_dashboard_ui</code></span>
        <button onClick={() => setEnabled(!enabled)}>
            {enabled ? <ToggleLeft size={32} className="text-green-500 rotate-180" /> : <ToggleLeft size={32} className="text-gray-600" />}
        </button>
      </div>

      <div className="w-full h-32 bg-surfaceHighlight border border-white/10 rounded-xl p-4 transition-all duration-500 overflow-hidden relative">
          <AnimatePresence mode='wait'>
            {enabled ? (
                <motion.div 
                    key="new"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-2 h-full justify-center items-center"
                >
                    <div className="flex gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500" />
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500" />
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500" />
                    </div>
                    <span className="text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">NEW V2.0 INTERFACE</span>
                </motion.div>
            ) : (
                <motion.div 
                    key="old"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-2 h-full justify-center items-center opacity-50"
                >
                    <div className="w-24 h-4 bg-gray-600 rounded" />
                    <div className="w-16 h-4 bg-gray-600 rounded" />
                    <span className="text-[10px] text-gray-500 uppercase">Legacy Layout</span>
                </motion.div>
            )}
          </AnimatePresence>
      </div>
    </div>
  );
};

// --- 13. Interactive Email Logic ---
export const InteractiveEmailDemo: React.FC<FeatureDemoProps> = () => {
  const [rsvp, setRsvp] = useState<string | null>(null);

  return (
    <div className="w-full max-w-sm bg-white text-gray-900 rounded-lg overflow-hidden shadow-xl">
        <div className="bg-indigo-600 p-4 text-white flex items-center gap-2">
            <Mail size={16} />
            <span className="font-bold text-sm">New Invitation</span>
        </div>
        <div className="p-6">
            <h3 className="font-bold text-lg mb-2">Team Lunch 🌮</h3>
            <p className="text-sm text-gray-600 mb-6">Are you joining us for tacos this Friday? Please reply directly within this email.</p>
            
            {rsvp ? (
                <div className="p-3 bg-green-100 text-green-800 rounded text-center text-sm font-bold">
                    You replied: {rsvp}
                </div>
            ) : (
                <div className="flex gap-2">
                    <button onClick={() => setRsvp("Yes")} className="flex-1 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors">Yes</button>
                    <button onClick={() => setRsvp("Maybe")} className="flex-1 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">Maybe</button>
                </div>
            )}
            <div className="mt-4 text-[10px] text-gray-400 text-center">Powered by AMP for Email</div>
        </div>
    </div>
  );
};

// --- 14. PDF Generation Service ---
export const PDFGenDemo: React.FC<FeatureDemoProps> = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const generate = () => {
      setLoading(true);
      setDone(false);
      setTimeout(() => {
          setLoading(false);
          setDone(true);
      }, 2000);
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div 
        animate={{ scale: loading ? 0.9 : 1 }}
        className="w-32 h-40 bg-white rounded shadow-lg mb-6 relative overflow-hidden flex flex-col p-4 gap-2"
      >
         <div className="w-1/2 h-4 bg-gray-300 rounded" />
         <div className="w-full h-px bg-gray-200 my-2" />
         <div className="w-full h-2 bg-gray-100 rounded" />
         <div className="w-full h-2 bg-gray-100 rounded" />
         <div className="w-2/3 h-2 bg-gray-100 rounded" />
         
         {loading && (
             <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                 <RefreshCw className="animate-spin text-white" />
             </div>
         )}
         {done && (
             <div className="absolute inset-0 bg-indigo-600/90 flex items-center justify-center text-white flex-col gap-2">
                 <FileText size={32} />
                 <span className="text-xs font-bold">Ready</span>
             </div>
         )}
      </motion.div>
      
      <button 
        onClick={generate} 
        disabled={loading}
        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm disabled:opacity-50"
      >
        {loading ? "Rendering..." : done ? "Generate Again" : "Download Invoice PDF"}
      </button>
    </div>
  );
};

// --- 15. WebSocket Pub/Sub ---
export const PubSubDemo: React.FC<FeatureDemoProps> = () => {
  const [messages, setMessages] = useState<string[]>([]);
  
  const publish = () => {
      const msg = "Update " + new Date().getSeconds();
      setMessages(m => [msg, ...m].slice(0, 3));
  };

  return (
    <div className="w-full max-w-lg">
      <div className="flex justify-center mb-8">
        <button onClick={publish} className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm z-10 relative">
            <Radio size={16} /> Publish Event
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
         {[1, 2, 3].map(client => (
             <div key={client} className="flex flex-col items-center">
                 <div className="w-px h-8 bg-white/20 mb-2" />
                 <div className="w-full bg-surfaceHighlight border border-white/10 rounded-lg p-3 min-h-[80px] flex flex-col items-center">
                     <span className="text-[10px] text-gray-500 mb-2 uppercase">Subscriber {client}</span>
                     <AnimatePresence>
                         {messages.map((m, i) => i === 0 && (
                             <motion.div 
                                key={m}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-orange-500/20 text-orange-300 px-2 py-1 rounded text-xs font-mono"
                             >
                                {m}
                             </motion.div>
                         ))}
                     </AnimatePresence>
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};

// --- 16. Connection Pooling ---
export const ConnectionPoolDemo: React.FC<FeatureDemoProps> = () => {
  const [active, setActive] = useState(0);
  const [queue, setQueue] = useState(0);
  const maxPool = 3;

  const request = () => {
      if (active < maxPool) {
          setActive(a => a + 1);
          setTimeout(() => setActive(a => a - 1), 2000);
      } else {
          setQueue(q => q + 1);
      }
  };

  useEffect(() => {
      if (active < maxPool && queue > 0) {
          setQueue(q => q - 1);
          setActive(a => a + 1);
          setTimeout(() => setActive(a => a - 1), 2000);
      }
  }, [active, queue]);

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="flex gap-4">
          <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-400 uppercase">Pool (Max 3)</span>
              <div className="flex gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
                  {[1, 2, 3].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ backgroundColor: i <= active ? "#10b981" : "#374151" }}
                        className="w-8 h-12 rounded"
                      />
                  ))}
              </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-400 uppercase">Queue</span>
              <div className="flex flex-col-reverse gap-1 p-3 bg-white/5 rounded-xl border border-white/10 w-12 h-[72px] justify-start overflow-hidden relative">
                  {Array.from({ length: queue }).map((_, i) => (
                      <motion.div 
                        key={i}
                        layoutId={`q-${i}`}
                        className="w-full h-2 bg-yellow-500 rounded-full flex-shrink-0"
                      />
                  ))}
                  {queue > 5 && <div className="absolute top-0 text-[10px] text-white w-full text-center bg-red-500">+{queue - 5}</div>}
              </div>
          </div>
      </div>

      <button onClick={request} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
          New Database Query
      </button>
    </div>
  );
};

// --- 17. Sanitization Middleware ---
export const SanitizationDemo: React.FC<FeatureDemoProps> = () => {
  const [input, setInput] = useState("<script>alert('hacked')</script>");
  
  return (
    <div className="w-full max-w-md space-y-6">
      <div>
          <label className="text-xs text-red-400 mb-1 block">Malicious Input</label>
          <input 
            value={input} 
            onChange={e => setInput(e.target.value)}
            className="w-full bg-red-900/10 border border-red-500/30 text-red-200 p-2 rounded text-sm font-mono" 
          />
      </div>
      
      <div className="flex justify-center">
          <div className="bg-white/10 p-2 rounded-full">
              <ShieldAlert className="text-emerald-400" />
          </div>
      </div>

      <div>
          <label className="text-xs text-emerald-400 mb-1 block">Sanitized Output (DB Ready)</label>
          <div className="w-full bg-emerald-900/10 border border-emerald-500/30 text-emerald-200 p-2 rounded text-sm font-mono min-h-[40px]">
              {input.replace(/<[^>]*>?/gm, '')}
          </div>
      </div>
    </div>
  );
};

// --- 18. Smart Image Optimization ---
export const ImageOptDemo: React.FC<FeatureDemoProps> = () => {
  const [format, setFormat] = useState("Original");
  
  return (
    <div className="w-full flex gap-8 justify-center items-center">
        <div className="flex flex-col items-center opacity-50 scale-90">
            <div className="w-32 h-32 bg-gray-700 rounded-lg flex items-center justify-center mb-2">
                <ImageIcon size={40} className="text-gray-500" />
            </div>
            <div className="text-xs text-gray-400">PNG (2.4 MB)</div>
        </div>

        <ArrowRight className="text-gray-500 animate-pulse" />

        <div className="flex flex-col items-center">
             <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                <ImageIcon size={40} className="text-white" />
            </div>
            <div className="text-xs text-emerald-400 font-bold">AVIF (45 KB)</div>
            <div className="text-[10px] text-gray-500 mt-1">98% Reduction</div>
        </div>
    </div>
  );
};

// --- 19. Context-Aware Error Handling ---
export const ErrorHandlingDemo: React.FC<FeatureDemoProps> = () => {
  const [env, setEnv] = useState<"dev" | "prod">("dev");

  return (
    <div className="w-full max-w-md">
      <div className="flex justify-center mb-6 bg-white/5 p-1 rounded-lg inline-flex mx-auto w-full">
          <button onClick={() => setEnv("dev")} className={clsx("flex-1 text-xs py-1.5 rounded", env === "dev" ? "bg-white/10 text-white" : "text-gray-500")}>Development</button>
          <button onClick={() => setEnv("prod")} className={clsx("flex-1 text-xs py-1.5 rounded", env === "prod" ? "bg-white/10 text-white" : "text-gray-500")}>Production</button>
      </div>

      <div className="bg-[#0f0f0f] border border-red-900/30 rounded-lg overflow-hidden">
          <div className="bg-red-900/20 px-4 py-2 border-b border-red-900/30 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs font-bold text-red-400">500 Internal Server Error</span>
          </div>
          <div className="p-4 font-mono text-xs">
              {env === "dev" ? (
                  <div className="text-red-200/80 space-y-1">
                      <p>Error: Database connection timed out at pool.connect()</p>
                      <p className="text-gray-500 pl-4">at PGClient.connect (/app/node_modules/pg/lib/client.js:32:11)</p>
                      <p className="text-gray-500 pl-4">at async Service.getUser (/app/services/user.ts:45:5)</p>
                  </div>
              ) : (
                  <div className="flex flex-col items-center text-center py-4">
                      <AlertTriangle className="text-gray-600 mb-2" />
                      <p className="text-gray-400">Something went wrong.</p>
                      <p className="text-gray-600 mt-2">Request ID: <span className="text-gray-500">req_8d9s8f</span></p>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

// --- 20. AI Agent "Think" Loop ---
export const AgentLoopDemo: React.FC<FeatureDemoProps> = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
      const interval = setInterval(() => setStage(s => (s + 1) % 4), 1500);
      return () => clearInterval(interval);
  }, []);

  const steps = ["Thought", "Action", "Observation", "Answer"];

  return (
    <div className="w-full max-w-sm flex items-center gap-4">
        <div className="flex flex-col gap-4 w-full">
            {steps.map((label, i) => (
                <div key={label} className="flex items-center gap-4">
                    <motion.div 
                        animate={{ 
                            scale: stage === i ? 1.1 : 1,
                            backgroundColor: stage === i ? "#8b5cf6" : "#1f2937",
                            borderColor: stage === i ? "#a78bfa" : "transparent"
                        }}
                        className="w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-bold z-10 relative"
                    >
                        {i + 1}
                        {stage === i && <motion.div layoutId="glow" className="absolute inset-0 rounded-full bg-violet-500 blur-md -z-10" />}
                    </motion.div>
                    <div className={clsx("text-sm transition-colors", stage === i ? "text-white font-bold" : "text-gray-600")}>
                        {label}
                    </div>
                </div>
            ))}
        </div>
        
        <div className="flex-1 h-32 bg-white/5 rounded-lg p-3 text-[10px] text-gray-400 font-mono">
             {stage === 0 && "User asked about Q3 sales. I need to query the database."}
             {stage === 1 && "Running: SELECT sum(total) FROM sales WHERE quarter = 'Q3'"}
             {stage === 2 && "Result: $1.2M. Validating data integrity..."}
             {stage === 3 && "Final Response: 'Sales for Q3 totaled $1.2M.'"}
        </div>
    </div>
  );
};
