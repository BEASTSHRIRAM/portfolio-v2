import { cn } from "@/lib/utils";

type BadgeArtworkProps = {
  badgeKey: string;
  className?: string;
};

export function AchievementBadgeSvg({ badgeKey, className }: BadgeArtworkProps) {
  switch (badgeKey) {
    case "indiaai":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <defs>
            <linearGradient id="bg-indiaai" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e3a5f" />
            </linearGradient>
            <linearGradient id="gold-trophy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <rect width="180" height="144" fill="url(#bg-indiaai)" />
          <circle cx="90" cy="64" r="46" fill="none" stroke="#38bdf8" strokeOpacity="0.25" strokeDasharray="4 4" />
          <path d="M62 40h56v20c0 16-12 28-28 28S62 76 62 60V40Z" fill="url(#gold-trophy)" />
          <path d="M62 46H48c0 14 7 20 14 20M118 46h14c0 14-7 20-14 20" fill="none" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="85" y="88" width="10" height="16" fill="#f59e0b" />
          <rect x="68" y="104" width="44" height="10" rx="3" fill="#fbbf24" />
          <text x="90" y="65" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">#3</text>
          <text x="90" y="130" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600" letterSpacing="1.2">IISc · IBM · CISCO</text>
        </svg>
      );
    case "technoverse":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <defs>
            <linearGradient id="bg-tech" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          <rect width="180" height="144" fill="url(#bg-tech)" />
          <polygon points="90,22 128,44 128,88 90,110 52,88 52,44" fill="none" stroke="#5eead4" strokeWidth="2.5" />
          <polygon points="90,32 118,48 118,84 90,100 62,84 62,48" fill="#14b8a6" fillOpacity="0.22" stroke="#99f6e4" strokeWidth="1.2" />
          <text x="90" y="65" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">TOP 24</text>
          <text x="90" y="81" textAnchor="middle" fill="#99f6e4" fontSize="9.5" fontWeight="600">5,600+ TEAMS</text>
          <text x="90" y="129" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="600" letterSpacing="1">COGNIZANT 2026</text>
        </svg>
      );
    case "hacktoberfest":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#18122b" />
          <circle cx="90" cy="64" r="40" fill="#a855f7" fillOpacity="0.18" stroke="#c084fc" strokeWidth="2" />
          <path d="M90 30l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3Z" fill="#f472b6" />
          <text x="90" y="69" textAnchor="middle" fill="#18122b" fontSize="11" fontWeight="800">L6</text>
          <text x="90" y="124" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontWeight="700" letterSpacing="1">SUPER CONTRIBUTOR</text>
        </svg>
      );
    case "lingo":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#0c2d48" />
          <circle cx="90" cy="64" r="34" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
          <ellipse cx="90" cy="64" rx="16" ry="34" fill="none" stroke="#7dd3fc" strokeWidth="1.5" />
          <line x1="56" y1="64" x2="124" y2="64" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="117" cy="40" r="12" fill="#f97316" />
          <text x="117" y="44" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">#4</text>
          <text x="90" y="122" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700" letterSpacing="1">MULTILINGUAL AI</text>
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#14281d" />
          <rect x="44" y="34" width="92" height="22" rx="5" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="1.5" />
          <rect x="44" y="64" width="92" height="22" rx="5" fill="#10b981" fillOpacity="0.35" stroke="#34d399" strokeWidth="1.5" />
          <circle cx="58" cy="45" r="3.5" fill="#34d399" />
          <circle cx="58" cy="75" r="3.5" fill="#fbbf24" />
          <text x="96" y="49" textAnchor="middle" fill="#ecfdf5" fontSize="9" fontWeight="700">EVENT QUEUE</text>
          <text x="96" y="79" textAnchor="middle" fill="#ecfdf5" fontSize="9" fontWeight="700">MOTIA AGENTS</text>
          <text x="90" y="118" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700" letterSpacing="1">BACKEND RELOADED</text>
        </svg>
      );
    case "rilo":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#1e293b" />
          <circle cx="72" cy="64" r="22" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="7 4" />
          <circle cx="110" cy="68" r="16" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="72" cy="64" r="7" fill="#f59e0b" />
          <circle cx="110" cy="68" r="5" fill="#38bdf8" />
          <text x="90" y="120" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700" letterSpacing="1">AI AUTOMATION</text>
        </svg>
      );
    case "sjbit":
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#231123" />
          <path d="M90 26l34 14v24c0 22-14 38-34 46-20-8-34-24-34-46V40l34-14Z" fill="#ef4444" fillOpacity="0.2" stroke="#f87171" strokeWidth="2.2" />
          <circle cx="90" cy="65" r="11" fill="none" stroke="#fca5a5" strokeWidth="1.8" />
          <circle cx="90" cy="65" r="3" fill="#f87171" />
          <text x="90" y="125" textAnchor="middle" fill="#fecaca" fontSize="9.5" fontWeight="700" letterSpacing="1">OSINT THREAT SOC</text>
        </svg>
      );
    case "zenith":
    default:
      return (
        <svg viewBox="0 0 180 144" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="180" height="144" fill="#172554" />
          <circle cx="90" cy="64" r="32" fill="none" stroke="#60a5fa" strokeWidth="1.8" />
          <circle cx="90" cy="64" r="18" fill="none" stroke="#93c5fd" strokeWidth="1.8" />
          <circle cx="90" cy="64" r="6" fill="#fb923c" />
          <path d="M90 24v12M90 92v12M50 64h12M118 64h12" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
          <text x="90" y="125" textAnchor="middle" fill="#bfdbfe" fontSize="9.5" fontWeight="700" letterSpacing="1">ZENITH OUTREACH AI</text>
        </svg>
      );
  }
}

