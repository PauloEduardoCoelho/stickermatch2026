import type { LucideIcon } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  tone?: "mint" | "gold" | "coral" | "violet";
};

export function MetricCard({ label, value, description, icon: Icon, tone = "mint" }: MetricCardProps) {
  return (
    <section className={`metric-card metric-${tone}`}>
      <div className="metric-icon"><Icon size={20} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{description}</p>
    </section>
  );
}
