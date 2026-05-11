import { countries, stickers } from "../data/album";
import type { ScanCandidate } from "../types";

const stickerIds = new Set(stickers.map((sticker) => sticker.id));
const aliasMap = new Map<string, string>();

for (const country of countries) {
  aliasMap.set(country.code, country.code);
  for (const alias of country.aliases) aliasMap.set(normalize(alias), country.code);
}

aliasMap.set("FWC", "FWC");
aliasMap.set("FIFA", "FWC");
aliasMap.set("WORLD CUP", "FWC");
aliasMap.set("COPA", "FWC");
aliasMap.set("COPA DO MUNDO", "FWC");

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[|]/g, "I")
    .replace(/[€£]/g, "E")
    .replace(/[^A-Z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function fixNumber(value: string) {
  return value.replace(/O/g, "0").replace(/I/g, "1").replace(/L/g, "1").replace(/S/g, "5").replace(/B/g, "8");
}

function toStickerId(code: string, number: string | number) {
  return `${code}-${String(number).padStart(2, "0")}`;
}

function addCandidate(candidates: Map<string, ScanCandidate>, code: string, number: string, confidence: number, source: string) {
  const cleanNumber = fixNumber(number);
  if (!/^\d{1,3}$/.test(cleanNumber)) return;
  const numeric = Number(cleanNumber);
  if (code === "FWC" && (numeric < 1 || numeric > 20)) return;
  if (code !== "FWC" && (numeric < 1 || numeric > 20)) return;
  const id = toStickerId(code, numeric);
  if (!stickerIds.has(id)) return;
  const current = candidates.get(id);
  if (!current || current.confidence < confidence) candidates.set(id, { stickerId: id, confidence, source });
}

export function parseOcrText(rawText: string): ScanCandidate[] {
  const normalized = normalize(rawText);
  if (!normalized) return [];
  const candidates = new Map<string, ScanCandidate>();
  const compactPattern = /\b([A-Z]{3})[-\s]?(\d{1,3})\b/g;
  let match: RegExpExecArray | null;

  while ((match = compactPattern.exec(normalized))) {
    const code = aliasMap.get(match[1]) ?? match[1];
    addCandidate(candidates, code, match[2], 0.93, match[0]);
  }

  const tokens = normalized.split(/[\s-]+/).filter(Boolean);

  for (let index = 0; index < tokens.length - 1; index += 1) {
    const singleCode = aliasMap.get(tokens[index]) ?? tokens[index];
    if (/^[A-Z]{3}$/.test(singleCode)) addCandidate(candidates, singleCode, tokens[index + 1], 0.88, `${tokens[index]} ${tokens[index + 1]}`);
  }

  for (const country of countries) {
    const haystack = ` ${normalized} `;
    const names = [country.name, ...country.aliases].map(normalize).sort((a, b) => b.length - a.length);
    for (const name of names) {
      const position = haystack.indexOf(` ${name} `);
      if (position < 0) continue;
      const nearby = haystack.slice(position, position + name.length + 24);
      const number = nearby.match(/\b(\d{1,2})\b/);
      if (number) addCandidate(candidates, country.code, number[1], 0.77, `${name} ${number[1]}`);
    }
  }

  return Array.from(candidates.values()).sort((a, b) => b.confidence - a.confidence);
}

export async function prepareImageForOcr(source: string) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = source;
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error("Não foi possível carregar a imagem."));
  });
  const maxWidth = 1600;
  const scale = Math.min(maxWidth / image.width, 1);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext("2d");
  if (!context) return source;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  for (let index = 0; index < data.length; index += 4) {
    const gray = data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
    const boosted = gray > 160 ? 255 : gray < 80 ? 0 : gray * 1.15;
    data[index] = boosted;
    data[index + 1] = boosted;
    data[index + 2] = boosted;
  }
  context.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}
