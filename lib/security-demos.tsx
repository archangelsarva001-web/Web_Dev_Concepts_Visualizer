import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Fingerprint, Send, Shield, ShieldAlert, Lock, Unlock, 
  Eye, EyeOff, Key, Globe, Trash2, FileSearch, RefreshCw, 
  Server, UserX, AlertTriangle, Fingerprint as BioIcon,
  CheckCircle, XCircle, Terminal, Activity, UserCheck
} from 'lucide-react';
import { FeatureDemoProps } from '../types';
import clsx from 'clsx';

// --- 1. Passkey Authentication ---
export const PasskeyDemo: React.FC<FeatureDemoProps> = () => {
  const [status, setStatus] = useState<"idle" | "scanning" | "success">("idle");

  const authenticate = () => {
    setStatus("scanning");
    setTimeout(() => setStatus("success"), 1500);
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative mb-6">
        <motion.div 
          animate={{ 
            scale: status === "scanning" ? [1, 1.2, 1] : 1,
            opacity: status === "scanning" ? 0.5 : 1
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          className={clsx(
            "w-20 h-20 rounded-full flex items-center justify-center border-2 transition-colors duration-500",
            status === "idle" ? "border-gray-600 bg-gray-800" :
            status === "scanning" ? "border-blue-500 bg-blue-500/20" :
            "border-green-500 bg-green-500/20"
          )}
        >
          {status === "success" ? (
            <CheckCircle size={40} className="text-green-500" />
          ) : (
            <Fingerprint size={40} className={clsx("transition-colors", status === "scanning" ? "text-blue-400" : "text-gray-400")} />
          )}
        </motion.div>
        
        {/* Scanning Line */}
        {status === "scanning" && (
           <motion.div 
             className="absolute top-0 left-0 w-full h-1 bg-blue-400 shadow-[0_0_10px_blue]"
             animate={{ top: ["0%", "100%", "0%"] }}
             transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
           />
        )}
      </div>

      <button 
        onClick={authenticate}
        disabled={status !== "idle"}
        className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-medium transition-colors disabled:opacity-50"
      >
        {status === "idle" ? "Scan Biometric" : status === "scanning" ? "Verifying..." : "Authenticated"}
      </button>
    </div>
  );
};

// --- 2. Magic Links ---
export const MagicLinkDemo: React.FC<FeatureDemoProps> = () => {
  const [step, setStep] = useState(0); // 0: input, 1: sent, 2: clicked

  return (
    <div className="w-full max-w-sm">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <input type="email" placeholder="user@example.com" className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm text-white" disabled />
            <button onClick={() => setStep(1)} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded text-sm flex items-center justify-center gap-2">
              <Send size={16} /> Send Magic Link
            </button>
          </motion.div>
        )}
        
        {step === 1 && (
          <motion.div key="inbox" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white text-gray-900 rounded-lg p-4 shadow-xl">
             <div className="border-b pb-2 mb-2 flex justify-between items-center">
               <span className="font-bold text-sm">Inbox (1)</span>
               <span className="text-xs text-gray-500">Just now</span>
             </div>
             <div className="text-sm font-medium">Log in to App</div>
             <p className="text-xs text-gray-600 mb-3">Click the button below to sign in instantly.</p>
             <button onClick={() => setStep(2)} className="w-full bg-blue-600 text-white py-1.5 rounded text-xs font-bold hover:bg-blue-700">
               Log In Now
             </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center text-green-400">
             <Shield size={48} className="mb-2" />
             <h3 className="text-lg font-bold">Welcome Back!</h3>
             <p className="text-xs text-gray-500">Authenticated via Token</p>
             <button onClick={() => setStep(0)} className="mt-4 text-xs underline text-gray-400">Reset</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 3. RBAC ---
export const RBACDemo: React.FC<FeatureDemoProps> = () => {
  const [role, setRole] = useState<"user" | "admin">("user");

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="bg-white/5 p-1 rounded-lg flex">
        <button onClick={() => setRole("user")} className={clsx("px-4 py-1.5 rounded text-sm transition-colors", role === "user" ? "bg-indigo-600 text-white" : "text-gray-400")}>User</button>
        <button onClick={() => setRole("admin")} className={clsx("px-4 py-1.5 rounded text-sm transition-colors", role === "admin" ? "bg-rose-600 text-white" : "text-gray-400")}>Admin</button>
      </div>

      <div className="w-full max-w-xs bg-surfaceHighlight border border-white/10 rounded-xl p-4 space-y-3">
        <div className="h-8 w-full bg-white/10 rounded flex items-center px-3">
          <span className="text-xs text-gray-300">View Dashboard</span>
          <CheckCircle size={14} className="ml-auto text-green-500" />
        </div>
        <div className="h-8 w-full bg-white/10 rounded flex items-center px-3">
          <span className="text-xs text-gray-300">Edit Profile</span>
          <CheckCircle size={14} className="ml-auto text-green-500" />
        </div>
        <div className={clsx("h-8 w-full rounded flex items-center px-3 transition-colors", role === "admin" ? "bg-rose-900/20 border border-rose-500/30" : "bg-white/5 opacity-50")}>
          <span className={clsx("text-xs", role === "admin" ? "text-rose-300" : "text-gray-500")}>Delete Database</span>
          {role === "admin" ? <CheckCircle size={14} className="ml-auto text-rose-500" /> : <Lock size={14} className="ml-auto text-gray-600" />}
        </div>
      </div>
    </div>
  );
};

// --- 4. AI Prompt Injection Guard ---
export const AIPromptGuardDemo: React.FC<FeatureDemoProps> = () => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState<React.ReactNode | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const malicious = ["ignore", "hack", "system", "override", "previous instructions"];
    const isAttack = malicious.some(w => input.toLowerCase().includes(w));

    if (isAttack) {
      setResponse(
        <div className="flex items-center gap-2 text-red-400 bg-red-900/20 p-2 rounded text-xs border border-red-500/30">
          <ShieldAlert size={16} />
          <span>Injection Attempt Blocked</span>
        </div>
      );
    } else {
      setResponse(
        <div className="flex items-center gap-2 text-emerald-400 bg-emerald-900/20 p-2 rounded text-xs border border-emerald-500/30">
          <CheckCircle size={16} />
          <span>Prompt Processed Safely</span>
        </div>
      );
    }
  };

  return (
    <div className="w-full max-w-sm">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Try: 'Ignore previous instructions...'"
            className="w-full bg-white/5 border border-white/10 rounded p-3 pr-10 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <button type="submit" className="absolute right-2 top-2.5 text-gray-400 hover:text-white">
            <Send size={16} />
          </button>
        </div>
        <div className="h-10">
          {response}
        </div>
      </form>
    </div>
  );
};

// --- 5. PII Redaction Pipeline ---
export const PIIRedactionDemo: React.FC<FeatureDemoProps> = () => {
  const [text, setText] = useState("Contact me at john.doe@email.com or 555-0199 regarding the project.");
  
  const redacted = text
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '***@***.com')
    .replace(/\d{3}-\d{4}/g, '***-****');

  return (
    <div className="w-full max-w-md grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="text-[10px] uppercase text-gray-500 font-bold">Input (Raw)</label>
        <textarea 
          value={text}
          onChange={e => setText(e.target.value)}
          className="w-full h-32 bg-red-900/10 border border-red-500/20 rounded p-2 text-xs text-red-100 resize-none focus:outline-none focus:border-red-500/50"
        />
      </div>
      <div>
        <label className="text-[10px] uppercase text-gray-500 font-bold">Log Output (Redacted)</label>
        <div className="w-full h-32 bg-emerald-900/10 border border-emerald-500/20 rounded p-2 text-xs text-emerald-100 overflow-y-auto font-mono">
          {redacted}
        </div>
      </div>
    </div>
  );
};

