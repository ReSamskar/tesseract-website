"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Camera, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

const programLinks = [
  { href: "#courses", label: "Courses" },
  { href: "#mentorship", label: "Mentorship" },
  { href: "#placement-training", label: "Placement Training" },
  { href: "#research", label: "Research" },
];

const companyLinks = [
  { href: "#about", label: "About" },
  { href: "#universities", label: "For Universities" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/resamskar",
    label: "LinkedIn",
    icon: BriefcaseBusiness,
  },
  {
    href: "https://www.instagram.com/resamskar/",
    label: "Instagram",
    icon: Camera,
  },
  {
    href: "mailto:hello@resamskar.com",
    label: "Mail",
    icon: Mail,
  },
  {
    href: "https://wa.me/",
    label: "WhatsApp",
    icon: MessageCircle,
  },
];

function CubeMark() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 42 42" fill="none">
      <path
        d="M9 13.5H25.5V30H9V13.5Z M16.5 6H33V22.5H16.5V6Z M9 13.5L16.5 6 M25.5 13.5L33 6 M25.5 30L33 22.5 M9 30L16.5 22.5"
        stroke="url(#footer-cube-gradient)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="footer-cube-gradient" x1="7" y1="31" x2="34" y2="7">
          <stop stopColor="#00F0FF" />
          <stop offset="0.52" stopColor="#7B2FFF" />
          <stop offset="1" stopColor="#FFD700" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#080D1A] px-4 py-14 text-sm text-tesseract-muted sm:px-6 lg:px-8">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-aurora-mesh opacity-[0.12] blur-3xl"
        animate={{
          scale: [1, 1.08, 1],
          x: ["-2%", "2%", "-2%"],
          y: ["1%", "-2%", "1%"],
        }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <CubeMark />
              <span className="font-heading text-xl font-bold tracking-[0.2em] text-white">
                TESSERACT
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-base leading-7 text-white/72">
              Where Real Transformation Happens
            </p>
            <p className="mt-3 font-space-grotesk text-xs font-semibold uppercase tracking-[0.22em] text-tesseract-gold">
              By ReSamskar
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Programs
            </h2>
            <ul className="mt-5 space-y-3">
              {programLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-300 hover:text-tesseract-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-300 hover:text-tesseract-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Social
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="magnetic inline-flex h-11 w-11 items-center justify-center rounded-full border border-tesseract-border bg-white/[0.03] text-white/78 transition-all duration-300 hover:border-tesseract-violet hover:text-white hover:shadow-glow-violet"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-gradient-to-r from-tesseract-violet via-tesseract-cyan to-transparent" />

        <div className="mt-7 flex flex-col gap-4 font-space-grotesk text-xs text-tesseract-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Tesseract. A ReSamskar Initiative.</p>
          <div className="flex items-center gap-3">
            <Link href="/privacy-policy" className="transition-colors duration-300 hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms" className="transition-colors duration-300 hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
