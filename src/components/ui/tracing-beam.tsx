"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  const updateHeight = useCallback(() => {
    if (contentRef.current) {
      setSvgHeight(contentRef.current.offsetHeight);
    }
  }, []);

  useEffect(() => {
    updateHeight();

    // Re-measure after fonts load and after a delay for animation
    const t1 = setTimeout(updateHeight, 500);
    const t2 = setTimeout(updateHeight, 1500);

    const observer = new ResizeObserver(updateHeight);
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [updateHeight]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [50, svgHeight]),
    { stiffness: 500, damping: 90 }
  );

  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [50, svgHeight - 200]),
    { stiffness: 500, damping: 90 }
  );

  return (
    <motion.div ref={ref} className={cn("relative w-full max-w-5xl mx-auto", className)}>
      <div className="absolute left-4 md:left-8 top-3">
        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="block"
            style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,0.6)) drop-shadow(0 0 12px rgba(255,255,255,0.3))" }}
            aria-hidden="true"
          >
            {/* Background track */}
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="#222222"
              strokeWidth="2"
              className="motion-reduce:hidden"
            />
            {/* Animated glow path */}
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="url(#tracing-gradient)"
              strokeWidth="2.5"
              className="motion-reduce:hidden"
            />
            <defs>
              <motion.linearGradient
                id="tracing-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="#ffffff" stopOpacity="0" />
                <stop stopColor="#ffffff" />
                <stop offset="0.325" stopColor="#ffffff" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </svg>
        )}

        {/* Glowing dot that follows scroll */}
        <motion.div
          className="absolute left-[3px] w-3.5 h-3.5 rounded-full border-2 border-white bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.8),0_0_20px_rgba(255,255,255,0.4),0_0_40px_rgba(255,255,255,0.2)]"
          animate={{ boxShadow: ["0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.4)", "0 0 15px rgba(255,255,255,1), 0 0 30px rgba(255,255,255,0.6)", "0 0 10px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.4)"] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            top: useTransform(
              useSpring(
                useTransform(scrollYProgress, [0, 1], [0, svgHeight]),
                { stiffness: 500, damping: 90 }
              ),
              (v) => `${v}px`
            ),
          }}
        />
      </div>
      <div ref={contentRef} className="ml-12 md:ml-20">
        {children}
      </div>
    </motion.div>
  );
};
