import { Camera, Menu, Moon, Search, Sun } from "lucide-react";

type TopbarProps = {
  query: string;
  isDark: boolean;
  onQueryChange: (query: string) => void;
  onToggleTheme: () => void;
  onOpenSidebar: () => void;
  onOpenScanner: () => void;
};

export function Topbar({ query, isDark, onQueryChange, onToggleTheme, onOpenSidebar, onOpenScanner }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <button type="button" className="mobile-menu" onClick={onOpenSidebar} aria-label="Open navigation">
          <Menu size={20} />
        </button>
        <div>
          <span className="eyebrow">Sticker album manager</span>
          <h1>StickerMatch Copa</h1>
          <p>Manage your album, scan pages with OCR and find smarter trades.</p>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-field">
          <Search size={17} />
          <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search country, code or sticker" />
        </label>
        <button type="button" className="primary-action" onClick={onOpenScanner}>
          <Camera size={17} />
          Scan album
        </button>
        <button type="button" className="icon-button" onClick={onToggleTheme} aria-label="Toggle theme">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
