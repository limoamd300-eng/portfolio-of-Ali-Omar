import React from 'react';
import { motion } from 'motion/react';
import { Terminal, ShieldCheck, Cpu, Lock, Bug, Search, Activity } from 'lucide-react';

export default function Home() {
  const metrics = [
    { label: 'Bugs Found', value: '100+', icon: Bug, color: 'text-cyber-lime' },
    { label: 'Active Research', value: '5', icon: Search, color: 'text-cyber-blue' },
    { label: 'Security Clearance', value: 'Level 10', icon: ShieldCheck, color: 'text-cyber-lime' },
    { label: 'System Status', value: 'Secure', icon: Activity, color: 'text-cyber-lime' },
  ];

  return (
    <div className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="scanline pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Photo Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 relative">
              {/* Hexagonal Border Effect */}
              <div className="absolute inset-0 bg-cyber-lime/20 cyber-border animate-pulse" />
              <div className="absolute inset-1 bg-deep-space cyber-border overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/cyberpunk-man/800/800" 
                  alt="Ali Omar" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative corners */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-cyber-lime" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-cyber-lime" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 bg-deep-space border border-cyber-lime/50 px-4 py-2 rounded shadow-[0_0_15px_rgba(50,255,126,0.2)]">
              <span className="text-[10px] font-mono text-cyber-lime tracking-widest uppercase">ID: AO-0921</span>
            </div>
          </motion.div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-cyber-lime font-mono text-sm tracking-[0.3em] mb-4 uppercase">System Initialization...</h2>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
                SYSTEM: <span className="text-cyber-lime glow-text-lime">ALI OMAR</span>
              </h1>
              
              <div className="h-12 mb-8">
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl md:text-2xl text-slate-400 font-mono"
                >
                  <span className="text-cyber-blue">{">"}</span> Defending the Architecture of Tomorrow.
                </motion.p>
              </div>

              <p className="text-slate-400 max-w-xl mb-10 leading-relaxed">
                Security Researcher & Bug Bounty Hunter dedicated to hardening digital infrastructures. 
                Specializing in vulnerability assessment, penetration testing, and secure system design.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button className="px-8 py-3 bg-cyber-lime text-deep-space font-mono font-bold rounded hover:bg-white transition-all shadow-[0_0_20px_rgba(50,255,126,0.3)] glitch-hover">
                  ACCESS_ARCHIVES
                </button>
                <button className="px-8 py-3 border border-cyber-lime/30 text-cyber-lime font-mono rounded hover:bg-cyber-lime/10 transition-all">
                  INITIATE_CONTACT
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Quick Metrics */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="p-6 bg-cyber-lime/5 border border-cyber-lime/20 rounded-xl hover:border-cyber-lime/50 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <metric.icon size={48} />
              </div>
              <div className="flex items-center gap-3 mb-2">
                <metric.icon className={metric.color} size={20} />
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{metric.label}</span>
              </div>
              <div className={`text-2xl font-bold font-mono ${metric.color}`}>
                {metric.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
