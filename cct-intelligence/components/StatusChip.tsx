const tones: Record<string, string> = {
  accent: "border-accent/50 text-accent",
  amber: "border-amber/50 text-amber",
  muted: "border-line text-muted",
};

export default function StatusChip({ label, tone = "muted" }: { label: string; tone?: string }) {
  return (
    <span className={"inline-block rounded-full border px-2.5 py-0.5 text-xs " + (tones[tone] ?? tones.muted)}>
      {label}
    </span>
  );
}
