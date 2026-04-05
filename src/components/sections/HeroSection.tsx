"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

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

          {/* ── Welcome Text (top-left) ── */}
          <motion.div
            className="absolute top-10 left-6 md:top-8 md:left-12 z-30"
            style={{ opacity: overlayOpacity }}
          >
            <p className="text-white/40 text-xs font-medium tracking-[0.25em] uppercase mb-1">
              Welcome
            </p>
            <h1 className="text-white text-xl md:text-2xl font-bold leading-tight">
              Hello, I&apos;m <span className="text-white/90">Prathamesh</span>
            </h1>
            <p className="text-white/40 text-xs mt-1">
              AI/ML Enthusiast &middot; Building intelligent solutions
            </p>
          </motion.div>

          {/* ── Status Card (left) ── */}
          <motion.div
            className="hidden md:block absolute md:left-12 bottom-28 z-20"
            style={{ opacity: overlayOpacity }}
          >
            <div className="relative">
              <div className="absolute top-1/2 right-0 w-12 md:w-20 h-px bg-gradient-to-r from-white/20 to-transparent translate-x-full" />
              <div className="backdrop-blur-xl bg-white/[0.06] border border-white/[0.1] rounded-xl p-4 min-w-[180px]">
                <h3 className="text-white font-semibold text-sm mb-2">Status</h3>
                <div className="space-y-1.5">
                  <p className="text-white/60 text-xs">
                    Active Projects: <span className="text-white font-medium">3+</span>
                  </p>
                  <p className="text-white/60 text-xs">
                    Model Accuracy: <span className="text-white font-medium">83.7%</span>
                  </p>
                  <p className="text-white/60 text-xs">
                    Focus: <span className="text-white font-medium">AI/ML</span>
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
              <div className="absolute top-3 left-0 w-12 md:w-20 h-px bg-gradient-to-l from-white/20 to-transparent -translate-x-full" />
              <div className="space-y-0.5">
                <p className="text-white/30 text-xs font-medium tracking-[0.2em] uppercase mb-2">
                  Tech Stack
                </p>
                {techStack.map((tech, i) => (
                  <motion.p
                    key={tech}
                    className="text-white font-semibold text-lg md:text-xl"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{
                      opacity: overlayOpacity > 0.3 ? 1 : 0,
                      x: overlayOpacity > 0.3 ? 0 : 15,
                    }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    {tech}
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
