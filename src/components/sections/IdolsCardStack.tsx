"use client";

import React, { useEffect, useState } from "react";
import { CardStack, CardStackItem } from "@/components/ui/card-stack";
import { motion, AnimatePresence } from "framer-motion";
import { IconSparkles, IconX, IconTrophy, IconQuote, IconClick } from "@tabler/icons-react";
import Image from "next/image";

interface EnhancedIdol extends CardStackItem {
  personalReason: string;
  achievements: string[];
  stats: { label: string; value: string }[];
  funFact: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
  };
}

/* ─── Idol Detail Modal ─── */
function IdolModal({ idol, onClose }: { idol: EnhancedIdol; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] shadow-2xl"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <IconX className="w-4 h-4 text-white/60" />
        </button>

        {/* Header Strip with Theme Color */}
        <div 
          className="absolute top-0 left-0 right-0 h-[6px]" 
          style={{ backgroundImage: `linear-gradient(to right, ${idol.theme.primary}, ${idol.theme.secondary})` }}
        />

        {/* Hero Area */}
        <div className="relative pt-12 p-6 md:p-8 flex items-center gap-5 md:gap-7 border-b border-white/5">
           <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 border-2 rounded-2xl overflow-hidden shrink-0 bg-black shadow-xl" style={{ borderColor: idol.theme.primary + "40" }}>
              <img 
                src={idol.imageSrc!} 
                alt={idol.title} 
                className="w-full h-full object-cover opacity-90"
              />
           </div>
           <div>
             <h2 className="text-2xl md:text-4xl font-bold font-display tracking-tighter uppercase text-white">{idol.title}</h2>
             <p className="text-white/50 text-[10px] md:text-xs mt-2 tracking-widest uppercase">{idol.description}</p>
           </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 space-y-8">
           
           {/* Stat Counters */}
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
             {idol.stats.map(s => (
               <div key={s.label} className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-3 flex flex-col items-center justify-center text-center">
                  <span className="text-lg md:text-xl font-black tracking-tighter" style={{ color: idol.theme.accent }}>{s.value}</span>
                  <span className="text-[9px] uppercase tracking-wider text-white/40 mt-1">{s.label}</span>
               </div>
             ))}
           </div>

           {/* Personal Reason */}
           <div>
             <h3 className="flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-white/40 mb-3">
               <IconSparkles className="w-3.5 h-3.5 text-white/30" />
               Why They Inspire Me
             </h3>
             <p className="text-white/70 leading-relaxed text-sm md:text-base italic border-l-2 pl-4 py-1" style={{ borderColor: idol.theme.primary }}>
               &quot;{idol.personalReason}&quot;
             </p>
           </div>

           {/* Achievements */}
           <div>
             <h3 className="flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-white/40 mb-4">
               <IconTrophy className="w-3.5 h-3.5 text-white/30" />
               Key Achievements
             </h3>
             <ul className="space-y-2">
               {idol.achievements.map((ach, i) => (
                 <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-white/60 bg-white/[0.02] p-3 rounded-lg border border-white/[0.03]">
                    <div className="w-1.5 h-1.5 rounded-full mt-[6px] flex-shrink-0" style={{ backgroundColor: idol.theme.accent }} />
                    {ach}
                 </li>
               ))}
             </ul>
           </div>

           {/* Fun Fact */}
           <div className="bg-white/[0.03] px-5 py-4 rounded-xl border border-white/[0.06] flex items-center gap-4 text-xs md:text-sm text-white/50 italic">
             <IconQuote className="w-5 h-5 flex-shrink-0 text-white/20" />
             <p>{idol.funFact}</p>
           </div>

        </div>
      </motion.div>
    </motion.div>
  );
}

