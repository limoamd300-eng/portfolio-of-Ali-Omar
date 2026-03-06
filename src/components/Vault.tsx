import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Terminal, Cpu, Lock, Github, ExternalLink, Award, CheckCircle2 } from 'lucide-react';

export default function Vault() {
  const projects = [
    {
      title: "Packet Sniffer v2.0",
      desc: "Advanced network traffic analysis tool with real-time protocol detection and anomaly flagging.",
      threat: "CRITICAL",
      tech: ["Python", "Scapy", "Wireshark"],
      link: "#"
    },
    {
      title: "Secure Auth System",
      desc: "Zero-knowledge proof authentication protocol with multi-factor biometric integration.",
      threat: "HIGH",
      tech: ["Node.js", "WebAuthn", "Redis"],
      link: "#"
    },
    {
      title: "Vulnerability Scanner",
      desc: "Automated web application security scanner focusing on OWASP Top 10 vulnerabilities.",
      threat: "MEDIUM",
      tech: ["Go", "Docker", "PostgreSQL"],
      link: "#"
    }
  ];

  const skills = {
    offensive: ["Penetration Testing", "Exploitation", "Python/Bash Scripting", "Social Engineering"],
    defensive: ["Encryption Protocols", "Firewall Configuration", "SIEM Management", "Threat Hunting"],
    tools: ["Metasploit", "Burp Suite", "Nmap", "Splunk", "Wireshark"]
  };

  const certs = [
    { name: "OSCP", issuer: "OffSec", color: "text-cyber-lime" },
    { name: "eJPT", issuer: "eLearnSecurity", color: "text-cyber-blue" },
    { name: "Security+", issuer: "CompTIA", color: "text-white" }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-cyber-lime font-mono text-sm tracking-[0.3em] mb-2 uppercase">Intelligence Database</h2>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tighter uppercase">The <span className="text-cyber-lime">Vault</span></h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Projects Gallery */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-xl font-mono text-white flex items-center gap-2">
              <Terminal className="text-cyber-lime" size={20} />
              SECURITY_ARCHIVES
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 bg-cyber-lime/5 border border-cyber-lime/20 rounded-xl hover:border-cyber-lime/50 transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`px-2 py-1 rounded text-[10px] font-mono font-bold tracking-widest ${
                      project.threat === 'CRITICAL' ? 'bg-warning-red/20 text-warning-red border border-warning-red/30' :
                      project.threat === 'HIGH' ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30' :
                      'bg-cyber-lime/20 text-cyber-lime border border-cyber-lime/30'
                    }`}>
                      THREAT_LEVEL: {project.threat}
                    </div>
                    <div className="flex gap-2">
                      <a href={project.link} className="text-slate-500 hover:text-cyber-lime transition-colors"><Github size={18} /></a>
                      <a href={project.link} className="text-slate-500 hover:text-cyber-lime transition-colors"><ExternalLink size={18} /></a>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyber-lime transition-colors">{project.title}</h4>
                  <p className="text-sm text-slate-400 mb-4 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono text-slate-500 border border-slate-800 px-2 py-0.5 rounded uppercase">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Skills & Certs */}
          <div className="space-y-12">
            {/* Skills Radar */}
            <div className="space-y-6">
              <h3 className="text-xl font-mono text-white flex items-center gap-2">
                <Cpu className="text-cyber-blue" size={20} />
                SKILLS_RADAR
              </h3>
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-cyber-lime uppercase tracking-widest mb-3 block">Offensive_Capabilities</span>
                  <div className="flex flex-wrap gap-2">
                    {skills.offensive.map(s => (
                      <span key={s} className="text-xs font-mono text-slate-300 bg-cyber-lime/10 border border-cyber-lime/20 px-3 py-1 rounded">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-cyber-blue uppercase tracking-widest mb-3 block">Defensive_Protocols</span>
                  <div className="flex flex-wrap gap-2">
                    {skills.defensive.map(s => (
                      <span key={s} className="text-xs font-mono text-slate-300 bg-cyber-blue/10 border border-cyber-blue/20 px-3 py-1 rounded">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-6">
              <h3 className="text-xl font-mono text-white flex items-center gap-2">
                <Award className="text-cyber-lime" size={20} />
                VERIFIED_CREDENTIALS
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {certs.map((cert, idx) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-cyber-lime/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded bg-deep-space border border-white/10 group-hover:border-cyber-lime/30 transition-all`}>
                        <ShieldCheck className={cert.color} size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{cert.name}</div>
                        <div className="text-[10px] font-mono text-slate-500 uppercase">{cert.issuer}</div>
                      </div>
                    </div>
                    <CheckCircle2 className="text-cyber-lime opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
