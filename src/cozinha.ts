// cozinha.ts — núcleo do ARA 179 Cozinha Essencial.
// Receitas base escaláveis por porções, conversor de medidas (volume ↔
// massa por densidade do ingrediente) e técnicas passo a passo.
// Só dados locais, zero dependências.

export class ErroCozinha extends Error {}

export interface Ingrediente {
  nome: string;
  quantidade: number;
  unidade: string; // g | ml | xicara | colher_sopa | colher_cha | unidade | dente | pitada
  observacao?: string;
}

export interface Receita {
  id: string;
  nome: string;
  porcoes: number;
  tempoMin: number;
  ingredientes: Ingrediente[];
  passos: string[];
  tecnica?: string;
}

export const RECEITAS: Receita[] = [
  {
    id: "arroz-soltinho",
    nome: "Arroz soltinho",
    porcoes: 4,
    tempoMin: 25,
    tecnica: "refogar",
    ingredientes: [
      { nome: "arroz branco", quantidade: 2, unidade: "xicara" },
      { nome: "água quente", quantidade: 4, unidade: "xicara" },
      { nome: "óleo", quantidade: 1, unidade: "colher_sopa" },
      { nome: "alho", quantidade: 2, unidade: "dente", observacao: "picado" },
      { nome: "sal", quantidade: 1, unidade: "colher_cha" },
    ],
    passos: [
      "Refogue o alho no óleo por 30 segundos, sem dourar demais.",
      "Junte o arroz lavado e escorrido; frite 1 minuto mexendo, até os grãos ficarem brilhantes.",
      "Adicione a água quente e o sal; mexa uma única vez.",
      "Ferva, abaixe o fogo ao mínimo, tampe e cozinhe 12 minutos sem abrir.",
      "Desligue e deixe descansar tampado por 10 minutos; solte com um garfo.",
    ],
  },
  {
    id: "feijao-carioca",
    nome: "Feijão carioca de panela de pressão",
    porcoes: 6,
    tempoMin: 45,
    tecnica: "refogar",
    ingredientes: [
      { nome: "feijão carioca", quantidade: 500, unidade: "g", observacao: "de molho por 8h" },
      { nome: "água", quantidade: 1500, unidade: "ml" },
      { nome: "cebola", quantidade: 1, unidade: "unidade", observacao: "picada" },
      { nome: "alho", quantidade: 3, unidade: "dente", observacao: "picado" },
      { nome: "óleo", quantidade: 2, unidade: "colher_sopa" },
      { nome: "folha de louro", quantidade: 2, unidade: "unidade" },
      { nome: "sal", quantidade: 1, unidade: "colher_sopa", observacao: "só no final" },
    ],
    passos: [
      "Escorra o molho, cubra o feijão com a água e o louro na pressão.",
      "Após pegar pressão, conte 25 minutos em fogo baixo; desligue e espere a pressão sair sozinha.",
      "Refogue cebola e alho no óleo até dourar; junte uma concha do feijão e amasse para engrossar.",
      "Volte tudo à panela, ajuste o sal e ferva 5 minutos sem tampa.",
    ],
  },
  {
    id: "omelete",
    nome: "Omelete macia",
    porcoes: 1,
    tempoMin: 8,
    tecnica: "selar",
    ingredientes: [
      { nome: "ovos", quantidade: 3, unidade: "unidade" },
      { nome: "leite", quantidade: 2, unidade: "colher_sopa" },
      { nome: "manteiga", quantidade: 1, unidade: "colher_cha" },
      { nome: "sal", quantidade: 1, unidade: "pitada" },
      { nome: "cheiro-verde", quantidade: 1, unidade: "colher_sopa", observacao: "picado" },
    ],
    passos: [
      "Bata os ovos com leite e sal só até misturar (espuma demais resseca).",
      "Aqueça a frigideira antiaderente em fogo médio-baixo e derreta a manteiga sem queimar.",
      "Despeje os ovos e, com espátula, puxe as bordas para o centro formando dobras macias.",
      "Quando ainda estiver levemente úmida por cima, dobre ao meio e sirva — o calor residual termina o ponto.",
    ],
  },
  {
    id: "molho-de-tomate",
    nome: "Molho de tomate caseiro",
    porcoes: 4,
    tempoMin: 40,
    tecnica: "refogar",
    ingredientes: [
      { nome: "tomate maduro", quantidade: 1000, unidade: "g", observacao: "picado, com pele" },
      { nome: "cebola", quantidade: 1, unidade: "unidade", observacao: "picada" },
      { nome: "alho", quantidade: 2, unidade: "dente", observacao: "laminado" },
      { nome: "azeite", quantidade: 3, unidade: "colher_sopa" },
      { nome: "açúcar", quantidade: 1, unidade: "colher_cha", observacao: "para equilibrar a acidez" },
      { nome: "sal", quantidade: 1, unidade: "colher_cha" },
      { nome: "manjericão", quantidade: 10, unidade: "unidade", observacao: "folhas, no final" },
    ],
    passos: [
      "Refogue cebola e alho no azeite até murchar, sem dourar.",
      "Junte o tomate, o açúcar e o sal; cozinhe em fogo baixo 30 minutos, mexendo de vez em quando.",
      "Bata no liquidificador ou amasse com garfo, conforme a textura desejada.",
      "Volte ao fogo 5 minutos, desligue e junte o manjericão rasgado.",
    ],
  },
  {
    id: "bolo-de-cenoura",
    nome: "Bolo de cenoura com cobertura",
    porcoes: 12,
    tempoMin: 60,
    tecnica: "ponto-da-massa",
    ingredientes: [
      { nome: "cenoura", quantidade: 270, unidade: "g", observacao: "descascada e picada" },
      { nome: "óleo", quantidade: 1, unidade: "xicara" },
      { nome: "açúcar", quantidade: 2, unidade: "xicara" },
      { nome: "farinha de trigo", quantidade: 2.5, unidade: "xicara" },
      { nome: "ovos", quantidade: 4, unidade: "unidade" },
      { nome: "fermento em pó", quantidade: 1, unidade: "colher_sopa" },
    ],
    passos: [
      "Bata cenoura, óleo, ovos e açúcar no liquidificador até virar um creme liso.",
      "Misture à farinha com fouet, sem bater demais; por último, o fermento.",
      "Asse em forma untada a 180 °C por cerca de 40 minutos (teste do palito limpo).",
      "Espere 10 minutos antes de desenformar.",
    ],
  },
];

