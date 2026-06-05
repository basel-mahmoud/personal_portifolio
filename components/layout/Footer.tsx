"use client";

import { useCallback } from "react";
import { Github, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/basel-mahmoud", label: "GitHub" },
  { icon: Mail, href: "mailto:baselsemsam@gmail.com", label: "Email" },
];

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Process", href: "#process" },
];

export function Footer() {
  const year = new Date().getFullYear();

  const smoothScroll = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    []
  );

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-text-secondary">
              Basel Mahmoud
            </p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.18em] text-text-secondary">
              Full Stack Product Engineer
            </p>
          </div>

          <ul className="flex items-center gap-5">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => smoothScroll(e, link.href)}
                  className="font-sans text-[11px] uppercase tracking-[0.18em] text-text-secondary transition-colors hover:text-text-primary"
                  data-hoverable
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-text-secondary transition-all duration-300 hover:text-accent"
                aria-label={social.label}
                data-hoverable
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center md:text-left">
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-text-secondary">
            &copy; {year} Basel Mahmoud. All rights reserved.
          </p>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-relaxed text-text-secondary md:mx-0">
            This website was designed, developed, and published by Basel Mahmoud.
            All content, including text, visuals, code, and project materials on
            this site, is protected by copyright and may not be copied,
            reproduced, or distributed without prior written permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
