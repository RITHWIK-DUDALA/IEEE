"use client";

import React, { useState } from "react";
import { 
  Download, 
  CheckCircle2, 
  Clock, 
  Users, 
  Cpu, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  ShieldAlert, 
  ExternalLink,
  BookOpen,
  Code2
} from "lucide-react";

export default function NexoraRulesDownload() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "schedule" | "ai-policy" | "submission">("overview");

  return (
    <section className="w-full mb-16" id="nexora-rules">
      {/* Container Card */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[#13111C]/90 to-[#0A0910]/95 border border-[#B96CFF]/30 p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(185,108,255,0.08)] overflow-hidden">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(185,108,255,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[radial-gradient(circle,rgba(0,229,255,0.08)_0%,transparent_70%)] pointer-events-none" />

        {/* Top Header Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#B96CFF]/15 text-[#D09BFF] border border-[#B96CFF]/30 font-semibold">
                <Sparkles className="w-3 h-3 text-[#B96CFF]" /> Official Document
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#00E5FF]/10 text-[#80D8FF] border border-[#00E5FF]/25">
                IEEE CS × IEEE CIS
              </span>
              <span className="text-xs text-gray-400 font-mono">
                Updated 14 Oct 2026
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Nexora Hackathon Official Rulebook
            </h2>

            <p className="text-sm sm:text-base text-[#8E9CB0] leading-relaxed">
              Official participant guidelines, offline hackathon parameters, permitted AI coding tools, event schedule, and GitHub submission standards.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {/* Primary Download: DOCX */}
            <a
              href="/NEXORA%20RULE.docx"
              download="NEXORA RULE.docx"
              aria-label="Download Nexora Hackathon Official Rulebook, Microsoft Word DOCX format, 35 kilobytes"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#B96CFF] to-[#7928CA] text-white font-semibold text-sm hover:from-[#C98BFF] hover:to-[#8E3DE8] transition-all shadow-[0_0_25px_rgba(185,108,255,0.4)] group active:scale-[0.98]"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
              <span>Download Rulebook (.docx)</span>
              <span className="text-[11px] font-mono opacity-80 px-1.5 py-0.5 rounded bg-black/20">35 KB</span>
            </a>

            {/* View Online Action */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-[#D09BFF] hover:text-white hover:bg-[#B96CFF]/15 hover:border-[#B96CFF]/40 transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#B96CFF]" />
              <span>{isExpanded ? "Hide Preview" : "View Online"}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

        </div>

        {/* Quick Highlights Grid (3 Key Highlights) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
          
          {/* Card 1: Team & Format */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] hover:border-[#B96CFF]/30 transition-all">
            <div className="flex items-center gap-2.5 text-[#B96CFF] mb-2">
              <Users className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Format & Team</span>
            </div>
            <p className="text-white font-semibold text-sm mb-1">2–4 Members • Offline</p>
            <p className="text-xs text-gray-400 leading-normal">
              1-day offline hackathon at Amrita Vishwa Vidyapeetham. No midpoint elimination—all teams reach final demo.
            </p>
          </div>

          {/* Card 2: AI & Tools Allowed */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] hover:border-[#00E5FF]/30 transition-all">
            <div className="flex items-center gap-2.5 text-[#00E5FF] mb-2">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">AI Tool Policy</span>
            </div>
            <p className="text-white font-semibold text-sm mb-1">ChatGPT, Gemini, Copilot</p>
            <p className="text-xs text-gray-400 leading-normal">
              Pretrained models & AI coding assistants permitted. Teams must fully defend and understand all code.
            </p>
          </div>

          {/* Card 3: Deadline & Submission */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] hover:border-emerald-400/30 transition-all">
            <div className="flex items-center gap-2.5 text-emerald-400 mb-2">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">Submission Deadline</span>
            </div>
            <p className="text-white font-semibold text-sm mb-1">3:30 PM • GitHub Repo</p>
            <p className="text-xs text-gray-400 leading-normal">
              Submit public GitHub repo with architecture README + demo/deployment link before Round 3 final review.
            </p>
          </div>

        </div>

        {/* Collapsible Full Rulebook Interactive Viewer */}
        {isExpanded && (
          <div className="mt-8 pt-8 border-t border-white/10 animate-page-in">
            
            {/* Viewer Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#B96CFF]" />
                  Participant Rulebook Contents
                </h3>
                <p className="text-xs text-gray-400">
                  Extracted from <code className="text-[#00E5FF] font-mono">public/NEXORA RULE.docx</code>
                </p>
              </div>

              {/* Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-1 bg-white/[0.03] p-1 rounded-xl border border-white/10 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "overview" ? "bg-[#B96CFF] text-white font-semibold" : "text-gray-400 hover:text-white"}`}
                >
                  Overview & Build
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("ai-policy")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "ai-policy" ? "bg-[#B96CFF] text-white font-semibold" : "text-gray-400 hover:text-white"}`}
                >
                  AI Tools Policy
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("schedule")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "schedule" ? "bg-[#B96CFF] text-white font-semibold" : "text-gray-400 hover:text-white"}`}
                >
                  Schedule
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("submission")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "submission" ? "bg-[#B96CFF] text-white font-semibold" : "text-gray-400 hover:text-white"}`}
                >
                  Submission
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            <div className="rounded-xl bg-black/40 border border-white/5 p-6 font-sans text-sm text-gray-300 leading-relaxed max-h-[500px] overflow-y-auto">
              
              {/* Tab 1: Overview & Build Requirements */}
              {activeTab === "overview" && (
                <div className="space-y-5">
                  <div className="border-b border-white/10 pb-4">
                    <h4 className="text-white font-bold text-base mb-2">1. Event Overview & Theme</h4>
                    <p className="text-gray-300">
                      <strong>Theme:</strong> <span className="text-[#00E5FF] font-mono">BUILD • INTEGRATE • DEMONSTRATE</span>
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-gray-400">
                      Build a functional, user-facing application that combines full-stack development with a meaningful AI, machine-learning, or computational-intelligence component. Teams must demonstrate an integrated solution to a real-world problem—not just a standalone model or generic website.
                    </p>
                  </div>

                  <div className="border-b border-white/10 pb-4">
                    <h4 className="text-white font-bold text-base mb-2">2. Team and Participation Rules</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-300">
                      <li><strong>Team Size:</strong> 2 to 4 members per team.</li>
                      <li><strong>IEEE Membership:</strong> Not mandatory for participation.</li>
                      <li><strong>No Elimination:</strong> All teams that comply with the rules proceed directly to the final review; there is no elimination after the midpoint review.</li>
                      <li><strong>Day Scholar Rule:</strong> If a day scholar needs to leave campus at or before 3:30 PM, at least one hostel/residential student from that team must remain through the final evaluation to represent the team.</li>
                      <li><strong>Defensibility:</strong> All team members must be prepared to articulate the system architecture, AI pipeline, and implementation choices.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white font-bold text-base mb-2">3. Track-Specific Rules</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div className="p-3.5 rounded-lg bg-white/[0.02] border border-[#00E5FF]/20">
                        <span className="text-xs font-mono uppercase text-[#00E5FF] font-bold">MedTech Track</span>
                        <p className="text-xs text-gray-400 mt-1">
                          Must utilize synthetic or appropriately authorized mock patient data. Demonstrations must not be presented as clinically validated diagnosis or treatment.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-white/[0.02] border border-[#FFB800]/20">
                        <span className="text-xs font-mono uppercase text-[#FFB800] font-bold">FinTech Track</span>
                        <p className="text-xs text-gray-400 mt-1">
                          Use mock payments and sandbox APIs only. Under no circumstances should real bank credentials, credit card details, or live money channels be used.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: AI Policy */}
              {activeTab === "ai-policy" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#B96CFF]/10 border border-[#B96CFF]/30">
                    <div className="flex items-center gap-2 text-[#D09BFF] font-bold mb-1">
                      <Cpu className="w-4 h-4" /> Permitted Development & AI Assistants
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Assistants and coding tools including <strong>ChatGPT, Google Gemini, Grok, GitHub Copilot, Lovable, Bolt, Hugging Face, TensorFlow, PyTorch, scikit-learn, and vector databases</strong> are permitted.
                    </p>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                    <h4 className="text-white font-bold text-sm">Key Academic Integrity Rules:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                      <li><strong className="text-white">Code Defense:</strong> You are responsible for understanding, reviewing, and testing any AI-generated code. Judges can ask any team member to explain lines of code, prompts, or logic.</li>
                      <li><strong className="text-white">No Pre-built Complete Solutions:</strong> Using general-purpose libraries, boilerplates, and UI templates is permitted; submitting a complete pre-built application built before the hackathon is strictly prohibited.</li>
                      <li><strong className="text-white">Secrets Protection:</strong> Do not commit private API keys, credentials, or sensitive passwords to your public repository.</li>
                      <li><strong className="text-white">Plagiarism:</strong> Plagiarism, deliberate copying of another team's solution, or submitting previous hackathon entries will lead to immediate disqualification.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 3: Schedule */}
              {activeTab === "schedule" && (
                <div className="space-y-4">
                  <p className="text-xs text-gray-400">
                    Official schedule for <strong>Wednesday, 14 October 2026</strong> at Amrita Vishwa Vidyapeetham, Chennai:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-[#00E5FF]">
                          <th className="py-2.5 px-3">Time</th>
                          <th className="py-2.5 px-3">Activity</th>
                          <th className="py-2.5 px-3">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-gray-300">
                        <tr>
                          <td className="py-2.5 px-3 text-white font-semibold">8:30 – 8:45 AM</td>
                          <td className="py-2.5 px-3">Opening Ceremony</td>
                          <td className="py-2.5 px-3 text-gray-400">Welcome & introduction</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-white font-semibold">8:45 – 9:00 AM</td>
                          <td className="py-2.5 px-3">Event Briefing</td>
                          <td className="py-2.5 px-3 text-gray-400">Rules, problem statements & guidelines release</td>
                        </tr>
                        <tr className="bg-[#B96CFF]/5">
                          <td className="py-2.5 px-3 text-[#D09BFF] font-semibold">9:00 – 9:30 AM</td>
                          <td className="py-2.5 px-3 text-white font-semibold">Round 1: Technical Quiz</td>
                          <td className="py-2.5 px-3 text-[#D09BFF]">CS, AI/ML & Problem Solving Quiz</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-white font-semibold">9:30 – 10:30 AM</td>
                          <td className="py-2.5 px-3">Development Phase 1</td>
                          <td className="py-2.5 px-3 text-gray-400">Problem analysis, architecture & initial prototyping</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-gray-500">10:30 – 10:45 AM</td>
                          <td className="py-2.5 px-3 text-gray-500">Tea Break</td>
                          <td className="py-2.5 px-3 text-gray-500">Short refreshment interval</td>
                        </tr>
                        <tr className="bg-[#00E5FF]/5">
                          <td className="py-2.5 px-3 text-[#00E5FF] font-semibold">10:45 AM – 12:00 PM</td>
                          <td className="py-2.5 px-3 text-white font-semibold">Round 2: Midpoint Review</td>
                          <td className="py-2.5 px-3 text-[#00E5FF]">Architecture & Prototype Progress Review</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-gray-500">12:00 – 12:30 PM</td>
                          <td className="py-2.5 px-3 text-gray-500">Lunch Break</td>
                          <td className="py-2.5 px-3 text-gray-500">Lunch interval</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-white font-semibold">12:30 – 3:30 PM</td>
                          <td className="py-2.5 px-3">Final Development Sprint</td>
                          <td className="py-2.5 px-3 text-gray-400">End-to-end integration, UI polish & deployment</td>
                        </tr>
                        <tr className="bg-[#FFB800]/10 border-l-2 border-[#FFB800]">
                          <td className="py-2.5 px-3 text-[#FFE082] font-semibold">3:30 – 4:20 PM</td>
                          <td className="py-2.5 px-3 text-white font-semibold">Round 3: Final Demo & Presentation</td>
                          <td className="py-2.5 px-3 text-[#FFE082]">Live prototype presentation to judges</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 text-white font-semibold">4:20 – 4:30 PM</td>
                          <td className="py-2.5 px-3">Closing & Confirmation</td>
                          <td className="py-2.5 px-3 text-gray-400">Submission confirmation & event wrap-up</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-gray-500 italic">
                    * Results: Top 3 winners are formally announced on 16 October 2026 at the conclusion of IEEE Day.
                  </p>
                </div>
              )}

              {/* Tab 4: Submission & Conduct */}
              {activeTab === "submission" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                      <CheckCircle2 className="w-4 h-4" /> 6. Submission Requirements
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Submit before final reviews begin at <strong>3:30 PM</strong>. Ensure the link to your repository is submitted through the official portal/form communicated on-site.
                    </p>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm text-gray-300 border-b border-white/10 pb-4">
                    <h4 className="text-white font-bold text-sm">Repository Deliverables:</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
                      <li>Public GitHub Repository link containing complete source code.</li>
                      <li>Clear <code>README.md</code> with setup/run instructions, solution overview, architecture, key features, AI/CI approach, and known limitations.</li>
                      <li>Working deployment link (Vercel, Render, Railway, Hugging Face Spaces) where available, or local instructions for live demonstration.</li>
                      <li>Disclose all external APIs, pretrained models, and AI tools utilized.</li>
                      <li>Do not commit API keys, passwords, private keys, or secrets to your repository.</li>
                    </ul>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm text-gray-300 border-b border-white/10 pb-4">
                    <h4 className="text-white font-bold text-sm">7. Demo and Conduct</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
                      <li>Be ready to demonstrate working core features and explain how the AI/CI component connects to the application.</li>
                      <li>Cybersecurity challenges must be tested only in your own simulator or an explicitly authorized environment.</li>
                      <li>Do not upload confidential or sensitive data to public AI tools or external services without authorization.</li>
                      <li>Plagiarism, prohibited tool use, unauthorized access, or deliberate misconduct may result in penalties, including disqualification.</li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10">
                      <h4 className="text-white font-bold mb-1">8. Results Announcement</h4>
                      <p className="text-gray-400">
                        Scores are verified after the hackathon. Top 3 teams will be formally announced on <strong>16 October 2026</strong> during the conclusion of IEEE Day.
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/10">
                      <h4 className="text-white font-bold mb-1">9. Participant Support</h4>
                      <p className="text-gray-400">
                        Follow official event communication channels for venue updates, simulator access, technical support, and organizing committee clarifications.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Actions inside viewer */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-white/5">
              <div className="text-xs text-gray-500 font-mono">
                Official Document: <span className="text-gray-300">NEXORA RULE.docx (Word Document)</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/NEXORA%20RULE.docx"
                  download="NEXORA RULE.docx"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B96CFF]/20 border border-[#B96CFF]/40 text-xs font-mono text-[#D09BFF] hover:bg-[#B96CFF]/30 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Download .docx
                </a>
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  className="text-xs font-mono text-gray-400 hover:text-white transition-colors"
                >
                  Collapse Preview
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