export function receitaPorId(id: string): Receita {
  const r = RECEITAS.find((x) => x.id === id);
  if (!r) {
    throw new ErroCozinha(
      `receita desconhecida "${id}" (válidas: ${RECEITAS.map((x) => x.id).join(", ")})`,
    );
  }
  return r;
}

// Arredondamento de cozinha: frações amigáveis para medidas caseiras,
// inteiro/decimal limpo para gramas e ml.
export function arredondarCozinha(valor: number, unidade: string): number {
  if (unidade === "g" || unidade === "ml") {
    if (valor >= 100) return Math.round(valor / 5) * 5;
    return Math.round(valor);
  }
  if (unidade === "unidade" || unidade === "dente") {
    return Math.max(0.5, Math.round(valor * 2) / 2);
  }
  // xícara/colheres/pitada: quartos
  return Math.max(0.25, Math.round(valor * 4) / 4);
}

export interface IngredienteEscalado extends Ingrediente {
  original: number;
  exato: number;
}

export interface ReceitaEscalada {
  id: string;
  nome: string;
  porcoesBase: number;
  porcoes: number;
  fator: number;
  tempoMin: number;
  ingredientes: IngredienteEscalado[];
  passos: string[];
  aviso: string;
}

export function validarReceita(bruta: unknown): Receita {
  if (typeof bruta !== "object" || bruta === null) {
    throw new ErroCozinha("receita precisa ser um objeto JSON");
  }
  const r = bruta as Record<string, unknown>;
  const nome = typeof r.nome === "string" && r.nome ? r.nome : "Receita sem nome";
  const porcoes = Number(r.porcoes);
  if (!Number.isFinite(porcoes) || porcoes <= 0) {
    throw new ErroCozinha('informe "porcoes" maior que zero');
  }
  if (!Array.isArray(r.ingredientes) || r.ingredientes.length === 0) {
    throw new ErroCozinha('informe ao menos um item em "ingredientes"');
  }
  const ingredientes: Ingrediente[] = r.ingredientes.map((item, i) => {
    const ing = item as Record<string, unknown>;
    const qtd = Number(ing?.quantidade);
    if (typeof ing?.nome !== "string" || !ing.nome || !Number.isFinite(qtd) || qtd <= 0) {
      throw new ErroCozinha(`ingrediente ${i + 1} inválido: precisa de nome e quantidade > 0`);
    }
    return {
      nome: ing.nome,
      quantidade: qtd,
      unidade: typeof ing.unidade === "string" && ing.unidade ? ing.unidade : "unidade",
      observacao: typeof ing.observacao === "string" ? ing.observacao : undefined,
    };
  });
  const passos = Array.isArray(r.passos)
    ? r.passos.filter((p): p is string => typeof p === "string")
    : [];
  return {
    id: typeof r.id === "string" && r.id ? r.id : "personalizada",
    nome,
    porcoes,
    tempoMin: Number.isFinite(Number(r.tempoMin)) ? Number(r.tempoMin) : 0,
    ingredientes,
    passos,
    tecnica: typeof r.tecnica === "string" ? r.tecnica : undefined,
  };
}

