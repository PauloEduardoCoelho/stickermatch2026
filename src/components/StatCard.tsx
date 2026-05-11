import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: string | number;
  caption: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "orange" | "rose" | "violet";
};

export function StatCard({ label, value, caption, icon: Icon, tone = "blue" }: StatCardProps) {
  return (
    <article className={`stat-card tone-${tone}`}>
      <div className="stat-icon"><Icon size={20} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{caption}</p>
    </article>
  );
}