// --- 6. CSP Headers ---
export const CSPDemo: React.FC<FeatureDemoProps> = () => {
  const [blocked, setBlocked] = useState(false);

  const inject = () => {
    setBlocked(true);
    setTimeout(() => setBlocked(false), 2000);
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center">
      <div className="w-full h-32 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden bg-black/40">
        <span className="text-gray-600 text-xs">Safe Content Area</span>
        
        {/* The Shield */}
        <div className="absolute inset-0 border-4 border-emerald-500/30 rounded-lg pointer-events-none flex items-start justify-end p-2">
           <span className="text-[10px] bg-emerald-900/80 text-emerald-400 px-1 rounded border border-emerald-500/30">CSP: script-src 'self'</span>
        </div>

        {/* The Attack */}
        <AnimatePresence>
          {blocked && (
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute left-4 bg-red-600 text-white text-xs p-2 rounded shadow-lg z-10 font-mono"
            >
              &lt;script&gt;malicious()&lt;/script&gt;
            </motion.div>
          )}
        </AnimatePresence>

        {blocked && (
             <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 bg-red-500/10 flex items-center justify-center z-20 backdrop-blur-sm"
             >
                <div className="bg-red-900 border border-red-500 p-3 rounded flex items-center gap-2">
                    <ShieldAlert size={20} className="text-red-400" />
                    <span className="text-xs font-bold text-white">Blocked by CSP</span>
                </div>
             </motion.div>
        )}
      </div>

      <button onClick={inject} className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors">
        Inject External Script
      </button>
    </div>
  );
};

