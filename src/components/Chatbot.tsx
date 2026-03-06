import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BotMessageSquare, X, Send, ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Greetings, I'm the AliOmar_Bot. How can I assist you?", sender: 'bot' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOption = (option: string) => {
    const userMsg: Message = { id: Date.now().toString(), text: option, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      let botResponse = "";
      switch (option) {
        case "View Skills":
          botResponse = "Ali specializes in Offensive Security (PenTesting, Exploitation) and Defensive Security (Encryption, SIEM). Check 'The Vault' for details.";
          break;
        case "Request Quote":
          botResponse = "For security audits or consulting, please use the Secure Messaging Protocol in the 'Contact' section.";
          break;
        case "Contact Ali Omar":
          botResponse = "You can reach Ali via LinkedIn, GitHub, or the contact form. Secure connection established.";
          break;
        default:
          botResponse = "I am processing your request. Please stand by.";
      }
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: botResponse, sender: 'bot' }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-80 bg-deep-space border border-cyber-lime/30 rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-cyber-lime/20 bg-cyber-lime/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyber-lime rounded-full animate-pulse" />
                <span className="text-xs font-mono text-cyber-lime uppercase tracking-widest">AliOmar_Bot v1.0</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-cyber-lime transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg text-sm font-mono ${
                    msg.sender === 'user' 
                      ? 'bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue' 
                      : 'bg-cyber-lime/10 border border-cyber-lime/30 text-cyber-lime'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Options */}
            <div className="p-4 border-t border-cyber-lime/20 bg-deep-space/50 space-y-2">
              <div className="grid grid-cols-1 gap-2">
                {["View Skills", "Request Quote", "Contact Ali Omar"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleOption(opt)}
                    className="text-left px-3 py-2 text-xs font-mono border border-cyber-lime/20 hover:border-cyber-lime hover:bg-cyber-lime/10 transition-all rounded text-slate-400 hover:text-cyber-lime"
                  >
                    {`> ${opt}`}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-cyber-lime rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(50,255,126,0.4)] hover:shadow-[0_0_30px_rgba(50,255,126,0.6)] transition-all group"
      >
        <BotMessageSquare className="text-deep-space group-hover:rotate-12 transition-transform" />
      </motion.button>
    </div>
  );
}
