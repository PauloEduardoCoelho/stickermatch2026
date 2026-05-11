import { useMemo, useState } from "react";
import { Boxes, CopyCheck, Gem, Layers3, SearchX } from "lucide-react";
import { countries, stickers } from "../data/album";
import type { Inventory } from "../types";
import { filterStickers, getAlbumStats, getCountryStats, getCountryStickers, getQuantity, isFavorite } from "../utils/album";
import { formatNumber } from "../utils/formatters";
import { CountryCard } from "../components/CountryCard";
import { Hero } from "../components/Hero";
import { MetricCard } from "../components/MetricCard";
import { SectionTitle } from "../components/SectionTitle";
import { StickerTile } from "../components/StickerTile";

type AlbumPageProps = {
  inventory: Inventory;
  query: string;
  onOpenScanner: () => void;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

export function AlbumPage({ inventory, query, onOpenScanner, onAdd, onRemove, onToggleFavorite }: AlbumPageProps) {
  const [selectedCountry, setSelectedCountry] = useState("BRA");
  const [filter, setFilter] = useState<"todos" | "faltando" | "repetidas" | "favoritas">("todos");
  const stats = getAlbumStats(inventory);
  const selected = countries.find((country) => country.code === selectedCountry) ?? countries[0];
  const selectedStats = getCountryStats(inventory, selected.code);

  const visibleCountries = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return countries;
    return countries.filter((country) => [country.name, country.code, country.group, country.confederation].join(" ").toLowerCase().includes(normalized));
  }, [query]);

  const selectedStickers = useMemo(() => {
    const base = query ? filterStickers(query, selected.code) : getCountryStickers(selected.code);
    return base.filter((sticker) => {
      const quantity = getQuantity(inventory, sticker.id);
      if (filter === "faltando") return quantity === 0;
      if (filter === "repetidas") return quantity > 1;
      if (filter === "favoritas") return isFavorite(inventory, sticker.id);
      return true;
    });
  }, [filter, inventory, query, selected.code]);

  return (
    <div className="page-stack">
      <Hero stats={stats} onOpenScanner={onOpenScanner} />

      <div className="metric-grid">
        <MetricCard icon={Layers3} label="Álbum" value={`${stats.completion}%`} description={`${formatNumber(stats.owned)} figurinhas marcadas`} tone="gold" />
        <MetricCard icon={CopyCheck} label="Repetidas" value={formatNumber(stats.duplicates)} description="Boas candidatas para troca" tone="coral" />
        <MetricCard icon={Boxes} label="Faltando" value={formatNumber(stats.missing)} description="Figurinhas ainda sem cópia" tone="mint" />
        <MetricCard icon={Gem} label="Favoritas" value={formatNumber(stats.favorites)} description="Itens destacados por você" tone="violet" />
      </div>

      <section className="album-layout">
        <div className="country-panel">
          <SectionTitle eyebrow="País por país" title="Selecione uma página do álbum" description="Cada seleção tem 20 figurinhas, com progresso, faltantes e repetidas." />
          <div className="country-grid">
            {visibleCountries.map((country) => {
              const countryStats = getCountryStats(inventory, country.code);
              return (
                <CountryCard
                  key={country.code}
                  country={country}
                  active={country.code === selected.code}
                  owned={countryStats.owned}
                  total={countryStats.total}
                  duplicates={countryStats.duplicates}
                  onClick={() => setSelectedCountry(country.code)}
                />
              );
            })}
          </div>
        </div>

        <div className="sticker-panel" style={{ "--country-accent": selected.accent } as React.CSSProperties}>
          <div className="country-detail-hero">
            <div>
              <span className="flag-large">{selected.flag}</span>
              <span className="eyebrow">Grupo {selected.group} · {selected.confederation}</span>
              <h2>{selected.name}</h2>
              <p>{selectedStats.owned}/{selectedStats.total} figurinhas · {selectedStats.duplicates} repetidas · {selectedStats.missing} faltando</p>
            </div>
            <div className="country-detail-progress">
              <strong>{selectedStats.completion}%</strong>
              <span>concluído</span>
            </div>
          </div>

          <div className="filter-chips">
            {(["todos", "faltando", "repetidas", "favoritas"] as const).map((item) => (
              <button key={item} type="button" className={filter === item ? "chip chip-active" : "chip"} onClick={() => setFilter(item)}>
                {item === "todos" ? "Todas" : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          {selectedStickers.length ? (
            <div className="sticker-grid">
              {selectedStickers.map((sticker) => (
                <StickerTile
                  key={sticker.id}
                  sticker={sticker}
                  quantity={getQuantity(inventory, sticker.id)}
                  favorite={isFavorite(inventory, sticker.id)}
                  onAdd={() => onAdd(sticker.id)}
                  onRemove={() => onRemove(sticker.id)}
                  onToggleFavorite={() => onToggleFavorite(sticker.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <SearchX size={32} />
              <strong>Nenhuma figurinha encontrada</strong>
              <p>Ajuste o filtro ou busque por outro código, país ou tipo de figurinha.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
