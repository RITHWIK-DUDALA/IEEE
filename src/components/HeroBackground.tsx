"use client";

import { useSyncExternalStore } from "react";
import PixelBlast from "@/components/PixelBlast";
import DitherVeil from "@/components/DitherVeil";

const MOBILE_QUERY = "(max-width: 767px)";

const subscribe = (onStoreChange: () => void) => {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
};

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerSnapshot = () => null;

export default function HeroBackground() {
  const isMobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (isMobile === null) {
    return null;
  }

  if (isMobile) {
    return (
      <div className="absolute inset-0 z-0">
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          fit="cover"
          pattern="floyd"
          pixelSize={2}
          inkColor="#000000"
          paperColor="#B96CFF"
          rim={0}
          revealRadius={220}
          softness={0.6}
          linger={1}
          wander={true}
          clickBurst={true}
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/75 via-black/35 to-black/85" />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        maskImage: "radial-gradient(ellipse at center, transparent 20%, black 60%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, transparent 20%, black 60%)",
      }}
    >
      <PixelBlast
        variant="square"
        pixelSize={4}
        color="#C88AFF"
        patternScale={2}
        patternDensity={1}
        pixelSizeJitter={0}
        enableRipples
        rippleSpeed={0.4}
        rippleThickness={0.12}
        rippleIntensityScale={1.5}
        liquid={false}
        speed={0.5}
        edgeFade={0.25}
        transparent
        className=""
        style={{}}
      />
    </div>
  );
}

