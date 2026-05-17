"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CometCard } from "@/components/ui/comet-card";
import { Inter } from "next/font/google";
const sansFont = Inter({ subsets: ["latin"], weight: ["900"] });
import { certificates, Certificate } from "@/data/certificates";
import {
  IconExternalLink,
  IconCertificate,
  IconX,
  IconChecklist,
  IconChevronLeft,
  IconChevronRight,
  IconBrandGithub,
} from "@tabler/icons-react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

/* ─── Certificate Detail Modal ─── */
function CertificateModal({
  certificate,
  onClose,
}: {
  certificate: Certificate;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <motion.div
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] shadow-2xl flex flex-col"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <IconX className="w-4 h-4 text-white/60" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 flex-shrink-0 bg-white/[0.02] flex items-center justify-center p-8 border-b border-[#1a1a1a]">
           <Image
             src={certificate.image}
             alt={certificate.name}
             fill
             className="object-contain opacity-90 p-8"
             sizes="(max-width: 768px) 100vw, 50vw"
           />
        </div>

        {/* Body */}
        <div className="p-6 md:p-10 space-y-8">
          
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{certificate.name}</h2>
            <p className="text-white/60 font-medium">{certificate.issuer} • {certificate.awarded}</p>
          </div>

          {/* Full Description */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase text-white/40 mb-3">
              About This Certification
            </h3>
            <p className="text-white/70 leading-relaxed text-lg">{certificate.description}</p>
          </div>

          {/* Skills */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-white/40 mb-4">
              <IconChecklist className="w-4 h-4" />
              Skills Acquired
            </h3>
            <div className="flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium text-white/70 bg-white/[0.05] border border-white/[0.08] rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-6 border-t border-[#1a1a1a]">
            <a
              href={certificate.verifyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors"
            >
              <IconCertificate className="w-5 h-5" />
              Verify Credential
            </a>
            {certificate.projectsLink && (
              <a
                href={certificate.projectsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#333] text-white font-medium rounded-full hover:bg-white/5 transition-colors"
              >
                <IconBrandGithub className="w-5 h-5" />
                View Related Projects
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Certificate Card Component ─── */
function CertificateCardItem({
  certificate,
  onClick,
}: {
  certificate: Certificate;
  onClick: () => void;
}) {
  return (
    <div className="w-[320px] md:w-[400px] flex-shrink-0 h-[500px]">
      <CometCard>
        <div
          className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer group/card"
          onClick={onClick}
        >
          {/* Image Container */}
          <div className="relative h-48 flex-shrink-0 bg-white/[0.02] border-b border-[#1a1a1a] p-6 flex items-center justify-center">
            <div className="relative w-full h-full">
               <Image
                 src={certificate.image}
                 alt={certificate.name}
                 fill
                 className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover/card:scale-105"
                 sizes="(max-width: 768px) 100vw, 420px"
               />
            </div>
            
            {/* Click hint */}
            <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-medium text-white/40 bg-black/50 backdrop-blur-sm rounded-full border border-white/10 opacity-0 group-hover/card:opacity-100 transition-opacity z-10">
              Click to view
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1 overflow-hidden">
            <p className="text-xs font-bold tracking-widest text-white/40 uppercase mb-2">
              {certificate.issuer}
            </p>
            <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
              {certificate.name}
            </h3>
            
            <p className="text-sm text-white/60 leading-relaxed mb-5 flex-1 line-clamp-3">
              {certificate.description}
            </p>

            {/* Tech Stack / Skills */}
            <div className="flex flex-wrap gap-2 shrink-0">
              {certificate.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-[11px] font-medium text-white/60 bg-white/[0.05] border border-white/[0.08] rounded-full"
                >
                  {skill}
                </span>
              ))}
              {certificate.skills.length > 3 && (
                <span className="px-2.5 py-1 text-[11px] font-medium text-white/40 bg-white/[0.03] border border-white/[0.06] rounded-full">
                  +{certificate.skills.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
      </CometCard>
    </div>
  );
}

/* ─── Certificates Section ─── */
export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    const speed = 0.05; // pixels per ms
    
    let scrollPos = containerRef.current ? containerRef.current.scrollLeft : 0;
    
    const scroll = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      
      const safeDelta = Math.min(delta, 50);
      
      if (containerRef.current && trackRef.current && !isPaused) {
        // gap is 24px (gap-6)
        const trackWidth = trackRef.current.scrollWidth + 24; 
        
        if (Math.abs(scrollPos - containerRef.current.scrollLeft) > 2) {
          scrollPos = containerRef.current.scrollLeft;
        }
        
        scrollPos += speed * safeDelta;
        
        if (scrollPos >= trackWidth) {
          scrollPos -= trackWidth;
        } else if (scrollPos <= 0) {
          scrollPos += trackWidth;
        }
        
        containerRef.current.scrollLeft = scrollPos;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };
    
    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleManualScroll = (direction: "left" | "right") => {
    setIsPaused(true);
    if (containerRef.current) {
      const scrollAmount = direction === "left" ? -424 : 424; 
      containerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
    setTimeout(() => setIsPaused(false), 800);
  };

  return (
    <section id="certificates" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className={`${sansFont.className} text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight uppercase text-white/90 mb-3`}>
              Certifications
            </h2>
            <div className="w-12 h-px bg-white/20 mb-4" />
            <p className="text-white/50 text-lg">
              Continuous learning and professional accreditations
            </p>
          </motion.div>

          {/* Scroll Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <button
              onClick={() => handleManualScroll("left")}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Scroll left"
            >
              <IconChevronLeft className="w-5 h-5 text-white/70" />
            </button>
            <button
              onClick={() => handleManualScroll("right")}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              aria-label="Scroll right"
            >
              <IconChevronRight className="w-5 h-5 text-white/70" />
            </button>
          </motion.div>
        </div>

        {/* Carousel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          custom={1}
          className="relative group -mx-6 px-6 md:mx-0 md:px-0 py-4"
        >
          <div
            ref={containerRef}
            className="flex relative gap-6 overflow-x-auto no-scrollbar"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setTimeout(() => setIsPaused(false), 1000)}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* First Track */}
            <div ref={trackRef} className="flex gap-6 flex-shrink-0">
              {certificates.map((cert, i) => (
                <CertificateCardItem
                  key={`track1-${cert.name}-${i}`}
                  certificate={cert}
                  onClick={() => setSelectedCert(cert)}
                />
              ))}
            </div>

            {/* Second Track */}
            <div className="flex gap-6 flex-shrink-0" aria-hidden="true">
              {certificates.map((cert, i) => (
                <CertificateCardItem
                  key={`track2-${cert.name}-${i}`}
                  certificate={cert}
                  onClick={() => setSelectedCert(cert)}
                />
              ))}
            </div>
            
            {/* Third Track */}
            <div className="flex gap-6 flex-shrink-0" aria-hidden="true">
              {certificates.map((cert, i) => (
                <CertificateCardItem
                  key={`track3-${cert.name}-${i}`}
                  certificate={cert}
                  onClick={() => setSelectedCert(cert)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertificateModal
            certificate={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
