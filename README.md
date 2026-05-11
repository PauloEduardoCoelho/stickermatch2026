# StickerMatch Copa

StickerMatch Copa é uma aplicação responsiva para organizar um álbum de figurinhas da Copa 2026 sem depender de planilhas. O projeto foi pensado como um produto real para colecionadores: visual moderno, controle por país, scanner OCR, envio de imagem, trocas sugeridas e backup local.

A interface está totalmente em PT-BR e foi redesenhada com uma identidade própria, mais próxima de um álbum digital contemporâneo do que de um dashboard corporativo.

## Funcionalidades

- Visualização do álbum país por país
- Lista de figurinhas por seleção, com página, código e tipo
- Controle de quantidade por figurinha
- Marcação de favoritas
- Identificação de faltantes e repetidas
- Progresso individual por país
- Scanner OCR pela câmera do navegador
- Leitura OCR por imagem enviada pelo usuário
- Entrada manual de texto para casos em que a câmera não ajuda
- Sugestões de troca com base em repetidas e faltantes
- Exportação da coleção em CSV
- Backup e restauração em JSON
- Tema claro e escuro
- Layout responsivo para desktop, tablet e celular
- Metadados PWA e service worker básico

## OCR

O scanner usa Tesseract.js para tentar reconhecer códigos como:

- `BRA 01`
- `ARG-10`
- `FWC 07`
- `Brasil 04`
- `Argentina 10`

Depois da leitura, o app exibe os resultados encontrados para o usuário revisar e confirmar. A coleção só é atualizada depois da confirmação.

O OCR pode variar de acordo com iluminação, foco, ângulo da imagem e qualidade da câmera. Por isso, a aplicação também permite enviar uma imagem do álbum ou colar o texto manualmente.

## Estrutura do álbum

O projeto trabalha com uma estrutura de 980 figurinhas:

- 20 figurinhas iniciais da Copa
- 48 seleções
- 20 figurinhas por seleção

Cada país possui seu próprio painel com progresso, figurinhas obtidas, faltantes e repetidas.

## Tecnologias

- React
- TypeScript
- Vite
- Framer Motion
- Lucide React
- Tesseract.js
- CSS variables
- LocalStorage
- PWA manifest

## Como rodar localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Gere a versão de produção:

```bash
npm run build
```

Visualize a build:

```bash
npm run preview
```

## Observações

A aplicação salva os dados no armazenamento local do navegador. Para usar em outro dispositivo, exporte um backup em JSON na página de ajustes e importe esse arquivo depois.

O acesso à câmera normalmente funciona em `localhost` durante o desenvolvimento ou em sites publicados com HTTPS.
