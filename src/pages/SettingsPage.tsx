import { ChangeEvent } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import type { Inventory } from "../types";
import { clearInventory } from "../utils/storage";
import { downloadJson } from "../utils/formatters";
import { SectionTitle } from "../components/SectionTitle";

type SettingsPageProps = {
  inventory: Inventory;
  onImport: (inventory: Inventory) => void;
  onReset: () => void;
};

export function SettingsPage({ inventory, onImport, onReset }: SettingsPageProps) {
  function exportBackup() {
    downloadJson("backup-stickermatch-copa.json", inventory);
  }

  function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImport(JSON.parse(String(reader.result)) as Inventory);
      } catch {
        window.alert("O arquivo selecionado não parece ser um backup válido.");
      }
    };
    reader.readAsText(file);
  }

  function resetCollection() {
    const confirmed = window.confirm("Deseja apagar sua coleção local? Essa ação não pode ser desfeita.");
    if (!confirmed) return;
    clearInventory();
    onReset();
  }

  return (
    <div className="page-stack">
      <SectionTitle eyebrow="Ajustes" title="Backup, restauração e dados locais" description="A aplicação salva tudo no próprio navegador. Exporte um backup antes de trocar de dispositivo." />
      <div className="settings-grid">
        <section className="settings-card">
          <div className="settings-icon"><Download size={24} /></div>
          <h3>Exportar backup</h3>
          <p>Baixe um arquivo JSON com toda a sua coleção atual.</p>
          <button className="primary-button" type="button" onClick={exportBackup}>Baixar backup</button>
        </section>
        <section className="settings-card">
          <div className="settings-icon"><Upload size={24} /></div>
          <h3>Restaurar backup</h3>
          <p>Importe um JSON exportado anteriormente pelo StickerMatch.</p>
          <label className="secondary-button file-button">Selecionar arquivo<input type="file" accept="application/json" onChange={handleImport} /></label>
        </section>
        <section className="settings-card danger-card">
          <div className="settings-icon"><RotateCcw size={24} /></div>
          <h3>Reiniciar coleção</h3>
          <p>Apague todos os dados locais e comece novamente do zero.</p>
          <button className="danger-button" type="button" onClick={resetCollection}>Apagar coleção</button>
        </section>
      </div>
      <section className="notes-card">
        <h3>Sobre o OCR</h3>
        <p>O scanner tenta reconhecer códigos como BRA 02, ARG 10, FWC 07 ou país + número. Para melhores resultados, fotografe a área do código com boa iluminação, pouca inclinação e foco próximo. A confirmação manual continua sendo importante porque OCR pode errar caracteres parecidos, como O e 0.</p>
      </section>
    </div>
  );
}
