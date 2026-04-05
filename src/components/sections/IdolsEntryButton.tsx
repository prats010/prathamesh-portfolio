"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { IconSparkles, IconArrowRight } from "@tabler/icons-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function IdolsEntryButton() {
  return (
    <section className="py-20 md:py-28 px-6">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Divider */}
        <motion.div
          className="w-16 h-px bg-white/10 mx-auto mb-10"
          variants={fadeUp}
          custom={0}
        />

        {/* Icon */}
        <motion.div
          className="flex justify-center mb-6"
          variants={fadeUp}
          custom={1}
        >
          <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center">
            <IconSparkles className="w-5 h-5 text-white/50" />
          </div>
        </motion.div>

        {/* Button */}
        <motion.div variants={fadeUp} custom={2}>
          <Link href="/idols">
            <motion.span
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold text-lg rounded-lg border-2 border-[#1A1A1A] cursor-pointer select-none"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 8px 20px rgba(255, 255, 255, 0.15)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              Discover My Inspirations
              <IconArrowRight className="w-5 h-5" />
            </motion.span>
          </Link>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-white/40 text-sm mt-4"
          variants={fadeUp}
          custom={3}
        >
          Explore the legends who inspire my journey
        </motion.p>

        {/* Divider */}
        <motion.div
          className="w-16 h-px bg-white/10 mx-auto mt-10"
          variants={fadeUp}
          custom={4}
        />
      </motion.div>
    </section>
  );
}
