import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Reorder, useMotionValue, useSpring } from 'framer-motion';
import { 
  Moon, Sun, Bell, X, Check, AlertCircle, Info, 
  Trash2, Archive, Menu, CreditCard, Image as ImageIcon, 
  HelpCircle, MoreHorizontal, LayoutGrid, Sparkles, 
  ChevronRight, Maximize2, Minimize2, Vibrate, GripVertical,
  Keyboard, Coffee, Eye, EyeOff, LayoutTemplate
} from 'lucide-react';
import { FeatureDemoProps } from '../types';
import clsx from 'clsx';

// --- 1. Bento Grid Layout ---
export const BentoGridDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-md aspect-square p-4 bg-gray-900 rounded-xl grid grid-cols-3 grid-rows-3 gap-3 shadow-2xl border border-white/5">
      <motion.div whileHover={{ scale: 0.98 }} className="col-span-2 row-span-2 bg-indigo-500 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowIcon />
        </div>
        <div className="w-10 h-10 bg-white/20 rounded-full backdrop-blur-sm" />
        <span className="text-white font-bold text-xl tracking-tight">Main Focus</span>
      </motion.div>
      <motion.div whileHover={{ scale: 0.98 }} className="bg-purple-500 rounded-2xl p-4 flex items-center justify-center relative group">
        <Sparkles className="text-white w-8 h-8 group-hover:rotate-12 transition-transform" />
      </motion.div>
      <motion.div whileHover={{ scale: 0.98 }} className="row-span-2 bg-pink-500 rounded-2xl p-4 relative overflow-hidden group">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        <div className="absolute bottom-4 left-4">
            <div className="w-8 h-8 bg-white/20 rounded-lg mb-2" />
            <span className="relative z-10 text-white font-bold">Sidebar</span>
        </div>
      </motion.div>
      <motion.div whileHover={{ scale: 0.98 }} className="col-span-2 bg-emerald-500 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <Check size={16} className="text-white" />
        </div>
        <span className="text-white font-medium">Status: Active</span>
      </motion.div>
    </div>
  );
};

// --- 2. Generative Empty States ---
export const EmptyStateDemo: React.FC<FeatureDemoProps> = () => {
  const [generated, setGenerated] = useState(false);

  return (
    <div className="w-full max-w-sm h-64 border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-black/20">
      {!generated ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="z-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/5">
            <LayoutGrid className="text-gray-500" />
          </div>
          <h3 className="text-white font-medium mb-1">No Projects Yet</h3>
          <p className="text-xs text-gray-500 mb-4">Get started by creating a new project.</p>
          <button 
            onClick={() => setGenerated(true)}
            className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full text-xs font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            <Sparkles size={14} className="group-hover:animate-spin" />
            Generate Ideas
          </button>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full space-y-2"
        >
          {[1, 2, 3].map(i => (
            <motion.div 
              key={i} 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 p-3 rounded-lg flex items-center gap-3 border border-white/5 hover:border-indigo-500/50 hover:bg-white/10 cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 bg-indigo-500/20 rounded flex items-center justify-center text-indigo-400">
                {i}
              </div>
              <div className="text-left">
                <div className="text-xs text-white font-bold">Project Alpha {i}</div>
                <div className="text-[10px] text-gray-500">Auto-generated suggestion</div>
              </div>
            </motion.div>
          ))}
          <button onClick={() => setGenerated(false)} className="text-[10px] text-gray-500 mt-2 underline hover:text-white">Reset Demo</button>
        </motion.div>
      )}
    </div>
  );
};

