import React, { useState } from 'react';
import { Send, ShieldCheck, Mail, User, Briefcase, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface InteractiveFormProps {
  onOpenToast: (text: string, type: 'success' | 'error') => void;
}

export default function InteractiveForm({ onOpenToast }: InteractiveFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onOpenToast("Please input a valid contact name.", "error");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      onOpenToast("Please input a valid email coordinate.", "error");
      return;
    }
    if (!message.trim() || message.length < 10) {
      onOpenToast("Please provide a brief message about your project (min 10 characters).", "error");
      return;
    }

    setSubmitting(true);

    // Simulate cinematic submission transmission delay
    setTimeout(() => {
      setSubmitting(false);
      setName('');
      setEmail('');
      setMessage('');
      onOpenToast(
        `Thank you ${name}. Your consultation request has been received! I will coordinate my scheduling proposal within 24 hours.`,
        "success"
      );
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0C0C0C] border-b border-white/5 relative overflow-hidden text-[#FAF6F0]">
      {/* Decorative background light */}
      <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] rounded-full bg-white/2 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Info Column */}
        <div className="space-y-8 flex flex-col items-center w-full">
          <div className="space-y-4 text-center">
            <motion.span
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/50 flex items-center justify-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              Direct Bookings
            </motion.span>
            
            <motion.h2
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="text-4xl sm:text-5xl font-sans font-black tracking-tight text-white leading-tight"
            >
              Let's construct <br />
              <span className="italic font-light text-stone-400 opacity-95">your design system.</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-white/70 text-sm sm:text-base text-center leading-relaxed font-light font-sans max-w-xl"
          >
            Reach out to me directly or fill out the strategic inquiry form below to schedule a private design consultation or custom branding brief.
          </motion.p>

          {/* Form wrapper */}
          <motion.form
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            onSubmit={handleSubmit}
            className="w-full max-w-lg liquid-glass p-8 border border-white/10 bg-white/2 rounded-3xl space-y-6 text-left mt-8"
          >
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                Your Coordinate Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jacqueline Vance"
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                <Mail className="w-3.5 h-3.5" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. j.vance@studio.com"
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-wider text-white/50 font-bold flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                Brief description of your project
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your brand vision, core objectives, and timeline constraints..."
                rows={4}
                className="w-full bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 text-sm text-[#FAF6F0] focus:outline-none focus:border-white/30 placeholder-stone-500 transition-all font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full group flex items-center justify-center gap-3 bg-white text-stone-950 hover:bg-white/90 font-bold tracking-[0.2em] text-[10px] uppercase py-4 rounded-full transition-all duration-300 disabled:opacity-50"
            >
              {submitting ? 'Transmitting Inquiries...' : 'Send Consultation Request'}
              <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.form>

          {/* Direct coordinate shortcuts */}
          <div className="space-y-4 pt-12 border-t border-white/10 w-full max-w-md text-center">
            <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/50">
              Direct Channels
            </h4>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-xs">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/30" />
                <a href="mailto:preciousogunleye07@gmail.com" className="text-white hover:text-white/80 font-bold underline transition-colors">
                  preciousogunleye07@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-white/30" />
                <span className="text-white/60">Hours: 09:00 - 18:00 (GMT+1)</span>
              </p>
            </div>
          </div>

          {/* Privacy note */}
          <div className="flex gap-3 items-center justify-center text-white/40 text-[11px] font-sans pt-4">
            <ShieldCheck className="w-4 h-4 text-white/30" />
            <span>All requests remain fully confidential.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
export { InteractiveForm };
