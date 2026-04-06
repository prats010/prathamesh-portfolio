"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ScrambleText from "@/components/ui/scramble-text";
import { Playfair_Display, Inter } from "next/font/google";

const serifFont = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });
const sansFont = Inter({ subsets: ["latin"], weight: ["900"] });

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);

  // ── Unicorn Studio SDK + watermark removal ──
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    const US = w.UnicornStudio as { isInitialized?: boolean; init?: () => void } | undefined;
    if (US && US.init) {
      US.init();
    } else {
      w.UnicornStudio = { isInitialized: false };
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.6/dist/unicornStudio.umd.js";
      s.onload = () => {
        const u = w.UnicornStudio as { init?: () => void } | undefined;
        if (u && u.init) u.init();
      };
      document.head.appendChild(s);
    }

    function removeWatermarks() {
      document.querySelectorAll('a[href*="unicorn"], img[src*="unicorn"], img[src*="made_in_us"], img[src*="free_user_logo"], [src*="assets.unicorn.studio"]').forEach((el) => el.remove());
      document.querySelectorAll("a, div, span, p").forEach((el) => {
        if (el.textContent && el.textContent.includes("unicorn.studio") && el.children.length <= 2) el.remove();
      });
    }
    const interval = setInterval(removeWatermarks, 500);
    const timeout = setTimeout(() => clearInterval(interval), 10000);
    const observer = new MutationObserver(removeWatermarks);
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
    return () => { clearInterval(interval); clearTimeout(timeout); observer.disconnect(); };
  }, []);

  // Use refs so event handlers always read the latest values (no stale closures)
  const progressRef = useRef(0);
  const completeRef = useRef(false);
  const touchRef = useRef(0);

  // Keep refs in sync with state (state drives re-renders, refs drive event handlers)
  progressRef.current = scrollProgress;
  completeRef.current = animationComplete;

  // ── Scroll-hijack: zoom out on scroll ──
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (completeRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        completeRef.current = false;
        setAnimationComplete(false);
        e.preventDefault();
      } else if (!completeRef.current) {
        e.preventDefault();
        const delta = e.deltaY * 0.0012;
        const next = Math.min(Math.max(progressRef.current + delta, 0), 1);
        progressRef.current = next;
        setScrollProgress(next);
        if (next >= 1) {
          completeRef.current = true;
          setAnimationComplete(true);
        }
      }
    };

    const handleTouchStart = (e: globalThis.TouchEvent) => {
      touchRef.current = e.touches[0].clientY;
      setTouchStartY(e.touches[0].clientY);
    };

    const handleTouchMove = (e: globalThis.TouchEvent) => {
      if (!touchRef.current) return;
      const deltaY = touchRef.current - e.touches[0].clientY;
      if (completeRef.current && deltaY < -20 && window.scrollY <= 5) {
        completeRef.current = false;
        setAnimationComplete(false);
        e.preventDefault();
      } else if (!completeRef.current) {
        e.preventDefault();
        const factor = deltaY < 0 ? 0.008 : 0.005;
        const next = Math.min(Math.max(progressRef.current + deltaY * factor, 0), 1);
        progressRef.current = next;
        setScrollProgress(next);
        if (next >= 1) {
          completeRef.current = true;
          setAnimationComplete(true);
        }
        touchRef.current = e.touches[0].clientY;
        setTouchStartY(e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      touchRef.current = 0;
      setTouchStartY(0);
    };

    const handleScroll = () => {
      if (!completeRef.current) window.scrollTo(0, 0);
    };

    // When a nav icon is clicked, instantly complete the zoom so page can scroll
    const handleNavClick = () => {
      progressRef.current = 1;
      completeRef.current = true;
      setScrollProgress(1);
      setAnimationComplete(true);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("nav-click", handleNavClick);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("nav-click", handleNavClick);
    };
  }, []); // Empty deps — handlers use refs, not state

  // ── Continuous Auto-Hover Simulation ──
  useEffect(() => {
    let t = 0;
    let frameId: number;
    let lastUserMouseMove = Date.now();

    // Listen to real mouse movements to pause the automation, preventing fights
    const handleRealMouse = () => {
      lastUserMouseMove = Date.now();
    };
    window.addEventListener("mousemove", handleRealMouse);

    const animateHover = () => {
      const now = Date.now();
      // Only run if the user is at the very top, and hasn't used their real mouse in the last 2 seconds
      if (progressRef.current < 0.1 && now - lastUserMouseMove > 2000) {
        t += 0.02; // speed of the circle
        const radiusX = 150; // horizontal sweep radius
        const radiusY = 100; // vertical sweep radius
        const cx = window.innerWidth / 2 + Math.cos(t) * radiusX;
        const cy = window.innerHeight / 2.2 + Math.sin(t * 1.5) * radiusY; // figure-8 / Lissajous curve
        
        // Dispatch continuous fake mouse moves at the window level, which most 3D raycasters listen to
        window.dispatchEvent(new MouseEvent("mousemove", {
          clientX: cx,
          clientY: cy,
          bubbles: true,
          cancelable: true
        }));
      }
      frameId = requestAnimationFrame(animateHover);
    };

    frameId = requestAnimationFrame(animateHover);

    return () => {
      window.removeEventListener("mousemove", handleRealMouse);
      cancelAnimationFrame(frameId);
    };
  }, []);



  // Ensure we safely know if we are on mobile to prevent excessive zoom
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scale: Mobile starts at 1.0 (no zoom) instead of 1.25, protecting the 3D model bounds
  const initialScale = isMobile ? 1.0 : 1.25;
  const finalScale = isMobile ? 0.95 : 0.92;
  const scale = initialScale - scrollProgress * (initialScale - finalScale);
  
  // Border radius: 0 → 32px
  const borderRadius = scrollProgress * 32;
  // Overlay opacity fades in as zoom completes
  const overlayOpacity = Math.max(0, (scrollProgress - 0.3) / 0.7);

  const techStack = ["Python", "TensorFlow", "React", "scikit-learn"];

  return (
    <section id="home" className="relative flex flex-col items-center bg-black min-h-screen">
      <div
        className="sticky top-0 flex items-center justify-center w-full"
        style={{ height: "100vh" }}
      >
        {/* Outer frame — handles scale + border-radius visually */}
        <div
          style={{
            width: "100vw",
            height: "100vh",
            transform: `scale(${scale})`,
            borderRadius: `${borderRadius}px`,
            overflow: "hidden",
            willChange: "transform",
            boxShadow:
              scrollProgress > 0.05
                ? `0 0 ${60 + scrollProgress * 40}px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,${scrollProgress * 0.05})`
                : "none",
          }}
          className="relative"
        >
          {/* ── Cyber Blue Backlit Glow ── */}
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
             <div className="w-[100vw] h-[100vh] max-w-[900px] max-h-[900px] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,rgba(15,23,42,0.4)_30%,transparent_60%)] mix-blend-screen" />
          </div>

          {/* ── Connecting SVG Lines (HUD Schematics) ── */}
          <svg className="absolute inset-0 w-full h-full z-[5] pointer-events-none opacity-40 stroke-sky-400/20" fill="none" strokeWidth="1">
             {/* Left line connecting status card to helmet */}
             <path d="M 0 85% L 10% 85% L 40% 50%" strokeDasharray="4 4" />
             {/* Right line connecting tech stack to helmet */}
             <path d="M 100% 35% L 85% 35% L 60% 50%" strokeDasharray="4 4" />
             {/* Crosshairs & circular radar overlay */}
             <circle cx="50%" cy="50%" r="22%" stroke="rgba(56,189,248,0.05)" />
             <circle cx="50%" cy="50%" r="22.5%" stroke="rgba(56,189,248,0.02)" />
             <path d="M 48% 50% L 52% 50% M 50% 46% L 50% 54%" stroke="rgba(56,189,248,0.2)" />
          </svg>

          {/* 3D Helmet Embed — ALWAYS full viewport, never resized */}
          <div
            ref={containerRef}
            className="absolute inset-0 z-0"
            style={{ width: "100vw", height: "100vh" }}
          >
            <div
              data-us-project="mJWz0uhHE3AhCuNSovf3"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Gradient fade for watermarks */}
          <div
            className="absolute bottom-0 left-0 w-full h-[200px] pointer-events-none z-10"
            style={{
              background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,1) 70%)",
            }}
          />
          <div className="absolute bottom-0 left-0 w-full h-[60px] pointer-events-none z-[11] bg-black" />

          {/* ── Telemetry HUD (Corners) ── */}
          <div className="absolute top-6 right-6 md:top-8 md:right-8 text-sky-400/30 font-mono text-[9px] tracking-widest text-right z-30 pointer-events-none">
             <span className="animate-pulse">SYS.OP.NORMAL</span><br/>
             LAT: 45.123.89<br/>
             UPLINK: SECURE
          </div>
          <div className="absolute bottom-8 left-6 md:left-8 text-sky-400/30 font-mono text-[9px] tracking-widest z-30 pointer-events-none">
             MEM: 0x8F2B<br/>
             NEURAL_NET: <ScrambleText text="v4.2.0" delay={2000} /><br/>
             <span className="animate-pulse">_SCANNING</span>
          </div>

          {/* ── Stacked Logo (Top-Left) ── */}
          <motion.div
            className="absolute top-6 left-6 md:top-8 md:left-8 z-30 flex flex-col items-start"
            style={{ opacity: overlayOpacity }}
          >
            <div className="flex flex-col tracking-tighter leading-[0.8] m-0 p-0 text-white/80">
              <span className={`${serifFont.className} text-xl md:text-3xl lg:text-4xl font-normal tracking-wider`}>
                <ScrambleText text="PRATHAMESH" duration={1200} delay={200} />
              </span>
              <span className={`${sansFont.className} text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter -mt-0.5 md:-mt-1.5`}>
                <ScrambleText text="BHAMARE" duration={1200} delay={400} />
              </span>
            </div>
          </motion.div>

          {/* ── Status Card (left) ── */}
          <motion.div
            className="hidden md:block absolute md:left-12 bottom-28 z-20"
            style={{ opacity: overlayOpacity }}
          >
            <div className="relative hover:scale-105 transition-transform duration-500">
              <div className="absolute top-1/2 right-0 w-12 md:w-20 h-px bg-gradient-to-r from-white/20 to-transparent translate-x-full" />
              <div className="backdrop-blur-xl bg-white/[0.04] border border-white/[0.08] rounded-xl p-5 min-w-[190px]">
                <h3 className={`${serifFont.className} text-white/90 font-normal text-lg tracking-widest mb-4 uppercase`}>Status</h3>
                <div className="space-y-2 flex flex-col">
                  <p className="text-white/40 flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="uppercase tracking-[0.2em] text-[9px]">Active Projects</span> 
                    <span className={`${sansFont.className} text-white font-black text-sm`}>3+</span>
                  </p>
                  <p className="text-white/40 flex justify-between items-center border-b border-white/5 pb-1">
                    <span className="uppercase tracking-[0.2em] text-[9px]">Model Acc</span> 
                    <span className={`${sansFont.className} text-[#c7d92c] font-black text-sm`}>83.7%</span>
                  </p>
                  <p className="text-white/40 flex justify-between items-center">
                    <span className="uppercase tracking-[0.2em] text-[9px]">Focus</span> 
                    <span className={`${sansFont.className} text-white font-black text-sm tracking-tight`}>AI/ML</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Tech Stack (right) ── */}
          <motion.div
            className="hidden md:block absolute md:right-12 xl:right-24 top-[35%] z-20"
            style={{ opacity: overlayOpacity }}
          >
            <div className="relative">
              <div className="absolute top-4 left-0 w-12 md:w-20 h-px bg-gradient-to-l from-white/20 to-transparent -translate-x-full" />
              <div className="space-y-1">
                <p className={`${serifFont.className} text-white/40 text-sm tracking-[0.25em] uppercase mb-4`}>
                  Tech Stack
                </p>
                {techStack.map((tech, i) => (
                  <motion.p
                    key={tech}
                    className={`${sansFont.className} text-white/90 font-black text-xl md:text-3xl tracking-tighter uppercase leading-[0.9]`}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{
                      opacity: overlayOpacity > 0.3 ? 1 : 0,
                      x: overlayOpacity > 0.3 ? 0 : 15,
                    }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    <ScrambleText text={tech} duration={800} delay={1000 + i * 200} />
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Floating Particles ── */}
          <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
            {[
              { x: "30%", y: "25%", delay: 0, size: 3 },
              { x: "65%", y: "20%", delay: 0.5, size: 2 },
              { x: "70%", y: "45%", delay: 1, size: 4 },
              { x: "25%", y: "60%", delay: 1.5, size: 2 },
              { x: "55%", y: "35%", delay: 0.3, size: 3 },
              { x: "75%", y: "65%", delay: 1.2, size: 3 },
            ].map((node, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{ left: node.x, top: node.y, width: node.size, height: node.size }}
                animate={{ opacity: [0, 0.5, 0.2, 0.5, 0], scale: [0, 1, 0.8, 1, 0] }}
                transition={{ duration: 4, delay: node.delay + 1, repeat: Infinity, repeatDelay: 2 }}
              />
            ))}
          </div>
        </div>

        {/* ── Scroll Hint ── */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5"
          animate={{ opacity: scrollProgress < 0.8 ? 1 : 0 }}
        >
          <span className="text-white/25 text-[10px] tracking-[0.3em] uppercase">
            Scroll to explore
          </span>
          <motion.div
            className="w-px h-6 bg-gradient-to-b from-white/30 to-transparent"
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
}