export function OrgBadgeSvg({ badgeKey, className }: BadgeArtworkProps) {
  switch (badgeKey) {
    case "agentscope":
      return (
        <svg viewBox="0 0 36 36" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="36" height="36" rx="18" fill="#1e293b" />
          <circle cx="12" cy="14" r="3.5" fill="#38bdf8" />
          <circle cx="24" cy="14" r="3.5" fill="#34d399" />
          <circle cx="18" cy="24" r="3.5" fill="#f97316" />
          <path d="M12 14h12M12 14l6 10M24 14l-6 10" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );
    case "gsa":
      return (
        <svg viewBox="0 0 36 36" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="36" height="36" rx="18" fill="#ffffff" />
          <path d="M18 7l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#4285F4" />
          <circle cx="18" cy="18" r="3.5" fill="#FBBC05" />
        </svg>
      );
    case "jss":
      return (
        <svg viewBox="0 0 36 36" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="36" height="36" rx="18" fill="#1e3a8a" />
          <path d="M8 15l10-5 10 5-10 5-10-5Z" fill="#fbbf24" />
          <path d="M12 18v6c0 2 3 4 6 4s6-2 6-4v-6" fill="none" stroke="#f8fafc" strokeWidth="2" />
        </svg>
      );
    case "pu":
      return (
        <svg viewBox="0 0 36 36" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="36" height="36" rx="18" fill="#0f766e" />
          <path d="M10 12h16v12H10z" fill="none" stroke="#ccfbf1" strokeWidth="2" rx="2" />
          <path d="M18 12v12M13 16h3M20 16h3" stroke="#5eead4" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "school":
    default:
      return (
        <svg viewBox="0 0 36 36" className={cn("h-full w-full", className)} aria-hidden="true">
          <rect width="36" height="36" rx="18" fill="#7c2d12" />
          <path d="M11 24V14l7-5 7 5v10H11Z" fill="none" stroke="#fed7aa" strokeWidth="2" strokeLinejoin="round" />
          <rect x="16" y="18" width="4" height="6" fill="#fb923c" />
        </svg>
      );
  }
}
