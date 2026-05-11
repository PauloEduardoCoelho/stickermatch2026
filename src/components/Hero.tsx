import { Camera, Sparkles } from "lucide-react";
import type { AlbumStats } from "../types";
import { formatNumber } from "../utils/formatters";
import { ProgressOrb } from "./ProgressOrb";

type HeroProps = {
  stats: AlbumStats;
  onOpenScanner: () => void;
};

export function Hero({ stats, onOpenScanner }: HeroProps) {
  return (
    <section className="hero-card">
      <div className="hero-copy">
        <span className="eyebrow"><Sparkles size={14} /> álbum inteligente</span>
        <h1>Organize suas figurinhas da Copa sem planilha.</h1>
        <p>Controle o álbum por país, marque repetidas, veja o progresso e use OCR para reconhecer códigos a partir da câmera, imagem enviada ou texto colado.</p>
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={onOpenScanner}>
            <Camera size={18} /> Usar scanner OCR
          </button>
          <span>{formatNumber(stats.owned)} de {formatNumber(stats.total)} figurinhas marcadas</span>
        </div>
      </div>
      <div className="hero-visual">
        <ProgressOrb value={stats.completion} />
        <div className="mini-sticker mini-sticker-one">BRA 01</div>
        <div className="mini-sticker mini-sticker-two">FWC 07</div>
        <div className="mini-sticker mini-sticker-three">ARG 10</div>
      </div>
    </section>
  );
}
