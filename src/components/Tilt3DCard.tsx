"use client";

import { useRef, type ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function Tilt3DCard({
  children,
  className = "",
  glowColor = "rgba(249, 115, 22, 0.12)",
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spot = spotRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;

    card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    if (spot) {
      spot.style.opacity = "1";
      spot.style.background = `radial-gradient(380px circle at ${x}px ${y}px, ${glowColor}, transparent 68%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const spot = spotRef.current;
    if (card) {
      card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (spot) {
      spot.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card relative overflow-hidden rounded-[28px] will-change-transform ${className}`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
