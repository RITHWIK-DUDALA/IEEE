"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const DAMPING = 8.5;
const WHEEL_MULTIPLIER = 1;
const STOP_THRESHOLD = 0.4;

function isScrollableOrBlocking(target: EventTarget | null, deltaY: number): boolean {
  let el = target instanceof HTMLElement ? target : null;

  while (el && el !== document.documentElement && el !== document.body) {
    const style = window.getComputedStyle(el);

    if (
      style.position === "fixed" &&
      style.pointerEvents !== "none" &&
      (el.getAttribute("role") === "dialog" ||
        el.getAttribute("aria-modal") === "true" ||
        el.clientHeight >= window.innerHeight * 0.85)
    ) {
      return true;
    }

    if (
      (style.overflowY === "auto" ||
        style.overflowY === "scroll" ||
        style.overflowY === "overlay") &&
      el.scrollHeight > el.clientHeight + 1
    ) {
      const canScrollUp = deltaY < 0 && el.scrollTop > 0;
      const canScrollDown =
        deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      if (canScrollUp || canScrollDown) {
        return true;
      }
    }

    el = el.parentElement;
  }

  return false;
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    if (motionQuery.matches || coarsePointerQuery.matches) {
      return;
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      lastTime = 0;
    };

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = getMaxScroll();
      targetY = Math.min(Math.max(0, targetY), maxScroll);

      const factor = 1 - Math.exp(-DAMPING * dt);
      currentY += (targetY - currentY) * factor;

      if (Math.abs(targetY - currentY) <= STOP_THRESHOLD) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "auto" });
        stopAnimation();
        return;
      }

      window.scrollTo({ top: currentY, behavior: "auto" });
      rafId = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (isAnimating) return;
      isAnimating = true;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      if (event.deltaY === 0 && Math.abs(event.deltaX) > 0) {
        return;
      }

      const bodyOverflow = window.getComputedStyle(document.body).overflowY;
      const htmlOverflow = window.getComputedStyle(
        document.documentElement
      ).overflowY;
      if (bodyOverflow === "hidden" || htmlOverflow === "hidden") {
        return;
      }

      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
          ? window.innerHeight
          : 1;
      const deltaY = event.deltaY * unit * WHEEL_MULTIPLIER;

      if (deltaY === 0 || isScrollableOrBlocking(event.target, deltaY)) {
        return;
      }

      event.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = Math.min(Math.max(0, targetY + deltaY), getMaxScroll());
      startAnimation();
    };

    const handleNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleUserInterrupt = () => {
      if (isAnimating) {
        stopAnimation();
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const scrollKeys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ];
      if (scrollKeys.includes(event.key)) {
        handleUserInterrupt();
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || !href.includes("#")) return;

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      const destination = document.getElementById(id);
      if (!destination) return;

      event.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
      }
      const rect = destination.getBoundingClientRect();
      targetY = Math.min(
        Math.max(0, rect.top + window.scrollY),
        getMaxScroll()
      );
      window.history.pushState(null, "", url.hash);
      startAnimation();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("pointerdown", handleUserInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyDown, { passive: true });
    document.addEventListener("click", handleAnchorClick);

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("pointerdown", handleUserInterrupt);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, [pathname]);

  return null;
}
