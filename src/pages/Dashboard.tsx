import { Album, ArrowRightLeft, CheckCircle2, Copy, ScanLine, Sticker } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { countries, stickers } from "../data/album";
import type { Inventory } from "../types";
import { getAlbumStats, getCountryChartData, getCountryStats, getRecentStickers, getStatusChartData } from "../utils/album";
import { formatNumber, formatPercentage } from "../utils/formatters";
import { ChartCard } from "../components/ChartCard";
import { ProgressRing } from "../components/ProgressRing";
import { StatCard } from "../components/StatCard";
import { TradeSuggestionCard } from "../components/TradeSuggestionCard";
import { buildTradeSuggestions } from "../utils/tradeMatcher";

type DashboardProps = {
  inventory: Inventory;
};

const progressHistory = [
  { day: "Mon", owned: 41, duplicates: 7 },
  { day: "Tue", owned: 48, duplicates: 8 },
  { day: "Wed", owned: 52, duplicates: 10 },
  { day: "Thu", owned: 57, duplicates: 11 },
  { day: "Fri", owned: 64, duplicates: 14 },
  { day: "Sat", owned: 68, duplicates: 16 },
  { day: "Sun", owned: 73, duplicates: 18 }
];

const chartColors = ["#38bdf8", "#64748b", "#22c55e"];

export function Dashboard({ inventory }: DashboardProps) {
  const stats = getAlbumStats(inventory);
  const countryChart = getCountryChartData(inventory).slice(0, 10);
  const statusChart = getStatusChartData(inventory);
  const recent = getRecentStickers(inventory, 6);
  const suggestions = buildTradeSuggestions(inventory, stickers.map((sticker) => sticker.id)).slice(0, 2);
  const closestCountries = countries
    .map((country) => ({ country, stats: getCountryStats(inventory, country.code) }))
    .sort((a, b) => b.stats.completion - a.stats.completion)
    .slice(0, 4);

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Collection control center</span>
          <h2>Manage your Copa stickers with camera, OCR and smart trade matching.</h2>
          <p>Track progress by country, identify missing stickers, scan album pages and discover trades that actually help your collection.</p>
          <div className="hero-actions">
            <span><ScanLine size={16} /> OCR scanner</span>
            <span><ArrowRightLeft size={16} /> trade engine</span>
            <span><CheckCircle2 size={16} /> offline-ready PWA</span>
          </div>
        </div>
        <ProgressRing value={stats.completion} />
      </section>

      <div className="stats-grid">
        <StatCard label="Album progress" value={formatPercentage(stats.completion)} caption={`${formatNumber(stats.owned)} of ${formatNumber(stats.total)} stickers`} icon={Album} tone="blue" />
        <StatCard label="Missing" value={stats.missing} caption="stickers left to complete" icon={Sticker} tone="orange" />
        <StatCard label="Duplicates" value={stats.duplicates} caption="available for trading" icon={Copy} tone="green" />
        <StatCard label="Trade matches" value={suggestions.length} caption="high-value opportunities" icon={ArrowRightLeft} tone="violet" />
      </div>

      <div className="grid-xl-2">
        <ChartCard title="Weekly collection growth" description="Owned stickers and duplicates added during the last few sessions.">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={progressHistory} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="ownedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="dupeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "var(--text-muted)", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--text-muted)", fontSize: 12 }} />
              <Tooltip separator=": " contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, color: "var(--text)" }} />
              <Area type="monotone" dataKey="owned" stroke="#38bdf8" fill="url(#ownedGradient)" strokeWidth={3} />
              <Area type="monotone" dataKey="duplicates" stroke="#22c55e" fill="url(#dupeGradient)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Album status" description="Distribution between owned, missing and duplicated stickers.">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusChart} dataKey="value" nameKey="name" innerRadius={72} outerRadius={110} paddingAngle={5}>
                {statusChart.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
              </Pie>
              <Tooltip separator=": " contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, color: "var(--text)" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid-xl-2">
        <ChartCard title="Countries progress" description="Owned and missing stickers by national team.">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={countryChart} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "var(--text-muted)", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--text-muted)", fontSize: 12 }} />
              <Tooltip separator=": " contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, color: "var(--text)" }} />
              <Bar dataKey="owned" stackId="a" fill="#38bdf8" radius={[10, 10, 0, 0]} />
              <Bar dataKey="missing" stackId="a" fill="#334155" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <section className="panel-card">
          <div className="card-heading">
            <h3>Closest countries</h3>
            <p>Teams that are almost finished.</p>
          </div>
          <div className="mini-list">
            {closestCountries.map(({ country, stats: countryStats }) => (
              <div className="mini-row" key={country.code}>
                <span className="flag">{country.flag}</span>
                <div>
                  <strong>{country.name}</strong>
                  <span>{countryStats.owned}/{countryStats.total} stickers</span>
                </div>
                <em>{countryStats.completion}%</em>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid-xl-2">
        <section className="panel-card">
          <div className="card-heading">
            <h3>Recent updates</h3>
            <p>Latest stickers added to the album.</p>
          </div>
          <div className="recent-grid">
            {recent.map((sticker) => (
              <div className="recent-card" key={sticker.id}>
                <span>{sticker.label}</span>
                <strong>{sticker.role}</strong>
                <p>{sticker.rarity}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-card">
          <div className="card-heading">
            <h3>Best trade opportunities</h3>
            <p>Matches generated from duplicates and missing stickers.</p>
          </div>
          <div className="trade-preview-list">
            {suggestions.length ? suggestions.map((suggestion) => <TradeSuggestionCard key={suggestion.id} suggestion={suggestion} />) : <p className="empty-text">Add more duplicate stickers to unlock trade suggestions.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