export default function IdolsCardStack() {
  const [windowWidth, setWindowWidth] = useState(0);
  const [selectedIdol, setSelectedIdol] = useState<EnhancedIdol | null>(null);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isClient = windowWidth > 0;

  // Set card size based on screen size dynamically
  const isMobile = isClient && windowWidth < 768;
  const cWidth = isMobile ? windowWidth * 0.72 : 520;
  const cHeight = isMobile ? 290 : 320;

  const items: EnhancedIdol[] = [
    {
      id: "max-verstappen",
      title: "Max Verstappen",
      description: "Formula 1 World Champion • Red Bull Racing",
      quote: "The only place that matters is first.",
      imageSrc: "/idols/cards/max1.jpg",
      personalReason: "Second place is not an option. For Max, perfection isn't just a goal—it's the only acceptable outcome. Every lap, every corner, every decision must be flawless because anything less than first means you've already lost. He taught me that true champions don't settle, they dominate. When you step into the arena, you either give everything or give nothing at all. That relentless pursuit of perfection, that refusal to accept anything but victory, is what separates legends from everyone else.",
      achievements: [
        "4× Formula 1 World Champion (2021, 2022, 2023, 2024)",
        "Youngest F1 Driver Ever (17 years, 3 days)",
        "Youngest Race Winner (18 years, 228 days)",
        "Record 10 Consecutive Wins (2023 season)",
        "Fastest Lap in F1 History"
      ],
      stats: [
        { label: "Grand Prix Wins", value: "71" },
        { label: "Pole Positions", value: "48" },
        { label: "Podium Finishes", value: "127" },
        { label: "Win Percentage", value: "86.36%" }
      ],
      funFact: "Started karting at age 4 • Sim racing enthusiast • Speaks 4 languages",
      theme: {
        primary: "#0600EF",
        secondary: "#DC0000",
        accent: "#FFC906",
        text: "#FFFFFF",
        textSecondary: "#E0E0E0"
      }
    },
    {
      id: "rohit-sharma",
      title: "Rohit Sharma",
      description: "Indian Cricket Captain • The Hitman",
      quote: "Play your natural game; trust your instincts.",
      imageSrc: "/idols/cards/rohit1.jpg",
      personalReason: "Never stop chasing your dreams, no matter how many times the world tells you it's impossible. Rohit's journey from being dropped, criticized, and doubted to becoming the Hitman who destroys bowling attacks taught me that persistence conquers talent when talent doesn't persist. Every setback he faced was just fuel for the comeback. He showed me that dreams aren't given—they're earned through countless hours of practice, unwavering belief, and the courage to keep swinging even when the odds are stacked against you.",
      achievements: [
        "Led India to 2024 T20 World Cup Victory",
        "Led India to 2025 ICC Champions Trophy Victory",
        "Most Sixes in International Cricket (600+ across all formats)",
        "Only Player with 3 ODI Double Centuries (Highest: 264 runs)",
        "6× IPL Champion (5 as Mumbai Indians captain)"
      ],
      stats: [
        { label: "T20I Win %", value: "80.6%" },
        { label: "ODI Win %", value: "75%" },
        { label: "World Cup 100s", value: "7" },
        { label: "IPL Titles", value: "6" }
      ],
      funFact: "Highest individual ODI score: 264 runs • Padma Shri awardee (2026)",
      theme: {
        primary: "#0081C8",
        secondary: "#004BA0",
        accent: "#FFD700",
        text: "#FFFFFF",
        textSecondary: "#E8F4F8"
      }
    },
    {
      id: "lionel-messi",
      title: "Lionel Messi",
      description: "World Cup Champion • The GOAT",
      quote: "You have to fight to reach your dream. You have to sacrifice and work hard for it.",
      imageSrc: "/idols/cards/messi1.jpg",
      personalReason: "Never give up, no matter how impossible the circumstances seem. Messi proved that god rewards those who stay humble and work in silence while others talk. Despite being the greatest to ever play the beautiful game, he remains grounded, letting his feet do the talking on the pitch. He taught me that true greatness isn't about arrogance—it's about consistency, humility, and showing up every single day to be better than yesterday. Even when the World Cup seemed out of reach, he kept believing, kept pushing, and ultimately lifted that golden trophy.",
      achievements: [
        "2022 FIFA World Cup Champion (Led Argentina to glory)",
        "8× Ballon d'Or Winner (Record, 2009-2023)",
        "Most Decorated Player in Football History (46 team trophies)",
        "4× UEFA Champions League Winner (All with Barcelona)",
        "672 Goals for Barcelona (All-time club record)"
      ],
      stats: [
        { label: "Career Goals", value: "820+" },
        { label: "Ballon d'Ors", value: "8" },
        { label: "Trophies", value: "46" },
        { label: "Assists", value: "360+" }
      ],
      funFact: "Diagnosed with growth hormone deficiency as a child • First contract was signed on a paper napkin",
      theme: {
        primary: "#43A1D5", // Argentina blue
        secondary: "#102F4F", // Dark contrasting blue
        accent: "#D4AF37",    // Gold
        text: "#FFFFFF",
        textSecondary: "#E8F4F8"
      }
    },
  ];

  if (!isClient) {
    return <div className="h-[500px] w-full" />; // placeholder while loading to prevent hydration mismatch for card width
  }

  return (
    <section className="py-20 md:py-28 px-0 w-full overflow-hidden">
      <div className="w-full flex flex-col items-center">
        {/* Header (same as previous entry button) */}
        <motion.div
          className="max-w-3xl mx-auto text-center px-6 mb-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="w-16 h-px bg-white/10 mx-auto mb-10" />
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
              <IconSparkles className="w-5 h-5 text-white/50" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            My Inspirations
          </h2>
          <p className="text-white/50 text-lg mb-4">
            Legends who inspire my journey and work ethic.
          </p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-sky-400/50 bg-sky-500/10 border border-sky-400/20 rounded-full mt-2">
            <IconClick className="w-3.5 h-3.5" />
            Click cards for insights
          </span>
        </motion.div>

        {/* Card Stack Component */}
        <motion.div
          className="w-full relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <CardStack
            items={items}
            cardWidth={cWidth}
            cardHeight={cHeight}
            autoAdvance
            intervalMs={3000}
            pauseOnHover={false}
            showDots
            loop
            activeScale={1.05}
            inactiveScale={0.92}
            overlap={isMobile ? 0.35 : 0.48}
            spreadDeg={isMobile ? 45 : 48}
            onActiveCardClick={(idol) => setSelectedIdol(idol as EnhancedIdol)}
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedIdol && (
          <IdolModal idol={selectedIdol} onClose={() => setSelectedIdol(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
