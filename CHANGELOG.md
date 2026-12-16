# Changelog

## 1.0.0 — 2026-12-16

- Lançamento do ARA 179 — Cozinha Essencial (TypeScript no Node 22+, zero
  dependências), família 1xx de Fundamentos & Aprendizado.
- 5 receitas base (arroz soltinho, feijão carioca, omelete macia, molho de
  tomate, bolo de cenoura) escaláveis por porções com arredondamento de
  cozinha (frações ¼/½/¾) e aviso sobre sal/fermento; receitas do usuário
  em JSON também escalam.
- Conversor de medidas: volume (ml, xícara de 240 ml, copo, colheres,
  litro), massa (g/kg) e volume ↔ massa pela densidade de 12 ingredientes.
- 5 técnicas passo a passo (cortes básicos, refogar, selar, ponto da
  massa, ovos no ponto), cada uma com o erro comum.
- UI vinho/preto com neon laranja em `127.0.0.1:1790`: tábua de madeira
  como herói com a ficha da receita, botões de porções, conversor e
  técnicas expansíveis; API com `/api/health`, `/api/demo`, `/api/escalar`
  e `/api/converter`.
- CLI `demo`, `receitas`, `escalar`, `converter`, `tecnicas`, `tecnica`,
  `serve`, `grafico`, `--version` e `help`; gráfico SVG (ingredientes do
  bolo escalado) gerado pelo próprio código, determinístico byte a byte.
