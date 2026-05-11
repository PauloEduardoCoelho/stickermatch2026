import { Camera, Menu, Moon, Search, Sun, Trophy } from "lucide-react";
import { navItems } from "../data/navigation";
import type { PageKey } from "../types";
import { classNames } from "../utils/formatters";

type AppHeaderProps = {
  activePage: PageKey;
  query: string;
  isDark: boolean;
  menuOpen: boolean;
  onQueryChange: (value: string) => void;
  onChangePage: (page: PageKey) => void;
  onToggleTheme: () => void;
  onToggleMenu: () => void;
};

export function AppHeader({ activePage, query, isDark, menuOpen, onQueryChange, onChangePage, onToggleTheme, onToggleMenu }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="brand-block">
        <div className="brand-icon">
          <Trophy size={24} />
        </div>
        <div>
          <strong>StickerMatch Copa</strong>
          <span>Álbum 2026 com OCR e trocas</span>
        </div>
      </div>

      <nav className={classNames("app-nav", menuOpen && "app-nav-open")}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.key} type="button" className={classNames("nav-pill", activePage === item.key && "nav-pill-active")} onClick={() => onChangePage(item.key)}>
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="header-actions">
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Buscar país ou figurinha" />
        </label>
        <button className="icon-button scanner-shortcut" type="button" onClick={() => onChangePage("scanner")} aria-label="Abrir scanner">
          <Camera size={18} />
        </button>
        <button className="icon-button" type="button" onClick={onToggleTheme} aria-label="Alternar tema">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button mobile-menu-button" type="button" onClick={onToggleMenu} aria-label="Abrir menu">
          <Menu size={19} />
        </button>
      </div>
    </header>
  );
}
