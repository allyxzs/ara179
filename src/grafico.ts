// grafico.ts — SVG gerado pelo próprio código: ingredientes do bolo de
// cenoura escalado na demo (em gramas/ml equivalentes aproximados),
// determinístico byte a byte.

import { executarDemo } from "./demo.ts";
import { VOLUME_ML } from "./cozinha.ts";

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function gerarGrafico(): string {
  const demo = executarDemo();
  const itens = demo.escalada.ingredientes.map((ing) => {
    let valor = ing.quantidade;
    if (ing.unidade in VOLUME_ML) valor = ing.quantidade * VOLUME_ML[ing.unidade];
    if (ing.unidade === "unidade") valor = ing.quantidade * 50; // ovo ≈ 50 g
    return { nome: ing.nome, valor: Math.round(valor) };
  });
  const max = Math.max(...itens.map((i) => i.valor));
  const largura = 880;
  const margem = 230;
  const barraMax = 500;
  const linhaH = 52;
  const topo = 100;
  const altura = topo + itens.length * linhaH + 64;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">\n`;
  svg += `<rect width="100%" height="100%" fill="#1d0f14"/>\n`;
  svg += `<text x="36" y="46" font-family="sans-serif" font-size="26" font-weight="bold" fill="#ffe9dc">ARA 179 · Cozinha Essencial</text>\n`;
  svg += `<text x="36" y="74" font-family="sans-serif" font-size="15" fill="#c99a8a">${escapar(demo.escalada.nome)} escalado para ${demo.escalada.porcoes} porções (g/ml equivalentes)</text>\n`;
  itens.forEach((item, i) => {
    const y = topo + i * linhaH;
    const w = Math.max(8, Math.round((barraMax * item.valor) / max));
    svg += `<text x="36" y="${y + 24}" font-family="sans-serif" font-size="16" fill="#ffe9dc">${escapar(item.nome)}</text>\n`;
    svg += `<rect x="${margem}" y="${y}" width="${barraMax}" height="26" rx="13" fill="#341a22"/>\n`;
    svg += `<rect x="${margem}" y="${y}" width="${w}" height="26" rx="13" fill="#ff7a1a"/>\n`;
    svg += `<text x="${margem + barraMax + 16}" y="${y + 20}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#ffb020">${item.valor}</text>\n`;
  });
  svg += `<text x="36" y="${altura - 22}" font-family="sans-serif" font-size="13" fill="#9a7263">Gerado pelo comando grafico do ara179 · pese quando a precisão importar.</text>\n`;
  svg += `</svg>\n`;
  return svg;
}