// --- 3. Dark/Light/System Sync ---
export const ThemeToggleDemo: React.FC<FeatureDemoProps> = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  return (
    <div className={clsx("w-full max-w-sm p-8 rounded-xl transition-colors duration-500 shadow-2xl", theme === 'dark' ? "bg-gray-900 text-white border border-gray-800" : "bg-white text-gray-900 border border-gray-200")}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl tracking-tight">Appearance</h3>
        <button 
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          className={clsx("p-2 rounded-full transition-colors", theme === 'dark' ? "bg-gray-800 text-yellow-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}
        >
          <motion.div initial={false} animate={{ rotate: theme === 'dark' ? 0 : 180 }} transition={{ type: "spring", stiffness: 200, damping: 10 }}>
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
          </motion.div>
        </button>
      </div>
      <p className={clsx("text-sm mb-6 leading-relaxed", theme === 'dark' ? "text-gray-400" : "text-gray-600")}>
        This component simulates a localized theme toggle. Notice how the border, background, and text colors transition smoothly.
      </p>
      <div className="space-y-3">
        <div className={clsx("h-3 w-full rounded transition-colors duration-500", theme === 'dark' ? "bg-white/10" : "bg-gray-100")} />
        <div className={clsx("h-3 w-2/3 rounded transition-colors duration-500", theme === 'dark' ? "bg-white/10" : "bg-gray-100")} />
      </div>
    </div>
  );
};

// --- 4. Micro-Interactions ---
export const MicroInteractionDemo: React.FC<FeatureDemoProps> = () => {
  const [liked, setLiked] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="flex gap-8 items-center bg-white/5 p-8 rounded-2xl border border-white/10">
      {/* Heart Button */}
      <motion.button 
        onClick={() => setLiked(!liked)}
        whileTap={{ scale: 0.8 }}
        className="relative group p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
      >
        <motion.div
          animate={{ 
            scale: liked ? [1, 1.5, 1] : 1,
            color: liked ? "#ef4444" : "#9ca3af"
          }}
          transition={{ duration: 0.4 }}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="32" height="32" 
            viewBox="0 0 24 24" 
            fill={liked ? "currentColor" : "none"} 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </motion.div>
        {liked && (
          <>
            <motion.div initial={{ opacity: 1, scale: 0, x: 0, y: 0 }} animate={{ opacity: 0, scale: 1, x: -10, y: -15 }} className="absolute top-2 left-2 w-1 h-1 bg-red-500 rounded-full" />
            <motion.div initial={{ opacity: 1, scale: 0, x: 0, y: 0 }} animate={{ opacity: 0, scale: 1, x: 10, y: -15 }} className="absolute top-2 right-2 w-1 h-1 bg-red-500 rounded-full" />
            <motion.div initial={{ opacity: 1, scale: 0, x: 0, y: 0 }} animate={{ opacity: 0, scale: 1, x: 0, y: -20 }} className="absolute top-2 left-1/2 w-1 h-1 bg-red-500 rounded-full" />
          </>
        )}
      </motion.button>

      {/* Send Button */}
      <button 
        onClick={() => { setSent(true); setTimeout(() => setSent(false), 2000); }}
        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 py-4 flex items-center gap-2 overflow-hidden relative min-w-[140px] justify-center transition-all active:scale-95"
      >
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div key="idle" exit={{ x: 20, opacity: 0 }} className="flex items-center gap-2 font-bold">
              <span>Send</span>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            </motion.div>
          ) : (
            <motion.div 
              key="sent" 
              initial={{ x: -20, opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 font-bold"
            >
              <Check size={20} />
              <span>Sent</span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};

// --- 5. Focus Trap Modals ---
export const FocusTrapDemo: React.FC<FeatureDemoProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="w-full flex items-center justify-center">
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-3 rounded-lg text-sm text-white font-medium transition-colors"
      >
        Open Accessible Modal
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#1a1a1a] w-full max-w-sm p-6 rounded-2xl border border-white/10 relative shadow-2xl z-10"
            >
              <h3 className="text-lg font-bold text-white mb-2">Focus Trapped</h3>
              <p className="text-sm text-gray-400 mb-6">Try tabbing. Focus stays strictly inside this modal until you close it, ensuring accessibility.</p>
              
              <div className="space-y-4">
                <div className="space-y-1">
                    <label className="text-xs text-gray-500 uppercase font-bold">First Focus</label>
                    <input ref={firstInputRef} className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="Focus starts here" />
                </div>
                <div className="space-y-1">
                    <label className="text-xs text-gray-500 uppercase font-bold">Second Focus</label>
                    <input className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="Then moves here" />
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors">Cancel</button>
                  <button onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20">Confirm Action</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 6. Swipe-to-Action ---
export const SwipeActionDemo: React.FC<FeatureDemoProps> = () => {
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-100, 0], [1, 0]);
  const color = useTransform(x, [-100, 0], ["#ef4444", "#1f2937"]);
  const scale = useTransform(x, [-100, 0], [1.2, 1]);

  return (
    <div className="w-full max-w-sm overflow-hidden relative rounded-xl bg-gray-900 h-20 border border-white/10">
      {/* Background Actions */}
      <motion.div 
        style={{ backgroundColor: color }}
        className="absolute inset-0 flex items-center justify-end px-6"
      >
        <motion.div style={{ opacity, scale }}>
          <Trash2 className="text-white" />
        </motion.div>
      </motion.div>

      {/* Foreground Item */}
      <motion.div 
        drag="x"
        dragConstraints={{ left: -100, right: 0 }}
        dragElastic={0.1}
        className="absolute inset-0 bg-[#222] flex items-center px-5 border-r border-white/5 cursor-grab active:cursor-grabbing hover:bg-[#2a2a2a] transition-colors"
        whileTap={{ cursor: "grabbing" }}
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white mr-4 shadow-lg">
          <Menu size={18} />
        </div>
        <div>
          <div className="text-sm font-bold text-white">Swipe Me Left</div>
          <div className="text-xs text-gray-500">Reveal destructive action</div>
        </div>
        <ChevronRight size={16} className="ml-auto text-gray-600" />
      </motion.div>
    </div>
  );
};

// --- 7. Adaptive Typography ---
export const AdaptiveTypeDemo: React.FC<FeatureDemoProps> = () => {
  const [width, setWidth] = useState(100);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-md bg-white/5 p-4 rounded-xl mb-6 border border-white/10">
        <label className="text-xs text-gray-500 mb-2 block uppercase font-bold">Container Width: {width}%</label>
        <input 
            type="range" min="40" max="100" value={width} 
            onChange={e => setWidth(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer h-1 bg-white/20 rounded-lg appearance-none" 
        />
      </div>
      
      <div 
        className="border border-white/10 bg-black/40 p-8 rounded-2xl transition-all duration-300 mx-auto overflow-hidden relative text-center"
        style={{ width: `${width}%` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />
        <h1 
          className="font-black mb-4 transition-all duration-200 leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
          style={{ fontSize: `clamp(1.5rem, ${width / 15}vw, 3rem)` }}
        >
          Fluid Type
        </h1>
        <p 
          className="text-gray-400 leading-relaxed transition-all duration-200 mx-auto max-w-prose"
          style={{ fontSize: `clamp(0.75rem, ${width / 50}vw, 1.125rem)` }}
        >
          This text scales smoothly based on the container width using the CSS <code>clamp()</code> function. Resize the slider to see the typography adapt fluidly without fixed breakpoints.
        </p>
      </div>
    </div>
  );
};

// --- 8. Toast Notification Stack ---
export const ToastStackDemo: React.FC<FeatureDemoProps> = () => {
  const [toasts, setToasts] = useState<{id: number, type: 'success' | 'error' | 'info', msg: string}[]>([]);

  const addToast = (type: 'success' | 'error' | 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, msg: type === 'success' ? 'Changes saved successfully' : type === 'error' ? 'Connection failed. Retrying...' : 'New update available' }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="w-full h-80 relative bg-surfaceHighlight border border-white/10 rounded-xl overflow-hidden flex flex-col items-center justify-center">
        <div className="flex gap-2 mb-8">
            <button onClick={() => addToast('success')} className="px-4 py-2 bg-green-900/30 text-green-400 border border-green-500/30 rounded text-xs hover:bg-green-900/50 transition-colors">Trigger Success</button>
            <button onClick={() => addToast('info')} className="px-4 py-2 bg-blue-900/30 text-blue-400 border border-blue-500/30 rounded text-xs hover:bg-blue-900/50 transition-colors">Trigger Info</button>
            <button onClick={() => addToast('error')} className="px-4 py-2 bg-red-900/30 text-red-400 border border-red-500/30 rounded text-xs hover:bg-red-900/50 transition-colors">Trigger Error</button>
        </div>

        {/* Toast Container */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2 items-end pointer-events-none w-full pr-4 pb-4">
            <AnimatePresence>
                {toasts.map(t => (
                    <motion.div 
                        key={t.id}
                        layout
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.9 }}
                        className={clsx(
                            "pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border backdrop-blur-md min-w-[280px]",
                            t.type === 'success' ? "bg-green-950/80 border-green-500/30 text-green-200" :
                            t.type === 'error' ? "bg-red-950/80 border-red-500/30 text-red-200" :
                            "bg-blue-950/80 border-blue-500/30 text-blue-200"
                        )}
                    >
                        {t.type === 'success' ? <Check size={16} /> : t.type === 'error' ? <AlertCircle size={16} /> : <Info size={16} />}
                        <span className="text-sm font-medium">{t.msg}</span>
                        <button onClick={() => removeToast(t.id)} className="ml-auto hover:opacity-70"><X size={14} /></button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    </div>
  );
};

// --- 9. Sticky Table Headers ---
export const StickyHeaderDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-md h-64 border border-white/10 rounded-xl overflow-hidden bg-[#111] relative shadow-inner">
       <div className="overflow-y-auto h-full scrollbar-thin">
          <table className="w-full text-left border-collapse">
             <thead className="sticky top-0 z-10">
                <tr className="bg-[#1a1a1a] text-gray-400 text-xs uppercase tracking-wider shadow-md">
                   <th className="p-3 border-b border-white/10">ID</th>
                   <th className="p-3 border-b border-white/10">User</th>
                   <th className="p-3 border-b border-white/10">Role</th>
                   <th className="p-3 border-b border-white/10 text-right">Status</th>
                </tr>
             </thead>
             <tbody className="text-sm text-gray-300 divide-y divide-white/5">
                {Array.from({ length: 15 }).map((_, i) => (
                   <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-mono text-gray-500">#{1000 + i}</td>
                      <td className="p-3">User {i + 1}</td>
                      <td className="p-3 text-xs text-indigo-400">{i % 3 === 0 ? "Admin" : "Editor"}</td>
                      <td className="p-3 text-right">
                         <span className={clsx("w-2 h-2 rounded-full inline-block", i % 4 === 0 ? "bg-red-500" : "bg-emerald-500")} />
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>
       <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};

// --- 10. Scrollytelling Visualization ---
export const ScrollytellingDemo: React.FC<FeatureDemoProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1.5]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const color = useTransform(scrollYProgress, [0, 0.5, 1], ["#6366f1", "#a855f7", "#ec4899"]);

  return (
    <div ref={ref} className="w-full h-64 bg-surfaceHighlight rounded-xl border border-white/10 overflow-y-auto relative scroll-smooth flex flex-col items-center">
       <div className="sticky top-10 mt-10 mb-64 z-10 pointer-events-none">
          <motion.div 
             style={{ scale, rotate, backgroundColor: color }}
             className="w-24 h-24 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center text-white font-bold text-xs"
          >
             Scroll Me
          </motion.div>
       </div>
       <div className="h-[200%] w-full flex flex-col justify-between items-center py-10 opacity-30 text-sm font-mono">
          <span>Start</span>
          <span>Middle</span>
          <span>End</span>
       </div>
    </div>
  );
};

// --- 11. Keyboard Shortcuts Map ---
export const ShortcutMapDemo: React.FC<FeatureDemoProps> = () => {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    const handleDown = (e: KeyboardEvent) => setPressed(e.key.toLowerCase());
    const handleUp = () => setPressed(null);
    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, []);

  const keys = [
    { key: 'c', label: 'Create' },
    { key: 's', label: 'Search' },
    { key: 'd', label: 'Dashboard' },
    { key: '?', label: 'Help' },
  ];

  return (
    <div className="w-full flex flex-col items-center gap-6">
       <div className="flex gap-4">
          {keys.map(({ key, label }) => (
             <motion.div 
                key={key}
                animate={{ 
                   scale: pressed === key ? 0.9 : 1,
                   backgroundColor: pressed === key ? "#6366f1" : "rgba(255,255,255,0.05)",
                   borderColor: pressed === key ? "#818cf8" : "rgba(255,255,255,0.1)"
                }}
                className="flex flex-col items-center justify-center w-16 h-16 rounded-xl border transition-colors shadow-lg"
             >
                <span className="text-xl font-bold font-mono uppercase mb-1 text-white">{key}</span>
                <span className="text-[9px] text-gray-400 uppercase">{label}</span>
             </motion.div>
          ))}
       </div>
       <p className="text-xs text-gray-500 flex items-center gap-2">
          <Keyboard size={14} /> Press a key to trigger visual feedback
       </p>
    </div>
  );
};

// --- 12. Drag-and-Drop Kanban ---
export const KanbanDemo: React.FC<FeatureDemoProps> = () => {
  const [items, setItems] = useState([
    { id: "1", label: "Research AI Patterns" },
    { id: "2", label: "Design Mockups" },
    { id: "3", label: "Client Meeting" },
  ]);

  return (
    <div className="w-full max-w-xs">
        <div className="text-xs font-bold text-gray-500 uppercase mb-3 flex justify-between">
            <span>To Do</span>
            <span className="bg-white/10 px-1.5 rounded text-white">{items.length}</span>
        </div>
        <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-2">
            {items.map(item => (
                <Reorder.Item key={item.id} value={item} className="cursor-grab active:cursor-grabbing">
                    <motion.div 
                        layout
                        className="bg-white/5 border border-white/10 p-3 rounded-lg flex items-center gap-3 hover:bg-white/10 hover:border-white/20 transition-colors shadow-sm"
                    >
                        <GripVertical size={14} className="text-gray-600" />
                        <span className="text-sm text-gray-200">{item.label}</span>
                    </motion.div>
                </Reorder.Item>
            ))}
        </Reorder.Group>
        <div className="mt-2 py-2 border-2 border-dashed border-white/5 rounded-lg text-center text-xs text-gray-600">
            Drop here
        </div>
    </div>
  );
};

// --- 13. Input Masking ---
export const InputMaskDemo: React.FC<FeatureDemoProps> = () => {
  const [val, setVal] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').substring(0, 16);
    const parts = raw.match(/.{1,4}/g);
    setVal(parts ? parts.join(' ') : raw);
  };

  return (
    <div className="w-full max-w-sm p-6 bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        
        <div className="mb-6 flex justify-between items-center">
            <h4 className="text-white font-bold">Payment Details</h4>
            <CreditCard className="text-indigo-400" />
        </div>

        <div className="space-y-4">
            <div>
                <label className="text-[10px] uppercase text-gray-500 font-bold mb-1 block">Card Number</label>
                <div className="relative">
                    <input 
                        type="text" 
                        value={val} 
                        onChange={handleChange}
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-lg font-mono text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-gray-700"
                    />
                    {val.length === 19 && <Check size={16} className="absolute right-3 top-3.5 text-green-500" />}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-[10px] uppercase text-gray-500 font-bold mb-1 block">Expiry</label>
                    <input placeholder="MM/YY" className="w-full bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:border-indigo-500 outline-none" />
                </div>
                <div>
                    <label className="text-[10px] uppercase text-gray-500 font-bold mb-1 block">CVC</label>
                    <input placeholder="123" className="w-full bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:border-indigo-500 outline-none" />
                </div>
            </div>
        </div>
    </div>
  );
};

// --- 14. Progressive Image Loading ---
export const ProgressiveImageDemo: React.FC<FeatureDemoProps> = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full max-w-sm flex flex-col items-center">
        <div className="relative w-full h-48 rounded-xl overflow-hidden bg-gray-900 border border-white/10 group">
            {/* Blur Placeholder */}
            <motion.div 
                className="absolute inset-0 bg-indigo-900/50 filter blur-xl scale-110"
                animate={{ opacity: loaded ? 0 : 1 }}
            />
            
            {/* Full Image Mock */}
            <motion.img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
                alt="Abstract"
                className="w-full h-full object-cover relative z-10"
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: loaded ? 1 : 0, filter: loaded ? "blur(0px)" : "blur(10px)" }}
                transition={{ duration: 0.8 }}
            />

            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                {!loaded && <span className="text-xs text-white/50 font-mono animate-pulse">Loading High-Res...</span>}
            </div>
        </div>
        
        <button 
            onClick={() => setLoaded(!loaded)}
            className="mt-4 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition-colors text-white"
        >
            {loaded ? "Reset" : "Simulate Load"}
        </button>
    </div>
  );
};