export function escalarReceita(receita: Receita, porcoesAlvo: number): ReceitaEscalada {
  if (!Number.isFinite(porcoesAlvo) || porcoesAlvo <= 0 || porcoesAlvo > 500) {
    throw new ErroCozinha("porções alvo precisa estar entre 1 e 500");
  }
  const fator = porcoesAlvo / receita.porcoes;
  return {
    id: receita.id,
    nome: receita.nome,
    porcoesBase: receita.porcoes,
    porcoes: porcoesAlvo,
    fator: Math.round(fator * 1000) / 1000,
    tempoMin: receita.tempoMin,
    ingredientes: receita.ingredientes.map((ing) => {
      const exato = ing.quantidade * fator;
      return {
        ...ing,
        original: ing.quantidade,
        exato: Math.round(exato * 100) / 100,
        quantidade: arredondarCozinha(exato, ing.unidade),
      };
    }),
    passos: receita.passos,
    aviso:
      "Sal, pimenta, fermento e temperos fortes não escalam linearmente: " +
      "comece com menos, prove e ajuste. Tempo de forno/panela muda com o tamanho da forma e da porção.",
  };
}

// ---- Conversor de medidas ----

// ml por unidade de volume
export const VOLUME_ML: Record<string, number> = {
  ml: 1,
  colher_cha: 5,
  colher_sopa: 15,
  xicara: 240,
  copo: 200,
  litro: 1000,
};

// densidade aproximada em g/ml (valores de referência de cozinha)
export const DENSIDADES: Record<string, number> = {
  "farinha de trigo": 0.52,
  "açúcar": 0.85,
  "arroz branco": 0.85,
  "feijão carioca": 0.8,
  "leite": 1.03,
  "água": 1.0,
  "óleo": 0.92,
  "azeite": 0.91,
  "manteiga": 0.96,
  "cacau em pó": 0.5,
  "aveia": 0.4,
  "mel": 1.42,
};

export interface Conversao {
  quantidade: number;
  de: string;
  para: string;
  ingrediente?: string;
  resultado: number;
  explicacao: string;
}

