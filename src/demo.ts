// demo.ts — demonstração determinística offline do ARA 179.

import {
  converter,
  escalarReceita,
  formatarQuantidade,
  receitaPorId,
  ROTULO_UNIDADE,
  tecnicaPorId,
} from "./cozinha.ts";
import type { Conversao, ReceitaEscalada, Tecnica } from "./cozinha.ts";

export interface Demo {
  referencia: string;
  escalada: ReceitaEscalada;
  conversoes: Conversao[];
  tecnica: Tecnica;
}

export function executarDemo(): Demo {
  return {
    referencia: "2026-12-16",
    escalada: escalarReceita(receitaPorId("bolo-de-cenoura"), 24),
    conversoes: [
      converter(2.5, "xicara", "g", "farinha de trigo"),
      converter(1, "xicara", "colher_sopa"),
      converter(200, "g", "xicara", "açúcar"),
    ],
    tecnica: tecnicaPorId("cortes-basicos"),
  };
}

export function relatorioDemo(demo: Demo): string {
  const e = demo.escalada;
  let s = `ARA 179 — Cozinha Essencial · demo (referência ${demo.referencia})\n\n`;
  s += `${e.nome}: de ${e.porcoesBase} para ${e.porcoes} porções (fator ${String(e.fator).replace(".", ",")}×)\n`;
  for (const ing of e.ingredientes) {
    s += `  ${formatarQuantidade(ing.quantidade)} ${ROTULO_UNIDADE[ing.unidade] ?? ing.unidade} de ${ing.nome}` +
      (ing.observacao ? ` (${ing.observacao})` : "") + "\n";
  }
  s += `Aviso: ${e.aviso}\n\nConversor de medidas:\n`;
  for (const c of demo.conversoes) {
    s += `  ${formatarQuantidade(c.quantidade)} ${ROTULO_UNIDADE[c.de] ?? c.de}` +
      (c.ingrediente ? ` de ${c.ingrediente}` : "") +
      ` = ${formatarQuantidade(c.resultado)} ${ROTULO_UNIDADE[c.para] ?? c.para}\n`;
  }
  s += `\nTécnica: ${demo.tecnica.nome}\n`;
  demo.tecnica.passos.forEach((p, i) => {
    s += `  ${i + 1}. ${p}\n`;
  });
  s += `Erro comum: ${demo.tecnica.erroComum}\n`;
  s += "\nSegurança alimentar básica: lave as mãos e os utensílios, separe crus de cozidos, " +
    "cozinhe carnes e ovos até o ponto seguro e refrigere sobras em até 2 horas.\n";
  return s;
}
