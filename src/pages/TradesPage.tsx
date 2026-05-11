import { ArrowLeftRight, CopyCheck, PackageOpen, Sparkles } from "lucide-react";
import { stickers } from "../data/album";
import type { Inventory } from "../types";
import { getAlbumStats, getQuantity } from "../utils/album";
import { buildTradeSuggestions, getMyDuplicates, getMyMissing } from "../utils/tradeMatcher";
import { formatNumber } from "../utils/formatters";
import { MetricCard } from "../components/MetricCard";
import { SectionTitle } from "../components/SectionTitle";
import { TradeCard } from "../components/TradeCard";

type TradesPageProps = {
  inventory: Inventory;
};

export function TradesPage({ inventory }: TradesPageProps) {
  const stats = getAlbumStats(inventory);
  const allIds = stickers.map((sticker) => sticker.id);
  const duplicates = getMyDuplicates(inventory);
  const missing = getMyMissing(inventory, allIds);
  const suggestions = buildTradeSuggestions(inventory, allIds);

  return (
    <div className="page-stack">
      <SectionTitle eyebrow="Trocas inteligentes" title="Encontre boas combinações com suas repetidas" description="O sistema cruza suas repetidas e faltantes com perfis fictícios de colecionadores para sugerir trocas úteis." />

      <div className="metric-grid compact-metrics">
        <MetricCard icon={CopyCheck} label="Repetidas" value={formatNumber(duplicates.length)} description="Figurinhas com mais de uma cópia" tone="coral" />
        <MetricCard icon={PackageOpen} label="Faltando" value={formatNumber(missing.length)} description="Alvos para completar o álbum" tone="mint" />
        <MetricCard icon={ArrowLeftRight} label="Sugestões" value={formatNumber(suggestions.length)} description="Trocas possíveis agora" tone="gold" />
        <MetricCard icon={Sparkles} label="Progresso" value={`${stats.completion}%`} description="Depois das últimas marcações" tone="violet" />
      </div>

      <section className="trade-board">
        <div className="trade-column">
          <SectionTitle title="Melhores oportunidades" description="Priorizadas por utilidade, raridade e compatibilidade." />
          <div className="trade-grid">
            {suggestions.length ? suggestions.map((suggestion) => <TradeCard key={suggestion.id} suggestion={suggestion} />) : <div className="empty-state"><ArrowLeftRight size={32} /><strong>Sem trocas disponíveis ainda</strong><p>Marque mais repetidas no álbum para gerar oportunidades automaticamente.</p></div>}
          </div>
        </div>
        <div className="swap-lists">
          <section className="list-card">
            <strong>Minhas repetidas</strong>
            <div className="code-cloud">
              {duplicates.slice(0, 40).map((id) => <span key={id}>{id.replace("-", " ")} · x{getQuantity(inventory, id)}</span>)}
              {!duplicates.length && <p className="muted-text">Nenhuma repetida marcada.</p>}
            </div>
          </section>
          <section className="list-card">
            <strong>Principais faltantes</strong>
            <div className="code-cloud">
              {missing.slice(0, 40).map((id) => <span key={id}>{id.replace("-", " ")}</span>)}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
