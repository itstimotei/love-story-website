const DecorativeBranch = ({ className = "", flip = false }: { className?: string; flip?: boolean }) => (
  <svg
    viewBox="0 0 120 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? "scale-x-[-1]" : ""}`}
    style={{ width: 60, height: 80 }}
  >
    <path
      d="M60 160 C60 120, 30 100, 20 70 C15 50, 25 30, 40 20 C50 14, 55 20, 50 30 C44 42, 30 50, 35 65 C38 74, 50 80, 60 90"
      stroke="hsl(var(--sage))"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
      opacity="0.35"
    />
    <path
      d="M60 160 C60 110, 90 95, 100 65 C105 45, 95 28, 80 18 C70 12, 65 18, 70 28 C76 40, 90 48, 85 63 C82 72, 70 78, 60 88"
      stroke="hsl(var(--sage))"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
      opacity="0.25"
    />
    {/* Small leaves */}
    <ellipse cx="28" cy="55" rx="6" ry="12" transform="rotate(-30 28 55)" fill="hsl(var(--sage))" opacity="0.1" />
    <ellipse cx="92" cy="50" rx="6" ry="12" transform="rotate(30 92 50)" fill="hsl(var(--sage))" opacity="0.08" />
    <ellipse cx="42" cy="25" rx="4" ry="9" transform="rotate(-15 42 25)" fill="hsl(var(--sage))" opacity="0.12" />
    <ellipse cx="78" cy="22" rx="4" ry="9" transform="rotate(15 78 22)" fill="hsl(var(--sage))" opacity="0.09" />
  </svg>
);

export default DecorativeBranch;
