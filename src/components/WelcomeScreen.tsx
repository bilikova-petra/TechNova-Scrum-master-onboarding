import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email) {
        const email = session.user.email;
        const username = email.split('@')[0];
        const name = username.charAt(0).toUpperCase() + username.slice(1);
        setUserName(name);
      }
    };
    getSession();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-navy selection:bg-teal/30">
      {/* Top Bar */}
      <header className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${scrolled ? 'bg-navy border-b border-white/10' : 'bg-transparent'}`}>
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="cursor-pointer group flex flex-col items-start"
        >
          <h1 className="font-sans text-[18px] font-semibold text-white tracking-tight group-hover:text-teal transition-colors duration-150">
            TechNova
          </h1>
          <p className="font-mono text-[11px] text-[#00C9A7] uppercase tracking-[0.08em] mt-0.5">
            Scrum Master Onboarding
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onEnter}
            className="font-sans text-[13px] font-medium text-[#00C9A7] hover:text-white transition-colors duration-150 cursor-pointer bg-transparent border-none p-0 appearance-none"
          >
            Skip to guide →
          </button>
          
          <div className="w-[1px] h-[14px] bg-white/20" />
          
          <span className="font-mono text-[11px] text-[#00C9A7] font-medium tracking-[0.08em] uppercase">
            SM Onboarding · 2026
          </span>
        </div>
      </header>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen bg-navy flex flex-col justify-center items-center px-6 md:px-24 overflow-hidden pt-20 text-center">
        {/* Dot grid texture */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        <div className="relative max-w-[640px] z-10 flex flex-col items-center">
           {/* Greeting line */}
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="text-teal font-mono text-[13px] uppercase tracking-[0.08em] mb-4"
           >
             WELCOME, {userName || 'USER'}.
           </motion.p>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-[36px] md:text-[56px] font-display font-semibold text-white leading-[1.1] tracking-tight"
           >
             You know Scrum.<br />Now learn TechNova.
           </motion.h2>

           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="text-[17px] font-sans font-normal text-white/65 max-w-[480px] leading-[1.6] mt-5"
           >
             Everything you need for your first 90 days across Orion, Pulsar, and Vega - in one place, with an AI that has read the internal documents.
           </motion.p>

           <motion.button
             onClick={onEnter}
             initial={{ scale: 1, opacity: 0, y: 20 }}
             animate={{ scale: [1, 1.03, 1], opacity: 1, y: 0 }}
             transition={{ 
               scale: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
               opacity: { duration: 0.6, delay: 0.3 },
               y: { duration: 0.6, delay: 0.3 }
             }}
             whileHover={{ scale: 1.02, backgroundColor: '#00A98A', transition: { duration: 0.15 } }}
             className="mt-9 bg-teal text-navy font-bold h-[60px] w-full max-w-[280px] rounded-[14px] text-[17px] shadow-lg shadow-teal/20 transition-all"
           >
             Enter the onboarding guide
           </motion.button>
        </div>
      </section>

      {/* SECTION 2: TRUST ANCHOR */}
      <section className="bg-white py-16 px-6 text-center flex flex-col items-center">
        <div className="max-w-[560px] space-y-2 text-[15px] font-sans font-normal text-text-secondary leading-[1.8]">
          <p>Backed by TechNova's internal agile documentation, retrospective archives, interview transcripts, and curated SM resources.</p>
          <p>Curated by Priya Nair, Head of Agile Practice.</p>
          <p>This is the institutional knowledge that usually takes months to find.</p>
        </div>
      </section>

      {/* SECTION 3: BOTTOM CTA */}
      <section className="bg-navy py-20 px-6 text-center flex flex-col items-center">
        <motion.button
          onClick={onEnter}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          whileHover={{ scale: 1.02, backgroundColor: '#00A98A', transition: { duration: 0.15 } }}
          className="bg-teal text-navy font-bold h-[60px] w-full max-w-[280px] rounded-[14px] text-[17px] shadow-lg shadow-teal/20 transition-all mb-4"
        >
          Enter the onboarding guide
        </motion.button>
        <p className="text-white/40 text-[12px]">Takes less than 10 seconds to orient.</p>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy py-5 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-white font-bold text-sm">TechNova</span>
          <span className="text-white/40 text-xs">SM Onboarding 2026</span>
        </div>
        <p className="text-white/40 text-[12px]">Owned by Priya Nair · Agile Practice</p>
      </footer>
    </div>
  );
};
