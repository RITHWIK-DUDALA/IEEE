"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Heatwave from "@/components/Heatwave";
import LineSpiral from "@/components/LineSpiral";

type HeatwaveSource = "bottom" | "top" | "left" | "right" | "center";
type SpiralDirection = "clockwise" | "counterclockwise";
type BlendMode = NonNullable<CSSProperties["mixBlendMode"]>;

type HeatwavePreset = {
  kind: "heatwave";
  colors: string[];
  source: HeatwaveSource;
  tilt: number;
  speed: number;
  spread: number;
  stretch?: number;
  sharpness?: number;
  spacing?: number;
  shimmer?: number;
  heat?: number;
  fill?: number;
  haze?: number;
  blendMode: BlendMode;
  backdropStyle?: CSSProperties;
};

type SpiralPreset = {
  kind: "spiral";
  colors: string[];
  direction: SpiralDirection;
  lines: number;
  layers: number;
  twist: number;
  speed: number;
  spin: number;
  streaks: number;
  glow: number;
  blendMode: BlendMode;
  backdropStyle?: CSSProperties;
};

type TransitionPreset = HeatwavePreset | SpiralPreset;

const ROUTE_PRESETS: Record<string, TransitionPreset> = {
  home: {
    kind: "spiral",
    colors: ["#F8F7FC", "#B96CFF", "#00E5FF", "#0088FF"],
    direction: "clockwise",
    lines: 6,
    layers: 3,
    twist: 1.2,
    speed: 2.2,
    spin: 0.5,
    streaks: 0.75,
    glow: 0.75,
    blendMode: "screen",
  },
  resources: {
    kind: "spiral",
    colors: ["#E0F2FE", "#00E5FF", "#10B981"],
    direction: "counterclockwise",
    lines: 7,
    layers: 3,
    twist: 0.9,
    speed: 2.0,
    spin: 0.4,
    streaks: 0.7,
    glow: 0.7,
    blendMode: "lighten",
  },
  team: {
    kind: "spiral",
    colors: ["#FFFFFF", "#80D8FF", "#38BDF8", "#94A3B8"],
    direction: "clockwise",
    lines: 5,
    layers: 4,
    twist: 1.4,
    speed: -2.0,
    spin: 0.6,
    streaks: 0.75,
    glow: 0.7,
    blendMode: "exclusion",
  },
  events: {
    kind: "heatwave",
    colors: ["#003366", "#0088FF", "#00E5FF", "#80D8FF", "#FFFFFF"],
    source: "left",
    tilt: -18,
    speed: 3.0,
    spread: 1.35,
    stretch: 1.1,
    sharpness: 1.25,
    spacing: 0.95,
    shimmer: 0.2,
    heat: 1.2,
    fill: 0.3,
    haze: 0.28,
    blendMode: "color-dodge",
    backdropStyle: {
      background:
        "radial-gradient(ellipse at center, #1b2230 0%, #090b10 65%, #000000 100%)",
    },
  },
  hackathons: {
    kind: "heatwave",
    colors: ["#7A1C1C", "#FF3B30", "#FF6B4A", "#FFB800", "#FFF3C4"],
    source: "right",
    tilt: 20,
    speed: 3.3,
    spread: 1.5,
    stretch: 1.15,
    sharpness: 1.3,
    spacing: 0.85,
    shimmer: 0.4,
    heat: 1.25,
    fill: 0.35,
    haze: 0.32,
    blendMode: "hard-light",
  },
  about: {
    kind: "heatwave",
    colors: ["#7C2D12", "#FF6B4A", "#FBBF24", "#FDE68A", "#FFFBEB"],
    source: "bottom",
    tilt: 12,
    speed: 2.4,
    spread: 1.8,
    stretch: 1.1,
    sharpness: 1.0,
    spacing: 1.0,
    shimmer: 0.3,
    heat: 1.2,
    fill: 0.4,
    haze: 0.35,
    blendMode: "overlay",
    backdropStyle: {
      background:
        "radial-gradient(ellipse at bottom, #2a1d19 0%, #100c0b 60%, #000000 100%)",
    },
  },
  gallery: {
    kind: "heatwave",
    colors: ["#0F172A", "#38BDF8", "#FF6B4A", "#F8FAFC"],
    source: "center",
    tilt: 35,
    speed: -2.5,
    spread: 3.4,
    stretch: 1.35,
    sharpness: 1.4,
    spacing: 0.9,
    shimmer: 0.2,
    heat: 1.15,
    fill: 0.3,
    haze: 0.25,
    blendMode: "difference",
  },
  news: {
    kind: "heatwave",
    colors: ["#0369A1", "#00A3FF", "#7DD3FC", "#E0F2FE", "#FFFFFF"],
    source: "left",
    tilt: 8,
    speed: 2.9,
    spread: 1.15,
    stretch: 1.25,
    sharpness: 2.0,
    spacing: 0.9,
    shimmer: 0.1,
    heat: 1.2,
    fill: 0.3,
    haze: 0.25,
    blendMode: "soft-light",
    backdropStyle: {
      background:
        "radial-gradient(ellipse at left, #1c2430 0%, #0a0c10 65%, #000000 100%)",
    },
  },
  default: {
    kind: "heatwave",
    colors: ["#1E293B", "#64748B", "#94A3B8", "#CBD5E1", "#F8FAFC"],
    source: "top",
    tilt: -22,
    speed: 2.6,
    spread: 1.5,
    stretch: 1.1,
    sharpness: 1.25,
    spacing: 0.95,
    shimmer: 0.15,
    heat: 1.1,
    fill: 0.3,
    haze: 0.25,
    blendMode: "luminosity",
  },
};

