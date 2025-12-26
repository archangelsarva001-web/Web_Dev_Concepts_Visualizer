import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Search, Trash2, GitBranch, RefreshCw, 
  Filter, Key, Table, FileJson, Clock, Map, 
  Shield, Share2, Server, Activity, ArrowRight,
  HardDrive, Network, Lock, Layers, Split, Eye, EyeOff
} from 'lucide-react';
import { FeatureDemoProps } from '../types';
import clsx from 'clsx';

// --- 1. Vector + Relational Hybrid ---
export const VectorRelationalDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-lg overflow-hidden border border-white/10 rounded-lg">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/5 text-gray-400 font-mono text-xs uppercase">
          <tr>
            <th className="p-3">id</th>
            <th className="p-3">content (text)</th>
            <th className="p-3">embedding (vector)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-gray-300">
          {[
             { id: 1, text: "Apple", vec: "[0.12, 0.98, ...]" },
             { id: 2, text: "Banana", vec: "[0.33, 0.85, ...]" },
             { id: 3, text: "Carrot", vec: "[0.76, 0.11, ...]" }
          ].map(row => (
            <tr key={row.id} className="hover:bg-white/5">
              <td className="p-3 font-mono text-xs text-gray-500">{row.id}</td>
              <td className="p-3">{row.text}</td>
              <td className="p-3 font-mono text-xs text-emerald-400 bg-emerald-900/10">
                {row.vec}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-2 bg-indigo-900/20 text-[10px] text-indigo-300 text-center border-t border-indigo-500/30">
        Hybrid Schema: Storing high-dimensional vectors alongside standard scalar data.
      </div>
    </div>
  );
};

// --- 2. Change Data Capture (CDC) ---
export const CDCDemo: React.FC<FeatureDemoProps> = () => {
  const [events, setEvents] = useState<{id: number, type: string, val: string}[]>([]);
  const [dbValue, setDbValue] = useState("Original State");

  const update = () => {
    const newVal = "Update " + new Date().getSeconds();
    setDbValue(newVal);
    // Simulate WAL log picking it up
    setTimeout(() => {
        setEvents(prev => [{ id: Date.now(), type: "UPDATE", val: newVal }, ...prev.slice(0, 2)]);
    }, 600);
  };

  return (
    <div className="w-full flex items-center justify-between gap-4 max-w-lg">
      <div className="flex flex-col items-center gap-2">
         <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-center w-24">
            <Database size={24} className="mx-auto mb-2 text-blue-400" />
            <div className="text-[10px]">Postgres</div>
         </div>
         <button onClick={update} className="px-2 py-1 bg-blue-600 text-white text-xs rounded">Update Row</button>
      </div>

      <div className="flex-1 h-1 bg-white/10 relative">
          <motion.div 
             key={dbValue}
             className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full"
             initial={{ left: 0, opacity: 0 }}
             animate={{ left: "100%", opacity: 1 }}
             transition={{ duration: 1 }}
          />
      </div>

      <div className="flex flex-col items-center gap-2">
         <div className="p-4 bg-white/5 border border-white/10 rounded-lg text-center w-40 min-h-[80px] flex flex-col justify-center">
            <Activity size={24} className="mx-auto mb-2 text-yellow-400" />
            <div className="text-[10px] text-gray-500">Event Stream (Kafka)</div>
            <div className="text-xs font-mono text-yellow-200 mt-1">
                {events[0] ? `Payload: ${events[0].val}` : "Listening..."}
            </div>
         </div>
      </div>
    </div>
  );
};

// --- 3. JSONB Flexible Columns ---
export const JSONBDemo: React.FC<FeatureDemoProps> = () => {
  const [data, setData] = useState({ theme: "dark", preferences: { notifs: true } });
  const [error, setError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const parsed = JSON.parse(e.target.value);
      setData(parsed);
      setError(false);
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="w-full max-w-md border border-white/10 rounded-lg overflow-hidden">
        <div className="bg-white/5 p-2 text-xs font-mono text-gray-400 border-b border-white/10 flex justify-between">
            <span>COLUMN: settings (jsonb)</span>
            <span className={error ? "text-red-400" : "text-green-400"}>{error ? "Invalid JSON" : "Valid Binary JSON"}</span>
        </div>
        <div className="p-4 bg-[#0f0f0f]">
            <textarea 
               defaultValue={JSON.stringify(data, null, 2)}
               onChange={handleChange}
               className={clsx(
                   "w-full h-32 bg-black/50 border rounded p-2 text-xs font-mono focus:outline-none",
                   error ? "border-red-500/50 text-red-200" : "border-white/10 text-emerald-300"
               )}
            />
        </div>
        <div className="p-2 bg-white/5 text-xs text-gray-500 flex gap-4">
            <div>Parsed Keys: <span className="text-white">{Object.keys(data).length}</span></div>
            <div>Theme: <span className="text-white">{(data as any).theme || 'N/A'}</span></div>
        </div>
    </div>
  );
};

// --- 4. Graph Relationships ---
export const GraphRelDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full h-48 relative bg-[#111] border border-white/10 rounded-xl overflow-hidden flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line x1="50%" y1="50%" x2="30%" y2="30%" stroke="#374151" strokeWidth="2" />
            <line x1="50%" y1="50%" x2="70%" y2="30%" stroke="#374151" strokeWidth="2" />
            <line x1="50%" y1="50%" x2="50%" y2="80%" stroke="#374151" strokeWidth="2" />
        </svg>

        {/* Central Node */}
        <motion.div 
            className="absolute w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center z-10 shadow-[0_0_20px_rgba(79,70,229,0.5)] border border-white/20"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
        >
            <span className="text-xs font-bold text-white">User</span>
        </motion.div>

        {/* Connected Nodes */}
        <div className="absolute top-[20%] left-[25%] flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-white/10 text-[10px]">A</div>
             <span className="text-[9px] text-gray-500 mt-1">Follows</span>
        </div>
        <div className="absolute top-[20%] right-[25%] flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-white/10 text-[10px]">B</div>
             <span className="text-[9px] text-gray-500 mt-1">Follows</span>
        </div>
        <div className="absolute bottom-[10%] left-[45%] flex flex-col items-center">
             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center border border-white/10 text-[10px]">C</div>
             <span className="text-[9px] text-gray-500 mt-1">Follows</span>
        </div>
    </div>
  );
};

