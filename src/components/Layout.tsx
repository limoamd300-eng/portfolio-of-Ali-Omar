import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Terminal, Fingerprint, Lock, Ghost, Cpu, Github, Linkedin, Download } from 'lucide-react';

export function Navbar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) {
  const tabs = [
    { id: 'home', label: 'COMMAND_CENTER', icon: Terminal },
    { id: 'vault', label: 'THE_VAULT', icon: Lock },
    { id: 'contact', label: 'ENCRYPTION_POINT', icon: Fingerprint },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-deep-space/80 backdrop-blur-md border-b border-cyber-lime/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyber-lime/10 border border-cyber-lime/30 rounded flex items-center justify-center">
            <ShieldCheck className="text-cyber-lime" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tighter text-white">ALI OMAR</span>
            <span className="text-[10px] font-mono text-cyber-lime tracking-[0.2em] uppercase opacity-70">Security Researcher</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 font-mono text-xs tracking-widest transition-all hover:text-cyber-lime group ${
                activeTab === tab.id ? 'text-cyber-lime' : 'text-slate-500'
              }`}
            >
              <tab.icon size={14} className={activeTab === tab.id ? 'animate-pulse' : ''} />
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="nav-underline" className="h-px w-full bg-cyber-lime absolute -bottom-1" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="p-2 text-slate-400 hover:text-cyber-lime transition-colors">
            <Github size={20} />
          </a>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 border border-cyber-lime/30 rounded text-xs font-mono text-cyber-lime hover:bg-cyber-lime/10 transition-all glitch-hover">
            <Download size={14} />
            PGP_KEY
          </button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="py-12 border-t border-cyber-lime/10 bg-deep-space relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2 text-cyber-lime">
            <ShieldCheck size={18} />
            <span className="font-mono text-xs tracking-widest uppercase">Secure Connection Established</span>
          </div>
          <p className="text-slate-500 text-xs font-mono">© 2026 Ali Omar - All Systems Operational</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="text-slate-500 hover:text-cyber-blue transition-colors font-mono text-xs tracking-widest">GITHUB</a>
          <a href="#" className="text-slate-500 hover:text-cyber-blue transition-colors font-mono text-xs tracking-widest">LINKEDIN</a>
          <a href="#" className="text-slate-500 hover:text-cyber-blue transition-colors font-mono text-xs tracking-widest">TWITTER</a>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyber-lime rounded-full animate-pulse" />
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">System Status: Secure</span>
        </div>
      </div>
    </footer>
  );
}