function normalizar(s: string): string {
  return s.trim().toLowerCase();
}

export function converter(
  quantidade: number,
  de: string,
  para: string,
  ingrediente?: string,
): Conversao {
  if (!Number.isFinite(quantidade) || quantidade <= 0) {
    throw new ErroCozinha("quantidade precisa ser maior que zero");
  }
  de = normalizar(de);
  para = normalizar(para);
  const deVolume = de in VOLUME_ML;
  const paraVolume = para in VOLUME_ML;
  const deMassa = de === "g" || de === "kg";
  const paraMassa = para === "g" || para === "kg";
  if (!deVolume && !deMassa) {
    throw new ErroCozinha(
      `unidade de origem desconhecida "${de}" (válidas: ${[...Object.keys(VOLUME_ML), "g", "kg"].join(", ")})`,
    );
  }
  if (!paraVolume && !paraMassa) {
    throw new ErroCozinha(
      `unidade de destino desconhecida "${para}" (válidas: ${[...Object.keys(VOLUME_ML), "g", "kg"].join(", ")})`,
    );
  }
  let resultado: number;
  let explicacao: string;
  if (deVolume && paraVolume) {
    resultado = (quantidade * VOLUME_ML[de]) / VOLUME_ML[para];
    explicacao = `1 ${de} = ${VOLUME_ML[de]} ml; 1 ${para} = ${VOLUME_ML[para]} ml.`;
  } else if (deMassa && paraMassa) {
    const gramas = de === "kg" ? quantidade * 1000 : quantidade;
    resultado = para === "kg" ? gramas / 1000 : gramas;
    explicacao = "1 kg = 1000 g.";
  } else {
    const nome = ingrediente ? normalizar(ingrediente) : "";
    const densidade = DENSIDADES[nome];
    if (!densidade) {
      throw new ErroCozinha(
        `para converter volume ↔ massa informe um ingrediente conhecido (${Object.keys(DENSIDADES).join(", ")})`,
      );
    }
    if (deVolume && paraMassa) {
      const gramas = quantidade * VOLUME_ML[de] * densidade;
      resultado = para === "kg" ? gramas / 1000 : gramas;
    } else {
      const gramas = de === "kg" ? quantidade * 1000 : quantidade;
      resultado = gramas / densidade / VOLUME_ML[para];
    }
    explicacao = `${nome}: densidade aproximada de ${densidade} g/ml (xícara de 240 ml). Pese quando a precisão importar.`;
  }
  return {
    quantidade,
    de,
    para,
    ingrediente: ingrediente ? normalizar(ingrediente) : undefined,
    resultado: Math.round(resultado * 100) / 100,
    explicacao,
  };
}

// ---- Técnicas passo a passo ----

export interface Tecnica {
  id: string;
  nome: string;
  resumo: string;
  passos: string[];
  erroComum: string;
}

