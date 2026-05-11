import { Album, ArrowLeftRight, Camera, Settings, WalletCards } from "lucide-react";
import type { NavItem } from "../types";

export const navItems: NavItem[] = [
  { key: "album", label: "Álbum", description: "Veja o progresso país por país", icon: Album },
  { key: "scanner", label: "Scanner", description: "Ler códigos pela câmera ou imagem", icon: Camera },
  { key: "trocas", label: "Trocas", description: "Sugestões com repetidas e faltantes", icon: ArrowLeftRight },
  { key: "colecao", label: "Coleção", description: "Lista completa e exportação", icon: WalletCards },
  { key: "configuracoes", label: "Ajustes", description: "Backup, importação e reset", icon: Settings }
];
