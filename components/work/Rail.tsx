"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import "./Rail.css";

export function Rail({
  title,
  children,
  className = "",
  single = false,
  playingMedia = false,
  auto = true,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  single?: boolean;
  playingMedia?: boolean;
  auto?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [max, setMax] = useState(0);
  const [measured, setMeasured] = useState(false);
  const [manual, setManual] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hidden, setHidden] = useState(false);
  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const stride =
      el.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(el).columnGap || "0");
    if (!Number.isFinite(stride) || stride <= 0 || !el.clientWidth) return;
    setMeasured(true);
    const end = Math.max(
      0,
      Math.ceil((el.scrollWidth - el.clientWidth - 2) / stride),
    );
    el.querySelectorAll("video").forEach((v) => {
      const r = v.getBoundingClientRect(),
        parent = el.getBoundingClientRect();
      if (
        !v.paused &&
        (r.right < parent.left + 20 || r.left > parent.right - 20)
      )
        v.pause();
    });
    setMax(end);
    setPage(
      el.scrollLeft >= el.scrollWidth - el.clientWidth - 3
        ? end
        : Math.min(end, Math.round(el.scrollLeft / stride)),
    );
  }, []);
  const jump = useCallback(
    (index: number) => {
      const el = track.current;
      if (!el) return;
      const item = el.children.item(index);
      if (!item) return;
      el.scrollTo({
        left:
          el.scrollLeft +
          item.getBoundingClientRect().left -
          el.getBoundingClientRect().left,
        behavior: reduced ? "instant" : "smooth",
      });
    },
    [reduced],
  );
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const r = new ResizeObserver(measure);
    r.observe(el);
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true });
    const io = new IntersectionObserver(([v]) => setVisible(v.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduced(media.matches);
      setHidden(document.hidden);
    }
    sync();
    measure();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      r.disconnect();
      mo.disconnect();
      io.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [measure]);
  const rolling = manual ?? (auto && !reduced);
  useEffect(() => {
    if (!max || !rolling || hover || hidden || !visible || playingMedia) return;
    const t = setInterval(() => {
      if (
        !document.querySelector(
          "dialog[open], [role=dialog][aria-modal=true]",
        ) &&
        !Array.from(document.querySelectorAll("video")).some((v) => !v.paused)
      )
        jump(page === max ? 0 : page + 1);
    }, 8000);
    return () => clearInterval(t);
  }, [rolling, hover, hidden, visible, playingMedia, page, max, jump]);
  function choose(delta: number) {
    setManual(false);
    jump((page + delta + max + 1) % (max + 1));
  }
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      className={"folio-rail" + (single ? " single" : "")}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={(e) => {
        if (!(e.target as Element).closest("[data-rotate]") || (e.target as Element).matches(":focus-visible")) setManual(false);
      }}
      onKeyDown={(e) => {
        if (
          (e.target as Element).matches("input,select,video,textarea") ||
          e.altKey ||
          e.metaKey ||
          e.ctrlKey
        )
          return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          choose(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      {!measured && <div aria-hidden="true" className="rail-nav rail-placeholder" />}
      {max > 0 && (
        <div className="rail-nav">
          <span aria-live={rolling ? "off" : "polite"}>
            {String(page + 1).padStart(2, "0")} /{" "}
            {String(max + 1).padStart(2, "0")}
          </span>
          <span className="rail-line">
            <i style={{ width: ((page + 1) / (max + 1)) * 100 + "%" }} />
          </span>
          <button
            type="button"
            data-rotate=""
            onClick={() => setManual(!rolling)}
          >
            {rolling ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => choose(-1)}>
            Previous
          </button>
          <button type="button" onClick={() => choose(1)}>
            Next
          </button>
        </div>
      )}
      <div
        ref={track}
        role="group"
        aria-label={title + " slides"}
        tabIndex={max > 0 && !auto ? 0 : undefined}
        onScroll={measure}
        onPointerDown={() => setManual(false)}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > 0) setManual(false);
        }}
        className={"rail-items " + className}
      >
        {children}
      </div>
    </div>
  );
}