export const TECNICAS: Tecnica[] = [
  {
    id: "cortes-basicos",
    nome: "Cortes básicos de faca",
    resumo: "Julienne, brunoise, chiffonade e a pegada segura — a base de tudo.",
    passos: [
      "Pegada: pinçe a lâmina com polegar e indicador; os outros dedos abraçam o cabo.",
      "Mão-guia em garra: pontas dos dedos dobradas para dentro, nós dos dedos guiando a lâmina.",
      "Julienne: fatie em lâminas de 3 mm e depois em palitos de 3 mm.",
      "Brunoise: junte os palitos da julienne e corte cubinhos de 3 mm.",
      "Chiffonade: enrole folhas (couve, manjericão) como um charuto e fatie fino.",
      "Faca afiada é mais segura que faca cega: ela não escorrega no alimento.",
    ],
    erroComum: "Dedos esticados na mão-guia e tábua escorregando — ponha um pano úmido sob a tábua.",
  },
  {
    id: "refogar",
    nome: "Refogar sem queimar",
    resumo: "A base de sabor de quase tudo: cebola, alho e gordura na ordem certa.",
    passos: [
      "Aqueça a panela, depois a gordura; só então entre com a cebola.",
      "Cebola primeiro (demora mais), com uma pitada de sal para soltar água.",
      "Alho por último, 30 segundos: alho queimado amarga o prato inteiro.",
      "Mexa de vez em quando; refogar é dourar devagar, não fritar correndo.",
    ],
    erroComum: "Jogar cebola e alho juntos em óleo fumegante — o alho queima antes de a cebola murchar.",
  },
  {
    id: "selar",
    nome: "Selar carne e frango",
    resumo: "Crosta dourada e suculência: superfície seca, panela quente, paciência.",
    passos: [
      "Seque a superfície da carne com papel-toalha e tempere na hora.",
      "Panela bem quente com um fio de óleo; deite a peça e não mexa por 2–3 minutos.",
      "Vire uma única vez; a peça solta sozinha quando a crosta está pronta.",
      "Descanse 5 minutos fora do fogo antes de fatiar, para o suco redistribuir.",
    ],
    erroComum: "Panela lotada e carne molhada: a temperatura cai e a carne cozinha no próprio vapor, sem dourar.",
  },
  {
    id: "ponto-da-massa",
    nome: "Ponto da massa de bolo",
    resumo: "Nem bater demais, nem de menos: o que cada etapa faz no bolo.",
    passos: [
      "Ingredientes em temperatura ambiente incorporam melhor.",
      "Bata ovos, açúcar e gordura até clarear: é aí que entra o ar.",
      "Farinha entra por último, misturando só até sumir — bater demais desenvolve glúten e sola o bolo.",
      "Fermento é o último a entrar; forno já pré-aquecido a 180 °C.",
      "Não abra o forno nos primeiros 25 minutos.",
    ],
    erroComum: "Abrir o forno cedo para espiar: o bolo murcha no meio.",
  },
  {
    id: "cozinhar-ovos",
    nome: "Ovos no ponto (cozido, pochê, mexido)",
    resumo: "Tempos e temperaturas para cada ponto, sem borracha nem enxofre.",
    passos: [
      "Cozido mole: 6 minutos em água já fervendo; gema cremosa: 7–8; duro: 10.",
      "Resfrie em água fria para parar o cozimento e facilitar descascar.",
      "Pochê: água com vinagre em fervura leve (sem borbulhar forte), redemoinho e 3 minutos.",
      "Mexido cremoso: fogo baixo, mexendo sempre, e desligue ainda úmido.",
    ],
    erroComum: "Ferver ovo por 15 minutos: clara borrachuda e gema esverdeada de enxofre.",
  },
];

export function tecnicaPorId(id: string): Tecnica {
  const t = TECNICAS.find((x) => x.id === id);
  if (!t) {
    throw new ErroCozinha(
      `técnica desconhecida "${id}" (válidas: ${TECNICAS.map((x) => x.id).join(", ")})`,
    );
  }
  return t;
}

export const ROTULO_UNIDADE: Record<string, string> = {
  g: "g",
  kg: "kg",
  ml: "ml",
  xicara: "xícara(s)",
  copo: "copo(s)",
  litro: "litro(s)",
  colher_sopa: "colher(es) de sopa",
  colher_cha: "colher(es) de chá",
  unidade: "unidade(s)",
  dente: "dente(s)",
  pitada: "pitada(s)",
};

export function formatarQuantidade(q: number): string {
  const fracoes: Record<string, string> = {
    "0.25": "¼", "0.5": "½", "0.75": "¾",
  };
  const inteiro = Math.floor(q);
  const resto = Math.round((q - inteiro) * 100) / 100;
  if (fracoes[String(resto)]) {
    return (inteiro > 0 ? `${inteiro} ` : "") + fracoes[String(resto)];
  }
  return String(q).replace(".", ",");
}
