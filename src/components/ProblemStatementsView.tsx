"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  Search,
  Activity,
  ShieldCheck,
  Landmark,
  Cpu,
  Copy,
  Check,
  Grid3X3,
  List,
  AlertTriangle,
  ArrowRight,
  Download,
  X,
  ArrowLeft,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
  Sparkles,
  Loader2,
  Clock,
} from "lucide-react";
import {
  problemStatementsData,
  CATEGORIES_INFO,
  ProblemStatement,
} from "@/data/problem-statements";
import { useHackathonAuth } from "@/hooks/useHackathonAuth";

interface ProblemStatementsViewProps {
  initialCategory?: "All" | "MedTech" | "Cybersecurity" | "FinTech";
  sourceFrom?: "hackathons" | "resources" | "direct";
}

export default function ProblemStatementsView({
  initialCategory = "MedTech",
  sourceFrom = "direct",
}: ProblemStatementsViewProps) {
  const {
    isUnlocked,
    isLoading,
    cooldown,
    unlock,
    lock,
  } = useHackathonAuth();

  // Selected tab & search state
  const [selectedCategory, setSelectedCategory] = useState<"All" | "MedTech" | "Cybersecurity" | "FinTech">(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [activeModalStatement, setActiveModalStatement] = useState<ProblemStatement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Single 6-Digit Passcode input & state
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Accessibility: Keyboard listener to close modal on Escape
  const closeModal = useCallback(() => {
    setActiveModalStatement(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeModalStatement) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalStatement, closeModal]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (activeModalStatement) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModalStatement]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: problemStatementsData.length,
      medtech: problemStatementsData.filter((i) => i.category === "MedTech").length,
      cybersecurity: problemStatementsData.filter((i) => i.category === "Cybersecurity").length,
      fintech: problemStatementsData.filter((i) => i.category === "FinTech").length,
    };
  }, []);

  // Filter statements based on selected category and search
  const filteredStatements = useMemo(() => {
    return problemStatementsData.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.hardware.toLowerCase().includes(q) ||
        item.brief.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle single 6-digit code submission with server verification
  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError("");

    if (cooldown > 0) {
      setPasscodeError(`Security cooldown active. Please wait ${cooldown}s.`);
      return;
    }

    if (!passcodeInput || passcodeInput.length !== 6) {
      setPasscodeError("Please enter the complete 6-digit access code.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await unlock(passcodeInput);
      if (!res.success) {
        setPasscodeError(res.error || "Invalid 6-digit passcode.");
      } else {
        setPasscodeInput("");
        setPasscodeError("");
      }
    } catch {
      setPasscodeError("Connection error while validating passcode. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredStatements, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `problem_statements_${selectedCategory.toLowerCase()}.json`);
    downloadAnchor.setAttribute("aria-label", `Download problem statements in JSON format for ${selectedCategory}`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  if (isLoading) {
    return (
      <div className="w-full py-20 flex items-center justify-center text-gray-400 font-mono text-sm" role="status">
        <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-ping mr-3" />
        Authenticating security locks...
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // SINGLE 6-DIGIT PASSCODE GATE
  // Verified on the server; passcode is NEVER exposed in the frontend
  // ─────────────────────────────────────────────────────────────
  if (!isUnlocked) {
    return (
      <div className="w-full text-white max-w-xl mx-auto py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link
            href={sourceFrom === "resources" ? "/resources" : "/hackathons"}
            className="inline-flex items-center gap-1.5 text-[#00E5FF] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {sourceFrom === "resources" ? "Back to Resources Hub" : "Back to Hackathons"}
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-gray-300 font-medium">Problem Statements Access</span>
        </nav>

        {/* 6-Digit Passcode Gate */}
        <div className="border-t border-white/10 pt-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/25 text-[#00E5FF] font-mono text-xs uppercase tracking-wider mb-4">
            <Lock className="w-3.5 h-3.5" />
            <span>6-Digit Access Code Required</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
            Unlock Problem Statements
          </h2>

          <p className="text-sm text-gray-400 leading-relaxed mb-8">
            Enter the official 6-digit access code to unlock all 45 problem statements across MedTech, Cybersecurity, and FinTech tracks.
          </p>

          {/* Accessible Error Message */}
          {passcodeError && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-300"
            >
              {passcodeError}
            </div>
          )}

          {/* Active Cooldown Banner */}
          {cooldown > 0 && (
            <div
              role="alert"
              aria-live="polite"
              className="mb-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-300 flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Rate limiter active. Try again in {cooldown}s.</span>
            </div>
          )}

          <form onSubmit={handleUnlockSubmit} className="space-y-6">
            <div>
              <label htmlFor="passcode-input" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                6-Digit Access Code
              </label>
              <div className="flex items-center border-b-2 border-white/20 focus-within:border-[#00E5FF] transition-all py-3">
                <KeyRound className="w-5 h-5 text-[#00E5FF] mr-3 shrink-0" />
                <input
                  id="passcode-input"
                  type={showPasscode ? "text" : "password"}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  placeholder="••••••"
                  autoComplete="one-time-code"
                  disabled={isSubmitting || cooldown > 0}
                  value={passcodeInput}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, "");
                    setPasscodeInput(cleaned);
                    setPasscodeError("");
                  }}
                  className="w-full bg-transparent text-xl sm:text-2xl text-white placeholder-gray-600 focus:outline-none font-mono tracking-[0.35em] disabled:opacity-50"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode(!showPasscode)}
                  aria-label={showPasscode ? "Hide access code" : "Show access code"}
                  aria-pressed={showPasscode}
                  className="text-gray-400 hover:text-white p-2 transition-colors cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || cooldown > 0}
              className="w-full py-3.5 rounded-full bg-[#00E5FF] text-[#171020] text-sm font-semibold hover:bg-[#80D8FF] transition-all shadow-[0_0_20px_rgba(0,229,255,0.25)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying on Server...
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" />
                  Unlock Problem Statements
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>Server-Verified Portal</span>
            <span>All 45 Challenges</span>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────
  // UNLOCKED STATE: ALL TRACKS ACCESSIBLE WITH NO SEPARATE PASSES
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="w-full text-white">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400">
          <Link
            href={sourceFrom === "resources" ? "/resources" : "/hackathons"}
            className="inline-flex items-center gap-1.5 text-[#00E5FF] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {sourceFrom === "resources" ? "Back to Resources Hub" : "Back to Hackathons"}
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-gray-300 font-medium">Problem Statements</span>
        </nav>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Access Granted • All Tracks Open</span>
          </span>

          <button
            onClick={lock}
            className="inline-flex items-center gap-1 text-xs font-mono text-rose-300/80 hover:text-rose-200 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all cursor-pointer"
            title="Relock Problem Statements"
          >
            <Lock className="w-3 h-3" />
            <span>Lock PS</span>
          </button>
        </div>
      </div>

      {/* Main Title */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/20 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>45 Statements • Unlocked & Ready</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
          Problem Statements Directory
        </h1>
        <p className="text-sm md:text-base text-gray-400 max-w-3xl leading-relaxed">
          Explore all 45 challenge briefs spanning connected MedTech, defensive Cybersecurity, and FinTech.
          Select any track below or switch to view all challenges at once.
        </p>
      </div>

      {/* 4 Track Selector Tabs - ALL FULLY UNLOCKED (No Lock Icons, No Secondary Passwords) */}
      <div role="tablist" aria-label="Problem Statement Tracks" className="flex flex-wrap items-center gap-4 sm:gap-6 border-b border-white/10 pb-4 mb-8">
        {/* MedTech Tab */}
        <button
          role="tab"
          aria-selected={selectedCategory === "MedTech"}
          onClick={() => setSelectedCategory("MedTech")}
          className={`group relative py-2 px-1 text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
            selectedCategory === "MedTech" ? "text-[#00E5FF]" : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <Activity className="w-4 h-4 text-[#00E5FF]" />
          <span>MedTech</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            {stats.medtech}
          </span>
          {selectedCategory === "MedTech" && (
            <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.8)]" />
          )}
        </button>

        {/* Cybersecurity Tab */}
        <button
          role="tab"
          aria-selected={selectedCategory === "Cybersecurity"}
          onClick={() => setSelectedCategory("Cybersecurity")}
          className={`group relative py-2 px-1 text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
            selectedCategory === "Cybersecurity" ? "text-[#B96CFF]" : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-[#B96CFF]" />
          <span>Cybersecurity</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            {stats.cybersecurity}
          </span>
          {selectedCategory === "Cybersecurity" && (
            <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#B96CFF] shadow-[0_0_12px_rgba(185,108,255,0.8)]" />
          )}
        </button>

        {/* FinTech Tab */}
        <button
          role="tab"
          aria-selected={selectedCategory === "FinTech"}
          onClick={() => setSelectedCategory("FinTech")}
          className={`group relative py-2 px-1 text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
            selectedCategory === "FinTech" ? "text-[#FFB800]" : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <Landmark className="w-4 h-4 text-[#FFB800]" />
          <span>FinTech</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            {stats.fintech}
          </span>
          {selectedCategory === "FinTech" && (
            <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#FFB800] shadow-[0_0_12px_rgba(255,184,0,0.8)]" />
          )}
        </button>

        {/* All Tracks Tab */}
        <button
          role="tab"
          aria-selected={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`group relative py-2 px-1 text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
            selectedCategory === "All" ? "text-white" : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <Cpu className="w-4 h-4 text-[#00E5FF]" />
          <span>All Tracks (Whole PS)</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            {stats.total}
          </span>
          {selectedCategory === "All" && (
            <span className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-gradient-to-r from-[#00E5FF] via-[#B96CFF] to-[#FFB800] shadow-[0_0_12px_rgba(0,229,255,0.8)]" />
          )}
        </button>
      </div>

      {/* Main Content Area */}
      <div>
        {/* Active Status Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-gray-300 font-medium">
              {selectedCategory === "All"
                ? "Viewing All 45 Problem Statements across 3 Tracks"
                : `${selectedCategory} Track (15 Statements Accessible)`}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportJSON}
              className="text-xs font-mono text-gray-400 hover:text-[#00E5FF] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Track Focus Banner */}
        {selectedCategory !== "All" && (
          <div
            className="mb-8 pl-4 py-2 border-l-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{
              borderColor: CATEGORIES_INFO[selectedCategory].accentColor,
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                  {CATEGORIES_INFO[selectedCategory].title} Track Focus
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-sm font-semibold text-white">
                  {CATEGORIES_INFO[selectedCategory].summary}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1.5 text-xs font-mono text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Mandatory Rule: {CATEGORIES_INFO[selectedCategory].constraint}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs text-gray-400 hover:text-white transition-colors self-start sm:self-center shrink-0 underline cursor-pointer"
            >
              Show All 45
            </button>
          </div>
        )}

        {/* Search and View Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/[0.06]">
          {/* Blended Search Input */}
          <div className="relative flex-1 max-w-xl flex items-center">
            <Search className="w-4 h-4 text-gray-400 shrink-0 mr-3" />
            <input
              type="text"
              aria-label={`Search within ${selectedCategory === "All" ? "45 statements" : `${selectedCategory} track`}`}
              placeholder={`Search within ${selectedCategory === "All" ? "45 statements" : `${selectedCategory} track`}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 py-2 text-sm text-white placeholder-gray-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="p-1 text-gray-400 hover:text-white ml-2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Counter & View Mode */}
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <div className="text-xs font-mono text-gray-400">
              Showing <span className="text-white font-semibold">{filteredStatements.length}</span> statements
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <button
                onClick={() => setViewMode("grid")}
                aria-label="Switch to grid view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${viewMode === "grid" ? "text-[#00E5FF]" : "hover:text-white"}`}
                title="Grid View"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                aria-label="Switch to table view"
                className={`p-1.5 rounded transition-colors cursor-pointer ${viewMode === "table" ? "text-[#00E5FF]" : "hover:text-white"}`}
                title="Table View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            VIEW 1: FLOATING EDITORIAL GRID
            ───────────────────────────────────────────────────────────── */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredStatements.map((item) => {
              const categoryConfig = CATEGORIES_INFO[item.category];

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveModalStatement(item)}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${item.id}: ${item.title}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveModalStatement(item);
                    }
                  }}
                  className="group relative cursor-pointer flex flex-col justify-between transition-all pt-4 border-t border-white/10 hover:border-white/30 focus:outline-none focus:border-[#00E5FF]"
                >
                  <div>
                    {/* Top Meta Line */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-xs font-bold tracking-wider"
                          style={{ color: categoryConfig.accentColor }}
                        >
                          {item.id}
                        </span>
                        <span className="text-gray-600">•</span>
                        <span className="text-[11px] font-mono uppercase text-gray-400 tracking-wider">
                          {item.category}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(item.id, item.id);
                        }}
                        aria-label={`Copy statement ID ${item.id}`}
                        className="text-gray-500 hover:text-white transition-colors p-1 cursor-pointer"
                        title="Copy ID"
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Problem Title */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00E5FF] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* Hardware Component Pill */}
                    <div className="flex items-start gap-2 text-xs font-mono text-[#8E9CB0] mb-3">
                      <Cpu className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item.hardware}</span>
                    </div>

                    {/* Brief Excerpt */}
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 mb-4">
                      {item.brief}
                    </p>
                  </div>

                  {/* Bottom Tags & View CTA */}
                  <div className="mt-auto pt-3 border-t border-white/[0.04] flex items-center justify-between text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono text-gray-400 px-2 py-0.5 rounded-full bg-white/[0.03]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-semibold text-[#00E5FF] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* ─────────────────────────────────────────────────────────────
              VIEW 2: MINIMALIST BORDERLESS TABLE
              ───────────────────────────────────────────────────────────── */
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3">ID</th>
                  <th className="py-3 px-3">Track</th>
                  <th className="py-3 px-3">Problem Title</th>
                  <th className="py-3 px-3">Hardware At The Centre</th>
                  <th className="py-3 px-3">Core Deliverable</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-xs">
                {filteredStatements.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setActiveModalStatement(item)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveModalStatement(item);
                      }
                    }}
                    className="hover:bg-white/[0.02] cursor-pointer transition-colors group focus:outline-none focus:bg-white/[0.05]"
                  >
                    <td className="py-4 px-3 font-bold" style={{ color: CATEGORIES_INFO[item.category].accentColor }}>
                      {item.id}
                    </td>
                    <td className="py-4 px-3 text-gray-400 uppercase">
                      {item.category}
                    </td>
                    <td className="py-4 px-3 text-white font-sans font-medium max-w-xs group-hover:text-[#00E5FF] transition-colors">
                      {item.title}
                    </td>
                    <td className="py-4 px-3 text-gray-300">
                      {item.hardware}
                    </td>
                    <td className="py-4 px-3 text-gray-400 max-w-sm line-clamp-1 font-sans">
                      {item.keyDeliverables?.[0] || item.brief}
                    </td>
                    <td className="py-4 px-3 text-right whitespace-nowrap">
                      <span className="text-[#00E5FF] hover:underline flex items-center justify-end gap-1 font-sans font-semibold">
                        Details <ArrowRight className="w-3.5 h-3.5 inline" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Empty Search Results State */}
        {filteredStatements.length === 0 && (
          <div className="w-full py-16 text-center">
            <p className="text-gray-400 text-sm mb-3">
              No problem statements matched &quot;{searchQuery}&quot; in {selectedCategory}.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs font-mono text-[#00E5FF] hover:underline cursor-pointer"
            >
              Reset filters and search all 45 statements
            </button>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          PORTALED FULL DETAIL MODAL (Fixed, Perfectly Centered, High Z-Index)
          ───────────────────────────────────────────────────────────── */}
      {mounted && activeModalStatement && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-statement-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md overflow-y-auto"
          onClick={closeModal}
        >
          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#0E0C18] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-[0_0_80px_rgba(0,0,0,0.9)] relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto my-auto"
          >
            {/* Top Bar: Aligned Header & Close Button */}
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span
                  className="font-mono text-sm font-bold tracking-wider"
                  style={{ color: CATEGORIES_INFO[activeModalStatement.category].accentColor }}
                >
                  {activeModalStatement.id}
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                  {activeModalStatement.category} Track
                </span>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close details modal"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Problem Title */}
            <h2 id="modal-statement-title" className="text-2xl sm:text-3xl font-extrabold text-white mb-5 tracking-tight leading-snug">
              {activeModalStatement.title}
            </h2>

            {/* Hardware highlight */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 mb-6">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block mb-1.5">
                Hardware at the Centre
              </span>
              <p className="text-base font-semibold text-white flex items-center gap-2.5">
                <Cpu className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <span>{activeModalStatement.hardware}</span>
              </p>
            </div>

            {/* Full Brief */}
            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                Challenge Brief
              </span>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                {activeModalStatement.brief}
              </p>
            </div>

            {/* Expected Deliverables */}
            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-3">
                Expected System Architecture & Deliverables
              </span>
              <ul className="space-y-2.5">
                {(activeModalStatement.keyDeliverables || (activeModalStatement as unknown as { deliverables?: string[] }).deliverables || []).map((d: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mandatory Constraint */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-6">
              <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm text-amber-200 mb-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mandatory Track Constraint</span>
              </div>
              <p className="text-amber-200/90 leading-relaxed font-mono text-xs">
                {activeModalStatement.categoryConstraint}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(activeModalStatement.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-gray-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-5 border-t border-white/10">
              <button
                onClick={() => handleCopy(activeModalStatement.id, "modal")}
                aria-label="Copy problem statement ID to clipboard"
                className="text-xs font-mono text-gray-400 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
              >
                {copiedId === "modal" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied ID to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Problem Statement ID</span>
                  </>
                )}
              </button>

              <button
                onClick={closeModal}
                className="px-6 py-2.5 rounded-full bg-[#00E5FF] text-[#171020] text-xs font-semibold hover:bg-[#80D8FF] transition-all cursor-pointer shadow-[0_0_15px_rgba(0,229,255,0.25)]"
              >
                Done
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
