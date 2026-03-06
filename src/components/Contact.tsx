import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Fingerprint, Mail, User, MessageSquare, ShieldCheck, Lock } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-cyber-lime font-mono text-sm tracking-[0.3em] mb-2 uppercase">Secure Messaging Protocol</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tighter uppercase">Encryption <span className="text-cyber-lime">Point</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="p-6 bg-cyber-lime/5 border border-cyber-lime/20 rounded-xl">
              <h3 className="text-sm font-mono text-cyber-lime uppercase tracking-widest mb-4 flex items-center gap-2">
                <Lock size={14} />
                Connection_Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-400 hover:text-cyber-lime transition-colors">
                  <Mail size={18} />
                  <span className="text-xs font-mono">ali.omar@secure.net</span>
                </div>
                <div className="flex items-center gap-3 text-slate-400 hover:text-cyber-lime transition-colors">
                  <Fingerprint size={18} />
                  <span className="text-xs font-mono">PGP: 0x8F2A...E91C</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-cyber-blue/5 border border-cyber-blue/20 rounded-xl">
              <h3 className="text-sm font-mono text-cyber-blue uppercase tracking-widest mb-4 flex items-center gap-2">
                <ShieldCheck size={14} />
                Security_Notice
              </h3>
              <p className="text-[10px] font-mono text-slate-500 leading-relaxed uppercase">
                All messages are encrypted using end-to-end protocols. IP address logged for security audit. Unauthorized access attempts will be blocked.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <User size={12} />
                    [Enter_Identifier]
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="NAME / ALIAS"
                    className="w-full bg-deep-space border border-white/10 rounded px-4 py-3 text-sm font-mono text-white focus:border-cyber-lime focus:ring-1 focus:ring-cyber-lime/20 outline-none transition-all"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <Mail size={12} />
                    [Return_Address]
                  </label>
                  <input 
                    type="email" 
                    required
                    placeholder="EMAIL@DOMAIN.COM"
                    className="w-full bg-deep-space border border-white/10 rounded px-4 py-3 text-sm font-mono text-white focus:border-cyber-lime focus:ring-1 focus:ring-cyber-lime/20 outline-none transition-all"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare size={12} />
                  [Input_Message]
                </label>
                <textarea 
                  required
                  rows={6}
                  placeholder="TRANSMIT_DATA_HERE..."
                  className="w-full bg-deep-space border border-white/10 rounded px-4 py-3 text-sm font-mono text-white focus:border-cyber-lime focus:ring-1 focus:ring-cyber-lime/20 outline-none transition-all resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                disabled={isSent}
                className={`w-full py-4 rounded font-mono font-bold tracking-widest flex items-center justify-center gap-3 transition-all ${
                  isSent 
                    ? 'bg-cyber-lime text-deep-space' 
                    : 'bg-transparent border border-cyber-lime text-cyber-lime hover:bg-cyber-lime/10'
                }`}
              >
                {isSent ? (
                  <>
                    <ShieldCheck size={18} />
                    MESSAGE_TRANSMITTED
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    INITIATE_TRANSMISSION
                  </>
                )}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}
