import { ArrowLeftRight } from "lucide-react";
import type { TradeSuggestion } from "../types";
import { getStickerById } from "../utils/album";

type TradeCardProps = {
  suggestion: TradeSuggestion;
};

export function TradeCard({ suggestion }: TradeCardProps) {
  const give = getStickerById(suggestion.youGive);
  const receive = getStickerById(suggestion.youReceive);
  if (!give || !receive) return null;
  return (
    <article className={`trade-card trade-${suggestion.type}`}>
      <div className="trade-person">
        <span>{suggestion.collector.avatar}</span>
        <div>
          <strong>{suggestion.collector.name}</strong>
          <small>{suggestion.collector.city}</small>
        </div>
        <b>{suggestion.score}%</b>
      </div>
      <div className="trade-flow">
        <div>
          <small>Você entrega</small>
          <strong>{give.code}</strong>
          <span>{give.countryName}</span>
        </div>
        <ArrowLeftRight size={20} />
        <div>
          <small>Você recebe</small>
          <strong>{receive.code}</strong>
          <span>{receive.countryName}</span>
        </div>
      </div>
      <p>Troca {suggestion.type} com base nas suas repetidas e faltantes.</p>
    </article>
  );
}
