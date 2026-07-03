"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const INTERACTIVE = "a, button, input, textarea, select, [role=button]";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const isLanding = usePathname() === "/";

  useEffect(() => {
    if (!isLanding) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let animId: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mx + "px";
        dotRef.current.style.top = my + "px";
      }
    };

    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rx + "px";
        ringRef.current.style.top = ry + "px";
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    // イベントデリゲーション：要素ごとのリスナ登録や MutationObserver を使わない
    const onOver = (e: MouseEvent) => {
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (dotRef.current) {
        dotRef.current.style.transform = hit
          ? "translate(-50%,-50%) scale(2.5)"
          : "translate(-50%,-50%) scale(1)";
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = hit ? "0.2" : "0.6";
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(animId);
    };
  }, [isLanding]);

  if (!isLanding) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
