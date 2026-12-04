import type { MusicalKey } from "@features/canciones/types";

type KeyBadgeProps = {
  musicalKey: MusicalKey;
  active?: boolean;
  size?: "sm" | "md";
  className?: string;
};

export function KeyBadge({
  musicalKey,
  active = false,
  size = "sm",
  className = "",
}: KeyBadgeProps) {
  return (
    <span
      title={`${musicalKey.note} (${musicalKey.symbol})`}
      className={[
        "badge gap-1 font-mono font-semibold",
        size === "sm" ? "badge-md" : "badge-lg",
        active ? "badge-primary" : "badge-outline",
        className,
      ].join(" ")}
    >
      <span>{musicalKey.note}</span>
      <span className={active ? "opacity-70" : "opacity-50"}>
        {musicalKey.symbol}
      </span>
    </span>
  );
}
