"use client";

import { ElementType, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export default function FadeIn({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  style,
}: {
  as?: ElementType;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5",
        className,
      )}
      style={
        delay > 0
          ? { transitionDelay: `${delay}ms`, ...style }
          : style
      }
    >
      {children}
    </Tag>
  );
}
