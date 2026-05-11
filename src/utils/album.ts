import { countries, stickers } from "../data/album";
import type { Inventory, Sticker } from "../types";

export function getStickerById(id: string) {
  return stickers.find((sticker) => sticker.id === id);
}

export function getQuantity(inventory: Inventory, stickerId: string) {
  return inventory[stickerId]?.quantity ?? 0;
}

export function isFavorite(inventory: Inventory, stickerId: string) {
  return inventory[stickerId]?.favorite ?? false;
}

export function addCopyToInventory(inventory: Inventory, stickerId: string): Inventory {
  const current = inventory[stickerId];
  const nextQuantity = (current?.quantity ?? 0) + 1;
  return {
    ...inventory,
    [stickerId]: {
      quantity: nextQuantity,
      favorite: current?.favorite ?? false,
      updatedAt: new Date().toISOString()
    }
  };
}

export function removeCopyFromInventory(inventory: Inventory, stickerId: string): Inventory {
  const current = inventory[stickerId];
  if (!current || current.quantity <= 0) return inventory;
  const next = { ...inventory };
  if (current.quantity === 1) {
    delete next[stickerId];
    return next;
  }
  next[stickerId] = { ...current, quantity: current.quantity - 1, updatedAt: new Date().toISOString() };
  return next;
}

export function toggleFavoriteInInventory(inventory: Inventory, stickerId: string): Inventory {
  const current = inventory[stickerId] ?? { quantity: 0, favorite: false, updatedAt: new Date().toISOString() };
  return {
    ...inventory,
    [stickerId]: {
      quantity: current.quantity || 1,
      favorite: !current.favorite,
      updatedAt: new Date().toISOString()
    }
  };
}

export function getAlbumStats(inventory: Inventory) {
  const total = stickers.length;
  const owned = stickers.filter((sticker) => getQuantity(inventory, sticker.id) > 0).length;
  const duplicates = stickers.filter((sticker) => getQuantity(inventory, sticker.id) > 1).length;
  const missing = total - owned;
  const copies = stickers.reduce((sum, sticker) => sum + getQuantity(inventory, sticker.id), 0);
  const favorites = stickers.filter((sticker) => isFavorite(inventory, sticker.id)).length;
  const completion = total ? Math.round((owned / total) * 100) : 0;
  return { total, owned, missing, duplicates, copies, favorites, completion };
}

export function getCountryStats(inventory: Inventory, countryCode: string) {
  const items = stickers.filter((sticker) => sticker.countryCode === countryCode);
  const owned = items.filter((sticker) => getQuantity(inventory, sticker.id) > 0).length;
  const duplicates = items.filter((sticker) => getQuantity(inventory, sticker.id) > 1).length;
  const favorites = items.filter((sticker) => isFavorite(inventory, sticker.id)).length;
  const copies = items.reduce((sum, sticker) => sum + getQuantity(inventory, sticker.id), 0);
  const completion = items.length ? Math.round((owned / items.length) * 100) : 0;
  return { total: items.length, owned, missing: items.length - owned, duplicates, favorites, copies, completion };
}

export function getCountryByCode(code: string) {
  return countries.find((country) => country.code === code);
}

export function getCountryStickers(countryCode: string) {
  return stickers.filter((sticker) => sticker.countryCode === countryCode);
}

export function getRecentStickers(inventory: Inventory, limit = 8): Sticker[] {
  return Object.entries(inventory)
    .sort(([, a], [, b]) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .map(([id]) => getStickerById(id))
    .filter((sticker): sticker is Sticker => Boolean(sticker))
    .slice(0, limit);
}

export function filterStickers(query: string, countryCode?: string) {
  const normalized = query.trim().toLowerCase();
  return stickers.filter((sticker) => {
    if (countryCode && sticker.countryCode !== countryCode) return false;
    if (!normalized) return true;
    return [sticker.id, sticker.code, sticker.title, sticker.countryName, sticker.rarity, sticker.kind]
      .join(" ")
      .toLowerCase()
      .includes(normalized);
  });
}