// --- 5. Time-Series Partitioning ---
export const TimeSeriesDemo: React.FC<FeatureDemoProps> = () => {
  const months = ["Jan", "Feb", "Mar"];
  
  return (
    <div className="w-full max-w-md flex flex-col gap-4">
        <div className="flex gap-4">
            {months.map((m, i) => (
                <div key={m} className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2 flex flex-col gap-2">
                    <div className="text-xs text-gray-400 font-bold uppercase border-b border-white/10 pb-1 flex justify-between">
                        {m} Partition
                        <HardDrive size={12} />
                    </div>
                    <div className="flex flex-col-reverse gap-0.5 h-20 bg-black/20 rounded p-1">
                        {Array.from({ length: 3 + i * 2 }).map((_, j) => (
                            <motion.div 
                                key={j}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 4 }}
                                transition={{ delay: j * 0.1 }}
                                className="w-full bg-emerald-500/50 rounded-sm"
                            />
                        ))}
                    </div>
                    <div className="text-[9px] text-gray-600 text-center">
                        {3 + i * 2}k records
                    </div>
                </div>
            ))}
        </div>
        <p className="text-center text-xs text-gray-500">Querying "Jan" only scans the first bucket.</p>
    </div>
  );
};

// --- 6. Optimistic Concurrency ---
export const OptimisticConcurrencyDemo: React.FC<FeatureDemoProps> = () => {
  const [version, setVersion] = useState(1);
  const [val, setVal] = useState("Draft");
  const [msg, setMsg] = useState("");

  const update = (user: string) => {
      // Simulate race condition check
      if (Math.random() > 0.5) {
          setMsg(`User ${user}: Update Failed (Version Mismatch)`);
      } else {
          setVersion(v => v + 1);
          setVal(`Edit by ${user}`);
          setMsg(`User ${user}: Success (v${version + 1})`);
      }
      setTimeout(() => setMsg(""), 2000);
  };

  return (
    <div className="w-full max-w-sm space-y-4">
        <div className="bg-white/5 p-3 rounded text-center border border-white/10">
            <div className="text-xs text-gray-500">Current DB State</div>
            <div className="font-bold text-white">{val}</div>
            <div className="text-[10px] text-blue-400 font-mono">Version: {version}</div>
        </div>

        <div className="flex gap-2">
            <button onClick={() => update("A")} className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded">User A Save</button>
            <button onClick={() => update("B")} className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs rounded">User B Save</button>
        </div>

        <div className="h-6 text-center text-xs font-bold" style={{ color: msg.includes("Failed") ? "#ef4444" : "#10b981" }}>
            {msg}
        </div>
    </div>
  );
};

