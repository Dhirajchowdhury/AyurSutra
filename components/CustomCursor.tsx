

"use client";
import { useEffect, useState } from "react";

export default function CustomCursor({ isHover }: { isHover: boolean }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className={`cursor ${isHover ? "cursor-hover" : ""}`}
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
    />
  );
}
