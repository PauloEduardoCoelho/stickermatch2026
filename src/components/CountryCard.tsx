import { ChevronRight } from "lucide-react";
import type { Country } from "../types";
import { formatPercentage } from "../utils/formatters";

type CountryCardProps = {
  country: Country;
  owned: number;
  total: number;
  duplicates: number;
  active: boolean;
  onClick: () => void;
};

export function CountryCard({ country, owned, total, duplicates, active, onClick }: CountryCardProps) {
  const completion = total ? Math.round((owned / total) * 100) : 0;
  return (
    <button className={active ? "country-card country-card-active" : "country-card"} type="button" onClick={onClick} style={{ "--country-accent": country.accent } as React.CSSProperties}>
      <div className="country-head">
        <span className="flag-bubble">{country.flag}</span>
        <span className="group-badge">Grupo {country.group}</span>
      </div>
      <strong>{country.name}</strong>
      <span className="country-code">{country.code} · {country.confederation}</span>
      <div className="soft-progress"><div style={{ width: `${completion}%` }} /></div>
      <div className="country-footer">
        <span>{owned}/{total}</span>
        <span>{formatPercentage(completion)}</span>
        <span>{duplicates} repetidas</span>
      </div>
      <ChevronRight className="country-arrow" size={18} />
    </button>
  );
}
