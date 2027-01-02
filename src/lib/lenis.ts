"use client";

import Lenis from "lenis";

export interface CreateLenisOptions {
  readonly prefersReducedMotion: boolean;
}

let activeLenisInstance: Lenis | null = null;
let activeOverlayLocks = 0;
let programmaticScrollUntil = 0;

export function isProgrammaticScrollActive(): boolean {
  return Date.now() < programmaticScrollUntil;
}

export function createStudioLenis({
  prefersReducedMotion,
}: CreateLenisOptions): Lenis | null {
  if (typeof window === "undefined" || prefersReducedMotion) {
    activeLenisInstance = null;
    return null;
  }

  const instance = new Lenis({
    duration: 1.08,
    easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
    autoRaf: false,
    prevent: (node: Element): boolean => {
      if (!node) return false;
      if (node.nodeName === "NEXTJS-PORTAL") return true;
      if (typeof node.closest === "function") {
        return Boolean(
          node.closest(
            "nextjs-portal, [data-nextjs-dialog], [data-nextjs-dialog-overlay], [data-lenis-prevent]"
          )
        );
      }
      return false;
    },
  });

  activeLenisInstance = instance;

  if (activeOverlayLocks > 0) {
    instance.stop();
  }

  return instance;
}

export function clearStudioLenisInstance(instance: Lenis | null): void {
  if (activeLenisInstance === instance) {
    activeLenisInstance = null;
  }
}

export function forceReleaseAllLenisLocks(): void {
  activeOverlayLocks = 0;
  applyScrollLockDomState(false);
}

function applyScrollLockDomState(locked: boolean): void {
  if (typeof document === "undefined") return;

  if (locked) {
    activeLenisInstance?.stop();
    document.documentElement.classList.add("lenis-stopped");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  } else {
    document.documentElement.classList.remove("lenis-stopped");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    activeLenisInstance?.start();
  }
}

export function acquireOverlayLenisLock(): () => void {
  activeOverlayLocks += 1;
  applyScrollLockDomState(true);

  let released = false;
  return (): void => {
    if (released) return;
    released = true;
    activeOverlayLocks = Math.max(0, activeOverlayLocks - 1);
    if (activeOverlayLocks === 0) {
      applyScrollLockDomState(false);
    }
  };
}

export function smoothScrollToHash(hashSelector: string, offset = 0): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const cleanHash = hashSelector.startsWith("#")
    ? hashSelector
    : `#${hashSelector}`;

  const performScroll = (): void => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    programmaticScrollUntil = Date.now() + (prefersReduced ? 100 : 1200);

    if (cleanHash === "#top") {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search
      );
      if (activeLenisInstance && !prefersReduced) {
        activeLenisInstance.start();
        activeLenisInstance.scrollTo(0, {
          duration: 1.15,
          easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      }
      return;
    }

    let rawTargetId = cleanHash.slice(1);
    try {
      rawTargetId = decodeURIComponent(rawTargetId);
    } catch {
      return;
    }

    if (!/^[A-Za-z][A-Za-z0-9_:-]{0,80}$/.test(rawTargetId)) {
      return;
    }

    const targetElement = document.getElementById(rawTargetId);
    if (!targetElement) return;

    const safeCanonicalHash = `#${rawTargetId}`;
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}${safeCanonicalHash}`
    );

    if (activeLenisInstance && !prefersReduced) {
      activeLenisInstance.start();
      activeLenisInstance.scrollTo(targetElement, {
        offset,
        duration: 1.15,
        easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      targetElement.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  // If an overlay is closing on this tick, wait until all overlay scroll locks release (up to 8 frames)
  const waitUntilUnlocked = (framesRemaining: number): void => {
    if (activeOverlayLocks > 0 && framesRemaining > 0) {
      window.requestAnimationFrame(() =>
        waitUntilUnlocked(framesRemaining - 1)
      );
      return;
    }
    performScroll();
  };

  waitUntilUnlocked(8);
}
