import { Minus, Plus, Star } from "lucide-react";
import type { Sticker } from "../types";
import { classNames } from "../utils/formatters";

type StickerTileProps = {
  sticker: Sticker;
  quantity: number;
  favorite: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onToggleFavorite: () => void;
};

export function StickerTile({ sticker, quantity, favorite, onAdd, onRemove, onToggleFavorite }: StickerTileProps) {
  const owned = quantity > 0;
  const duplicated = quantity > 1;
  return (
    <article className={classNames("sticker-tile", owned && "sticker-owned", duplicated && "sticker-duplicated", favorite && "sticker-favorite")}>
      <div className="sticker-topline">
        <span>{sticker.code}</span>
        <button type="button" onClick={onToggleFavorite} aria-label="Favoritar figurinha">
          <Star size={15} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="sticker-art">
        <span>{sticker.countryCode === "FWC" ? "🏆" : sticker.countryCode}</span>
      </div>
      <strong>{sticker.title}</strong>
      <p>{sticker.countryName} · pág. {sticker.page}</p>
      <div className="sticker-status-row">
        <span className={classNames("status-chip", owned ? "status-owned" : "status-missing")}>{owned ? "Tenho" : "Falta"}</span>
        {duplicated && <span className="status-chip status-duplicate">+{quantity - 1} rep.</span>}
      </div>
      <div className="sticker-actions">
        <button type="button" onClick={onRemove} disabled={!owned}><Minus size={15} /></button>
        <span>{quantity}</span>
        <button type="button" onClick={onAdd}><Plus size={15} /></button>
      </div>
    </article>
  );
}
