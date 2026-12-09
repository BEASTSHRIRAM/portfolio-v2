export function BlogCoverSvg({ slug }: { slug: string }) {
  if (slug.includes("antigravity")) {
    return (
      <img
        src="/assets/blogs/google-antigravity-remote-agents.webp"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
    );
  }
  if (slug.includes("chrome-devtools")) {
    return (
      <img
        src="/assets/blogs/chrome-devtools-mcp.webp"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover"
    />
  );
  }
  if (slug.includes("ag-ui")) {
    
    return (
      <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="110" fill="#0f172a" />
        <path d="M0 55h320" stroke="#38bdf8" strokeOpacity="0.18" strokeDasharray="4 4" />
        <rect x="20" y="34" width="64" height="42" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
        <rect x="128" y="26" width="64" height="58" rx="8" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.6" />
        <rect x="236" y="34" width="64" height="42" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
        <path d="M84 55h44M192 55h44" stroke="#fb923c" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="106" cy="55" r="3.5" fill="#fb923c" />
        <circle cx="214" cy="55" r="3.5" fill="#34d399" />
        <text x="52" y="58" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="700">AGENT</text>
        <text x="160" y="58" textAnchor="middle" fill="#e9d5ff" fontSize="9" fontWeight="700">AG-UI SSE</text>
        <text x="268" y="58" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="700">REACT UI</text>
      </svg>
    );
  }

  if (slug.includes("a2ui")) {
    return (
      <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
        <rect width="320" height="110" fill="#13162b" />
        <rect x="24" y="18" width="96" height="74" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="72" y="36" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontWeight="700">SURFACE JSONL</text>
        <rect x="34" y="44" width="76" height="10" rx="3" fill="#f59e0b" fillOpacity="0.3" />
        <rect x="34" y="60" width="52" height="10" rx="3" fill="#38bdf8" fillOpacity="0.3" />
        <rect x="34" y="76" width="64" height="8" rx="3" fill="#34d399" fillOpacity="0.3" />
        <path d="M126 55h34" stroke="#f59e0b" strokeWidth="2" />
        <rect x="166" y="18" width="130" height="74" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
        <text x="231" y="36" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700">NATIVE CATALOG UI</text>
        <rect x="180" y="45" width="102" height="18" rx="4" fill="#34d399" fillOpacity="0.2" stroke="#34d399" strokeWidth="1" />
        <rect x="180" y="69" width="48" height="14" rx="7" fill="#f97316" />
        <rect x="234" y="69" width="48" height="14" rx="7" fill="#334155" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 110" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="110" fill="#1a1224" />
      <polygon points="62,22 96,40 96,72 62,90 28,72 28,40" fill="#a855f7" fillOpacity="0.2" stroke="#c084fc" strokeWidth="1.6" />
      <text x="62" y="59" textAnchor="middle" fill="#f3e8ff" fontSize="8.5" fontWeight="700">SCHEMA</text>
      <path d="M96 56h42" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="138" y="34" width="70" height="44" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="173" y="54" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontWeight="700">STRICT: TRUE</text>
      <text x="173" y="66" textAnchor="middle" fill="#34d399" fontSize="7.5">PR #1274</text>
      <path d="M208 56h36" stroke="#34d399" strokeWidth="2" />
      <circle cx="268" cy="56" r="22" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
      <path d="M259 56l6 6 12-13" fill="none" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
