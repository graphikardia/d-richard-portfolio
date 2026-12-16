"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "p" | "h1" | "h2" | "h3" | "article" | "span";
  delay?: number;
  id?: string;
  style?: CSSProperties;
};

export function Reveal({ children, className = "", as = "div", delay = 0, id, style }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(t);
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Tag = as as ElementType;
  const mergedStyle = delay ? { transitionDelay: `${delay}ms`, ...style } : style;
  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${visible ? "in-view" : ""} ${className}`.trim()}
      style={mergedStyle}
    >
      {children}
    </Tag>
  );
}
