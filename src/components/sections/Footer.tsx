import React from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-[#1a1a1a]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
        <p>&copy; 2026 Prathamesh Bhamare. All rights reserved.</p>
        <p>Built with Next.js, TypeScript, and Framer Motion</p>
      </div>
    </footer>
  );
}
