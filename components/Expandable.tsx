"use client";

import { useRef } from "react";

const EASE = "cubic-bezier(0.45, 0, 0.15, 1)";
const OPEN_MS = 480;
const CLOSE_MS = 380;

// Native <details> works without JS; this only animates height and opacity on toggle.
export function Expandable({
  className,
  summary,
  children,
}: {
  className?: string;
  summary: React.ReactNode;
  children: React.ReactNode;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const running = useRef<Animation[]>([]);

  function onClick(e: React.MouseEvent<HTMLElement>) {
    const el = detailsRef.current;
    const content = contentRef.current;
    if (!el || !content || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();

    const opening = !el.open || el.hasAttribute("data-closing");
    const from = el.getBoundingClientRect().height;
    const fromOpacity = getComputedStyle(content).opacity;
    running.current.forEach((a) => a.cancel());

    if (opening) {
      el.removeAttribute("data-closing");
      el.open = true;
    } else {
      el.setAttribute("data-closing", "");
    }

    const summaryEl = e.currentTarget;
    const to = opening ? el.offsetHeight : summaryEl.offsetHeight;
    const duration = opening ? OPEN_MS : CLOSE_MS;

    el.style.overflow = "hidden";
    const height = el.animate({ height: [`${from}px`, `${to}px`] }, { duration, easing: EASE });
    const fade = content.animate(
      { opacity: [fromOpacity, opening ? "1" : "0"] },
      { duration: opening ? duration : duration * 0.7, easing: "ease-in-out", fill: "forwards" },
    );
    running.current = [height, fade];

    height.onfinish = () => {
      if (!opening) {
        el.open = false;
        el.removeAttribute("data-closing");
      }
      el.style.overflow = "";
      fade.cancel();
      running.current = [];
    };
  }

  return (
    <details ref={detailsRef} className={className}>
      <summary onClick={onClick}>{summary}</summary>
      <div ref={contentRef}>{children}</div>
    </details>
  );
}