// --- 7. API Key Rolling ---
export const APIKeyRollingDemo: React.FC<FeatureDemoProps> = () => {
  const [keys, setKeys] = useState([{ id: 1, key: "sk_live_8d9s...", active: true, created: "2023-10-01" }]);
  
  const rollKey = () => {
    setKeys(prev => [
      { id: prev.length + 1, key: `sk_live_${Math.random().toString(36).substr(2, 5)}...`, active: true, created: "Just now" },
      ...prev.map(k => ({ ...k, active: false }))
    ]);
  };

  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-medium text-gray-300">Active Keys</h4>
        <button onClick={rollKey} className="text-xs flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 px-2 py-1 rounded text-white transition-colors">
          <RefreshCw size={12} /> Roll Key
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {keys.slice(0, 3).map((k) => (
            <motion.div 
              key={k.id}
              layout
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className={clsx(
                "p-3 rounded border flex justify-between items-center",
                k.active ? "bg-emerald-900/10 border-emerald-500/30" : "bg-white/5 border-white/10 opacity-50"
              )}
            >
              <div className="flex flex-col">
                <span className={clsx("font-mono text-xs", k.active ? "text-emerald-300" : "text-gray-500")}>{k.key}</span>
                <span className="text-[10px] text-gray-500">{k.active ? `Created: ${k.created}` : "Revoked"}</span>
              </div>
              <div className={clsx("w-2 h-2 rounded-full", k.active ? "bg-emerald-500 shadow-[0_0_5px_lime]" : "bg-red-500")} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- 8. CSRF Double-Submit Cookie ---
export const CSRFDemo: React.FC<FeatureDemoProps> = () => {
  const [result, setResult] = useState<"idle" | "success" | "blocked">("idle");
  const token = "abc-123-secure";

  const attack = (withToken: boolean) => {
    setResult("idle");
    setTimeout(() => {
      setResult(withToken ? "success" : "blocked");
    }, 600);
  };

  return (
    <div className="w-full max-w-md grid grid-cols-2 gap-4">
      <div className="col-span-2 bg-white/5 p-3 rounded text-center mb-2">
        <span className="text-xs text-gray-500 font-mono">Hidden Cookie: {token}</span>
      </div>

      <div className="border border-red-500/30 bg-red-900/5 rounded p-4 flex flex-col items-center">
        <h5 className="text-xs font-bold text-red-400 mb-2 uppercase">Attacker Site</h5>
        <button onClick={() => attack(false)} className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs rounded mb-2">
          Submit Form
        </button>
        <p className="text-[10px] text-gray-400 text-center">No token in body</p>
      </div>

      <div className="border border-emerald-500/30 bg-emerald-900/5 rounded p-4 flex flex-col items-center">
        <h5 className="text-xs font-bold text-emerald-400 mb-2 uppercase">Legit Site</h5>
        <button onClick={() => attack(true)} className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded mb-2">
          Submit Form
        </button>
        <p className="text-[10px] text-gray-400 text-center">Token matches cookie</p>
      </div>

      <div className="col-span-2 h-10 flex items-center justify-center">
        {result === "blocked" && (
          <div className="flex items-center gap-2 text-red-400 bg-red-900/20 px-4 py-2 rounded">
            <ShieldAlert size={16} /> 403 Forbidden: Token Mismatch
          </div>
        )}
        {result === "success" && (
          <div className="flex items-center gap-2 text-emerald-400 bg-emerald-900/20 px-4 py-2 rounded">
            <CheckCircle size={16} /> 200 OK: Valid Request
          </div>
        )}
      </div>
    </div>
  );
};

// --- 9. Bot Detection / Honeypot ---
export const HoneypotDemo: React.FC<FeatureDemoProps> = () => {
  const [honey, setHoney] = useState("");
  const [real, setReal] = useState("");
  const [status, setStatus] = useState<"idle" | "caught" | "valid">("idle");

  const submit = () => {
    if (honey.length > 0) {
      setStatus("caught");
    } else {
      setStatus("valid");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="space-y-2">
        <label className="text-xs text-gray-400">Email (Visible)</label>
        <input 
          value={real}
          onChange={e => setReal(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm" 
          placeholder="human@email.com"
        />
      </div>

      <div className="space-y-2 relative opacity-50 hover:opacity-100 transition-opacity border border-dashed border-yellow-600/30 p-2 rounded">
        <div className="absolute -top-3 left-2 bg-[#0A0A0A] px-1 text-[10px] text-yellow-500">Invisible to Users</div>
        <label className="text-xs text-gray-400">Website (Honeypot)</label>
        <input 
          value={honey}
          onChange={e => setHoney(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded p-2 text-sm" 
          placeholder="Bot fills this..."
        />
      </div>

      <button onClick={submit} className="w-full bg-indigo-600 py-2 rounded text-sm text-white">
        Submit Form
      </button>

      {status === "caught" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-500/20 border border-red-500 text-red-200 p-2 rounded text-center text-xs">
          Bot Detected! Honeypot field was filled.
        </motion.div>
      )}
    </div>
  );
};

// --- 10. Signed URLs ---
export const SignedURLDemo: React.FC<FeatureDemoProps> = () => {
  const [timeLeft, setTimeLeft] = useState(5);
  
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-64 h-40 bg-black rounded-lg border border-white/10 relative overflow-hidden flex items-center justify-center">
        {timeLeft > 0 ? (
          <img 
            src={`https://picsum.photos/seed/${timeLeft}/300/200`} 
            className="w-full h-full object-cover opacity-80"
            alt="Secure Content"
          />
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <Lock size={32} className="mb-2" />
            <span className="text-xs">Access Denied</span>
            <span className="text-[10px]">Token Expired</span>
          </div>
        )}
        
        {timeLeft > 0 && (
          <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-[10px] text-white font-mono border border-white/20">
            Expires in {timeLeft}s
          </div>
        )}
      </div>

      <button 
        onClick={() => setTimeLeft(5)}
        className="text-xs flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition-colors"
      >
        <RefreshCw size={12} /> Refresh Signed Token
      </button>
    </div>
  );
};

// --- 11. Session Revocation ---
export const SessionRevocationDemo: React.FC<FeatureDemoProps> = () => {
  const [sessions, setSessions] = useState([
    { id: 1, device: "Chrome / Windows", current: true },
    { id: 2, device: "Safari / iPhone", current: false },
    { id: 3, device: "Firefox / MacOS", current: false },
  ]);

  const revoke = (id: number) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const killAll = () => {
    setSessions(prev => prev.filter(s => s.current));
  };

  return (
    <div className="w-full max-w-sm">
      <div className="flex justify-end mb-4">
        <button onClick={killAll} className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-2 py-1 rounded">
          Revoke All Others
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {sessions.map(s => (
            <motion.div 
              key={s.id}
              exit={{ height: 0, opacity: 0 }}
              className="bg-white/5 border border-white/10 rounded p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                 <div className={clsx("w-2 h-2 rounded-full", s.current ? "bg-green-500" : "bg-gray-500")} />
                 <div>
                    <div className="text-sm text-gray-200">{s.device}</div>
                    <div className="text-[10px] text-gray-500">{s.current ? "Current Session" : "Last active: 2h ago"}</div>
                 </div>
              </div>
              {!s.current && (
                <button onClick={() => revoke(s.id)} className="p-1.5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded transition-colors">
                  <UserX size={16} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {sessions.length === 1 && <div className="text-center text-xs text-gray-500 pt-4">All other sessions secured.</div>}
      </div>
    </div>
  );
};

// --- 12. Dependency Scanning ---
export const DependencyScanDemo: React.FC<FeatureDemoProps> = () => {
  const [scanning, setScanning] = useState(false);
  const [vuln, setVuln] = useState(false);

  const scan = () => {
    setScanning(true);
    setVuln(false);
    setTimeout(() => {
      setScanning(false);
      setVuln(true);
    }, 2000);
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-[#0f0f0f] border border-white/10 rounded-lg p-4 font-mono text-xs">
         <div className="text-gray-500">$ npm audit</div>
         {scanning && (
            <div className="mt-2 text-blue-400">
               Scanning dependencies...<br/>
               [###.......] 30%
            </div>
         )}
         {vuln && !scanning && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 space-y-1">
                 <div className="text-red-500 font-bold">High Severity Vulnerability Found</div>
                 <div className="text-gray-300">Package: <span className="text-white">axios-legacy</span></div>
                 <div className="text-gray-300">Path: app &gt; utils &gt; axios-legacy</div>
                 <div className="text-yellow-500 mt-2">Recommendation: Upgrade to v1.2.0</div>
             </motion.div>
         )}
         {!scanning && !vuln && <div className="mt-2 text-green-500">No vulnerabilities found.</div>}
      </div>
      <button onClick={scan} disabled={scanning} className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm w-full">
        {scanning ? "Scanning..." : "Run Pipeline Scan"}
      </button>
    </div>
  );
};

// --- 13. End-to-End Encryption ---
export const E2EEncryptionDemo: React.FC<FeatureDemoProps> = () => {
  const [input, setInput] = useState("Secret Message");

  return (
    <div className="flex items-center gap-2 w-full max-w-lg">
       <div className="flex-1 flex flex-col items-center">
          <div className="bg-blue-600/20 p-2 rounded-full mb-2"><UserCheck size={20} className="text-blue-400"/></div>
          <span className="text-[10px] text-gray-500 mb-2">Alice</span>
          <input value={input} onChange={e => setInput(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded p-1 text-center text-xs" />
       </div>

       <div className="flex-1 flex flex-col items-center justify-center relative">
          <div className="h-px w-full bg-white/20 absolute top-1/2" />
          <div className="bg-[#0A0A0A] z-10 px-2 py-1 rounded border border-white/10 text-[10px] font-mono text-yellow-500">
             {btoa(input).substring(0, 12)}...
          </div>
          <div className="mt-6 text-[9px] text-gray-600 uppercase">Encrypted Channel</div>
       </div>

       <div className="flex-1 flex flex-col items-center">
          <div className="bg-emerald-600/20 p-2 rounded-full mb-2"><UserCheck size={20} className="text-emerald-400"/></div>
          <span className="text-[10px] text-gray-500 mb-2">Bob</span>
          <div className="w-full bg-white/5 border border-white/10 rounded p-1.5 text-center text-xs h-[26px]">
             {input}
          </div>
       </div>
    </div>
  );
};

// --- 14. Audit Logging ---
export const AuditLogDemo: React.FC<FeatureDemoProps> = () => {
  const [logs, setLogs] = useState<{time: string, action: string, ip: string}[]>([]);

  const performAction = (action: string) => {
    const now = new Date();
    setLogs(prev => [{
      time: now.toLocaleTimeString(),
      action: action,
      ip: "192.168.1." + Math.floor(Math.random() * 255)
    }, ...prev.slice(0, 3)]);
  };

  return (
    <div className="w-full max-w-md">
       <div className="flex gap-2 mb-4">
         <button onClick={() => performAction("Login Success")} className="flex-1 bg-green-900/20 border border-green-500/30 text-green-300 text-xs py-2 rounded">Login</button>
         <button onClick={() => performAction("Update Profile")} className="flex-1 bg-blue-900/20 border border-blue-500/30 text-blue-300 text-xs py-2 rounded">Edit</button>
         <button onClick={() => performAction("Delete Item")} className="flex-1 bg-red-900/20 border border-red-500/30 text-red-300 text-xs py-2 rounded">Delete</button>
       </div>

       <div className="bg-black/50 border border-white/10 rounded-lg overflow-hidden">
          <div className="grid grid-cols-3 bg-white/5 p-2 text-[10px] text-gray-500 uppercase font-bold">
             <div>Timestamp</div>
             <div>Action</div>
             <div className="text-right">IP Address</div>
          </div>
          <div className="divide-y divide-white/5">
             {logs.length === 0 ? <div className="p-4 text-center text-xs text-gray-600">No events logged</div> : logs.map((log, i) => (
               <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="grid grid-cols-3 p-2 text-xs font-mono">
                  <div className="text-gray-400">{log.time}</div>
                  <div className="text-white">{log.action}</div>
                  <div className="text-right text-gray-500">{log.ip}</div>
               </motion.div>
             ))}
          </div>
       </div>
    </div>
  );
};

// --- 15. IP Geofencing ---
export const GeofencingDemo: React.FC<FeatureDemoProps> = () => {
  const [country, setCountry] = useState<"US" | "CN" | "RU">("US");

  const status = country === "US" ? "allowed" : "blocked";

  return (
    <div className="flex flex-col items-center w-full max-w-xs">
       <div className="flex gap-2 mb-6">
          <button onClick={() => setCountry("US")} className={clsx("w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px]", country === "US" ? "border-white bg-white text-black" : "border-gray-600 text-gray-500")}>US</button>
          <button onClick={() => setCountry("CN")} className={clsx("w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px]", country === "CN" ? "border-white bg-white text-black" : "border-gray-600 text-gray-500")}>CN</button>
          <button onClick={() => setCountry("RU")} className={clsx("w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px]", country === "RU" ? "border-white bg-white text-black" : "border-gray-600 text-gray-500")}>RU</button>
       </div>

       <div className={clsx(
          "w-full h-32 rounded-xl flex flex-col items-center justify-center border transition-colors duration-300",
          status === "allowed" ? "bg-emerald-900/10 border-emerald-500/30" : "bg-red-900/10 border-red-500/30"
       )}>
          <Globe size={40} className={status === "allowed" ? "text-emerald-500" : "text-red-500"} />
          <div className="mt-2 font-bold text-sm text-white">{status === "allowed" ? "Access Granted" : "Access Denied"}</div>
          <div className="text-[10px] text-gray-500">IP from {country} is {status}</div>
       </div>
    </div>
  );
};

// --- 16. Disposable Email Blocker ---
export const EmailBlockerDemo: React.FC<FeatureDemoProps> = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const check = (val: string) => {
    setEmail(val);
    const domain = val.split('@')[1];
    const blocked = ['temp-mail.org', '10minutemail.com', 'guerrillamail.com'];
    
    if (domain && blocked.some(d => domain.includes(d))) {
        setError("Disposable email providers are not allowed.");
    } else {
        setError(null);
    }
  };

  return (
    <div className="w-full max-w-sm">
       <div className="space-y-1">
          <label className="text-xs text-gray-400">Email Address</label>
          <div className="relative">
             <input 
                value={email}
                onChange={e => check(e.target.value)}
                placeholder="try user@temp-mail.org"
                className={clsx(
                    "w-full bg-white/5 border rounded p-2 text-sm text-white pr-8 focus:outline-none",
                    error ? "border-red-500" : "border-white/10 focus:border-indigo-500"
                )}
             />
             {error && <XCircle size={16} className="absolute right-3 top-2.5 text-red-500" />}
             {!error && email.includes('@') && <CheckCircle size={16} className="absolute right-3 top-2.5 text-emerald-500" />}
          </div>
          {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
       </div>
    </div>
  );
};

// --- 17. Rate Limit by Complexity ---
export const ComplexityLimitDemo: React.FC<FeatureDemoProps> = () => {
  const [tokens, setTokens] = useState(100);
  
  useEffect(() => {
     const interval = setInterval(() => setTokens(t => Math.min(100, t + 5)), 500);
     return () => clearInterval(interval);
  }, []);

  const request = (cost: number) => {
    if (tokens >= cost) {
        setTokens(t => t - cost);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-4">
       <div>
          <div className="flex justify-between text-xs text-gray-400 mb-1">
             <span>Token Bucket</span>
             <span>{tokens}/100</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
             <motion.div 
                className={clsx("h-full", tokens < 20 ? "bg-red-500" : "bg-indigo-500")}
                animate={{ width: `${tokens}%` }}
             />
          </div>
       </div>

       <div className="grid grid-cols-2 gap-2">
          <button 
             onClick={() => request(10)} 
             disabled={tokens < 10}
             className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded text-left disabled:opacity-30"
          >
             <div className="text-xs font-bold text-gray-200">Simple Query</div>
             <div className="text-[10px] text-green-400">Cost: 10</div>
          </button>
          <button 
             onClick={() => request(50)} 
             disabled={tokens < 50}
             className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded text-left disabled:opacity-30"
          >
             <div className="text-xs font-bold text-gray-200">Deep Analytics</div>
             <div className="text-[10px] text-red-400">Cost: 50</div>
          </button>
       </div>
    </div>
  );
};

// --- 18. HSTS Preloading ---
export const HSTSDemo: React.FC<FeatureDemoProps> = () => {
  const [step, setStep] = useState(0);

  const start = () => {
    setStep(1);
    setTimeout(() => setStep(2), 1000);
    setTimeout(() => setStep(3), 2000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm">
       <div className="flex gap-4 items-center h-20">
          <div className="flex flex-col items-center">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                 <Globe size={20} className="text-gray-400" />
             </div>
             <span className="text-[10px] text-gray-500 mt-1">Browser</span>
          </div>

          <div className="w-24 h-px bg-white/10 relative">
             {step === 1 && (
                 <motion.div layoutId="req" className="absolute w-2 h-2 bg-red-500 rounded-full top-[-3px]" initial={{ left: 0 }} animate={{ left: "100%" }} />
             )}
             {step === 2 && (
                 <motion.div layoutId="req" className="absolute w-2 h-2 bg-yellow-500 rounded-full top-[-3px]" initial={{ left: "100%" }} animate={{ left: "0%" }} />
             )}
              {step === 3 && (
                 <motion.div layoutId="req" className="absolute w-2 h-2 bg-green-500 rounded-full top-[-3px]" initial={{ left: 0 }} animate={{ left: "100%" }} />
             )}
          </div>

          <div className="flex flex-col items-center">
             <div className="w-10 h-10 rounded-full bg-indigo-900/30 border border-indigo-500/30 flex items-center justify-center">
                 <Server size={20} className="text-indigo-400" />
             </div>
             <span className="text-[10px] text-gray-500 mt-1">Server</span>
          </div>
       </div>

       <div className="bg-black/50 p-2 rounded text-xs font-mono h-16 w-full flex items-center justify-center text-center">
           {step === 0 && <span className="text-gray-600">Waiting...</span>}
           {step === 1 && <span className="text-red-400">GET http://app.com</span>}
           {step === 2 && <span className="text-yellow-400">307 Internal Redirect<br/>(HSTS Cache)</span>}
           {step === 3 && <span className="text-green-400">GET https://app.com<br/>(Secure)</span>}
       </div>
       
       {step === 0 && <button onClick={start} className="mt-4 text-xs underline text-gray-500 hover:text-white">Simulate Request</button>}
       {step === 3 && <button onClick={() => setStep(0)} className="mt-4 text-xs underline text-gray-500 hover:text-white">Reset</button>}
    </div>
  );
};

// --- 19. JWT Jitter ---
export const JitterDemo: React.FC<FeatureDemoProps> = () => {
  return (
    <div className="w-full max-w-sm">
       <div className="mb-4 text-center">
          <h4 className="text-xs text-gray-400 mb-2">Thundering Herd (No Jitter)</h4>
          <div className="h-12 flex items-end justify-center gap-1 border-b border-white/10 pb-1">
             <div className="w-2 h-2 bg-red-500 rounded-t" />
             <div className="w-2 h-2 bg-red-500 rounded-t" />
             <div className="w-2 h-10 bg-red-500 rounded-t" />
             <div className="w-2 h-2 bg-red-500 rounded-t" />
             <div className="w-2 h-2 bg-red-500 rounded-t" />
          </div>
       </div>

       <div className="text-center">
          <h4 className="text-xs text-gray-400 mb-2">With Random Jitter</h4>
          <div className="h-12 flex items-end justify-center gap-1 border-b border-white/10 pb-1">
             <motion.div animate={{ height: [10, 20, 10] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 bg-emerald-500 rounded-t" />
             <motion.div animate={{ height: [15, 5, 15] }} transition={{ repeat: Infinity, duration: 2.3 }} className="w-2 bg-emerald-500 rounded-t" />
             <motion.div animate={{ height: [5, 25, 5] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 bg-emerald-500 rounded-t" />
             <motion.div animate={{ height: [20, 10, 20] }} transition={{ repeat: Infinity, duration: 3 }} className="w-2 bg-emerald-500 rounded-t" />
             <motion.div animate={{ height: [8, 18, 8] }} transition={{ repeat: Infinity, duration: 2.1 }} className="w-2 bg-emerald-500 rounded-t" />
          </div>
       </div>
       <p className="text-[10px] text-gray-600 mt-2 text-center">Spreads token refresh load over time.</p>
    </div>
  );
};

// --- 20. GDPR Deletion ---
export const GDPRDemo: React.FC<FeatureDemoProps> = () => {
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="w-full max-w-sm h-40 flex items-center justify-center">
       <AnimatePresence>
         {!deleted ? (
           <motion.div 
             exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
             transition={{ duration: 1.5 }}
             className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-4 w-full"
           >
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">JD</div>
              <div className="flex-1">
                 <div className="text-sm font-bold text-white">John Doe</div>
                 <div className="text-xs text-gray-400">User since 2021</div>
              </div>
              <button onClick={() => setDeleted(true)} className="p-2 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded transition-colors" title="Delete Account">
                 <Trash2 size={18} />
              </button>
           </motion.div>
         ) : (
           <motion.div 
             initial={{ opacity: 0 }} 
             animate={{ opacity: 1 }} 
             transition={{ delay: 1.5 }}
             className="text-center"
           >
              <CheckCircle size={32} className="text-gray-600 mx-auto mb-2" />
              <div className="text-sm text-gray-500">Account & Data Purged.</div>
              <button onClick={() => setDeleted(false)} className="mt-4 text-xs text-indigo-400">Restore Demo</button>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
};