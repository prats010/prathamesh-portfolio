"use client";
import React from "react";
import { motion } from "framer-motion";
import { Inter } from "next/font/google";
const sansFont = Inter({ subsets: ["latin"], weight: ["900"] });
import {
  IconCertificate,
  IconRocket,
  IconCode,
  IconBrain,
  IconDownload,
  IconMapPin,
} from "@tabler/icons-react";

const stats = [
  { label: "Harvard CS50 AI", value: "Certified", icon: IconCertificate },
  { label: "Major Projects", value: "3+", icon: IconRocket },
  { label: "Technologies", value: "15+", icon: IconCode },
  { label: "Focus", value: "AI/ML", icon: IconBrain },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
        >
          <h2 className={`${sansFont.className} text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight uppercase text-white/90 mb-3`}>
            About Me
          </h2>
          <div className="w-12 h-px bg-white/20 mb-8" />
        </motion.div>

        {/* Bio */}
        <motion.p
          className="text-lg md:text-xl leading-relaxed text-white/70 max-w-3xl mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={1}
        >
          I&apos;m an AI/ML enthusiast driven by curiosity and the challenge of solving
          problems that don&apos;t have obvious answers. Whether it&apos;s building models,
          optimizing algorithms, or diving deep into research, I don&apos;t stop until I
          uncover a clear and meaningful solution. I enjoy exploring the &lsquo;why&rsquo;
          behind systems just as much as the &lsquo;how,&rsquo; and I believe that every
          problem has a root that reveals itself when you&apos;re willing to think deeper.
        </motion.p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="group relative p-6 rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#333] transition-all duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              custom={i + 2}
              whileHover={{ y: -4 }}
            >
              <stat.icon className="w-5 h-5 text-white/30 mb-4 group-hover:text-white/60 transition-colors" />
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Resume + Location */}
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={6}
        >
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors"
          >
            <IconDownload className="w-4 h-4" />
            Download Resume
          </a>
          <div className="flex items-center gap-2 text-white/40">
            <IconMapPin className="w-4 h-4" />
            <span className="text-sm">Currently based in Pune · Hometown: Nashik, Maharashtra</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
