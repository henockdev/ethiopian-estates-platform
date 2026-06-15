import { useApp } from "../lib/app-context";

export function Mark({ className = "" }: { className?: string }) {
  const { theme } = useApp();
  const ink = theme === "dark" ? "#f5f2e9" : "#1a1914";
  const accent = theme === "dark" ? "#d6b33d" : "#8d6f15";
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 56V20L32 8l24 12v36"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8 56h48"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 56V34h24v22"
        stroke={ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="26" r="2.2" fill={accent} />
    </svg>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block h-px ${className}`}
      style={{
        background:
          "linear-gradient(90deg, transparent 0%, var(--accent) 50%, transparent 100%)",
        width: 64,
      }}
    />
  );
}