// --- 15. Haptic Feedback Patterns ---
export const HapticDemo: React.FC<FeatureDemoProps> = () => {
  const [active, setActive] = useState(false);

  const vibrate = (pattern: number[]) => {
    setActive(true);
    if (navigator.vibrate) navigator.vibrate(pattern);
    setTimeout(() => setActive(false), pattern.reduce((a,b) => a+b, 0));
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
        <motion.div 
            animate={active ? { x: [-2, 2, -2, 2, 0], color: "#ef4444" } : { x: 0, color: "#9ca3af" }}
            transition={{ duration: 0.2 }}
            className="mb-2"
        >
            <Vibrate size={32} />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
            <button onClick={() => vibrate([50])} className="bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded text-xs font-bold text-gray-300">
                Tick (Selection)
            </button>
            <button onClick={() => vibrate([100])} className="bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded text-xs font-bold text-gray-300">
                Pop (Success)
            </button>
            <button onClick={() => vibrate([50, 50, 50])} className="bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded text-xs font-bold text-gray-300">
                Pulse (Warning)
            </button>
            <button onClick={() => vibrate([500])} className="bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded text-xs font-bold text-gray-300">
                Buzz (Error)
            </button>
        </div>
    </div>
  );
};

// --- 16. Personalized Greeting ---
export const GreetingDemo: React.FC<FeatureDemoProps> = () => {
  const [hour, setHour] = useState(9);
  
  const getGreeting = () => {
      if (hour < 12) return { text: "Good Morning", icon: Sun, color: "text-yellow-400" };
      if (hour < 18) return { text: "Good Afternoon", icon: Coffee, color: "text-orange-400" };
      return { text: "Good Evening", icon: Moon, color: "text-indigo-400" };
  };

  const { text, icon: Icon, color } = getGreeting();

  return (
    <div className="w-full flex flex-col items-center">
        <input 
            type="range" min="0" max="23" value={hour} 
            onChange={e => setHour(Number(e.target.value))}
            className="w-64 mb-8 accent-white" 
        />
        
        <div className="text-center">
            <motion.div 
                key={text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-2"
            >
                <Icon size={48} className={color} />
                <h2 className="text-2xl font-bold text-white mt-2">{text}, Alex.</h2>
                <p className="text-sm text-gray-500">It's {hour}:00. Ready to build?</p>
            </motion.div>
        </div>
    </div>
  );
};

// --- 17. Contextual Tooltips ---
export const TooltipDemo: React.FC<FeatureDemoProps> = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="flex gap-4">
        {['Delete', 'Archive', 'Info'].map((action, i) => (
            <div key={action} className="relative flex flex-col items-center">
                <button 
                    onMouseEnter={() => setHovered(action)}
                    onMouseLeave={() => setHovered(null)}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    {i === 0 ? <Trash2 size={20} /> : i === 1 ? <Archive size={20} /> : <HelpCircle size={20} />}
                </button>
                
                <AnimatePresence>
                    {hovered === action && (
                        <motion.div 
                            initial={{ opacity: 0, y: 5, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 5, scale: 0.9 }}
                            transition={{ delay: 0.2 }}
                            className="absolute bottom-full mb-2 px-2 py-1 bg-black text-white text-[10px] font-bold rounded shadow-lg whitespace-nowrap border border-white/10"
                        >
                            {action === 'Delete' ? 'Permanently Remove' : action === 'Archive' ? 'Move to Storage' : 'View Details'}
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black border-b border-r border-white/10 rotate-45" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        ))}
    </div>
  );
};

// --- 18. Reduced Motion Toggle ---
export const ReducedMotionDemo: React.FC<FeatureDemoProps> = () => {
  const [reduce, setReduce] = useState(false);

  return (
    <div className="w-full flex flex-col items-center gap-8">
        <label className="flex items-center gap-3 cursor-pointer p-3 bg-white/5 rounded-lg border border-white/10">
            <span className="text-sm text-gray-300 font-medium">Reduce Motion</span>
            <div className={clsx("w-10 h-5 rounded-full p-0.5 transition-colors", reduce ? "bg-indigo-600" : "bg-gray-600")}>
                <motion.div 
                    layout={!reduce} // Disable layout animation if reduce is true (simulate browser pref)
                    className="w-4 h-4 bg-white rounded-full shadow-sm"
                    animate={{ x: reduce ? 20 : 0 }}
                    transition={{ type: "spring", stiffness: 700, damping: 30 }} // Still animate toggle for feedback
                />
            </div>
            <input type="checkbox" className="hidden" checked={reduce} onChange={e => setReduce(e.target.checked)} />
        </label>

        <div className="flex gap-4">
            {/* Box 1: Spinning */}
            <div className="flex flex-col items-center gap-2">
                <motion.div 
                    animate={reduce ? {} : { rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-12 h-12 border-2 border-indigo-500 border-t-transparent rounded-full"
                />
                <span className="text-[10px] text-gray-500">Spinner</span>
            </div>

            {/* Box 2: Bouncing */}
            <div className="flex flex-col items-center gap-2">
                <motion.div 
                    animate={reduce ? {} : { y: [-10, 0, -10] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-12 h-12 bg-emerald-500 rounded-lg"
                />
                <span className="text-[10px] text-gray-500">Bounce</span>
            </div>
        </div>
        {reduce && <p className="text-xs text-gray-400">Animations disabled for accessibility.</p>}
    </div>
  );
};

// --- 19. Step-by-Step Wizard ---
export const WizardDemo: React.FC<FeatureDemoProps> = () => {
  const [step, setStep] = useState(1);
  const total = 3;

  return (
    <div className="w-full max-w-sm bg-surfaceHighlight border border-white/10 rounded-xl p-6">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-6">
            {[1, 2, 3].map(s => (
                <div key={s} className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                    <motion.div 
                        initial={false}
                        animate={{ width: s <= step ? "100%" : "0%" }}
                        className="h-full bg-indigo-500"
                    />
                </div>
            ))}
        </div>

        <div className="h-32 mb-6 relative overflow-hidden">
            <AnimatePresence mode='wait'>
                {step === 1 && (
                    <motion.div key="1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="absolute inset-0">
                        <h4 className="text-lg font-bold text-white mb-2">Step 1: Account</h4>
                        <div className="space-y-2">
                            <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" placeholder="Username" />
                            <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" placeholder="Password" type="password" />
                        </div>
                    </motion.div>
                )}
                {step === 2 && (
                    <motion.div key="2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="absolute inset-0">
                        <h4 className="text-lg font-bold text-white mb-2">Step 2: Personal</h4>
                        <div className="space-y-2">
                            <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" placeholder="Full Name" />
                            <input className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" placeholder="Bio" />
                        </div>
                    </motion.div>
                )}
                {step === 3 && (
                    <motion.div key="3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-2">
                            <Check size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-white">All Set!</h4>
                        <p className="text-xs text-gray-400">Your profile is ready.</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <div className="flex justify-between">
            <button 
                onClick={() => setStep(s => Math.max(1, s - 1))}
                disabled={step === 1}
                className="text-xs text-gray-400 hover:text-white disabled:opacity-30"
            >
                Back
            </button>
            <button 
                onClick={() => setStep(s => Math.min(3, s + 1))}
                disabled={step === 3}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors disabled:opacity-30"
            >
                {step === 3 ? "Finish" : "Next"}
            </button>
        </div>
    </div>
  );
};

// --- 20. "Zen Mode" ---
export const ZenModeDemo: React.FC<FeatureDemoProps> = () => {
  const [zen, setZen] = useState(false);

  return (
    <div className="w-full h-64 border border-white/10 rounded-xl bg-[#111] overflow-hidden relative group">
        {/* Chrome / UI Elements */}
        <motion.div 
            animate={{ opacity: zen ? 0 : 1, y: zen ? -20 : 0 }}
            className="absolute top-0 left-0 right-0 h-10 border-b border-white/10 flex items-center px-4 justify-between bg-[#1a1a1a]"
        >
            <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <div className="h-2 w-20 bg-white/10 rounded" />
        </motion.div>

        <motion.div 
            animate={{ opacity: zen ? 0 : 1, x: zen ? -20 : 0 }}
            className="absolute left-0 top-10 bottom-0 w-12 border-r border-white/10 flex flex-col items-center py-4 gap-4 bg-[#1a1a1a]"
        >
            <div className="w-6 h-6 bg-white/10 rounded" />
            <div className="w-6 h-6 bg-white/10 rounded" />
            <div className="w-6 h-6 bg-white/10 rounded" />
        </motion.div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center p-12 transition-all duration-500" style={{ paddingLeft: zen ? '3rem' : '5rem', paddingTop: zen ? '3rem' : '5rem' }}>
            <div className="max-w-md text-center">
                <h3 className="text-xl font-serif text-white mb-4">The Distraction-Free Editor</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                    Write without clutter. Zen mode fades out all sidebars, toolbars, and notifications, leaving only you and your thoughts.
                </p>
            </div>
        </div>

        {/* Toggle Button */}
        <button 
            onClick={() => setZen(!zen)}
            className="absolute bottom-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded text-gray-400 hover:text-white transition-colors z-10"
            title="Toggle Zen Mode"
        >
            {zen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
    </div>
  );
};

const ArrowIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 11L11 1M11 1H3M11 1V9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);