// --- 7. Full-Text Fuzzy Search ---
export const FullTextSearchDemo: React.FC<FeatureDemoProps> = () => {
  const [query, setQuery] = useState("");
  const db = ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Cassandra", "SQLite"];
  
  const results = db.filter(d => {
      if (!query) return true;
      // Basic fuzziness simulation
      const q = query.toLowerCase();
      const t = d.toLowerCase();
      return t.includes(q) || (q.length > 2 && t.includes(q.substring(0, q.length - 1)));
  });

  return (
    <div className="w-full max-w-sm">
        <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
            <input 
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search DBs (try typos like 'postgre')..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
        </div>
        <div className="bg-surfaceHighlight rounded-lg border border-white/10 overflow-hidden">
            {results.map(r => (
                <div key={r} className="p-2 px-4 border-b border-white/5 text-sm text-gray-300 hover:bg-white/5 last:border-0">
                    {r}
                </div>
            ))}
            {results.length === 0 && <div className="p-4 text-center text-xs text-gray-500">No matches found</div>}
        </div>
    </div>
  );
};

// --- 8. Geo-Spatial Indexing ---
export const GeoSpatialDemo: React.FC<FeatureDemoProps> = () => {
  const points = [
      { id: 1, x: 20, y: 30 }, { id: 2, x: 50, y: 50 }, { id: 3, x: 80, y: 20 },
      { id: 4, x: 30, y: 70 }, { id: 5, x: 70, y: 80 }
  ];
  const [radius, setRadius] = useState(30);

  return (
    <div className="flex flex-col items-center w-full">
        <div className="relative w-64 h-48 bg-[#111] border border-white/10 rounded-lg overflow-hidden mb-4">
            {/* Center Point */}
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_0_10px_blue]" />
            
            {/* Radius Circle */}
            <div 
                className="absolute top-1/2 left-1/2 rounded-full bg-blue-500/10 border border-blue-500/30 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none"
                style={{ width: radius * 3 + 'px', height: radius * 3 + 'px' }}
            />

            {points.map(p => {
                const dist = Math.sqrt(Math.pow(p.x - 50, 2) + Math.pow(p.y - 50, 2)) * 2; // Rough scale
                const inside = dist <= radius * 3 / 2;
                return (
                    <motion.div 
                        key={p.id}
                        className={clsx("absolute w-1.5 h-1.5 rounded-full", inside ? "bg-green-400" : "bg-gray-600")}
                        style={{ left: p.x + '%', top: p.y + '%' }}
                        animate={{ scale: inside ? 1.5 : 1 }}
                    />
                );
            })}
        </div>
        <input 
            type="range" min="10" max="60" value={radius} 
            onChange={e => setRadius(Number(e.target.value))}
            className="w-48 accent-blue-500" 
        />
        <div className="text-xs text-gray-500 mt-2">Query Radius: {radius}km</div>
    </div>
  );
};

