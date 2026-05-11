import { Album, ArrowRightLeft, Camera, Home, Settings, Sticker, X } from "lucide-react";
import type { NavItem, PageKey } from "../types";
import { classNames } from "../utils/formatters";

const navItems: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "album", label: "Album", icon: Album },
  { key: "scanner", label: "OCR Scanner", icon: Camera },
  { key: "trades", label: "Trades", icon: ArrowRightLeft },
  { key: "collection", label: "Collection", icon: Sticker },
  { key: "settings", label: "Settings", icon: Settings }
];

type SidebarProps = {
  activePage: PageKey;
  isOpen: boolean;
  onChangePage: (page: PageKey) => void;
  onClose: () => void;
};

export function Sidebar({ activePage, isOpen, onChangePage, onClose }: SidebarProps) {
  return (
    <aside className={classNames("sidebar", isOpen && "sidebar-open")}>
      <div className="sidebar-mobile-header">
        <span>Navigation</span>
        <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      <div className="brand">
        <div className="brand-logo">SM</div>
        <div>
          <strong>StickerMatch</strong>
          <span>Copa Album Assistant</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">Workspace</span>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onChangePage(item.key)}
                className={classNames("nav-button", active && "nav-button-active")}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="scanner-note">
        <span className="pulse" />
        <strong>OCR ready</strong>
        <p>Use your camera to scan sticker codes like BRA 02, ARG 03 or FRA 08.</p>
      </div>
    </aside>
  );
}
