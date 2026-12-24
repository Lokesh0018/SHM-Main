import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Official WhatsApp brand glyph (Simple Icons)
function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');
  
  const phone = "918985756795"; // primary WhatsApp number
  const secondaryPhone = "917989264965"; // secondary WhatsApp number
  const defaultText = "Hello SHM Technologies! I am interested in consulting for software development services.";

  const handleSend = (to: string = phone) => {
    const textToSend = userMsg.trim() || defaultText;
    const url = `https://wa.me/${to}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive Chat Popup Window */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[320px] sm:w-[360px] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-left"
          >
            {/* Header */}
            <div className="bg-navy text-white p-4 flex items-center justify-between relative overflow-hidden">
              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-extrabold shadow-md border-2 border-white">
                    <WhatsAppIcon size={22} />
                  </div>
                  {/* Online Badge */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-navy rounded-full" />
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
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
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
                WhatsApp Helpline: +91 8985756795 · +91 7989264965
              </div>
            </div>

            {/* Quick Action Input & Button */}
            <div className="p-3 bg-white space-y-3">
              <textarea
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Type your message or project inquiry..."
                rows={2}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-sans resize-none"
              />

              <button
                onClick={() => handleSend()}
                className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon size={16} /> Start WhatsApp Chat
              </button>
              <button
                type="button"
                onClick={() => handleSend(secondaryPhone)}
                className="w-full text-center text-[11px] font-semibold text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer"
              >
                Or chat on our secondary number: +91 7989264965
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button — compact, icon only */}
      <m.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#2EE07A] to-[#1DA851] text-white ring-4 ring-white shadow-[0_10px_28px_-6px_rgba(29,168,81,0.6)] transition-shadow duration-200 hover:shadow-[0_14px_32px_-6px_rgba(29,168,81,0.75)] focus:outline-none focus-visible:ring-navy/40"
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Chat with us on WhatsApp'}
        aria-expanded={isOpen}
        title="Chat on WhatsApp"
      >
        {/* Soft attention ring (hidden while open; disabled for reduced motion) */}
        {!isOpen && (
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25D366]/40 motion-safe:animate-ping [animation-duration:2.4s]" />
        )}

        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={isOpen ? 'close' : 'wa'}
            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
            transition={{ duration: 0.18 }}
            className="relative flex"
          >
            {isOpen ? <X size={24} strokeWidth={2.5} aria-hidden="true" /> : <WhatsAppIcon size={28} />}
          </m.span>
        </AnimatePresence>

        {/* Online status dot */}
        {!isOpen && (
          <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-300" />
        )}
      </m.button>
    </div>
  );
}

export default WhatsAppWidget;
