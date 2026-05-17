"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

import HeroSection from "@/components/sections/HeroSection";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Certificates from "@/components/sections/Certificates";
import Skills from "@/components/sections/Skills";
import IdolsCardStack from "@/components/sections/IdolsCardStack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconUser,
  IconBriefcase,
  IconCode,
  IconMail,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCertificate,
} from "@tabler/icons-react";

const dockItems = [
  { title: "Home", icon: <IconHome />, href: "#home" },
  { title: "About", icon: <IconUser />, href: "#about" },
  { title: "Projects", icon: <IconBriefcase />, href: "#projects" },
  { title: "Certs", icon: <IconCertificate />, href: "#certificates" },
  { title: "Skills", icon: <IconCode />, href: "#skills" },
  { title: "Contact", icon: <IconMail />, href: "#contact" },
  {
    title: "GitHub",
    icon: <IconBrandGithub />,
    href: "https://github.com/prats010",
    external: true,
  },
  {
    title: "LinkedIn",
    icon: <IconBrandLinkedin />,
    href: "https://www.linkedin.com/in/prathamesh-bhamare-4bb338370",
    external: true,
  },
];

export default function Home() {
  const [showNav, setShowNav] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Show nav when scrolled past ~80% of window height (roughly the hero section)
    if (latest > (typeof window !== "undefined" ? window.innerHeight * 0.8 : 600)) {
      setShowNav(true);
    } else {
      setShowNav(false);
    }
  });

  return (
    <main className="flex-1">
      {/* Hero Section — 3D Unicorn Studio Embed */}
      <HeroSection />

      {/* About */}
      <About />

      {/* Projects */}
      <Projects />

      {/* Certificates */}
      <Certificates />

      {/* Skills */}
      <Skills />

      {/* Idols Entry */}
      <IdolsCardStack />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating Dock Navigation — Top */}
      <AnimatePresence>
        {showNav && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-6 left-1/2 z-50"
          >
            <FloatingDock items={dockItems} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
