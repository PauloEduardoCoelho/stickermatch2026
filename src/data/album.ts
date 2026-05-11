import type { CollectorProfile, Country, Inventory, Sticker, StickerKind } from "../types";

const accents = ["#f59e0b", "#22c55e", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16", "#f97316"];

export const countries: Country[] = [
  { code: "MEX", name: "México", flag: "🇲🇽", group: "A", confederation: "CONCACAF", aliases: ["MEXICO", "MÉXICO", "MX"], accent: accents[0] },
  { code: "RSA", name: "África do Sul", flag: "🇿🇦", group: "A", confederation: "CAF", aliases: ["SOUTH AFRICA", "AFRICA DO SUL", "ÁFRICA DO SUL", "ZAF", "RSA"], accent: accents[1] },
  { code: "KOR", name: "Coreia do Sul", flag: "🇰🇷", group: "A", confederation: "AFC", aliases: ["KOREA", "KOREA REPUBLIC", "COREIA", "COREIA DO SUL"], accent: accents[2] },
  { code: "CZE", name: "República Tcheca", flag: "🇨🇿", group: "A", confederation: "UEFA", aliases: ["CZECH", "CZECH REPUBLIC", "TCHECA", "REP TCH"], accent: accents[3] },
  { code: "CAN", name: "Canadá", flag: "🇨🇦", group: "B", confederation: "CONCACAF", aliases: ["CANADA", "CANADÁ"], accent: accents[4] },
  { code: "BIH", name: "Bósnia e Herzegovina", flag: "🇧🇦", group: "B", confederation: "UEFA", aliases: ["BOSNIA", "BÓSNIA", "BOSNIA AND HERZEGOVINA", "BOSNIA HERZEGOVINA"], accent: accents[5] },
  { code: "QAT", name: "Catar", flag: "🇶🇦", group: "B", confederation: "AFC", aliases: ["QATAR", "CATAR"], accent: accents[6] },
  { code: "SUI", name: "Suíça", flag: "🇨🇭", group: "B", confederation: "UEFA", aliases: ["SWITZERLAND", "SUICA", "SUÍÇA", "SWISS"], accent: accents[7] },
  { code: "BRA", name: "Brasil", flag: "🇧🇷", group: "C", confederation: "CONMEBOL", aliases: ["BRASIL", "BRAZIL"], accent: accents[1] },
  { code: "MAR", name: "Marrocos", flag: "🇲🇦", group: "C", confederation: "CAF", aliases: ["MOROCCO", "MARROCOS"], accent: accents[0] },
  { code: "HAI", name: "Haiti", flag: "🇭🇹", group: "C", confederation: "CONCACAF", aliases: ["HAITI", "HAÏTI"], accent: accents[2] },
  { code: "SCO", name: "Escócia", flag: "🏴", group: "C", confederation: "UEFA", aliases: ["SCOTLAND", "ESCOCIA", "ESCÓCIA"], accent: accents[3] },
  { code: "USA", name: "Estados Unidos", flag: "🇺🇸", group: "D", confederation: "CONCACAF", aliases: ["UNITED STATES", "ESTADOS UNIDOS", "EUA", "US"], accent: accents[4] },
  { code: "PAR", name: "Paraguai", flag: "🇵🇾", group: "D", confederation: "CONMEBOL", aliases: ["PARAGUAY", "PARAGUAI"], accent: accents[5] },
  { code: "AUS", name: "Austrália", flag: "🇦🇺", group: "D", confederation: "AFC", aliases: ["AUSTRALIA", "AUSTRÁLIA"], accent: accents[6] },
  { code: "TUR", name: "Turquia", flag: "🇹🇷", group: "D", confederation: "UEFA", aliases: ["TURKEY", "TURQUIA", "TURKIYE"], accent: accents[7] },
  { code: "GER", name: "Alemanha", flag: "🇩🇪", group: "E", confederation: "UEFA", aliases: ["GERMANY", "ALEMANHA", "DEU"], accent: accents[0] },
  { code: "CUW", name: "Curaçao", flag: "🇨🇼", group: "E", confederation: "CONCACAF", aliases: ["CURACAO", "CURAÇAO", "CURAÇAO"], accent: accents[1] },
  { code: "CIV", name: "Costa do Marfim", flag: "🇨🇮", group: "E", confederation: "CAF", aliases: ["IVORY COAST", "COTE D IVOIRE", "COSTA DO MARFIM"], accent: accents[2] },
  { code: "ECU", name: "Equador", flag: "🇪🇨", group: "E", confederation: "CONMEBOL", aliases: ["ECUADOR", "EQUADOR"], accent: accents[3] },
  { code: "NED", name: "Países Baixos", flag: "🇳🇱", group: "F", confederation: "UEFA", aliases: ["NETHERLANDS", "HOLANDA", "PAISES BAIXOS", "PAÍSES BAIXOS"], accent: accents[4] },
  { code: "JPN", name: "Japão", flag: "🇯🇵", group: "F", confederation: "AFC", aliases: ["JAPAN", "JAPAO", "JAPÃO"], accent: accents[5] },
  { code: "SWE", name: "Suécia", flag: "🇸🇪", group: "F", confederation: "UEFA", aliases: ["SWEDEN", "SUECIA", "SUÉCIA"], accent: accents[6] },
  { code: "TUN", name: "Tunísia", flag: "🇹🇳", group: "F", confederation: "CAF", aliases: ["TUNISIA", "TUNISIA", "TUNÍSIA"], accent: accents[7] },
  { code: "BEL", name: "Bélgica", flag: "🇧🇪", group: "G", confederation: "UEFA", aliases: ["BELGIUM", "BELGICA", "BÉLGICA"], accent: accents[0] },
  { code: "EGY", name: "Egito", flag: "🇪🇬", group: "G", confederation: "CAF", aliases: ["EGYPT", "EGITO"], accent: accents[1] },
  { code: "IRN", name: "Irã", flag: "🇮🇷", group: "G", confederation: "AFC", aliases: ["IRAN", "IRÃ", "IRA"], accent: accents[2] },
  { code: "NZL", name: "Nova Zelândia", flag: "🇳🇿", group: "G", confederation: "OFC", aliases: ["NEW ZEALAND", "NOVA ZELANDIA", "NOVA ZELÂNDIA"], accent: accents[3] },
  { code: "ESP", name: "Espanha", flag: "🇪🇸", group: "H", confederation: "UEFA", aliases: ["SPAIN", "ESPANHA"], accent: accents[4] },
  { code: "CPV", name: "Cabo Verde", flag: "🇨🇻", group: "H", confederation: "CAF", aliases: ["CAPE VERDE", "CABO VERDE"], accent: accents[5] },
  { code: "KSA", name: "Arábia Saudita", flag: "🇸🇦", group: "H", confederation: "AFC", aliases: ["SAUDI", "SAUDI ARABIA", "ARABIA SAUDITA", "ARÁBIA SAUDITA"], accent: accents[6] },
  { code: "URU", name: "Uruguai", flag: "🇺🇾", group: "H", confederation: "CONMEBOL", aliases: ["URUGUAY", "URUGUAI"], accent: accents[7] },
  { code: "FRA", name: "França", flag: "🇫🇷", group: "I", confederation: "UEFA", aliases: ["FRANCE", "FRANCA", "FRANÇA"], accent: accents[0] },
  { code: "SEN", name: "Senegal", flag: "🇸🇳", group: "I", confederation: "CAF", aliases: ["SENEGAL"], accent: accents[1] },
  { code: "IRQ", name: "Iraque", flag: "🇮🇶", group: "I", confederation: "AFC", aliases: ["IRAQ", "IRAQUE"], accent: accents[2] },
  { code: "NOR", name: "Noruega", flag: "🇳🇴", group: "I", confederation: "UEFA", aliases: ["NORWAY", "NORUEGA"], accent: accents[3] },
  { code: "ARG", name: "Argentina", flag: "🇦🇷", group: "J", confederation: "CONMEBOL", aliases: ["ARGENTINA"], accent: accents[4] },
  { code: "ALG", name: "Argélia", flag: "🇩🇿", group: "J", confederation: "CAF", aliases: ["ALGERIA", "ARGELIA", "ARGÉLIA"], accent: accents[5] },
  { code: "AUT", name: "Áustria", flag: "🇦🇹", group: "J", confederation: "UEFA", aliases: ["AUSTRIA", "ÁUSTRIA"], accent: accents[6] },
  { code: "JOR", name: "Jordânia", flag: "🇯🇴", group: "J", confederation: "AFC", aliases: ["JORDAN", "JORDANIA", "JORDÂNIA"], accent: accents[7] },
  { code: "POR", name: "Portugal", flag: "🇵🇹", group: "K", confederation: "UEFA", aliases: ["PORTUGAL"], accent: accents[0] },
  { code: "COD", name: "RD Congo", flag: "🇨🇩", group: "K", confederation: "CAF", aliases: ["DR CONGO", "RD CONGO", "CONGO DR", "CONGO"], accent: accents[1] },
  { code: "UZB", name: "Uzbequistão", flag: "🇺🇿", group: "K", confederation: "AFC", aliases: ["UZBEKISTAN", "UZBEQUISTAO", "UZBEQUISTÃO"], accent: accents[2] },
  { code: "COL", name: "Colômbia", flag: "🇨🇴", group: "K", confederation: "CONMEBOL", aliases: ["COLOMBIA", "COLÔMBIA"], accent: accents[3] },
  { code: "ENG", name: "Inglaterra", flag: "🏴", group: "L", confederation: "UEFA", aliases: ["ENGLAND", "INGLATERRA"], accent: accents[4] },
  { code: "CRO", name: "Croácia", flag: "🇭🇷", group: "L", confederation: "UEFA", aliases: ["CROATIA", "CROACIA", "CROÁCIA"], accent: accents[5] },
  { code: "GHA", name: "Gana", flag: "🇬🇭", group: "L", confederation: "CAF", aliases: ["GHANA", "GANA"], accent: accents[6] },
  { code: "PAN", name: "Panamá", flag: "🇵🇦", group: "L", confederation: "CONCACAF", aliases: ["PANAMA", "PANAMÁ"], accent: accents[7] }
];

const introTitles = [
  "Emblema oficial", "Troféu da competição", "Mascote", "Bola oficial", "Mapa das sedes", "Abertura", "Calendário", "Estádio 01", "Estádio 02", "Estádio 03", "Estádio 04", "Estádio 05", "Estádio 06", "Estádio 07", "Estádio 08", "Estádio 09", "Estádio 10", "Estádio 11", "Estádio 12", "Pôster especial"
];

const teamSlotTitles = [
  "Escudo brilhante", "Foto do time", "Goleiro", "Defensor 1", "Defensor 2", "Defensor 3", "Meio-campista 1", "Meio-campista 2", "Meio-campista 3", "Atacante 1", "Atacante 2", "Atacante 3", "Destaque", "Jovem talento", "Ídolo", "Líder", "Especial 1", "Especial 2", "Especial 3", "Página completa"
];

function kindBySlot(number: number): StickerKind {
  if (number === 1) return "escudo";
  if (number === 2) return "time";
  if (number >= 17) return "especial";
  return "jogador";
}

function rarityBySlot(number: number) {
  if (number === 1 || number >= 17) return "brilhante" as const;
  if (number === 2 || number === 13 || number === 14 || number === 15) return "especial" as const;
  return "comum" as const;
}

export const stickers: Sticker[] = [
  ...introTitles.map((title, index) => ({
    id: `FWC-${String(index + 1).padStart(2, "0")}`,
    code: `FWC ${String(index + 1).padStart(2, "0")}`,
    number: index + 1,
    title,
    countryCode: "FWC",
    countryName: "Páginas iniciais",
    kind: "intro" as const,
    page: Math.ceil((index + 1) / 10),
    rarity: "especial" as const
  })),
  ...countries.flatMap((country, countryIndex) =>
    Array.from({ length: 20 }, (_, index) => ({
      id: `${country.code}-${String(index + 1).padStart(2, "0")}`,
      code: `${country.code} ${String(index + 1).padStart(2, "0")}`,
      number: index + 1,
      title: teamSlotTitles[index],
      countryCode: country.code,
      countryName: country.name,
      kind: kindBySlot(index + 1),
      page: 3 + countryIndex * 2 + Math.floor(index / 10),
      rarity: rarityBySlot(index + 1)
    }))
  )
];

export const starterInventory: Inventory = {
  "BRA-01": { quantity: 1, favorite: true, updatedAt: new Date().toISOString() },
  "BRA-04": { quantity: 2, favorite: false, updatedAt: new Date().toISOString() },
  "ARG-10": { quantity: 1, favorite: false, updatedAt: new Date().toISOString() },
  "FRA-17": { quantity: 2, favorite: true, updatedAt: new Date().toISOString() },
  "JPN-03": { quantity: 1, favorite: false, updatedAt: new Date().toISOString() },
  "MEX-01": { quantity: 1, favorite: false, updatedAt: new Date().toISOString() },
  "FWC-01": { quantity: 1, favorite: true, updatedAt: new Date().toISOString() }
};

export const collectorProfiles: CollectorProfile[] = [
  {
    id: "lia",
    name: "Lia",
    city: "Rio de Janeiro",
    avatar: "🌻",
    duplicates: ["BRA-12", "ARG-10", "FRA-17", "JPN-03", "MEX-08", "POR-01"],
    wants: ["BRA-04", "MEX-01", "FWC-01", "ARG-07"]
  },
  {
    id: "mateus",
    name: "Mateus",
    city: "Volta Redonda",
    avatar: "⚽",
    duplicates: ["CAN-02", "GER-01", "ENG-14", "COL-06", "RSA-09", "BRA-01"],
    wants: ["FRA-17", "BRA-04", "JPN-03", "ARG-10"]
  },
  {
    id: "nina",
    name: "Nina",
    city: "Barra Mansa",
    avatar: "✨",
    duplicates: ["URU-11", "ESP-03", "SEN-01", "KOR-19", "CRO-05", "FWC-13"],
    wants: ["BRA-04", "MEX-01", "FRA-17", "JPN-03"]
  }
];
