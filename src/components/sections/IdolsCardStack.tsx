"use client";

import React, { useEffect, useState } from "react";
import { CardStack, CardStackItem } from "@/components/ui/card-stack";
import { motion } from "framer-motion";
import { IconSparkles } from "@tabler/icons-react";

export default function IdolsCardStack() {
  const [windowWidth, setWindowWidth] = useState(0);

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

  const items: CardStackItem[] = [
    {
      id: "max-verstappen",
      title: "Max Verstappen",
      description: "Formula 1 World Champion • Red Bull Racing",
      quote: "The only place that matters is first.",
      imageSrc: "/idols/cards/max1.jpg",
    },
    {
      id: "rohit-sharma",
      title: "Rohit Sharma",
      description: "Indian Cricket Captain • The Hitman",
      quote: "Believe in yourself and your abilities, and the world will believe in you.",
      imageSrc: "/idols/cards/rohit1.jpg",
    },
    {
      id: "lionel-messi",
      title: "Lionel Messi",
      description: "World Cup Champion • The GOAT",
      quote: "You have to fight to reach your dream. You have to sacrifice and work hard for it.",
      imageSrc: "/idols/cards/messi1.jpg",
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
          className="max-w-3xl mx-auto text-center px-6 mb-16"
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
          <p className="text-white/50 text-lg">
            Legends who inspire my journey and work ethic.
          </p>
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
          />
        </motion.div>
      </div>
    </section>
  );
}
