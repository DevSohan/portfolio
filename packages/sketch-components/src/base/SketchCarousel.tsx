"use client";

import { useId, useRef, useState, type ReactNode } from "react";

export function SketchCarousel({
  children,
  labels,
  label,
  className = "",
}: {
  children: ReactNode;
  labels: string[];
  label: string;
  className?: string;
}) {
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function updateActive() {
    const node = viewport.current;
    if (!node || !node.children.length) return;
    const first = (node.children[0] as HTMLElement).offsetLeft;
    let nearest = 0;
    let distance = Infinity;
    Array.from(node.children).forEach((child, index) => {
      const delta = Math.abs(
        (child as HTMLElement).offsetLeft - first - node.scrollLeft,
      );
      if (delta < distance) {
        distance = delta;
        nearest = index;
      }
    });
    setActive(nearest);
  }

  function goTo(index: number) {
    const node = viewport.current;
    const first = node?.children[0] as HTMLElement | undefined;
    const target = node?.children[index] as HTMLElement | undefined;
    if (!node || !first || !target) return;
    node.scrollTo({
      left: target.offsetLeft - first.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div className="sketch-carousel">
      <div
        id={id}
        ref={viewport}
        className={className}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={updateActive}
      >
        {children}
      </div>
      <div
        className="sketch-carousel-dots"
        role="group"
        aria-label={`${label} navigation`}
      >
        {labels.map((item, index) => (
          <button
            key={`${item}-${index}`}
            type="button"
            className="sketch-carousel-dot"
            aria-label={`Show ${item}`}
            aria-controls={id}
            aria-current={active === index ? "true" : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
