import { ChangeEvent, useEffect, useRef, useState } from "react";
import { createWorker } from "tesseract.js";
import { Camera, Check, ClipboardPaste, FileImage, Loader2, Play, RotateCcw, Upload, X } from "lucide-react";
import { SectionTitle } from "../components/SectionTitle";
import type { ScanCandidate } from "../types";
import { getStickerById } from "../utils/album";
import { parseOcrText, prepareImageForOcr } from "../utils/ocrParser";
import { classNames, formatPercentage } from "../utils/formatters";

type ScannerPageProps = {
  onConfirm: (ids: string[]) => void;
};

export function ScannerPage({ onConfirm }: ScannerPageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [manualText, setManualText] = useState("");
  const [rawText, setRawText] = useState("");
  const [candidates, setCandidates] = useState<ScanCandidate[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [status, setStatus] = useState("Aguardando imagem, câmera ou texto.");
  const [isReading, setIsReading] = useState(false);

  useEffect(() => () => stopCamera(), []);

  async function startCamera() {
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraReady(true);
      setStatus("Câmera pronta. Posicione o código da figurinha ou a página do álbum dentro do quadro.");
    } catch {
      setStatus("Não foi possível acessar a câmera. Use uma imagem enviada ou cole o texto manualmente.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraReady(false);
  }

  function captureFrame() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/png");
    setImagePreview(dataUrl);
    void runOcr(dataUrl);
  }

  async function runOcr(source: string) {
    try {
      setIsReading(true);
      setStatus("Preparando imagem para leitura...");
      const prepared = await prepareImageForOcr(source);
      setStatus("Executando OCR com Tesseract.js...");
      const worker = await createWorker("eng");
      const result = await worker.recognize(prepared);
      await worker.terminate();
      const text = result.data.text;
      const parsed = parseOcrText(text);
      setRawText(text.trim());
      setCandidates(parsed);
      setSelectedIds(parsed.map((item) => item.stickerId));
      setStatus(parsed.length ? `${parsed.length} código(s) encontrado(s). Revise antes de confirmar.` : "Nenhum código válido foi encontrado. Tente uma imagem mais próxima ou use o texto manual.");
    } catch {
      setStatus("Falha ao executar OCR. Tente outra imagem ou cole o texto manualmente.");
    } finally {
      setIsReading(false);
    }
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result);
      setImagePreview(value);
      void runOcr(value);
    };
    reader.readAsDataURL(file);
  }

  function parseManualText() {
    const parsed = parseOcrText(manualText);
    setRawText(manualText.trim());
    setCandidates(parsed);
    setSelectedIds(parsed.map((item) => item.stickerId));
    setStatus(parsed.length ? `${parsed.length} código(s) detectado(s) no texto.` : "Nenhum código válido foi detectado no texto.");
  }

  function toggleCandidate(id: string) {
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function confirmSelection() {
    onConfirm(selectedIds);
    setStatus(`${selectedIds.length} figurinha(s) adicionada(s) à coleção.`);
    setCandidates([]);
    setSelectedIds([]);
  }

  return (
    <div className="page-stack scanner-page">
      <SectionTitle eyebrow="Scanner OCR" title="Leia códigos pela câmera, imagem ou texto" description="O app reconhece padrões como BRA 02, ARG-10, FWC 07 ou o nome do país seguido do número." />

      <section className="scanner-layout">
        <div className="scanner-stage-card">
          <div className="scanner-stage">
            {cameraReady ? <video ref={videoRef} autoPlay playsInline muted /> : imagePreview ? <img src={imagePreview} alt="Pré-visualização enviada" /> : <div className="camera-placeholder"><Camera size={44} /><strong>Nenhuma imagem selecionada</strong><span>Use a câmera, envie uma foto ou cole o texto da figurinha.</span></div>}
            <div className="scan-frame" />
          </div>
          <canvas ref={canvasRef} hidden />
          <div className="scanner-actions-grid">
            <button className="primary-button" type="button" onClick={cameraReady ? captureFrame : startCamera} disabled={isReading}>
              {cameraReady ? <Camera size={18} /> : <Play size={18} />} {cameraReady ? "Capturar" : "Abrir câmera"}
            </button>
            <label className="secondary-button file-button">
              <FileImage size={18} /> Enviar imagem
              <input type="file" accept="image/*" onChange={handleFile} />
            </label>
            <button className="ghost-button" type="button" onClick={stopCamera}>
              <X size={18} /> Fechar câmera
            </button>
          </div>
          <p className="scanner-status">{isReading && <Loader2 className="spin" size={16} />} {status}</p>
        </div>

        <div className="scanner-side-card">
          <div className="manual-card">
            <div className="manual-title"><ClipboardPaste size={18} /><strong>Entrada manual</strong></div>
            <textarea value={manualText} onChange={(event) => setManualText(event.target.value)} placeholder="Exemplo: BRA 01, BRA 02, FWC 07, Argentina 10..." />
            <button className="secondary-button" type="button" onClick={parseManualText}><Upload size={18} /> Ler texto</button>
          </div>

          <div className="results-card">
            <div className="results-head">
              <strong>Resultado da leitura</strong>
              <button type="button" onClick={() => { setCandidates([]); setRawText(""); setSelectedIds([]); }}><RotateCcw size={16} /> Limpar</button>
            </div>
            <div className="candidate-list">
              {candidates.length ? candidates.map((candidate) => {
                const sticker = getStickerById(candidate.stickerId);
                if (!sticker) return null;
                const active = selectedIds.includes(candidate.stickerId);
                return (
                  <button key={candidate.stickerId} type="button" className={classNames("candidate-card", active && "candidate-active")} onClick={() => toggleCandidate(candidate.stickerId)}>
                    <span>{active ? <Check size={16} /> : sticker.countryCode}</span>
                    <div>
                      <strong>{sticker.code}</strong>
                      <small>{sticker.countryName} · {sticker.title}</small>
                    </div>
                    <b>{formatPercentage(candidate.confidence * 100)}</b>
                  </button>
                );
              }) : <p className="muted-text">Os códigos reconhecidos aparecerão aqui antes de serem salvos.</p>}
            </div>
            <button className="primary-button full-button" type="button" onClick={confirmSelection} disabled={!selectedIds.length}>Confirmar selecionadas</button>
          </div>
        </div>
      </section>

      {rawText && <section className="raw-ocr-card"><strong>Texto bruto do OCR</strong><pre>{rawText}</pre></section>}
    </div>
  );
}
