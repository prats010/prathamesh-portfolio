"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  IconMail,
  IconMapPin,
  IconBrandLinkedin,
  IconBrandGithub,
  IconSend,
  IconCheck,
  IconX,
} from "@tabler/icons-react";

const contactInfo = [
  {
    icon: IconMail,
    label: "Email",
    value: "prathambhamare.30@gmail.com",
    href: "mailto:prathambhamare.30@gmail.com",
  },
  {
    icon: IconMapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
  },
  {
    icon: IconBrandLinkedin,
    label: "LinkedIn",
    value: "Prathamesh Bhamare",
    href: "https://www.linkedin.com/in/prathamesh-bhamare-4bb338370",
  },
  {
    icon: IconBrandGithub,
    label: "GitHub",
    value: "prats010",
    href: "https://github.com/prats010",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error" | "loading">("idle");

  // Web3Forms Setup
  const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6">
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
          <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-white/40 mb-3">
            Contact
          </h2>
          <div className="w-12 h-px bg-white/20 mb-4" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Let&apos;s Build Something Together
          </h3>
          <p className="text-white/50 text-lg">
            Have a project in mind? Let&apos;s connect and create intelligent solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Contact Info */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {contactInfo.map((item, i) => (
              <motion.div key={item.label} variants={fadeUp} custom={i + 1}>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#333] transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center group-hover:bg-white/[0.1] transition-colors">
                      <item.icon className="w-5 h-5 text-white/50" />
                    </div>
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider">{item.label}</p>
                      <p className="text-white/80 group-hover:text-white transition-colors">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0a0a0a] border border-[#1a1a1a]">
                    <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white/50" />
                    </div>
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider">{item.label}</p>
                      <p className="text-white/80">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Right — Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            custom={5}
          >
            <div>
              <label htmlFor="contact-name" className="block text-sm text-white/40 mb-2">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#333] transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm text-white/40 mb-2">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#333] transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm text-white/40 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-[#333] transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors"
            >
              <IconSend className="w-4 h-4" />
              Send Message
            </button>

            {/* Status messages */}
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm text-white/60"
              >
                <IconCheck className="w-4 h-4" />
                Message sent successfully! I&apos;ll get back to you soon.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-sm text-red-400"
              >
                <IconX className="w-4 h-4" />
                Something went wrong. Please try again or email me directly.
              </motion.p>
            )}

            <p className="text-sm text-white/30 pt-2">
              Prefer email? Reach me directly at{" "}
              <a
                href="mailto:prathambhamare.30@gmail.com"
                className="text-white/50 hover:text-white transition-colors"
              >
                prathambhamare.30@gmail.com
              </a>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
