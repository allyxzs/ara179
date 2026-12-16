// main.ts — CLI do ARA 179 Cozinha Essencial.
//
//   bin/ara179 demo
//   bin/ara179 receitas
//   bin/ara179 escalar <receita-id|arquivo.json> <porcoes>
//   bin/ara179 converter <qtd> <de> <para> [ingrediente...]
//   bin/ara179 tecnicas | tecnica <id>
//   bin/ara179 grafico [arquivo]
//   bin/ara179 serve [--porta 1790]

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import {
  converter,
  escalarReceita,
  ErroCozinha,
  formatarQuantidade,
  RECEITAS,
  receitaPorId,
  ROTULO_UNIDADE,
  TECNICAS,
  tecnicaPorId,
  validarReceita,
} from "./cozinha.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 179 · Cozinha Essencial ${VERSAO}
Técnicas, cortes e receitas base — na tábua, sem sair da sua máquina.

Uso:
  ./bin/ara179 demo                            demonstração offline determinística
  ./bin/ara179 receitas                        receitas base disponíveis
  ./bin/ara179 escalar bolo-de-cenoura 24      receita escalada por porções
  ./bin/ara179 escalar exemplo/receita-exemplo.json 8
  ./bin/ara179 converter 2.5 xicara g farinha de trigo
  ./bin/ara179 converter 1 xicara colher_sopa
  ./bin/ara179 tecnicas                        técnicas passo a passo
  ./bin/ara179 tecnica cortes-basicos          uma técnica em detalhe
  ./bin/ara179 grafico                         imprime assets/grafico.svg
  ./bin/ara179 grafico arq.svg                 grava o gráfico em arq.svg
  ./bin/ara179 serve                           tábua web em http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara179 --version                       versão
  ./bin/ara179 help                            esta ajuda

Segurança alimentar básica: lave mãos e utensílios, separe crus de
cozidos, cozinhe carnes e ovos até o ponto seguro e refrigere sobras
em até 2 horas.
`;

export function executar(argv: string[]): number {
  const [comando, ...args] = argv;
  try {
    switch (comando) {
      case undefined:
      case "help":
      case "--help":
      case "-h":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "-v":
      case "version":
        console.log(`ara179 ${VERSAO}`);
        return 0;
      case "demo":
        process.stdout.write(relatorioDemo(executarDemo()));
        return 0;
      case "receitas":
        for (const r of RECEITAS) {
          console.log(`${r.id.padEnd(18)} ${r.nome} — ${r.porcoes} porções, ${r.tempoMin} min`);
        }
        return 0;
      case "escalar": {
        const [alvo, porcoesBrutas] = args;
        if (!alvo || !porcoesBrutas) {
          throw new ErroCozinha("uso: escalar <receita-id|arquivo.json> <porcoes>");
        }
        const receita = alvo.endsWith(".json")
          ? validarReceita(JSON.parse(readFileSync(alvo, "utf8")))
          : receitaPorId(alvo);
        const e = escalarReceita(receita, Number(porcoesBrutas));
        console.log(
          `${e.nome}: de ${e.porcoesBase} para ${e.porcoes} porções (fator ${String(e.fator).replace(".", ",")}×, ${e.tempoMin} min)`,
        );
        for (const ing of e.ingredientes) {
          console.log(
            `  ${formatarQuantidade(ing.quantidade)} ${ROTULO_UNIDADE[ing.unidade] ?? ing.unidade} de ${ing.nome}` +
              (ing.observacao ? ` (${ing.observacao})` : ""),
          );
        }
        if (e.passos.length) {
          console.log("\nModo de preparo:");
          e.passos.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
        }
        console.log(`\nAviso: ${e.aviso}`);
        return 0;
      }
      case "converter": {
        const [qtd, de, para, ...resto] = args;
        if (!qtd || !de || !para) {
          throw new ErroCozinha("uso: converter <qtd> <de> <para> [ingrediente...]");
        }
        const c = converter(
          Number(qtd.replace(",", ".")),
          de,
          para,
          resto.length ? resto.join(" ") : undefined,
        );
        console.log(
          `${formatarQuantidade(c.quantidade)} ${ROTULO_UNIDADE[c.de] ?? c.de}` +
            (c.ingrediente ? ` de ${c.ingrediente}` : "") +
            ` = ${formatarQuantidade(c.resultado)} ${ROTULO_UNIDADE[c.para] ?? c.para}`,
        );
        console.log(c.explicacao);
        return 0;
      }
      case "tecnicas":
        for (const t of TECNICAS) {
          console.log(`${t.id.padEnd(18)} ${t.nome} — ${t.resumo}`);
        }
        return 0;
      case "tecnica": {
        if (!args[0]) throw new ErroCozinha("uso: tecnica <id> (veja: tecnicas)");
        const t = tecnicaPorId(args[0]);
        console.log(`${t.nome}\n${t.resumo}\n`);
        t.passos.forEach((p, i) => console.log(`  ${i + 1}. ${p}`));
        console.log(`\nErro comum: ${t.erroComum}`);
        return 0;
      }
      case "grafico": {
        const svg = gerarGrafico();
        if (args[0]) {
          writeFileSync(args[0], svg);
          console.log(`gráfico gravado em ${args[0]}`);
        } else {
          process.stdout.write(svg);
        }
        return 0;
      }
      case "serve": {
        const i = args.indexOf("--porta");
        const porta = i >= 0 ? Number(args[i + 1]) : PORTA_PADRAO;
        if (!Number.isInteger(porta) || porta < 1 || porta > 65535) {
          throw new ErroCozinha(`porta inválida: ${args[i + 1]}`);
        }
        servir(porta);
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${comando}\n`);
        console.log(AJUDA);
        return 1;
    }
  } catch (erro) {
    if (erro instanceof ErroCozinha) {
      console.error(`erro: ${erro.message}`);
      return 1;
    }
    throw erro;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = executar(process.argv.slice(2));
}
