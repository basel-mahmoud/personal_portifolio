"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hideAtBottom, setHideAtBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      setIsScrolled(scrollY > 80);
      setHideAtBottom(scrollY + winHeight >= docHeight - 4);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const smoothScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setIsMobileOpen(false);

      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const y =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    []
  );

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-0 right-0 top-0 z-[20] border-b",
          isScrolled
            ? "border-border bg-background/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
        initial={{ y: -100 }}
        animate={{ y: hideAtBottom ? -120 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <nav className="relative mx-auto flex max-w-[1180px] items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3 md:gap-4">
            <a
              href="#"
              onClick={(e) => smoothScroll(e, "#")}
              className="flex items-center"
              aria-label="Home"
              data-hoverable
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="Basel"
                className="h-14 w-auto md:h-16"
                draggable={false}
              />
            </a>
            <span
              className="hidden items-center gap-2 border border-border bg-surface-bright/60 px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.22em] text-text-secondary backdrop-blur sm:flex"
              data-hoverable
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available For Work
            </span>
          </div>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center gap-10 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className="font-sans text-xs uppercase tracking-[0.22em] text-text-secondary transition-colors duration-300 hover:text-text-primary"
                  data-hoverable
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3">
            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => smoothScroll(e, "#contact")}
                className="hidden border border-accent bg-accent px-4 py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-surface-bright transition-all duration-300 hover:bg-accent-dim md:inline-block"
                data-hoverable
              >
                Contact Me
              </a>
            </MagneticButton>

            <button
              className="p-1 text-text-primary md:hidden"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            >
              {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-[19] bg-background/95 backdrop-blur-md md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex h-full flex-col items-center justify-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="font-serif text-4xl leading-none text-text-primary"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  onClick={(e) => smoothScroll(e, link.href)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                className="mt-2 border border-accent bg-accent px-8 py-3 text-xs font-sans uppercase tracking-[0.2em] text-surface-bright"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                onClick={(e) => smoothScroll(e, "#contact")}
              >
                Contact Me
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
