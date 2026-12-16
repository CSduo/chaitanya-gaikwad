"use client";
import { useRef, useState, useEffect } from "react";
export function SectionNav({ items }: { items: string[][] }) {
  const nav = useRef<HTMLElement>(null);
  const [current, select] = useState("");
  useEffect(() => {
    const nodes = items.map(([id]) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      let active = "";
      for (const el of nodes)
        if (
          el &&
          el.getBoundingClientRect().top <=
            Math.max(160, window.innerHeight * 0.31)
        )
          active = el.id;
      select(active);
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    nodes.forEach((el) => {
      if (el) observer.observe(el);
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);
  useEffect(() => {
    const el = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (nav.current && el)
      nav.current.scrollLeft =
        el.offsetLeft - (nav.current.clientWidth - el.offsetWidth) / 2;
    else if (nav.current) nav.current.scrollLeft = 0;
  }, [current]);
  return (
    <nav ref={nav} className="jump" aria-label="Portfolio sections">
      {items.map(([id, title]) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={current === id ? "location" : undefined}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