// --- 9. Soft Deletes ---
export const SoftDeletesDemo: React.FC<FeatureDemoProps> = () => {
  const [items, setItems] = useState([
      { id: 1, name: "Project Alpha", deleted: false },
      { id: 2, name: "Project Beta", deleted: true },
      { id: 3, name: "Project Gamma", deleted: false },
  ]);
  const [showDeleted, setShowDeleted] = useState(true);

  const toggleDelete = (id: number) => {
      setItems(prev => prev.map(i => i.id === id ? { ...i, deleted: !i.deleted } : i));
  };

  const visible = showDeleted ? items : items.filter(i => !i.deleted);

  return (
    <div className="w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-bold text-gray-300">Projects</h4>
            <label className="text-xs flex items-center gap-2 cursor-pointer text-gray-400 hover:text-white">
                <input type="checkbox" checked={showDeleted} onChange={e => setShowDeleted(e.target.checked)} />
                Show Deleted
            </label>
        </div>
        <div className="space-y-2">
            <AnimatePresence>
                {visible.map(item => (
                    <motion.div 
                        key={item.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={clsx(
                            "p-3 rounded border flex justify-between items-center",
                            item.deleted ? "bg-red-900/10 border-red-500/30 text-gray-500" : "bg-white/5 border-white/10 text-white"
                        )}
                    >
                        <span className={item.deleted ? "line-through" : ""}>{item.name}</span>
                        <button onClick={() => toggleDelete(item.id)} className="p-1.5 hover:bg-white/10 rounded">
                            {item.deleted ? <RefreshCw size={14} className="text-green-400"/> : <Trash2 size={14} className="text-red-400"/>}
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    </div>
  );
};

// --- 10. Database Branching ---
export const DBBranchingDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full flex items-center justify-center h-48">
        <div className="relative flex flex-col items-center gap-8">
            {/* Main */}
            <div className="flex flex-col items-center z-10">
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_blue]" />
                <div className="w-1 h-8 bg-white/20" />
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_blue]" />
                <div className="w-1 h-8 bg-white/20" />
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_blue]" />
                <span className="absolute -left-12 top-0 text-[10px] text-blue-400 font-mono">Main</span>
            </div>

            {/* Branch */}
            <svg className="absolute top-[18px] left-[6px] w-24 h-32 pointer-events-none overflow-visible">
                <path d="M 0 0 C 30 0, 30 20, 60 40" stroke="#4b5563" strokeWidth="2" fill="none" strokeDasharray="4 4" />
            </svg>

            <div className="absolute top-12 left-16 flex flex-col items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_purple]" />
                <div className="w-1 h-8 bg-white/20" />
                <div className="w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_purple]" />
                <span className="text-[10px] text-purple-400 font-mono mt-1">feat-login</span>
            </div>
        </div>
    </div>
  );
};

// --- 11. Read-Replica Routing ---
export const ReadReplicaDemo: React.FC<FeatureDemoProps> = () => {
  const [path, setPath] = useState<"write" | "read" | null>(null);

  const trigger = (type: "write" | "read") => {
      setPath(type);
      setTimeout(() => setPath(null), 1000);
  };

  return (
    <div className="w-full max-w-md flex flex-col gap-8">
        <div className="flex justify-center gap-4">
            <button onClick={() => trigger("write")} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-xs">Write (INSERT)</button>
            <button onClick={() => trigger("read")} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-xs">Read (SELECT)</button>
        </div>

        <div className="relative h-40 border border-dashed border-white/10 rounded-xl bg-black/20 p-4">
            {/* Primary */}
            <div className="absolute top-4 left-4 p-3 bg-red-900/20 border border-red-500/50 rounded flex items-center gap-2">
                <Database size={20} className="text-red-400" />
                <span className="text-[10px] text-red-200">Primary</span>
            </div>

            {/* Replica */}
            <div className="absolute bottom-4 right-4 p-3 bg-blue-900/20 border border-blue-500/50 rounded flex items-center gap-2">
                <Database size={20} className="text-blue-400" />
                <span className="text-[10px] text-blue-200">Replica</span>
            </div>
            
            {/* Sync Line */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-gray-700 -rotate-45" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-[9px] text-gray-500 px-1">Async Rep</span>

            {/* Animations */}
            {path === "write" && (
                <motion.div 
                    className="absolute w-3 h-3 bg-red-500 rounded-full"
                    initial={{ top: -10, left: "50%" }}
                    animate={{ top: 20, left: 30 }}
                />
            )}
            {path === "read" && (
                <motion.div 
                    className="absolute w-3 h-3 bg-blue-500 rounded-full"
                    initial={{ top: -10, left: "50%" }}
                    animate={{ top: 120, left: 300 }}
                />
            )}
        </div>
    </div>
  );
};

// --- 12. Materialized Views ---
export const MaterializedViewDemo: React.FC<FeatureDemoProps> = () => {
  const [source, setSource] = useState(100);
  const [view, setView] = useState(100);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
      setRefreshing(true);
      setTimeout(() => {
          setView(source);
          setRefreshing(false);
      }, 1000);
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-4">
        <div className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/10">
            <div>
                <div className="text-[10px] text-gray-500 uppercase">Base Table</div>
                <div className="text-xl font-bold text-white">${source}</div>
            </div>
            <button onClick={() => setSource(s => s + 10)} className="text-xs bg-indigo-600 px-2 py-1 rounded text-white">+ Add Sale</button>
        </div>

        <div className="flex justify-center">
             <ArrowRight className="rotate-90 text-gray-600" />
        </div>

        <div className="flex items-center justify-between p-3 bg-surfaceHighlight rounded border border-white/10">
             <div>
                <div className="text-[10px] text-gray-500 uppercase">Materialized View</div>
                <div className={clsx("text-xl font-bold transition-colors", view !== source ? "text-yellow-400" : "text-emerald-400")}>
                    ${view}
                </div>
                {view !== source && <div className="text-[9px] text-yellow-500">Stale Data</div>}
            </div>
            <button onClick={refresh} className="text-xs border border-white/20 px-2 py-1 rounded text-gray-300 hover:text-white flex items-center gap-1">
                <RefreshCw size={12} className={refreshing ? "animate-spin" : ""} /> Refresh
            </button>
        </div>
    </div>
  );
};