function getTransitionPreset(pathname: string): TransitionPreset {
  if (pathname === "/") return ROUTE_PRESETS.home;
  if (pathname.startsWith("/resources")) return ROUTE_PRESETS.resources;
  if (pathname.startsWith("/team")) return ROUTE_PRESETS.team;
  if (pathname.startsWith("/events")) return ROUTE_PRESETS.events;
  if (
    pathname.startsWith("/hackathons") ||
    pathname.startsWith("/problem-statements")
  ) {
    return ROUTE_PRESETS.hackathons;
  }
  if (pathname.startsWith("/about")) return ROUTE_PRESETS.about;
  if (pathname.startsWith("/gallery")) return ROUTE_PRESETS.gallery;
  if (pathname.startsWith("/news")) return ROUTE_PRESETS.news;
  return ROUTE_PRESETS.default;
}

export function PageTransition() {
  const pathname = usePathname();
  const lastHandledPathRef = useRef(pathname);
  const [settledPath, setSettledPath] = useState(pathname);
  const [animatingPath, setAnimatingPath] = useState(pathname);
  const [phase, setPhase] = useState<"idle" | "entering" | "leaving">("idle");

  useEffect(() => {
    if (lastHandledPathRef.current === pathname) {
      return;
    }
    lastHandledPathRef.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const resetFrame = requestAnimationFrame(() => {
        setSettledPath(pathname);
        setAnimatingPath(pathname);
        setPhase("idle");
      });
      return () => cancelAnimationFrame(resetFrame);
    }

    const preset = getTransitionPreset(pathname);
    const holdMs = preset.kind === "spiral" ? 280 : 240;
    const doneMs = holdMs + 200;

    let enterFrame = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanupTimer: ReturnType<typeof setTimeout> | undefined;

    enterFrame = requestAnimationFrame(() => {
      setAnimatingPath(pathname);
      setPhase("entering");

      fadeTimer = setTimeout(() => {
        setPhase("leaving");
      }, holdMs);

      cleanupTimer = setTimeout(() => {
        setSettledPath(pathname);
        setPhase("idle");
      }, doneMs);
    });

    return () => {
      cancelAnimationFrame(enterFrame);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
    };
  }, [pathname]);

  const isPathPending = pathname !== settledPath;
  const isVisible = isPathPending || phase !== "idle";

  if (!isVisible) return null;

  const preset = getTransitionPreset(pathname);
  const isLeaving = phase === "leaving" && animatingPath === pathname;

  return (
    <>
      {/* Opaque curtain keeps the next page hidden until the loading animation completes */}
      <div
        aria-hidden="true"
        style={preset.backdropStyle}
        className={`fixed inset-0 z-[9990] bg-black pointer-events-auto transition-opacity duration-200 ease-out ${
          isLeaving ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />
      <div
        aria-hidden="true"
        style={{ mixBlendMode: preset.blendMode }}
        className={`fixed inset-0 z-[9991] pointer-events-none transition-opacity duration-200 ease-out ${
          isLeaving ? "opacity-0" : "opacity-100"
        }`}
      >
        {preset.kind === "spiral" ? (
          <LineSpiral
            key={pathname}
            colors={preset.colors}
            direction={preset.direction}
            lines={preset.lines}
            layers={Math.min(preset.layers, 2)}
            twist={preset.twist}
            speed={preset.speed}
            spin={preset.spin}
            streaks={preset.streaks}
            glow={preset.glow}
            fade={0.35}
            opacity={1}
            intro={true}
            introDuration={0.25}
            mouseInteraction={false}
            clickBurst={false}
            dpr={1}
          />
        ) : (
          <Heatwave
            key={pathname}
            colors={preset.colors}
            backgroundColor="transparent"
            source={preset.source}
            tilt={preset.tilt}
            spacing={preset.spacing}
            spread={preset.spread}
            stretch={preset.stretch}
            sharpness={preset.sharpness}
            heat={preset.heat}
            fill={preset.fill}
            haze={preset.haze}
            shimmer={preset.shimmer}
            speed={preset.speed}
            grain={0.15}
            fade={0.35}
            opacity={1}
            intro={true}
            introDuration={0.25}
            mouseInteraction={false}
            clickWave={false}
            dpr={1}
          />
        )}
      </div>
    </>
  );
}
