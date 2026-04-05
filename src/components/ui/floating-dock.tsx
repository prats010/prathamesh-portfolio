"use client";
import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";

type DockItem = {
  title: string;
  icon: React.ReactNode;
  href: string;
  external?: boolean;
};

export const FloatingDock = ({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) => {
  return (
    <>
      {/* Desktop Dock */}
      <DesktopDock items={items} className={cn("hidden md:flex", className)} />
      {/* Mobile Dock */}
      <MobileDock items={items} className={cn("flex md:hidden", className)} />
    </>
  );
};

function handleNavClick(
  e: React.MouseEvent,
  href: string,
  external?: boolean
) {
  if (external) return; // let browser handle external links

  e.preventDefault();

  // Dispatch a custom event so the hero can auto-complete its zoom
  window.dispatchEvent(new CustomEvent("nav-click", { detail: { href } }));

  // Small delay for zoom animation to settle, then scroll
  const targetId = href.replace("#", "");
  const scrollToTarget = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // If we're at the top (hero still active), wait for zoom to complete
  if (window.scrollY < 10) {
    setTimeout(scrollToTarget, 400);
  } else {
    scrollToTarget();
  }
}

function DesktopDock({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-14 gap-2 items-end rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-md border border-[#1a1a1a] px-4 pb-2.5",
        className
      )}
    >
      {items.map((item) => (
        <DockIcon mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.div>
  );
}

function DockIcon({
  mouseX,
  title,
  icon,
  href,
  external,
}: DockItem & { mouseX: ReturnType<typeof useMotionValue<number>> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 70, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 70, 40]);
  const width = useSpring(widthTransform, { mass: 0.1, stiffness: 150, damping: 12 });
  const height = useSpring(heightTransform, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={(e) => handleNavClick(e, href, external)}
    >
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center justify-center rounded-xl bg-[#111111] border border-[#1a1a1a] hover:border-[#333] transition-colors text-white cursor-pointer"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 2, x: "-50%" }}
              className="absolute -top-8 left-1/2 whitespace-pre rounded-md border border-[#1a1a1a] bg-[#0a0a0a] px-2 py-0.5 text-xs text-white"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
          {icon}
        </div>
      </motion.div>
    </a>
  );
}

function MobileDock({
  items,
  className,
}: {
  items: DockItem[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="nav"
            className="absolute bottom-full mb-2 right-0 flex flex-col gap-2"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { delay: (items.length - 1 - idx) * 0.05 } }}
                exit={{ opacity: 0, y: 10, transition: { delay: idx * 0.05 } }}
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    handleNavClick(e, item.href, item.external);
                    setOpen(false);
                  }}
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0a0a0a] border border-[#1a1a1a] text-white hover:border-[#333] transition-colors cursor-pointer"
                >
                  <div className="[&>svg]:w-4 [&>svg]:h-4">{item.icon}</div>
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-md border border-[#1a1a1a] text-white cursor-pointer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? (
            <path d="M18 6 6 18M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>
    </div>
  );
}
