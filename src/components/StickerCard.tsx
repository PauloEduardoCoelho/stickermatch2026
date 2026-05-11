import { Minus, Plus, Star } from "lucide-react";
import type { Sticker } from "../types";
import { classNames } from "../utils/formatters";

type StickerCardProps = {
  sticker: Sticker;
  quantity: number;
  favorite: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onToggleFavorite: () => void;
};

export function StickerCard({ sticker, quantity, favorite, onAdd, onRemove, onToggleFavorite }: StickerCardProps) {
  const status = quantity > 1 ? "duplicate" : quantity === 1 ? "owned" : "missing";
  return (
    <article className={classNames("sticker-card", `sticker-${status}`, `rarity-${sticker.rarity}`)}>
      <div className="sticker-topline">
        <span>{sticker.label}</span>
        <button type="button" className={classNames("favorite-button", favorite && "favorite-active")} onClick={onToggleFavorite} aria-label="Toggle favorite">
          <Star size={15} />
        </button>
      </div>
      <strong>{sticker.role}</strong>
      <p>{sticker.rarity} sticker</p>
      <div className="sticker-actions">
        <button type="button" onClick={onRemove} disabled={quantity === 0} aria-label="Remove copy">
          <Minus size={15} />
        </button>
        <span>{quantity}</span>
        <button type="button" onClick={onAdd} aria-label="Add copy">
          <Plus size={15} />
        </button>
      </div>
    </article>
  );
}
