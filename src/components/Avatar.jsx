const PALETTE = [
  "bg-brand-500",
  "bg-accent-coral",
  "bg-accent-amber",
  "bg-accent-mint",
  "bg-brand-700",
];

const getColor = (seed = "") => {
  const code = seed.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[code % PALETTE.length];
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Avatar({ name, src, size = 44, online, className = "" }) {
  const dimension = `${size}px`;

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <div
          className={`h-full w-full rounded-full flex items-center justify-center text-white font-display font-semibold ${getColor(
            name
          )}`}
          style={{ fontSize: size * 0.38 }}
        >
          {getInitials(name) || "?"}
        </div>
      )}
      {online !== undefined && (
        <span
          className={`absolute bottom-0 right-0 rounded-full border-2 border-surface ${
            online ? "bg-accent-mint" : "bg-ink-soft"
          }`}
          style={{ width: size * 0.28, height: size * 0.28 }}
        />
      )}
    </div>
  );
}
