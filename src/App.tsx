import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PageKey } from "./types";
import { useAlbumStore } from "./hooks/useAlbumStore";
import { useTheme } from "./hooks/useTheme";
import { AppHeader } from "./components/AppHeader";
import { AlbumPage } from "./pages/AlbumPage";
import { ScannerPage } from "./pages/ScannerPage";
import { TradesPage } from "./pages/TradesPage";
import { CollectionPage } from "./pages/CollectionPage";
import { SettingsPage } from "./pages/SettingsPage";

function App() {
  const [activePage, setActivePage] = useState<PageKey>("album");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { inventory, addCopy, removeCopy, toggleFavorite, importInventory, resetToEmpty } = useAlbumStore();
  const { isDark, toggleTheme } = useTheme();

  function changePage(page: PageKey) {
    setActivePage(page);
    setMenuOpen(false);
  }

  const page = useMemo(() => {
    if (activePage === "scanner") return <ScannerPage onConfirm={(ids) => ids.forEach(addCopy)} />;
    if (activePage === "trocas") return <TradesPage inventory={inventory} />;
    if (activePage === "colecao") return <CollectionPage inventory={inventory} query={query} onAdd={addCopy} onRemove={removeCopy} onToggleFavorite={toggleFavorite} />;
    if (activePage === "configuracoes") return <SettingsPage inventory={inventory} onImport={importInventory} onReset={resetToEmpty} />;
    return <AlbumPage inventory={inventory} query={query} onOpenScanner={() => changePage("scanner")} onAdd={addCopy} onRemove={removeCopy} onToggleFavorite={toggleFavorite} />;
  }, [activePage, addCopy, importInventory, inventory, query, removeCopy, resetToEmpty, toggleFavorite]);

  return (
    <div className={isDark ? "theme-dark" : "theme-light"}>
      <div className="app-shell">
        <AppHeader activePage={activePage} query={query} isDark={isDark} menuOpen={menuOpen} onQueryChange={setQuery} onChangePage={changePage} onToggleTheme={toggleTheme} onToggleMenu={() => setMenuOpen((value) => !value)} />
        <main className="main-area">
          <AnimatePresence mode="wait">
            <motion.div key={activePage} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {page}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
