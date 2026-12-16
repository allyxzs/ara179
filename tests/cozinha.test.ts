import assert from "node:assert/strict";
import test from "node:test";
import {
  arredondarCozinha,
  converter,
  escalarReceita,
  formatarQuantidade,
  RECEITAS,
  receitaPorId,
  TECNICAS,
  tecnicaPorId,
  validarReceita,
} from "../src/cozinha.ts";

test("escalar dobra o bolo de cenoura", () => {
  const e = escalarReceita(receitaPorId("bolo-de-cenoura"), 24);
  assert.equal(e.fator, 2);
  const farinha = e.ingredientes.find((i) => i.nome === "farinha de trigo");
  assert.equal(farinha?.quantidade, 5);
  const ovos = e.ingredientes.find((i) => i.nome === "ovos");
  assert.equal(ovos?.quantidade, 8);
});

test("escalar reduz e arredonda em quartos", () => {
  const e = escalarReceita(receitaPorId("arroz-soltinho"), 2);
  assert.equal(e.fator, 0.5);
  assert.equal(e.ingredientes[0].quantidade, 1); // 2 xícaras -> 1
  assert.equal(arredondarCozinha(0.3, "xicara"), 0.25);
  assert.equal(arredondarCozinha(312, "g"), 310);
  assert.equal(arredondarCozinha(1.4, "unidade"), 1.5);
});

test("escalar rejeita porções inválidas", () => {
  assert.throws(() => escalarReceita(receitaPorId("omelete"), 0));
  assert.throws(() => escalarReceita(receitaPorId("omelete"), 501));
  assert.throws(() => receitaPorId("pizza"));
});

test("validarReceita aceita JSON do usuário e rejeita quebrado", () => {
  const r = validarReceita({
    nome: "Vitamina", porcoes: 2,
    ingredientes: [{ nome: "banana", quantidade: 2, unidade: "unidade" }],
    passos: ["Bata tudo."],
  });
  assert.equal(r.nome, "Vitamina");
  assert.throws(() => validarReceita(null));
  assert.throws(() => validarReceita({ porcoes: 0, ingredientes: [] }));
  assert.throws(() => validarReceita({ porcoes: 2, ingredientes: [{ nome: "x", quantidade: 0 }] }));
});

test("conversor volume para volume", () => {
  assert.equal(converter(1, "xicara", "colher_sopa").resultado, 16);
  assert.equal(converter(1, "litro", "ml").resultado, 1000);
  assert.equal(converter(3, "colher_cha", "colher_sopa").resultado, 1);
});

test("conversor massa e volume com densidade", () => {
  // 2,5 xícaras de farinha: 2,5*240*0,52 = 312 g
  assert.equal(converter(2.5, "xicara", "g", "farinha de trigo").resultado, 312);
  assert.equal(converter(1, "kg", "g").resultado, 1000);
  const volta = converter(312, "g", "xicara", "farinha de trigo");
  assert.equal(volta.resultado, 2.5);
});

test("conversor rejeita sem ingrediente e unidade desconhecida", () => {
  assert.throws(() => converter(1, "xicara", "g"));
  assert.throws(() => converter(1, "xicara", "g", "pedra"));
  assert.throws(() => converter(1, "balde", "ml"));
  assert.throws(() => converter(0, "ml", "litro"));
});

test("catálogo de receitas e técnicas coerente", () => {
  assert.equal(RECEITAS.length, 5);
  assert.equal(TECNICAS.length, 5);
  for (const r of RECEITAS) {
    assert.ok(r.ingredientes.length >= 3 && r.passos.length >= 3, r.id);
    if (r.tecnica) assert.ok(tecnicaPorId(r.tecnica));
  }
  assert.throws(() => tecnicaPorId("flambar"));
});

test("formatarQuantidade usa frações", () => {
  assert.equal(formatarQuantidade(0.5), "½");
  assert.equal(formatarQuantidade(2.25), "2 ¼");
  assert.equal(formatarQuantidade(312), "312");
});