// --- 13. Composite Indices ---
export const CompositeIndexDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-sm">
        <div className="flex gap-2 mb-2 text-xs text-gray-400">
            <span className="flex-1">Query: WHERE last="Doe" AND first="John"</span>
        </div>
        <div className="w-full h-32 bg-[#111] border border-white/10 rounded p-2 flex gap-4 overflow-hidden relative">
            <div className="flex-1 flex flex-col gap-1 opacity-40">
                <div className="text-[9px] text-center text-gray-600 uppercase">Sequential Scan (Bad)</div>
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="h-2 w-full bg-red-900/20 rounded animate-pulse" />
                ))}
            </div>
            <div className="w-px bg-white/10" />
            <div className="flex-1 flex flex-col gap-1">
                <div className="text-[9px] text-center text-emerald-500 uppercase font-bold">Index Scan (Good)</div>
                <div className="h-full flex items-center justify-center">
                    <div className="w-full p-2 bg-emerald-900/20 border border-emerald-500/50 rounded text-center">
                        <div className="text-xs text-emerald-300">Target Row</div>
                        <div className="text-[9px] text-emerald-500">Direct Pointer</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

// --- 14. UUIDv7 Keys ---
export const UUIDv7Demo: React.FC<FeatureDemoProps> = () => {
  const [ids, setIds] = useState<{uuid: string, time: string}[]>([]);

  const generate = () => {
      const now = Date.now();
      const uuid = `018${now.toString(16).substring(0, 9)}-...`; // Mock v7 format
      setIds(prev => [{ uuid, time: new Date().toLocaleTimeString() }, ...prev.slice(0, 4)]);
  };

  return (
    <div className="w-full max-w-sm">
        <button onClick={generate} className="w-full py-2 bg-indigo-600 text-white text-xs rounded mb-4">Generate UUIDv7</button>
        <div className="space-y-2">
            {ids.map((item, i) => (
                <motion.div 
                    key={item.uuid}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-2 bg-white/5 rounded border border-white/10 flex justify-between items-center"
                >
                    <span className="font-mono text-xs text-gray-300">{item.uuid}</span>
                    <span className="text-[10px] text-gray-500 bg-black/40 px-1 rounded">{item.time}</span>
                </motion.div>
            ))}
            {ids.length === 0 && <div className="text-center text-xs text-gray-600">No IDs generated</div>}
        </div>
        <p className="mt-2 text-[10px] text-gray-500 text-center">
            UUIDv7 keys are time-sortable, improving database index locality compared to random UUIDv4.
        </p>
    </div>
  );
};

// --- 15. Polymorphic Associations ---
export const PolymorphicDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full h-40 relative flex items-center justify-center">
        {/* Comment Table */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 bg-gray-800 border border-gray-600 rounded p-2 z-10">
            <div className="text-xs font-bold text-center border-b border-gray-600 pb-1 mb-1">Comments</div>
            <div className="text-[9px] font-mono text-gray-400">id</div>
            <div className="text-[9px] font-mono text-gray-400">body</div>
            <div className="text-[9px] font-mono text-indigo-400 font-bold">entity_type</div>
            <div className="text-[9px] font-mono text-indigo-400 font-bold">entity_id</div>
        </div>

        {/* Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path d="M 130 80 C 160 80, 160 40, 200 40" stroke="#6366f1" strokeWidth="1" fill="none" />
            <path d="M 130 80 C 160 80, 160 120, 200 120" stroke="#6366f1" strokeWidth="1" fill="none" />
        </svg>

        {/* Target Tables */}
        <div className="absolute right-0 top-4 w-24 bg-blue-900/30 border border-blue-500/50 rounded p-2">
             <div className="text-[10px] text-center font-bold text-blue-300">Posts</div>
        </div>
        <div className="absolute right-0 bottom-4 w-24 bg-purple-900/30 border border-purple-500/50 rounded p-2">
             <div className="text-[10px] text-center font-bold text-purple-300">Products</div>
        </div>
    </div>
  );
};

