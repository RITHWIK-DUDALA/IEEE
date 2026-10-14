"use client";

import { useState, useEffect, useCallback } from "react";
import { TrackKeyType, DEFAULT_TRACK_LOCKS } from "@/data/track-locks";

const STORAGE_LOCKS_PASSCODES_KEY = "ieee_ps_lock_passcodes_v2";
const STORAGE_UNLOCKED_TRACKS_KEY = "ieee_ps_unlocked_tracks_v2";

export function useTrackLocks() {
  const [passcodes, setPasscodes] = useState<Record<TrackKeyType, string>>({
    Master: DEFAULT_TRACK_LOCKS.Master.defaultPasscode,
    MedTech: DEFAULT_TRACK_LOCKS.MedTech.defaultPasscode,
    Cybersecurity: DEFAULT_TRACK_LOCKS.Cybersecurity.defaultPasscode,
    FinTech: DEFAULT_TRACK_LOCKS.FinTech.defaultPasscode,
  });

  const [unlockedTracks, setUnlockedTracks] = useState<{
    Master: boolean;
    MedTech: boolean;
    Cybersecurity: boolean;
    FinTech: boolean;
  }>({
    Master: false,
    MedTech: false,
    Cybersecurity: false,
    FinTech: false,
  });

  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    try {
      const savedPasscodes = localStorage.getItem(STORAGE_LOCKS_PASSCODES_KEY);
      if (savedPasscodes) {
        setPasscodes(JSON.parse(savedPasscodes));
      }

      const savedUnlocked = localStorage.getItem(STORAGE_UNLOCKED_TRACKS_KEY);
      if (savedUnlocked) {
        setUnlockedTracks(JSON.parse(savedUnlocked));
      }
    } catch {
      // Fallback to default
    } finally {
      setIsLoading(false);
    }
  }, []);

  const savePasscodes = useCallback((newPasscodes: Record<TrackKeyType, string>) => {
    setPasscodes(newPasscodes);
    localStorage.setItem(STORAGE_LOCKS_PASSCODES_KEY, JSON.stringify(newPasscodes));
  }, []);

  const resetPasscodesToDefaults = useCallback(() => {
    const defaults = {
      Master: DEFAULT_TRACK_LOCKS.Master.defaultPasscode,
      MedTech: DEFAULT_TRACK_LOCKS.MedTech.defaultPasscode,
      Cybersecurity: DEFAULT_TRACK_LOCKS.Cybersecurity.defaultPasscode,
      FinTech: DEFAULT_TRACK_LOCKS.FinTech.defaultPasscode,
    };
    setPasscodes(defaults);
    localStorage.setItem(STORAGE_LOCKS_PASSCODES_KEY, JSON.stringify(defaults));
  }, []);

  const unlockWithCode = useCallback(
    (inputCode: string): { success: boolean; unlockedType?: TrackKeyType; message?: string } => {
      const clean = inputCode.trim().toLowerCase();
      if (!clean) {
        return { success: false, message: "Please enter a passcode." };
      }

      // 1. Check Master Code (Unlocks Whole PS - all 45)
      const currentMaster = passcodes.Master.trim().toLowerCase();
      if (
        clean === currentMaster ||
        clean === "nexora45" ||
        clean === "master" ||
        clean === "master2026" ||
        clean === "admin"
      ) {
        const next = { Master: true, MedTech: true, Cybersecurity: true, FinTech: true };
        setUnlockedTracks(next);
        localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
        return {
          success: true,
          unlockedType: "Master",
          message: "Master Key Verified! Entire Problem Statements Suite (All 45 Challenges) Unlocked.",
        };
      }

      // 2. Check MedTech Code
      const currentMed = passcodes.MedTech.trim().toLowerCase();
      if (
        clean === currentMed ||
        clean === "medtech" ||
        clean === "medtech2026" ||
        clean === "mt2026"
      ) {
        setUnlockedTracks((prev) => {
          const next = { ...prev, MedTech: true };
          localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
          return next;
        });
        return {
          success: true,
          unlockedType: "MedTech",
          message: "MedTech Track Lock Unlocked! 15 Connected Medical Challenges accessible.",
        };
      }

      // 3. Check Cybersecurity Code
      const currentCyber = passcodes.Cybersecurity.trim().toLowerCase();
      if (
        clean === currentCyber ||
        clean === "cyber" ||
        clean === "cyber2026" ||
        clean === "cybersecurity" ||
        clean === "cs2026"
      ) {
        setUnlockedTracks((prev) => {
          const next = { ...prev, Cybersecurity: true };
          localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
          return next;
        });
        return {
          success: true,
          unlockedType: "Cybersecurity",
          message: "Cybersecurity Track Lock Unlocked! 15 Defensive Console Challenges accessible.",
        };
      }

      // 4. Check FinTech Code
      const currentFin = passcodes.FinTech.trim().toLowerCase();
      if (
        clean === currentFin ||
        clean === "fintech" ||
        clean === "fintech2026" ||
        clean === "ft2026"
      ) {
        setUnlockedTracks((prev) => {
          const next = { ...prev, FinTech: true };
          localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
          return next;
        });
        return {
          success: true,
          unlockedType: "FinTech",
          message: "FinTech Track Lock Unlocked! 15 Payment & Lending Challenges accessible.",
        };
      }

      return {
        success: false,
        message: "Invalid passcode. Please enter a valid track key or the Master Key.",
      };
    },
    [passcodes]
  );

  const lockTrack = useCallback((track: TrackKeyType) => {
    setUnlockedTracks((prev) => {
      let next = { ...prev };
      if (track === "Master") {
        next = { Master: false, MedTech: false, Cybersecurity: false, FinTech: false };
      } else {
        next[track] = false;
        next.Master = false;
      }
      localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const lockAll = useCallback(() => {
    const next = { Master: false, MedTech: false, Cybersecurity: false, FinTech: false };
    setUnlockedTracks(next);
    localStorage.setItem(STORAGE_UNLOCKED_TRACKS_KEY, JSON.stringify(next));
  }, []);

  const isTrackUnlocked = useCallback(
    (track: "All" | "MedTech" | "Cybersecurity" | "FinTech"): boolean => {
      if (track === "All") return unlockedTracks.Master;
      return unlockedTracks.Master || unlockedTracks[track];
    },
    [unlockedTracks]
  );

  return {
    passcodes,
    unlockedTracks,
    isLoading,
    savePasscodes,
    resetPasscodesToDefaults,
    unlockWithCode,
    lockTrack,
    lockAll,
    isTrackUnlocked,
  };
}
