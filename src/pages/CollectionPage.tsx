import { useMemo, useState } from "react";
import { Download, Filter, SearchX } from "lucide-react";
import { stickers } from "../data/album";
import type { Inventory, StickerStatus } from "../types";
import { getQuantity, isFavorite } from "../utils/album";
import { downloadCsv } from "../utils/formatters";
import { SectionTitle } from "../components/SectionTitle";
import { StickerTile } from "../components/StickerTile";

type CollectionPageProps = {
  inventory: Inventory;
  query: string;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onToggleFavorite: (id: string) => void;
};

export function CollectionPage({ inventory, query, onAdd, onRemove, onToggleFavorite }: CollectionPageProps) {
  const [status, setStatus] = useState<StickerStatus | "todas">("todas");

  const visibleStickers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return stickers.filter((sticker) => {
      const quantity = getQuantity(inventory, sticker.id);
      if (status === "tenho" && quantity === 0) return false;
      if (status === "faltando" && quantity > 0) return false;
      if (status === "repetida" && quantity <= 1) return false;
      if (status === "favorita" && !isFavorite(inventory, sticker.id)) return false;
      if (!normalized) return true;
      return [sticker.code, sticker.id, sticker.title, sticker.countryName, sticker.rarity].join(" ").toLowerCase().includes(normalized);
    });
  }, [inventory, query, status]);

  function exportCollection() {
    downloadCsv("colecao-stickermatch-copa.csv", stickers.map((sticker) => ({
      codigo: sticker.code,
      pais: sticker.countryName,
      titulo: sticker.title,
      pagina: sticker.page,
      quantidade: getQuantity(inventory, sticker.id),
      favorita: isFavorite(inventory, sticker.id)
    })));
  }

  return (
    <div className="page-stack">
      <SectionTitle eyebrow="Minha coleção" title="Todas as figurinhas em uma lista visual" description="Filtre por obtidas, faltantes, repetidas ou favoritas, e exporte sua coleção em CSV.">
        <button className="primary-button" type="button" onClick={exportCollection}><Download size={18} /> Exportar CSV</button>
      </SectionTitle>

      <div className="collection-toolbar">
        <div className="filter-title"><Filter size={18} /> Filtros rápidos</div>
        {(["todas", "tenho", "faltando", "repetida", "favorita"] as const).map((item) => (
          <button key={item} type="button" className={status === item ? "chip chip-active" : "chip"} onClick={() => setStatus(item)}>
            {item === "todas" ? "Todas" : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {visibleStickers.length ? <div className="sticker-grid collection-grid">{visibleStickers.map((sticker) => <StickerTile key={sticker.id} sticker={sticker} quantity={getQuantity(inventory, sticker.id)} favorite={isFavorite(inventory, sticker.id)} onAdd={() => onAdd(sticker.id)} onRemove={() => onRemove(sticker.id)} onToggleFavorite={() => onToggleFavorite(sticker.id)} />)}</div> : <div className="empty-state"><SearchX size={32} /><strong>Nenhum item encontrado</strong><p>Tente outro termo na busca ou altere o filtro.</p></div>}
    </div>
  );
}
