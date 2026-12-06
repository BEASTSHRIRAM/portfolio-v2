"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";
import {
  achievements,
  certifications,
  experiences,
  projects,
  resumeLink,
  siteConfig,
  skillCategories,
} from "@/data/portfolio";
import { applyWorkbenchTheme, type WorkbenchTheme } from "@/components/ui/ThemeSwitcher";
import { useSmoothScroll } from "@/components/motion/GsapChoreography";

type TerminalLine = {
  id: number;
  type: "input" | "output";
  content: string;
};

const WELCOME_BANNER = `Welcome to Sriram Kulkarni's Portfolio Terminal (v2.0)
Type 'help' to see available commands, or 'resume' to open Resume3.pdf.`;

const HELP_TEXT = `Available commands:
  help              Show this help message
  about             About Sriram Kulkarni
  skills            Technical toolkit & CS core
  experience        Work, Open Source (PR #1274) & Leadership
  awards            Hackathons & recognition
  certs             Verified certifications
  projects          List all ${projects.length} shipped projects
  contact           Email, GitHub, LinkedIn, LeetCode, Codeforces
  resume            Open Resume3.pdf in a new tab
  theme <name>      Switch theme: blueprint | forest | obsidian
  whoami            Current user
  clear             Clear terminal output`;

type PortfolioTerminalProps = {
  open: boolean;
  onClose: () => void;
};

export function PortfolioTerminal({ open, onClose }: PortfolioTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, type: "output", content: WELCOME_BANNER },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef(2);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    stop();
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      start();
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, stop, start]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, open]);

  if (!open) return null;

  const append = (type: "input" | "output", content: string) => {
    idCounter.current += 1;
    setLines((prev) => [...prev, { id: idCounter.current, type, content }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const lower = trimmed.toLowerCase();
    const [cmd, ...args] = lower.split(/\s+/);

    append("input", `sriram@workbench ~ % ${trimmed}`);

    switch (cmd) {
      case "":
        break;
      case "help":
        append("output", HELP_TEXT);
        break;
      case "about":
        append(
          "output",
          `${siteConfig.name} — ${siteConfig.tagline}\n${siteConfig.description}\nEducation: B.E. Information Science @ JSSATEB (8.2 GPA, 2023-2027)`,
        );
        break;
      case "skills":
        append(
          "output",
          skillCategories.map((c) => `${c.title}:\n  ${c.items.join(", ")}`).join("\n\n"),
        );
        break;
      case "experience":
        append(
          "output",
          experiences
            .map(
              (e) =>
                `• ${e.organisation}\n  ` +
                e.positions.map((p) => `${p.title} (${p.duration})`).join("\n  "),
            )
            .join("\n\n"),
        );
        break;
      case "awards":
        append(
          "output",
          achievements.map((a) => `• [${a.position}] ${a.event}`).join("\n"),
        );
        break;
      case "certs":
        append(
          "output",
          certifications.map((c) => `• ${c.title} — ${c.issuer} (${c.year})`).join("\n"),
        );
        break;
      case "projects":
        append(
          "output",
          projects
            .map((p, i) => `${String(i + 1).padStart(2, "0")}. ${p.title} — ${p.tagline}`)
            .join("\n"),
        );
        break;
      case "contact":
        append(
          "output",
          `Email:      ${siteConfig.email}\nPhone:      ${siteConfig.phone}\nGitHub:     https://github.com/${siteConfig.githubUsername}\nLinkedIn:   https://linkedin.com/in/sriramkulkarni7878\nLeetCode:   ${siteConfig.leetcodeUrl}\nCodeforces: ${siteConfig.codeforcesUrl}`,
        );
        break;
      case "resume":
        window.open(resumeLink, "_blank", "noopener,noreferrer");
        append("output", `Opening ${resumeLink} ...`);
        break;
      case "theme": {
        const next = args[0] as WorkbenchTheme | undefined;
        if (next === "blueprint" || next === "forest" || next === "obsidian") {
          applyWorkbenchTheme(next);
          append("output", `Theme switched to '${next}'.`);
        } else {
          append("output", "Usage: theme <blueprint | forest | obsidian>");
        }
        break;
      }
      case "whoami":
        append("output", "sriram (AI Engineer Intern · OSS Contributor · B.E. ISE)");
        break;
      case "ls":
        append("output", "Resume3.pdf  about.md  skills.json  projects/  certs/  awards.log");
        break;
      case "clear":
        setLines([]);
        break;
      default:
        append("output", `zsh: command not found: ${cmd}. Type 'help' for commands.`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      if (input.trim()) {
        setHistory((prev) => [...prev, input]);
      }
      setHistoryIndex(-1);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx] ?? "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx] ?? "");
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sriram portfolio terminal"
      onClick={onClose}
    >
      <div
        className="flex h-[28rem] w-full max-w-2xl flex-col overflow-hidden rounded-xl border-2 border-white/20 bg-[#0b101b] text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#131b2e] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <Terminal size={13} className="text-emerald-400" />
              sriram@workbench — zsh
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden gap-1 sm:flex">
              {["about", "skills", "awards", "projects", "resume"].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => runCommand(quick)}
                  className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-200 transition hover:bg-emerald-500/25 hover:text-emerald-300"
                >
                  {quick}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          data-lenis-prevent
          onClick={() => inputRef.current?.focus()}
          className="flex-1 cursor-text overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]"
        >
          {lines.map((line) => (
            <div
              key={line.id}
              className={
                line.type === "input"
                  ? "mt-2 whitespace-pre-wrap font-semibold text-sky-300"
                  : "whitespace-pre-wrap text-emerald-300/95"
              }
            >
              {line.content}
            </div>
          ))}

          <div className="mt-2 flex items-center gap-1.5 text-white">
            <span className="text-emerald-400">sriram@workbench</span>
            <span className="text-sky-400">~</span>
            <span className="text-amber-400">%</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help'..."
              spellCheck={false}
              aria-label="Terminal command input"
              className="min-w-0 flex-1 bg-transparent text-white placeholder-slate-500 outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
