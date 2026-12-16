// servidor.ts — HTTP local do ARA 179, só em 127.0.0.1:1790.

import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import {
  converter,
  DENSIDADES,
  escalarReceita,
  ErroCozinha,
  RECEITAS,
  receitaPorId,
  TECNICAS,
  validarReceita,
} from "./cozinha.ts";
import { executarDemo } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA_PADRAO = 1790;
export const VERSAO = "1.0.0";
const LIMITE_CORPO = 1024 * 1024;

function responderJson(res: ServerResponse, status: number, dados: unknown): void {
  const corpo = JSON.stringify(dados);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(corpo),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
  });
  res.end(corpo);
}

async function lerJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  const pedacos: Buffer[] = [];
  let total = 0;
  for await (const pedaco of req) {
    const buffer = pedaco as Buffer;
    total += buffer.length;
    if (total > LIMITE_CORPO) throw new ErroCozinha("corpo da requisição grande demais");
    pedacos.push(buffer);
  }
  let dados: unknown;
  try {
    dados = JSON.parse(Buffer.concat(pedacos).toString("utf8"));
  } catch {
    throw new ErroCozinha("corpo não é JSON válido");
  }
  if (typeof dados !== "object" || dados === null) {
    throw new ErroCozinha("corpo precisa ser um objeto JSON");
  }
  return dados as Record<string, unknown>;
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const caminho = url.pathname;
    try {
      if (caminho === "/") {
        if (req.method !== "GET") {
          return responderJson(res, 405, { ok: false, erro: "método não permitido" });
        }
        const html = paginaHtml();
        res.writeHead(200, {
          "content-type": "text/html; charset=utf-8",
          "content-length": Buffer.byteLength(html),
          "cache-control": "no-store",
          "content-security-policy":
            "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'",
        });
        return res.end(html);
      }
      if (caminho === "/api/health") {
        if (req.method !== "GET") {
          return responderJson(res, 405, { ok: false, erro: "método não permitido" });
        }
        return responderJson(res, 200, {
          ok: true,
          agente: "ara179",
          porta: PORTA_PADRAO,
          nome: "Cozinha Essencial",
          versao: VERSAO,
        });
      }
      if (caminho === "/api/demo") {
        if (req.method !== "GET") {
          return responderJson(res, 405, { ok: false, erro: "método não permitido" });
        }
        return responderJson(res, 200, {
          ok: true,
          demo: executarDemo(),
          receitas: RECEITAS.map((r) => ({ id: r.id, nome: r.nome, porcoes: r.porcoes })),
          tecnicas: TECNICAS,
          ingredientesConversor: Object.keys(DENSIDADES),
        });
      }
      if (caminho === "/api/escalar") {
        if (req.method !== "POST") {
          return responderJson(res, 405, { ok: false, erro: "use POST /api/escalar" });
        }
        const corpo = await lerJson(req);
        const receita =
          typeof corpo.receita === "string"
            ? receitaPorId(corpo.receita)
            : validarReceita(corpo.receita);
        return responderJson(res, 200, escalarReceita(receita, Number(corpo.porcoes)));
      }
      if (caminho === "/api/converter") {
        if (req.method !== "POST") {
          return responderJson(res, 405, { ok: false, erro: "use POST /api/converter" });
        }
        const corpo = await lerJson(req);
        return responderJson(
          res,
          200,
          converter(
            Number(corpo.quantidade),
            String(corpo.de ?? ""),
            String(corpo.para ?? ""),
            typeof corpo.ingrediente === "string" && corpo.ingrediente
              ? corpo.ingrediente
              : undefined,
          ),
        );
      }
      return responderJson(res, 404, { ok: false, erro: `rota não encontrada: ${caminho}` });
    } catch (erro) {
      if (erro instanceof ErroCozinha) {
        return responderJson(res, 400, { ok: false, erro: erro.message });
      }
      return responderJson(res, 500, { ok: false, erro: "erro interno" });
    }
  });
}

export function servir(porta: number = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 179 · Cozinha Essencial em http://127.0.0.1:${porta}/`);
    console.log("A tábua está posta. Ctrl+C para fechar a cozinha.");
  });
  return servidor;
}