// --- 16. Edge Caching Layer ---
export const EdgeCachingDemo: React.FC<FeatureDemoProps> = () => {
  const [status, setStatus] = useState<"idle" | "hit" | "miss">("idle");
  
  const req = () => {
      // Simulate HIT 50% of time
      const isHit = Math.random() > 0.5;
      setStatus(isHit ? "hit" : "miss");
      setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
        <button onClick={req} className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded text-xs transition-colors">
            Make Request
        </button>

        <div className="flex items-center gap-4">
            <div className={clsx("p-3 rounded border transition-all duration-300", status === "hit" ? "bg-green-500 shadow-[0_0_15px_lime] border-green-400 text-black" : "bg-gray-800 border-gray-600 text-gray-400")}>
                <div className="flex flex-col items-center">
                    <Layers size={20} />
                    <span className="text-[9px] font-bold">Redis (Edge)</span>
                </div>
            </div>

            <ArrowRight className={clsx("transition-opacity", status === "miss" ? "opacity-100 text-red-500" : "opacity-20")} />

            <div className={clsx("p-3 rounded border transition-colors duration-300", status === "miss" ? "bg-red-500/20 border-red-500 text-red-200" : "bg-gray-900 border-gray-700 text-gray-600")}>
                <div className="flex flex-col items-center">
                    <Database size={20} />
                    <span className="text-[9px]">Origin DB</span>
                </div>
            </div>
        </div>
        
        <div className="h-6">
            {status === "hit" && <span className="text-xs text-green-400 font-bold">CACHE HIT (5ms)</span>}
            {status === "miss" && <span className="text-xs text-red-400 font-bold">CACHE MISS (120ms)</span>}
        </div>
    </div>
  );
};

// --- 17. Automatic Migrations ---
export const AutoMigrationDemo: React.FC<FeatureDemoProps> = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const migrate = () => {
      setRunning(true);
      setLogs([]);
      const steps = [
          "Found 2 new migration files...",
          "Applying: 20241005_add_users...",
          "Applying: 20241006_add_vectors...",
          "Schema updated successfully."
      ];
      steps.forEach((msg, i) => {
          setTimeout(() => {
              setLogs(prev => [...prev, msg]);
              if (i === steps.length - 1) setRunning(false);
          }, i * 800);
      });
  };

  return (
    <div className="w-full max-w-sm">
        <div className="bg-black border border-gray-700 rounded-t p-2 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
        </div>
        <div className="bg-[#0c0c0c] border-x border-b border-gray-700 h-32 p-3 font-mono text-[10px] text-gray-300 overflow-y-auto">
            <div className="text-blue-400">$ prisma migrate deploy</div>
            {logs.map((l, i) => (
                <div key={i} className="mt-1">{l}</div>
            ))}
            {running && <div className="animate-pulse mt-1">_</div>}
        </div>
        <button 
            onClick={migrate} 
            disabled={running}
            className="w-full mt-2 py-2 bg-white/10 hover:bg-white/20 rounded text-xs disabled:opacity-50"
        >
            Run Migration
        </button>
    </div>
  );
};

