import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Official WhatsApp brand SVG Icon helper
function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.459 3.473 1.332 4.992L2 22l5.163-1.355c1.472.803 3.129 1.228 4.842 1.228h.005c5.506 0 9.988-4.482 9.988-9.988C22 6.482 17.518 2 12.012 2zm6.275 14.184c-.255.72-1.488 1.4-2.032 1.488-.5.08-1.152.128-3.328-.736-2.784-1.104-4.576-3.92-4.712-4.104-.136-.184-1.112-1.48-1.112-2.824 0-1.344.704-2.008.952-2.28.248-.272.544-.336.728-.336h.52c.168 0 .392.008.568.424.184.432.632 1.544.688 1.656.056.112.096.24.016.4-.08.16-.168.328-.272.456-.112.12-.24.256-.344.368-.112.112-.232.232-.104.456.128.224.568.936 1.224 1.52.848.752 1.56.984 1.784 1.104.224.12.352.096.48-.048.128-.152.56-1.144.712-1.392.152-.24.312-.2.52-.12.208.08 1.32.624 1.544.736.224.112.376.168.432.264.056.096.056.552-.2 1.272z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');
  
  const phone = "918985756795"; // User specified WhatsApp number
  const defaultText = "Hello SHM Technologies! I am interested in consulting for software development services.";

  const handleSend = () => {
    const textToSend = userMsg.trim() || defaultText;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive Chat Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[320px] sm:w-[360px] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-left"
          >
            {/* Header */}
            <div className="bg-[#0B2545] text-white p-4 flex items-center justify-between relative overflow-hidden">
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-extrabold shadow-md border-2 border-white">
                    <WhatsAppIcon size={22} />
                  </div>
                  {/* Online Badge */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#0B2545] rounded-full" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white">SHM Technologies</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-300 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Online | Typically replies instantly</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer relative z-10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-slate-50 border-b border-slate-100 space-y-3">
              <div className="p-3 bg-white border border-slate-200/80 rounded-xl rounded-tl-none shadow-sm text-xs text-slate-700 leading-relaxed font-medium">
                👋 Hello! Welcome to <strong>SHM Technologies</strong>. How can we help you build your digital portal or software project today?
              </div>

              <div className="text-[10px] font-orbitron font-bold text-slate-400 uppercase tracking-widest text-center my-1">
                Direct WhatsApp Helpline: +91 8985756795
              </div>
            </div>

            {/* Quick Action Input & Button */}
            <div className="p-3 bg-white space-y-3">
              <textarea
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Type your message or project inquiry..."
                rows={2}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-[#0B2545] focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-sans resize-none"
              />

              <button
                onClick={handleSend}
                className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon size={16} /> Start WhatsApp Chat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all cursor-pointer border-2 border-white"
        aria-label="Contact on WhatsApp"
      >
        <WhatsAppIcon size={24} className="animate-pulse" />
        <span className="hidden sm:inline-block font-extrabold text-xs tracking-wider uppercase">
          WhatsApp Us
        </span>

        {/* Notification Ping Badge */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white" />
        </span>
      </motion.button>
    </div>
  );
}

export default WhatsAppWidget;
