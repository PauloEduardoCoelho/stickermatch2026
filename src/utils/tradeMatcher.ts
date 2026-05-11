import { collectorProfiles } from "../data/album";
import type { Inventory, TradeSuggestion } from "../types";
import { getQuantity } from "./album";

export function getMyDuplicates(inventory: Inventory) {
  return Object.entries(inventory)
    .filter(([, item]) => item.quantity > 1)
    .map(([id]) => id);
}

export function getMyMissing(inventory: Inventory, allStickerIds: string[]) {
  return allStickerIds.filter((id) => getQuantity(inventory, id) === 0);
}

function suggestionType(score: number): TradeSuggestion["type"] {
  if (score >= 92) return "perfeita";
  if (score >= 82) return "boa";
  return "parcial";
}

export function buildTradeSuggestions(inventory: Inventory, allStickerIds: string[]) {
  const myDuplicates = getMyDuplicates(inventory);
  const myMissing = new Set(getMyMissing(inventory, allStickerIds));
  const suggestions: TradeSuggestion[] = [];

  for (const collector of collectorProfiles) {
    for (const youGive of myDuplicates) {
      if (!collector.wants.includes(youGive)) continue;
      for (const youReceive of collector.duplicates) {
        if (!myMissing.has(youReceive)) continue;
        const sameCountryBonus = youGive.slice(0, 3) === youReceive.slice(0, 3) ? 9 : 0;
        const shinyBonus = youReceive.endsWith("01") || Number(youReceive.slice(-2)) >= 17 ? 11 : 4;
        const score = Math.min(76 + sameCountryBonus + shinyBonus, 99);
        suggestions.push({
          id: `${collector.id}-${youGive}-${youReceive}`,
          collector,
          youGive,
          youReceive,
          score,
          type: suggestionType(score)
        });
      }
    }
  }

  return suggestions.sort((a, b) => b.score - a.score);
}
