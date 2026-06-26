import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) {
      setHidden(true);
      document.body.style.cursor = "auto";
      return;
    }

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const t = e.target as HTMLElement;
      const isLink = !!t.closest("a, button, [role='button'], .flip-card, input, textarea, [data-cursor='hover']");
      setHovering(isLink);
    };

    const tick = () => {
      // dot follows tightly
      dx += (mx - dx) * 0.55;
      dy += (my - dy) * 0.55;
      // ring lags
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-white mix-blend-difference"
        style={{
          width: hovering ? 6 : 8,
          height: hovering ? 6 : 8,
          transition: "width 0.25s ease, height 0.25s ease",
        }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border mix-blend-difference"
        style={{
          width: hovering ? 64 : 32,
          height: hovering ? 64 : 32,
          borderColor: "rgba(255,255,255,0.9)",
          background: hovering ? "rgba(255,255,255,0.12)" : "transparent",
          transition:
            "width 0.3s cubic-bezier(0.2,0.8,0.2,1), height 0.3s cubic-bezier(0.2,0.8,0.2,1), background 0.3s",
        }}
      />
    </>
  );
}