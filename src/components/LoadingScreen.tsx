"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const brandLetters = Array.from("TESSERACT");

const tesseractEdges = [
  "M54 82H154",
  "M154 82V182",
  "M154 182H54",
  "M54 182V82",
  "M90 46H190",
  "M190 46V146",
  "M190 146H90",
  "M90 146V46",
  "M54 82L90 46",
  "M154 82L190 46",
  "M154 182L190 146",
  "M54 182L90 146",
  "M82 108H136",
  "M136 108V162",
  "M136 162H82",
  "M82 162V108",
  "M106 84H160",
  "M160 84V138",
  "M160 138H106",
  "M106 138V84",
  "M82 108L106 84",
  "M136 108L160 84",
  "M136 162L160 138",
  "M82 162L106 138",
  "M54 82L82 108",
  "M154 82L136 108",
  "M154 182L136 162",
  "M54 182L82 162",
  "M90 46L106 84",
  "M190 46L160 84",
  "M190 146L160 138",
  "M90 146L106 138",
];

export default function LoadingScreen() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded ? (
        <motion.div
          className="fixed inset-0 z-[9999] grid origin-top place-items-center overflow-hidden bg-[#0A0A0F]"
          initial={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: [0.83, 0, 0.17, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.svg
              aria-hidden="true"
              className="h-36 w-36 overflow-visible drop-shadow-[0_0_28px_rgba(123,47,255,0.45)] sm:h-44 sm:w-44"
              viewBox="0 0 244 228"
              fill="none"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <defs>
                <linearGradient id="tesseract-stroke" x1="34" y1="34" x2="204" y2="194">
                  <stop stopColor="#00F0FF" />
                  <stop offset="0.52" stopColor="#7B2FFF" />
                  <stop offset="1" stopColor="#FFD700" />
                </linearGradient>
              </defs>
              {tesseractEdges.map((edge, index) => (
                <motion.path
                  key={`${edge}-${index}`}
                  d={edge}
                  pathLength={1}
                  stroke="url(#tesseract-stroke)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1"
                  initial={{ strokeDashoffset: 1, opacity: 0.2 }}
                  animate={{ strokeDashoffset: 0, opacity: 1 }}
                  transition={{
                    strokeDashoffset: {
                      duration: 1.25,
                      delay: index * 0.018,
                      ease: [0.65, 0, 0.35, 1],
                    },
                    opacity: {
                      duration: 0.4,
                      delay: index * 0.018,
                      ease: "easeOut",
                    },
                  }}
                />
              ))}
            </motion.svg>

            <h1
              aria-label="TESSERACT"
              className="mt-8 flex font-heading text-3xl font-semibold tracking-[0.28em] text-white sm:text-5xl"
            >
              {brandLetters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.42,
                    delay: 1.35 + index * 0.065,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="mt-3 text-sm font-medium tracking-[0.24em] text-[#A0A0B0] sm:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.02, ease: [0.22, 1, 0.36, 1] }}
            >
              by ReSamskar
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
