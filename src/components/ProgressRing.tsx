import { clamp } from "../utils/formatters";

type ProgressRingProps = {
  value: number;
  label?: string;
};

export function ProgressRing({ value, label = "complete" }: ProgressRingProps) {
  const normalized = clamp(value, 0, 100);
  return (
    <div className="progress-ring" style={{ "--progress": `${normalized}%` } as React.CSSProperties}>
      <div>
        <strong>{normalized}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
