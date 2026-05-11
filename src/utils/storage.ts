import { starterInventory } from "../data/album";
import type { Inventory, ThemeMode } from "../types";

const INVENTORY_KEY = "stickermatch-copa-2026-inventory";
const THEME_KEY = "stickermatch-copa-2026-theme";

export function loadInventory(): Inventory {
  try {
    const stored = localStorage.getItem(INVENTORY_KEY);
    if (!stored) return starterInventory;
    return JSON.parse(stored) as Inventory;
  } catch {
    return starterInventory;
  }
}

export function saveInventory(inventory: Inventory) {
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory));
}

export function clearInventory() {
  localStorage.removeItem(INVENTORY_KEY);
}

export function loadTheme(): ThemeMode {
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "light" || stored === "dark" ? stored : "dark";
}

export function saveTheme(theme: ThemeMode) {
  localStorage.setItem(THEME_KEY, theme);
}
