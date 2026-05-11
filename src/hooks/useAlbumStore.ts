import { useCallback, useEffect, useState } from "react";
import type { Inventory } from "../types";
import { addCopyToInventory, removeCopyFromInventory, toggleFavoriteInInventory } from "../utils/album";
import { loadInventory, saveInventory } from "../utils/storage";

export function useAlbumStore() {
  const [inventory, setInventory] = useState<Inventory>(() => loadInventory());

  useEffect(() => {
    saveInventory(inventory);
  }, [inventory]);

  const addCopy = useCallback((stickerId: string) => {
    setInventory((current) => addCopyToInventory(current, stickerId));
  }, []);

  const removeCopy = useCallback((stickerId: string) => {
    setInventory((current) => removeCopyFromInventory(current, stickerId));
  }, []);

  const toggleFavorite = useCallback((stickerId: string) => {
    setInventory((current) => toggleFavoriteInInventory(current, stickerId));
  }, []);

  const importInventory = useCallback((next: Inventory) => {
    setInventory(next);
  }, []);

  const resetToEmpty = useCallback(() => {
    setInventory({});
  }, []);

  return { inventory, addCopy, removeCopy, toggleFavorite, importInventory, resetToEmpty };
}
