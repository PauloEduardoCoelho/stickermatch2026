import type { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <section className="chart-card">
      <div className="card-heading">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="chart-body">{children}</div>
    </section>
  );
}
