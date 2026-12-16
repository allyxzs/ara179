import assert from "node:assert/strict";
import test from "node:test";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor: Server = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  try {
    await fn(`http://127.0.0.1:${porta}`);
  } finally {
    await new Promise<void>((resolve) => servidor.close(() => resolve()));
  }
}

test("health responde ok/agente/porta", async () => {
  await comServidor(async (base) => {
    const r = await fetch(`${base}/api/health`);
    assert.equal(r.status, 200);
    const corpo = (await r.json()) as Record<string, unknown>;
    assert.equal(corpo.ok, true);
    assert.equal(corpo.agente, "ara179");
    assert.equal(corpo.porta, 1790);
  });
});

test("página traz a tábua e a ressalva alimentar", async () => {
  await comServidor(async (base) => {
    const r = await fetch(`${base}/`);
    const html = await r.text();
    assert.equal(r.status, 200);
    assert.match(html, /tabua/);
    assert.match(html, /Segurança alimentar/);
  });
});

test("demo API e POST escalar/converter", async () => {
  await comServidor(async (base) => {
    const demo = await (await fetch(`${base}/api/demo`)).json() as any;
    assert.equal(demo.ok, true);
    assert.equal(demo.receitas.length, 5);

    const esc = await fetch(`${base}/api/escalar`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ receita: "arroz-soltinho", porcoes: 8 }),
    });
    assert.equal(esc.status, 200);
    const escalada = (await esc.json()) as any;
    assert.equal(escalada.fator, 2);

    const conv = await fetch(`${base}/api/converter`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ quantidade: 1, de: "xicara", para: "ml" }),
    });
    assert.equal(((await conv.json()) as any).resultado, 240);

    const ruim = await fetch(`${base}/api/escalar`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ receita: "nada", porcoes: 2 }),
    });
    assert.equal(ruim.status, 400);
    assert.equal((await fetch(`${base}/nada`)).status, 404);
    assert.equal((await fetch(`${base}/api/converter`)).status, 405);
  });
});

test("demo e gráfico determinísticos", () => {
  assert.equal(relatorioDemo(executarDemo()), relatorioDemo(executarDemo()));
  assert.match(relatorioDemo(executarDemo()), /Bolo de cenoura/);
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(gerarGrafico(), /<svg/);
});
