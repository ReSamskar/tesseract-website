"use client";

import { useEffect, useRef } from "react";

const VIOLET = "#7B2FFF";
const CYAN = "#00F0FF";
const HIDDEN_POSITION = -100;
const RING_SIZE = 32;
const DOT_SIZE = 8;
const LERP_FACTOR = 0.18;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const styleRef = useRef<HTMLStyleElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const targetPositionRef = useRef({ x: HIDDEN_POSITION, y: HIDDEN_POSITION });
  const ringPositionRef = useRef({ x: HIDDEN_POSITION, y: HIDDEN_POSITION });
  const isInteractiveRef = useRef(false);
  const isEnabledRef = useRef(false);

  useEffect(() => {
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const setCursorStyles = (isEnabled: boolean) => {
      if (isEnabled && !styleRef.current) {
        const style = document.createElement("style");
        style.textContent = "body, body * { cursor: none !important; }";
        document.head.appendChild(style);
        styleRef.current = style;
      }

      if (!isEnabled && styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };

    const updateCursorVisibility = () => {
      isEnabledRef.current = !coarsePointerQuery.matches;
      setCursorStyles(isEnabledRef.current);

      const display = isEnabledRef.current ? "block" : "none";

      if (dotRef.current) {
        dotRef.current.style.display = display;
      }

      if (ringRef.current) {
        ringRef.current.style.display = display;
      }
    };

    const updateDotPosition = (x: number, y: number) => {
      if (!dotRef.current) {
        return;
      }

      dotRef.current.style.transform = `translate3d(${x - DOT_SIZE / 2}px, ${
        y - DOT_SIZE / 2
      }px, 0)`;
    };

    const updateRingStyle = () => {
      if (!ringRef.current) {
        return;
      }

      ringRef.current.style.transform = `translate3d(${
        ringPositionRef.current.x - RING_SIZE / 2
      }px, ${ringPositionRef.current.y - RING_SIZE / 2}px, 0) scale(${
        isInteractiveRef.current ? 2 : 1
      })`;
      ringRef.current.style.borderColor = isInteractiveRef.current ? CYAN : VIOLET;
      ringRef.current.style.boxShadow = isInteractiveRef.current
        ? "0 0 32px rgba(0, 240, 255, 0.36)"
        : "0 0 28px rgba(123, 47, 255, 0.34)";
    };

    const animateRing = () => {
      ringPositionRef.current.x +=
        (targetPositionRef.current.x - ringPositionRef.current.x) * LERP_FACTOR;
      ringPositionRef.current.y +=
        (targetPositionRef.current.y - ringPositionRef.current.y) * LERP_FACTOR;

      updateRingStyle();
      animationFrameRef.current = window.requestAnimationFrame(animateRing);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isEnabledRef.current) {
        return;
      }

      targetPositionRef.current.x = event.clientX;
      targetPositionRef.current.y = event.clientY;
      updateDotPosition(event.clientX, event.clientY);
    };

    const handleMouseOver = (event: MouseEvent) => {
      if (!isEnabledRef.current) {
        return;
      }

      const target = event.target as Element | null;
      isInteractiveRef.current = Boolean(target?.closest("a, button, .magnetic"));
      updateRingStyle();
    };

    const handleMouseLeave = () => {
      targetPositionRef.current.x = HIDDEN_POSITION;
      targetPositionRef.current.y = HIDDEN_POSITION;
      updateDotPosition(HIDDEN_POSITION, HIDDEN_POSITION);
      isInteractiveRef.current = false;
      updateRingStyle();
    };

    updateCursorVisibility();
    animationFrameRef.current = window.requestAnimationFrame(animateRing);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    coarsePointerQuery.addEventListener("change", updateCursorVisibility);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      coarsePointerQuery.removeEventListener("change", updateCursorVisibility);
      setCursorStyles(false);

      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-2 w-2 rounded-full bg-tesseract-violet shadow-[0_0_18px_rgba(123,47,255,0.9)] will-change-transform"
        style={{ display: "none" }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9997] h-8 w-8 rounded-full border border-tesseract-violet bg-transparent blur-[0.5px] transition-[border-color,box-shadow] duration-200 ease-out will-change-transform"
        style={{ display: "none" }}
      />
    </>
  );
}