// --- 18. Row-Level Security ---
export const RowLevelSecurityDemo: React.FC<FeatureDemoProps> = () => {
  const [user, setUser] = useState(1);
  const data = [
      { id: 101, title: "Alice's Note", owner_id: 1 },
      { id: 102, title: "Bob's Secret", owner_id: 2 },
      { id: 103, title: "Alice's Draft", owner_id: 1 },
      { id: 104, title: "Public Info", owner_id: null }, // Null = public
  ];

  return (
    <div className="w-full max-w-sm">
        <div className="flex gap-2 mb-4">
            <button onClick={() => setUser(1)} className={clsx("flex-1 text-xs py-1 rounded", user === 1 ? "bg-indigo-600 text-white" : "bg-white/5")}>As Alice (ID: 1)</button>
            <button onClick={() => setUser(2)} className={clsx("flex-1 text-xs py-1 rounded", user === 2 ? "bg-indigo-600 text-white" : "bg-white/5")}>As Bob (ID: 2)</button>
        </div>

        <div className="bg-surfaceHighlight border border-white/10 rounded overflow-hidden">
            <table className="w-full text-xs text-left">
                <thead className="bg-white/5 text-gray-500">
                    <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Title</th>
                        <th className="p-2">Owner</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {data.filter(d => d.owner_id === user || d.owner_id === null).map(row => (
                        <tr key={row.id}>
                            <td className="p-2 text-gray-500">{row.id}</td>
                            <td className="p-2 text-white">{row.title}</td>
                            <td className="p-2 text-gray-400">{row.owner_id ?? 'Public'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};

// --- 19. Data Retention Policies ---
export const DataRetentionDemo: React.FC<FeatureDemoProps> = () => {
  const [logs, setLogs] = useState<{id: number, time: number}[]>([]);

  useEffect(() => {
      // Add logs
      const addInterval = setInterval(() => {
          setLogs(prev => [{ id: Math.random(), time: Date.now() }, ...prev]);
      }, 1000);

      // Clean logs (Retention < 5s)
      const cleanInterval = setInterval(() => {
          const limit = Date.now() - 5000;
          setLogs(prev => prev.filter(l => l.time > limit));
      }, 1000);

      return () => { clearInterval(addInterval); clearInterval(cleanInterval); };
  }, []);

  return (
    <div className="w-full max-w-sm">
        <div className="text-xs text-gray-400 mb-2 flex justify-between">
            <span>Live Log Stream</span>
            <span>TTL: 5 Seconds</span>
        </div>
        <div className="h-40 bg-black/40 border border-white/10 rounded p-2 overflow-hidden relative">
            <AnimatePresence>
                {logs.map(log => (
                    <motion.div 
                        key={log.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, color: '#ef4444' }} // Turn red before dying
                        className="text-[10px] font-mono text-gray-300 mb-1"
                    >
                        [{new Date(log.time).toLocaleTimeString()}] INFO: Process Event...
                    </motion.div>
                ))}
            </AnimatePresence>
            <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </div>
    </div>
  );
};

// --- 20. Tenant Isolation ---
export const TenantIsolationDemo: React.FC<FeatureDemoProps> = () => {
  const [tenant, setTenant] = useState<"A" | "B">("A");

  return (
    <div className="w-full max-w-sm">
        <div className="flex gap-4 mb-6">
            <button onClick={() => setTenant("A")} className={clsx("flex-1 h-20 rounded-xl border-2 flex flex-col items-center justify-center transition-all", tenant === "A" ? "border-blue-500 bg-blue-500/10 text-white" : "border-white/10 text-gray-500")}>
                <div className="font-bold text-lg">Tenant A</div>
                <div className="text-[10px]">Schema: public_a</div>
            </button>
            <button onClick={() => setTenant("B")} className={clsx("flex-1 h-20 rounded-xl border-2 flex flex-col items-center justify-center transition-all", tenant === "B" ? "border-purple-500 bg-purple-500/10 text-white" : "border-white/10 text-gray-500")}>
                <div className="font-bold text-lg">Tenant B</div>
                <div className="text-[10px]">Schema: public_b</div>
            </button>
        </div>

        <div className="bg-surfaceHighlight border border-white/10 rounded p-4">
             <div className="text-xs text-gray-500 uppercase mb-2 font-bold">Visible Data</div>
             <motion.div 
                key={tenant}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2"
             >
                {tenant === "A" ? (
                    <>
                        <div className="p-2 bg-blue-900/20 text-blue-200 text-xs rounded">Order #A001 - Widget X</div>
                        <div className="p-2 bg-blue-900/20 text-blue-200 text-xs rounded">Order #A002 - Widget Y</div>
                    </>
                ) : (
                    <>
                         <div className="p-2 bg-purple-900/20 text-purple-200 text-xs rounded">Order #B999 - Gadget Z</div>
                         <div className="p-2 bg-purple-900/20 text-purple-200 text-xs rounded">Order #B998 - Gadget Q</div>
                    </>
                )}
             </motion.div>
        </div>
    </div>
  );
};