"use client";

import { useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:bg-white/10 hover:text-white"
    >
      {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--color-accent)] underline decoration-dotted underline-offset-2 hover:text-[var(--color-accent-hover)]"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--color-paper-muted)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--color-accent)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[var(--color-ink)]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

export function MarkdownBody({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim() || "code";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !(lines[i] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[i] ?? "");
        i += 1;
      }
      const codeText = codeLines.join("\n");
      elements.push(
        <div
          key={`code-${i}`}
          className="my-5 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-ink-subtle)]/20 bg-[#0d1220] text-slate-100"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#151d32] px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <FileCode2 size={12} className="text-emerald-400" aria-hidden="true" />
              {lang}
            </span>
            <CopyCodeButton code={codeText} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-300 sm:text-[13px]">
            <code>{codeText}</code>
          </pre>
        </div>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="mt-2 mb-4 text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
          {renderInlineMarkdown(line.slice(2))}
        </h1>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${i}`} className="mt-7 mb-2.5 text-lg font-bold text-[var(--color-ink)] sm:text-xl">
          {renderInlineMarkdown(line.slice(3))}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-base font-semibold text-[var(--color-ink)]">
          {renderInlineMarkdown(line.slice(4))}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`bq-${i}`}
          className="my-5 rounded-r-[var(--radius-sm)] border-l-4 border-[var(--color-accent)] bg-[var(--color-paper-muted)] px-4 py-3 text-sm italic leading-relaxed text-[var(--color-ink)]"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>,
      );
      i += 1;
      continue;
    }

    if (line.trim().startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("- ")) {
        items.push((lines[i] ?? "").trim().slice(2));
        i += 1;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-3.5 space-y-2 pl-4">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span>{renderInlineMarkdown(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test((lines[i] ?? "").trim())) {
        items.push((lines[i] ?? "").trim().replace(/^\d+\.\s/, ""));
        i += 1;
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-3.5 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    elements.push(
      <p key={`p-${i}`} className="my-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-[15px]">
        {renderInlineMarkdown(line)}
      </p>,
    );
    i += 1;
  }

  return <div>{elements}</div>;
}
