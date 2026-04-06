"use client";
import React from "react";
import { motion } from "framer-motion";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { Inter } from "next/font/google";
const sansFont = Inter({ subsets: ["latin"], weight: ["900"] });
import { skills } from "@/data/skills";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          custom={0}
          className="mb-16"
        >
          <h2 className={`${sansFont.className} text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight uppercase text-white/90 mb-3`}>
            Skills & Technologies
          </h2>
          <div className="w-12 h-px bg-white/20 mb-4" />
          <p className="text-white/50 text-lg">
            My toolkit for building intelligent systems
          </p>
        </motion.div>

        {/* Skills with Tracing Beam */}
        <TracingBeam>
          <div className="space-y-14">
            {skills.map((category, catIdx) => (
              <motion.div
                key={category.category}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={catIdx + 1}
              >
                <h3 className="text-lg font-semibold text-white mb-5">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="px-4 py-2 text-sm font-medium text-white/70 bg-[#0a0a0a] border border-[#1a1a1a] rounded-full hover:border-[#333] hover:text-white transition-all duration-300 cursor-default"
                      whileHover={{ y: -2, scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </TracingBeam>
      </div>
    </section>
  );
}
