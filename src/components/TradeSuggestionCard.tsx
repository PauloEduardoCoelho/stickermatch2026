import { ArrowLeftRight, CheckCircle2 } from "lucide-react";
import type { TradeSuggestion } from "../types";
import { getStickerById } from "../utils/album";

type TradeSuggestionCardProps = {
  suggestion: TradeSuggestion;
};

export function TradeSuggestionCard({ suggestion }: TradeSuggestionCardProps) {
  const give = getStickerById(suggestion.youGive);
  const receive = getStickerById(suggestion.youReceive);
  return (
    <article className={`trade-card trade-${suggestion.type}`}>
      <div className="trade-header">
        <div className="avatar">{suggestion.collector.avatar}</div>
        <div>
          <strong>{suggestion.collector.name}</strong>
          <span>{suggestion.collector.city}</span>
        </div>
        <div className="trade-score">{suggestion.score}%</div>
      </div>
      <div className="trade-flow">
        <div>
          <span>You give</span>
          <strong>{give?.label ?? suggestion.youGive}</strong>
          <p>{give?.role}</p>
        </div>
        <ArrowLeftRight size={20} />
        <div>
          <span>You receive</span>
          <strong>{receive?.label ?? suggestion.youReceive}</strong>
          <p>{receive?.role}</p>
        </div>
      </div>
      <div className="trade-footer">
        <CheckCircle2 size={16} />
        <span>{suggestion.type === "perfect" ? "Perfect match" : suggestion.type === "strong" ? "Strong opportunity" : "Partial match"}</span>
      </div>
    </article>
  );
}
