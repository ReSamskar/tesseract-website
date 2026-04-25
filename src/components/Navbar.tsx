"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const navItems = [
  { href: "#programs", label: "Programs" },
  { href: "#mentorship", label: "Mentorship" },
  { href: "#universities", label: "For Universities" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const mobileMenuVariants: Variants = {
  hidden: {
    y: "-100%",
    transition: {
      duration: 0.55,
      ease: [0.83, 0, 0.17, 1],
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  visible: {
    y: "0%",
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.08,
      delayChildren: 0.16,
    },
  },
};

const mobileLinkVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

type MagneticItemProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

function MagneticItem({ children, className = "", strength = 10 }: MagneticItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const item = itemRef.current;

    if (!item) {
      return;
    }

    const rect = item.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;

    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={itemRef}
      className={`magnetic inline-flex ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? "transform 260ms ease-out" : "none",
      }}
    >
      {children}
    </div>
  );
}

function CubeLogo() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7 shrink-0 overflow-visible drop-shadow-[0_0_14px_rgba(123,47,255,0.72)]"
      viewBox="0 0 42 42"
      fill="none"
    >
      <path
        d="M9 13.5H25.5V30H9V13.5Z M16.5 6H33V22.5H16.5V6Z M9 13.5L16.5 6 M25.5 13.5L33 6 M25.5 30L33 22.5 M9 30L16.5 22.5"
        stroke="url(#cube-gradient)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="cube-gradient" x1="7" y1="31" x2="34" y2="7">
          <stop stopColor="#00F0FF" />
          <stop offset="0.52" stopColor="#7B2FFF" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(10, 10, 15, 0)", "rgba(10, 10, 15, 0.74)"],
  );
  const borderColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(123, 47, 255, 0)", "rgba(123, 47, 255, 0.24)"],
  );
  const boxShadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(123, 47, 255, 0)", "0 18px 58px rgba(0, 0, 0, 0.34), 0 0 28px rgba(123, 47, 255, 0.16)"],
  );
  const backdropFilter = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(24px)"]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-9 z-40 w-full border-b"
        style={{
          backgroundColor,
          borderColor,
          boxShadow,
          backdropFilter,
          WebkitBackdropFilter: backdropFilter,
        }}
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <MagneticItem strength={8}>
            <Link
              href="/"
              className="group flex items-center gap-3"
              aria-label="TESSERACT home"
            >
              <CubeLogo />
              <span className="font-heading text-xl font-bold tracking-[0.2em] text-white sm:text-2xl">
                TESSERACT
              </span>
            </Link>
          </MagneticItem>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <MagneticItem key={item.href} strength={7}>
                <Link
                  href={item.href}
                  className="group relative py-3 text-sm font-medium text-white/68 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                  <span className="absolute bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-tesseract-violet shadow-[0_0_12px_rgba(123,47,255,0.8)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              </MagneticItem>
            ))}
          </div>

          <div className="hidden lg:block">
            <MagneticItem strength={9}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#contact"
                  className="inline-flex rounded-full bg-tesseract-violet px-6 py-3 text-sm font-semibold text-white shadow-glow-violet transition-colors duration-300 hover:bg-[#8c45ff]"
                >
                  Apply Now
                </Link>
              </motion.div>
            </MagneticItem>
          </div>

          <div className="lg:hidden">
            <MagneticItem strength={9}>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition-colors hover:border-tesseract-cyan/60 hover:bg-tesseract-cyan/10"
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
            </MagneticItem>
          </div>
        </nav>
      </motion.header>

      <AnimateMobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

type AnimateMobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

function AnimateMobileMenu({ isOpen, onClose }: AnimateMobileMenuProps) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[9990]"
      initial={false}
      animate={isOpen ? "visible" : "hidden"}
    >
      <motion.div
        className="pointer-events-auto flex h-full w-full origin-top flex-col items-center justify-center overflow-hidden bg-tesseract-base px-6 text-center"
        variants={mobileMenuVariants}
      >
        <div className="absolute inset-0 bg-aurora-mesh opacity-45" />
        <MagneticItem className="absolute right-5 top-5 z-10" strength={10}>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition-colors hover:border-tesseract-cyan/60 hover:bg-tesseract-cyan/10"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </MagneticItem>

        <motion.div
          className="relative z-10 flex flex-col items-center gap-7"
          variants={{
            hidden: {},
            visible: {},
          }}
        >
          {navItems.map((item) => (
            <motion.div key={item.href} variants={mobileLinkVariants}>
              <MagneticItem strength={12}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="font-heading text-4xl font-semibold text-white transition-colors duration-300 hover:text-tesseract-cyan sm:text-6xl"
                >
                  {item.label}
                </Link>
              </MagneticItem>
            </motion.div>
          ))}

          <motion.div variants={mobileLinkVariants} className="pt-5">
            <MagneticItem strength={12}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex rounded-full bg-tesseract-violet px-8 py-4 text-base font-semibold text-white shadow-glow-violet"
                >
                  Apply Now
                </Link>
              </motion.div>
            </MagneticItem>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
