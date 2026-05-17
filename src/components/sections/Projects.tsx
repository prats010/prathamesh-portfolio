"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CometCard } from "@/components/ui/comet-card";
import { Inter } from "next/font/google";
const sansFont = Inter({ subsets: ["latin"], weight: ["900"] });
import { projects, Project } from "@/data/projects";
import {
  IconBrandGithub,
  IconExternalLink,
  IconCertificate,
  IconTrophy,
  IconX,
  IconStar,
  IconGitFork,
  IconCode,
  IconCalendar,
  IconFileCode,
  IconChecklist,
  IconBulb,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import Image from "next/image";
import { useRef, useEffect } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

/* ─── Project Detail Modal ─── */
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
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
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] shadow-2xl"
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
        <div className="relative h-56 overflow-hidden rounded-t-2xl">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover opacity-60"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <h2 className="text-3xl font-bold text-white">{project.name}</h2>
            <p className="text-white/50 italic mt-1">{project.tagline}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-8">
          {/* GitHub Stats Row */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon: IconCode, label: project.githubDetails.language },
              { icon: IconStar, label: `${project.githubDetails.stars} stars` },
              { icon: IconGitFork, label: `${project.githubDetails.forks} forks` },
              { icon: IconCalendar, label: project.githubDetails.createdAt },
              { icon: IconFileCode, label: project.githubDetails.size },
            ].map((stat) => (
              <span
                key={stat.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] rounded-full"
              >
                <stat.icon className="w-3.5 h-3.5" />
                {stat.label}
              </span>
            ))}
          </div>

          {/* Full Description */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase text-white/40 mb-3">
              About This Project
            </h3>
            <p className="text-white/70 leading-relaxed">{project.description}</p>
          </div>

          {/* Achievement */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            <IconTrophy className="w-5 h-5 text-white/50 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-white/60">{project.achievement}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-white/40 mb-4">
              <IconChecklist className="w-4 h-4" />
              Key Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {project.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-white/60"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/30 mt-1.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-white/40 mb-4">
              <IconBulb className="w-4 h-4" />
              Technical Challenges
            </h3>
            <ul className="space-y-2">
              {project.challenges.map((challenge, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-white/60"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/30 mt-1.5 flex-shrink-0" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase text-white/40 mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium text-white/60 bg-white/[0.05] border border-white/[0.08] rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1a1a1a]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors text-sm"
            >
              <IconBrandGithub className="w-4 h-4" />
              View on GitHub
            </a>
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#333] text-white font-medium rounded-full hover:bg-white/5 transition-colors text-sm"
              >
                <IconExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {project.certificate && (
              <a
                href={project.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#333] text-white font-medium rounded-full hover:bg-white/5 transition-colors text-sm"
              >
                <IconCertificate className="w-4 h-4" />
                Certificate
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Project Card Component ─── */
function ProjectCardItem({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <div className="w-[320px] md:w-[420px] flex-shrink-0 h-[600px]">
      <CometCard>
        <div
          className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer group/card"
          onClick={onClick}
        >
          {/* Image */}
          <div className="relative h-48 flex-shrink-0 overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover opacity-70 group-hover/card:opacity-90 transition-opacity duration-300"
              sizes="(max-width: 768px) 100vw, 420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

            {/* Click hint */}
            <div className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-medium text-white/40 bg-black/50 backdrop-blur-sm rounded-full border border-white/10 opacity-0 group-hover/card:opacity-100 transition-opacity">
              Click for details
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1 overflow-hidden">
            <h3 className="text-xl font-bold text-white mb-1 truncate">
              {project.name}
            </h3>
            <p className="text-sm text-white/40 mb-4 italic truncate">
              {project.tagline}
            </p>
            <p className="text-sm text-white/60 leading-relaxed mb-5 flex-1 line-clamp-4">
              {project.description}
            </p>

            {/* Achievement */}
            <div className="flex items-start gap-2 mb-5 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05] shrink-0">
              <IconTrophy className="w-4 h-4 text-white/50 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-white/50 line-clamp-2">{project.achievement}</p>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-5 shrink-0">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-medium text-white/60 bg-white/[0.05] border border-white/[0.08] rounded-full"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-2.5 py-1 text-[11px] font-medium text-white/40 bg-white/[0.03] border border-white/[0.06] rounded-full">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>

            {/* GitHub Stats Mini */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#1a1a1a] text-xs text-white/40 shrink-0">
              <span className="flex items-center gap-1">
                <IconCode className="w-3.5 h-3.5" />
                {project.githubDetails.language}
              </span>
              <span className="flex items-center gap-1">
                <IconStar className="w-3.5 h-3.5" />
                {project.githubDetails.stars}
              </span>
              <span className="flex items-center gap-1">
                <IconCalendar className="w-3.5 h-3.5" />
                {project.githubDetails.createdAt}
              </span>
            </div>
          </div>
        </div>
      </CometCard>
    </div>
  );
}

/* ─── Projects Section ─── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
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
      
      // Cap delta to prevent huge jumps if tab is in background
      const safeDelta = Math.min(delta, 50);
      
      if (containerRef.current && trackRef.current && !isPaused) {
        // gap is 24px (gap-6)
        const trackWidth = trackRef.current.scrollWidth + 24; 
        
        // Sync scrollPos with actual scrollLeft in case of manual user scrolling
        if (Math.abs(scrollPos - containerRef.current.scrollLeft) > 2) {
          scrollPos = containerRef.current.scrollLeft;
        }
        
        scrollPos += speed * safeDelta;
        
        // Loop back smoothly when we've scrolled past the first track
        if (scrollPos >= trackWidth) {
          scrollPos -= trackWidth;
        } else if (scrollPos <= 0) {
          scrollPos += trackWidth;
        }
        
        containerRef.current.scrollLeft = scrollPos;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };
    
    // Start animation
    animationFrameId = requestAnimationFrame(scroll);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleManualScroll = (direction: "left" | "right") => {
    setIsPaused(true);
    if (containerRef.current) {
      // Approximate width of a card + gap
      const scrollAmount = direction === "left" ? -444 : 444; 
      containerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
    // Resume auto-scroll after the smooth scroll animation completes
    setTimeout(() => setIsPaused(false), 800);
  };

  return (
    <section id="projects" className="py-24 md:py-32 px-6">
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
              Featured Projects
            </h2>
            <div className="w-12 h-px bg-white/20 mb-4" />
            <p className="text-white/50 text-lg">
              Building intelligent solutions that solve real-world problems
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
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:bg-white/10 transition-colors"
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

        {/* Project Cards Infinite Carousel */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          custom={1}
          className="relative group -mx-6 px-6 md:mx-0 md:px-0 py-4"
        >
          {/* Scrollable Container */}
          <style dangerouslySetInnerHTML={{ __html: `
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}} />
          <div
            ref={containerRef}
            className="flex relative gap-6 overflow-x-auto no-scrollbar"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setTimeout(() => setIsPaused(false), 1000)}
          >
            {/* First Marquee Track */}
            <div ref={trackRef} className="flex gap-6 flex-shrink-0">
              {projects.map((project, i) => (
                <ProjectCardItem
                  key={`track1-${project.name}-${i}`}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>

            {/* Second Marquee Track (Duplicate for seamless loop) */}
            <div
              className="flex gap-6 flex-shrink-0"
              aria-hidden="true"
            >
              {projects.map((project, i) => (
                <ProjectCardItem
                  key={`track2-${project.name}-${i}`}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
            
            {/* Third Marquee Track (Buffer for manual right scrolling) */}
            <div
              className="flex gap-6 flex-shrink-0"
              aria-hidden="true"
            >
              {projects.map((project, i) => (
                <ProjectCardItem
                  key={`track3-${project.name}-${i}`}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={4}
        >
          <p className="text-white/40 mb-4">Want to see more?</p>
          <a
            href="https://github.com/prats010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white hover:text-white/70 font-medium transition-colors"
          >
            View All Projects on GitHub
            <IconExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
