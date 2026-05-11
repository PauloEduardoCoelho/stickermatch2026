import { clamp } from "../utils/formatters";

type ProgressOrbProps = {
  value: number;
};

export function ProgressOrb({ value }: ProgressOrbProps) {
  const safeValue = clamp(value, 0, 100);
  return (
    <div className="progress-orb" style={{ "--progress": `${safeValue * 3.6}deg` } as React.CSSProperties}>
      <div>
        <strong>{safeValue}%</strong>
        <span>completo</span>
      </div>
    </div>
  );
}
