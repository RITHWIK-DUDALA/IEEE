"use client";

import { useState, useEffect, useCallback } from "react";
import { verifyPasscodeOnServer } from "@/app/actions/hackathon-auth";

const STORAGE_AUTH_STATE_KEY = "ieee_ps_6digit_auth_v1";

export function useHackathonAuth() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cooldown, setCooldown] = useState<number>(0);

  // Load unlocked status from local storage
  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(STORAGE_AUTH_STATE_KEY);
      if (savedAuth) {
        const parsed = JSON.parse(savedAuth);
        setIsUnlocked(Boolean(parsed.isUnlocked));
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [cooldown]);

  // Single unlock function with server-side validation and rate limiting
  const unlock = useCallback(
    async (inputKey: string): Promise<{ success: boolean; error?: string; cooldownSeconds?: number }> => {
      if (cooldown > 0) {
        return {
          success: false,
          error: `Security cooldown active. Please wait ${cooldown} seconds.`,
          cooldownSeconds: cooldown,
        };
      }

      const res = await verifyPasscodeOnServer(inputKey);
      if (res.success) {
        setIsUnlocked(true);
        localStorage.setItem(STORAGE_AUTH_STATE_KEY, JSON.stringify({ isUnlocked: true }));
        return { success: true };
      }

      if (res.cooldownSeconds) {
        setCooldown(res.cooldownSeconds);
      }

      return {
        success: false,
        error: res.error || "Invalid 6-digit passcode.",
        cooldownSeconds: res.cooldownSeconds,
      };
    },
    [cooldown]
  );

  const lock = useCallback(() => {
    setIsUnlocked(false);
    localStorage.setItem(STORAGE_AUTH_STATE_KEY, JSON.stringify({ isUnlocked: false }));
  }, []);

  return {
    isUnlocked,
    isLoading,
    cooldown,
    unlock,
    lock,
    // Backward compatibility helpers
    isMasterUnlocked: isUnlocked,
    isAdminUnlocked: isUnlocked,
    isTrackUnlocked: () => isUnlocked,
    unlockMaster: unlock,
    unlockTrack: () => unlock(""),
    lockAll: lock,
    lockTrack: lock,
  };
}
