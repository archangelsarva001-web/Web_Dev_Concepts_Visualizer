import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  Search, Mic, Send, RefreshCw, Layers, WifiOff, Wifi, 
  Command, MousePointer2, Image as ImageIcon, 
  Maximize2, Share2, Copy, Terminal, Check, Sparkles
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import clsx from 'clsx';
import { FeatureDemoProps } from '../types';

// --- 1. Generative UI ---
export const GenerativeUIDemo: React.FC<FeatureDemoProps> = () => {
  const [prompt, setPrompt] = useState('');
  const [generated, setGenerated] = useState<React.ReactNode | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setGenerated(null);
    setTimeout(() => {
      const p = prompt.toLowerCase();
      if (p.includes('card')) {
        setGenerated(
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-6 rounded-2xl text-white shadow-xl">
            <h3 className="font-bold text-xl mb-2">Generated Card</h3>
            <p className="text-pink-100">This component was dynamically rendered based on your intent.</p>
          </div>
        );
      } else if (p.includes('chart')) {
        setGenerated(
           <div className="flex items-end gap-2 h-32 w-full justify-center">
             {[40, 70, 30, 85, 50].map((h, i) => (
               <motion.div 
                key={i} 
                initial={{ height: 0 }} 
                animate={{ height: `${h}%` }}
                className="w-8 bg-indigo-500 rounded-t-lg"
              />
             ))}
           </div>
        );
      } else {
        setGenerated(
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <p className="text-gray-400">Could not determine UI intent. Try "card" or "chart".</p>
          </div>
        );
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleGenerate} className="flex gap-2 mb-6">
        <input 
          type="text" 
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Type 'card' or 'chart'..."
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
          <RefreshCw size={18} className={clsx({ "animate-spin": loading })} />
        </button>
      </form>
      <div className="min-h-[160px] flex items-center justify-center border-2 border-dashed border-white/10 rounded-xl p-4">
        {loading ? <span className="text-sm text-gray-500">Generating component...</span> : generated || <span className="text-sm text-gray-500">Result appears here</span>}
      </div>
    </div>
  );
};

// --- 2. View Transitions ---
export const ViewTransitionsDemo: React.FC<FeatureDemoProps> = () => {
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const items = [1, 2, 3];

  return (
    <div className="w-full max-w-sm bg-surfaceHighlight border border-white/10 rounded-xl overflow-hidden h-64 relative">
      <AnimatePresence mode='wait'>
        {view === 'list' ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="p-4 space-y-3"
          >
            <h4 className="text-sm font-medium text-gray-400 mb-2">Recent Items</h4>
            {items.map(i => (
              <motion.div
                layoutId={`vt-item-${i}`}
                key={i}
                onClick={() => { setSelectedId(i); setView('detail'); }}
                className="h-12 bg-white/5 rounded-lg flex items-center px-4 cursor-pointer hover:bg-white/10"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 mr-3">{i}</div>
                <div className="h-2 w-20 bg-white/10 rounded" />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="p-0 h-full flex flex-col"
          >
            <motion.div layoutId={`vt-item-${selectedId}`} className="h-32 bg-indigo-600 p-4 flex items-end">
               <h2 className="text-2xl font-bold text-white">Item {selectedId}</h2>
            </motion.div>
            <div className="p-4 flex-1 bg-surfaceHighlight">
              <button onClick={() => setView('list')} className="text-xs text-indigo-400 mb-4">&larr; Back</button>
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/10 rounded" />
                <div className="h-2 w-2/3 bg-white/10 rounded" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 3. Client-Side Vector Search ---
export const VectorSearchDemo: React.FC<FeatureDemoProps> = () => {
  const [query, setQuery] = useState('');
  // Mock embeddings logic: mapping keywords to items
  const data = [
    { id: 1, name: 'Apple', tags: ['red', 'fruit', 'sweet'] },
    { id: 2, name: 'Lemon', tags: ['yellow', 'sour', 'citrus'] },
    { id: 3, name: 'Cucumber', tags: ['green', 'vegetable', 'fresh'] },
    { id: 4, name: 'Chili', tags: ['red', 'spicy', 'hot'] },
  ];

  const results = query ? data.filter(item => {
    const q = query.toLowerCase();
    // Semantic mock: search "hot" matches "chili" even if name doesn't match
    return item.name.toLowerCase().includes(q) || item.tags.some(t => t.includes(q));
  }) : data;

  return (
    <div className="w-full max-w-sm">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
        <input 
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Try 'yellow', 'spicy', 'sour'..."
          className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <AnimatePresence>
          {results.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-3 bg-white/5 rounded-lg border border-white/5"
            >
              <div className="font-medium text-gray-200">{item.name}</div>
              <div className="flex gap-1 mt-2">
                {item.tags.map(t => <span key={t} className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded text-gray-400">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- 4. Optimistic UI Updates ---
export const OptimisticUIDemo: React.FC<FeatureDemoProps> = () => {
  const [likes, setLikes] = useState(128);
  const [isLiked, setIsLiked] = useState(false);
  const [pending, setPending] = useState(false);

  const handleToggle = () => {
    // Optimistic Update
    const prevLikes = likes;
    const prevLiked = isLiked;
    
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
    setPending(true);

    // Simulate Network Request
    setTimeout(() => {
      // 20% chance of failure
      if (Math.random() > 0.8) {
        setIsLiked(prevLiked);
        setLikes(prevLikes);
        alert("Network Error: Reverted!");
      }
      setPending(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center">
      <button 
        onClick={handleToggle}
        disabled={pending}
        className={clsx(
          "flex items-center gap-3 px-6 py-3 rounded-full text-xl font-bold transition-all duration-200 active:scale-95",
          isLiked ? "bg-red-500 text-white shadow-lg shadow-red-500/20" : "bg-white/10 text-gray-300 hover:bg-white/20"
        )}
      >
        <div className={clsx("transition-transform", isLiked && "scale-125")}>♥</div>
        <span>{likes}</span>
      </button>
      <div className="mt-4 h-6 text-xs font-mono text-gray-500 flex items-center gap-2">
        {pending && (
          <>
            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            Syncing to DB...
          </>
        )}
      </div>
    </div>
  );
};

// --- 5. Bi-directional Infinite Scroll ---
export const InfiniteScrollDemo: React.FC<FeatureDemoProps> = () => {
  const [messages, setMessages] = useState([4, 5, 6, 7]);
  const [loadingTop, setLoadingTop] = useState(false);
  
  const loadPrev = () => {
    setLoadingTop(true);
    setTimeout(() => {
      setMessages(prev => [prev[0]-3, prev[0]-2, prev[0]-1, ...prev]);
      setLoadingTop(false);
    }, 1000);
  };

  return (
    <div className="w-full max-w-sm h-64 bg-surfaceHighlight rounded-xl border border-white/10 flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth relative">
        <button 
          onClick={loadPrev}
          className="w-full py-2 text-xs text-indigo-400 hover:bg-white/5 rounded mb-2 transition-colors"
        >
          {loadingTop ? "Loading..." : "Load Previous Messages"}
        </button>
        {messages.map((m) => (
          <motion.div 
            key={m} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
              "p-3 rounded-lg max-w-[80%] text-sm",
              m % 2 === 0 ? "bg-indigo-600/20 text-indigo-200 self-end ml-auto" : "bg-white/5 text-gray-300"
            )}
          >
            Message #{m}
          </motion.div>
        ))}
        <div className="h-4" /> {/* Spacer */}
      </div>
    </div>
  );
};

// --- 6. WebGPU 3D Visuals ---
const SpinningShape = () => {
  const mesh = useRef<any>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.6;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={mesh} visible args={[1, 100, 200]} scale={2}>
        <MeshDistortMaterial
          color="#8b5cf6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
        />
      </Sphere>
    </Float>
  );
};

export const WebGPUDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full h-64 rounded-xl overflow-hidden bg-black relative">
       <Canvas>
         {/* @ts-ignore */}
         <ambientLight intensity={0.5} />
         {/* @ts-ignore */}
         <directionalLight position={[10, 10, 5]} intensity={1} />
         <SpinningShape />
       </Canvas>
       <div className="absolute bottom-2 left-2 text-[10px] text-white/50 px-2 py-1 bg-black/50 rounded backdrop-blur-sm">
         React Three Fiber
       </div>
    </div>
  );
};

// --- 7. Islands Architecture ---
export const IslandsDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-md p-4 bg-white text-gray-900 rounded-xl font-sans relative">
      <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
      <div className="mb-4">
        <h3 className="font-bold text-lg">Static Header</h3>
        <p className="text-sm text-gray-600">This content is rendered on the server (0 JS).</p>
      </div>
      
      {/* The Island */}
      <div className="p-4 bg-yellow-100 rounded-lg border-2 border-yellow-400 border-dashed relative">
        <div className="absolute -top-3 right-4 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
          Interactive Island
        </div>
        <p className="text-sm font-medium mb-2">Buy Button (Hydrated)</p>
        <button 
          onClick={() => alert("Interactivity working!")}
          className="bg-black text-white px-4 py-2 rounded text-sm hover:scale-105 transition-transform"
        >
          Add to Cart
        </button>
      </div>

      <div className="mt-4">
        <p className="text-sm text-gray-600">More static content footer. No hydration cost here.</p>
      </div>
    </div>
  );
};

// --- 8. Offline-First PWA ---
export const OfflineDemo: React.FC<FeatureDemoProps> = () => {
  const [online, setOnline] = useState(true);

  return (
    <div className="w-full max-w-sm bg-surfaceHighlight rounded-xl overflow-hidden border border-white/10 relative">
      <div className={clsx(
        "absolute top-0 left-0 right-0 py-1 text-center text-xs font-bold transition-transform duration-300",
        online ? "-translate-y-full bg-green-500" : "translate-y-0 bg-red-500"
      )}>
        {online ? 'Online' : 'You are currently offline'}
      </div>
      
      <div className="p-6 pt-8 flex flex-col items-center">
        <div className="mb-6 p-4 rounded-full bg-white/5">
          {online ? <Wifi size={32} className="text-green-400" /> : <WifiOff size={32} className="text-red-400" />}
        </div>
        <button 
          onClick={() => setOnline(!online)}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white transition-colors"
        >
          Toggle Network Status
        </button>
        <p className="mt-4 text-xs text-gray-500 text-center">
          {online ? "App is fetching live data." : "App is serving cached content from Service Worker."}
        </p>
      </div>
    </div>
  );
};

// --- 9. Command Palette ---
export const CommandPaletteDemo: React.FC<FeatureDemoProps> = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    }
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <div className="w-full h-40 flex items-center justify-center bg-surfaceHighlight rounded-xl border border-white/10 relative">
      <div className="text-sm text-gray-400 flex items-center gap-2">
        Press <kbd className="bg-white/10 px-2 py-1 rounded text-white font-mono text-xs">Cmd+K</kbd> to open
      </div>
      
      <button 
        onClick={() => setOpen(true)}
        className="absolute bottom-4 right-4 bg-indigo-600 p-2 rounded-full text-white shadow-lg md:hidden"
      >
        <Command size={16} />
      </button>

      <AnimatePresence>
        {open && (
          <div className="absolute inset-0 z-10 flex items-start justify-center pt-4" onClick={() => setOpen(false)}>
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               onClick={e => e.stopPropagation()}
               className="w-[90%] bg-surface border border-white/20 shadow-2xl rounded-xl overflow-hidden"
             >
               <div className="p-3 border-b border-white/10 flex items-center gap-2">
                 <Search size={14} className="text-gray-500" />
                 <input autoFocus placeholder="What do you need?" className="bg-transparent w-full text-sm text-white focus:outline-none" />
               </div>
               <div className="p-2 space-y-1">
                 {['Go to Dashboard', 'Create New Project', 'Switch Theme'].map(item => (
                   <div key={item} className="px-3 py-2 text-sm text-gray-300 hover:bg-indigo-600/20 hover:text-indigo-300 rounded cursor-pointer transition-colors">
                     {item}
                   </div>
                 ))}
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 10. Magic Cursor ---
export const MagicCursorDemo: React.FC<FeatureDemoProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div 
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="w-full h-48 bg-surfaceHighlight border border-white/10 rounded-xl relative overflow-hidden cursor-none flex items-center justify-center"
    >
      <div className="text-sm text-gray-500 pointer-events-none">Move mouse here</div>
      {hovering && (
        <>
          <motion.div 
            className="absolute w-8 h-8 rounded-full border border-indigo-400 pointer-events-none z-10"
            animate={{ x: pos.x - 16, y: pos.y - 16 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
          />
          <motion.div 
            className="absolute w-2 h-2 bg-indigo-500 rounded-full pointer-events-none z-10"
            animate={{ x: pos.x - 4, y: pos.y - 4 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
          />
        </>
      )}
    </div>
  );
};

// --- 11. Text-to-Speech ---
export const TTSDemo: React.FC<FeatureDemoProps> = () => {
  const [text, setText] = useState('Welcome to the future of frontend.');
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (!window.speechSynthesis) return alert("Browser not supported");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-sm space-y-3">
      <textarea 
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none h-24"
      />
      <button 
        onClick={speak}
        disabled={speaking}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm transition-colors"
      >
        {speaking ? <span className="animate-pulse">Speaking...</span> : <><Mic size={16} /> Read Aloud</>}
      </button>
    </div>
  );
};

// --- 12. Container Queries ---
export const ContainerQueriesDemo: React.FC<FeatureDemoProps> = () => {
  const [width, setWidth] = useState(300);

  return (
    <div className="flex flex-col items-center w-full">
      <input 
        type="range" min="200" max="500" value={width} 
        onChange={e => setWidth(Number(e.target.value))}
        className="w-full mb-4 accent-indigo-500" 
      />
      
      <div 
        style={{ width: `${width}px` }} 
        className="cq-container bg-surfaceHighlight border border-white/10 rounded-xl p-4 transition-all duration-300 mx-auto"
      >
        {/* The child uses @container style logic defined in global CSS in index.html */}
        <div className="cq-child bg-purple-600 rounded-lg p-4 flex flex-col items-center gap-3 transition-colors duration-500">
          <div className="w-10 h-10 bg-white/20 rounded-full flex-shrink-0" />
          <div className="text-center">
            <h4 className="cq-text text-white font-bold text-sm">Adaptive Component</h4>
            <p className="text-[10px] text-white/80">I change layout & color based on my parent's width, not the viewport!</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">Width: {width}px (Breakpoint at 400px)</p>
    </div>
  );
};

// --- 13. Glassmorphism 2.0 ---
export const GlassmorphismDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full h-48 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-xl relative flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
      
      {/* Glass Card */}
      <div className="relative w-64 h-32 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-4 flex flex-col justify-between">
        <div className="flex justify-between items-center">
           <div className="h-6 w-10 bg-white/30 rounded" />
           <div className="h-6 w-6 bg-white/30 rounded-full" />
        </div>
        <div>
           <div className="h-3 w-3/4 bg-white/40 rounded mb-2" />
           <div className="h-3 w-1/2 bg-white/40 rounded" />
        </div>
      </div>
      
      <div className="absolute top-4 left-4 w-16 h-16 bg-blue-500 rounded-full mix-blend-overlay filter blur-xl opacity-70 animate-pulse" />
      <div className="absolute bottom-4 right-4 w-20 h-20 bg-purple-500 rounded-full mix-blend-overlay filter blur-xl opacity-70 animate-pulse" />
    </div>
  );
};

// --- 14. Intelligent Form Prefill ---
export const FormPrefillDemo: React.FC<FeatureDemoProps> = () => {
  const [form, setForm] = useState({ name: '', email: '', job: '' });
  
  const autoFill = () => {
    setForm({ name: 'Alex Frontend', email: 'alex@example.com', job: 'Senior React Dev' });
  };

  return (
    <div className="w-full max-w-sm space-y-3">
      <button 
        onClick={autoFill}
        className="w-full py-2 bg-blue-600/20 text-blue-300 border border-blue-500/30 rounded-lg text-sm mb-4 hover:bg-blue-600/30 transition-colors flex items-center justify-center gap-2"
      >
        <Sparkles size={14} /> Smart Autofill
      </button>
      
      {['name', 'email', 'job'].map(field => (
        <div key={field} className="relative">
          <label className="text-xs text-gray-500 uppercase font-bold ml-1">{field}</label>
          <input 
            type="text" 
            value={form[field as keyof typeof form]} 
            readOnly
            className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" 
          />
        </div>
      ))}
    </div>
  );
};

// --- 15. Collaborative Cursors ---
export const CollaborativeCursorsDemo: React.FC<FeatureDemoProps> = () => {
  const [cursors, setCursors] = useState<{id: number, x: number, y: number, color: string}[]>([
    { id: 1, x: 20, y: 20, color: '#ef4444' },
    { id: 2, x: 80, y: 50, color: '#3b82f6' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursors(prev => prev.map(c => ({
        ...c,
        x: Math.max(0, Math.min(100, c.x + (Math.random() - 0.5) * 20)),
        y: Math.max(0, Math.min(100, c.y + (Math.random() - 0.5) * 20)),
      })));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-48 bg-surfaceHighlight border border-white/10 rounded-xl relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-bold text-4xl opacity-10">
        CANVAS
      </div>
      {cursors.map(c => (
        <div 
          key={c.id}
          className="absolute transition-all duration-700 ease-in-out z-10"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
        >
          <MousePointer2 fill={c.color} className="text-white" size={24} />
          <span className="absolute left-4 top-4 text-[10px] font-bold px-1 rounded text-white" style={{ backgroundColor: c.color }}>
            User {c.id}
          </span>
        </div>
      ))}
    </div>
  );
};

// --- 16. Dynamic OG Images ---
export const DynamicOGDemo: React.FC<FeatureDemoProps> = () => {
  const [title, setTitle] = useState('My Awesome Post');
  
  return (
    <div className="w-full max-w-sm">
      <input 
        type="text" 
        value={title} 
        onChange={e => setTitle(e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white mb-4"
        placeholder="Enter post title..."
      />
      
      <div className="aspect-[1.91/1] w-full bg-slate-900 rounded-lg border border-slate-700 relative overflow-hidden flex flex-col justify-center p-8 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500" />
        <h2 className="text-3xl font-bold text-white leading-tight">{title || 'Title'}</h2>
        <div className="mt-4 flex items-center gap-2">
           <div className="w-6 h-6 rounded-full bg-indigo-500" />
           <span className="text-slate-400 text-xs font-mono">author.com</span>
        </div>
        <div className="absolute bottom-4 right-4 text-[10px] text-slate-600 border border-slate-800 px-2 py-1 rounded">
          1200 x 630
        </div>
      </div>
    </div>
  );
};

// --- 17. Scroll-Driven Animations ---
export const ScrollDrivenDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full h-48 bg-surfaceHighlight border border-white/10 rounded-xl overflow-y-auto relative scroll-smooth group">
      {/* Progress Bar (Sticky) */}
      <div className="sticky top-0 left-0 h-1 bg-white/10 w-full z-10">
        <div className="h-full bg-indigo-500 w-[0%] group-hover:w-full transition-[width] duration-[2s] ease-linear" /> 
        {/* Mocking scroll timeline without complex CSS setup for demo brevity, visualized on hover to simulate scroll action or just CSS scroll-timeline if supported */}
      </div>

      <div className="p-4 space-y-8">
        <p className="text-center text-xs text-gray-500">Scroll down &darr;</p>
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-24 bg-white/5 rounded-lg flex items-center justify-center text-2xl font-bold text-white/20 transform transition-all hover:scale-105 hover:bg-white/10 hover:text-white/50">
            {i}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 18. Skeleton Loading ---
export const SkeletonDemo: React.FC<FeatureDemoProps> = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-medium text-gray-400">User Profile</h4>
        <button onClick={() => setLoading(!loading)} className="text-xs text-indigo-400 hover:text-indigo-300">
          Toggle Loading
        </button>
      </div>

      <div className="p-4 bg-surfaceHighlight border border-white/10 rounded-xl flex gap-4">
        {loading ? (
          <div className="w-12 h-12 rounded-full bg-white/10 animate-pulse flex-shrink-0" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
            JD
          </div>
        )}
        
        <div className="flex-1 space-y-2">
          {loading ? (
            <>
              <div className="h-4 bg-white/10 rounded w-3/4 animate-pulse" />
              <div className="h-3 bg-white/10 rounded w-1/2 animate-pulse" />
            </>
          ) : (
            <>
              <div className="font-bold text-white">John Doe</div>
              <div className="text-xs text-gray-400">Software Engineer</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// --- 19. Code Block ---
export const CodeBlockDemo: React.FC<FeatureDemoProps> = () => {
  const code = `function hello() {\n  console.log("World");\n}`;
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-sm relative group">
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={copy} className="p-1.5 bg-white/10 hover:bg-white/20 rounded text-gray-300">
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="bg-[#1e1e1e] p-4 rounded-xl text-sm font-mono text-gray-300 border border-white/10 overflow-x-auto">
        <code>
          <span className="text-blue-400">function</span> <span className="text-yellow-400">hello</span>() {'{'}{'\n'}
          {'  '}<span className="text-blue-400">console</span>.<span className="text-yellow-400">log</span>(<span className="text-green-400">"World"</span>);{'\n'}
          {'}'}
        </code>
      </pre>
    </div>
  );
};

// --- 20. Theme-Aware Favicons ---
export const FaviconDemo: React.FC<FeatureDemoProps> = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <div className="w-full bg-[#333] h-8 rounded-t-lg flex items-center px-2 gap-2 max-w-xs">
         <div className="flex gap-1.5">
           <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
           <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
           <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
         </div>
         {/* Mock Tab */}
         <div className="bg-[#1e1e1e] h-6 px-3 rounded-t-md text-[10px] text-gray-300 flex items-center gap-2 ml-2">
            <div className={clsx("w-3 h-3 rounded-sm transition-colors", active ? "bg-indigo-500" : "bg-gray-500")} />
            My App
         </div>
      </div>
      <div className="w-full max-w-xs h-32 bg-[#1e1e1e] border-x border-b border-[#333] rounded-b-lg flex items-center justify-center">
        <button 
          onClick={() => setActive(!active)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded transition-colors"
        >
          Toggle Notification State
        </button>
      </div>
      <p className="mt-4 text-xs text-gray-500 text-center">
        Demonstrates changing the browser tab icon (favicon) dynamically based on app state.
      </p>
    </div>
  );
};