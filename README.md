# ARA 179 · Cozinha Essencial

![Demonstração do ARA 179](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 179" width="120">

**Técnicas, cortes e receitas base — na tábua, sem sair da sua máquina.**

O ARA 179 é um agente local e privado da família ARA (Fundamentos &
Aprendizado) para quem está construindo repertório na cozinha: receitas
base que escalam por porções com arredondamento de cozinha, um conversor
de medidas que entende densidade (xícara de farinha ≠ xícara de açúcar) e
técnicas passo a passo com o erro comum de cada uma.

> 🧼 **Segurança alimentar básica:** lave mãos e utensílios, separe
> alimentos crus dos cozidos, cozinhe carnes e ovos até o ponto seguro,
> não deixe comida pronta mais de 2 horas fora da geladeira e respeite a
> validade dos ingredientes. Em caso de alergia ou restrição médica, siga a
> orientação do seu profissional de saúde.

![Tela do ARA 179: receita na tábua de madeira](assets/print.png)

## O que ele faz

- **5 receitas base** (arroz soltinho, feijão carioca, omelete macia, molho
  de tomate e bolo de cenoura) escaláveis para qualquer número de porções,
  com frações amigáveis (¼, ½, ¾) e aviso honesto sobre sal/fermento.
- **Sua receita em JSON** também escala: veja `exemplo/receita-exemplo.json`.
- **Conversor de medidas** entre ml, xícara (240 ml), copo, colher de sopa
  (15 ml), colher de chá (5 ml), litro, g e kg — e volume ↔ massa usando a
  densidade de 12 ingredientes (farinha 0,52 g/ml, açúcar 0,85, mel 1,42…).
- **5 técnicas passo a passo**: cortes básicos de faca (julienne, brunoise,
  chiffonade), refogar, selar, ponto da massa de bolo e ovos no ponto —
  cada uma com o erro comum que estraga o resultado.
- **Interface web** vinho/preto com neon laranja: a receita mora numa tábua
  de madeira, com botões de porções, conversor e técnicas expansíveis.

## Exemplo conferido (demo)

```console
$ ./bin/ara179 demo
ARA 179 — Cozinha Essencial · demo (referência 2026-12-16)

Bolo de cenoura com cobertura: de 12 para 24 porções (fator 2×)
  540 g de cenoura (descascada e picada)
  2 xícara(s) de óleo
  4 xícara(s) de açúcar
  5 xícara(s) de farinha de trigo
  8 unidade(s) de ovos
  2 colher(es) de sopa de fermento em pó
...
Conversor de medidas:
  2 ½ xícara(s) de farinha de trigo = 312 g
  1 xícara(s) = 16 colher(es) de sopa
  200 g de açúcar = 0,98 xícara(s)
```

A demo é determinística e offline, com data de referência fixa
(2026-12-16).

## Como rodar

Requer Node 22+ (TypeScript com type stripping nativo, zero dependências).

```console
./bin/ara179 demo                                  # demonstração offline
./bin/ara179 receitas                              # receitas base
./bin/ara179 escalar bolo-de-cenoura 24            # escala por porções
./bin/ara179 escalar exemplo/receita-exemplo.json 8
./bin/ara179 converter 2.5 xicara g farinha de trigo
./bin/ara179 tecnicas                              # técnicas disponíveis
./bin/ara179 tecnica cortes-basicos
./bin/ara179 serve                                 # http://127.0.0.1:1790
./bin/ara179 grafico                               # regenera assets/grafico.svg
make check                                         # testes + diff do gráfico
```

## API local

Servidor só em `127.0.0.1:1790`, sem rede externa:

| Rota | Método | Descrição |
| --- | --- | --- |
| `/` | GET | tábua com a receita, conversor e técnicas |
| `/api/health` | GET | `{"ok":true,"agente":"ara179","porta":1790,...}` |
| `/api/demo` | GET | demo, receitas, técnicas e ingredientes do conversor |
| `/api/escalar` | POST | `{"receita":"bolo-de-cenoura","porcoes":24}` ou receita em JSON |
| `/api/converter` | POST | `{"quantidade":2.5,"de":"xicara","para":"g","ingrediente":"farinha de trigo"}` |

## Gráfico

![Ingredientes do bolo escalado](assets/grafico.svg)

Gerado pelo próprio código (`./bin/ara179 grafico`), determinístico byte a
byte — o `make check` e o CI fazem diff.

## Testes

```console
make test    # node --test tests/*.test.ts (13 testes)
make check   # testes + gráfico + demo + exemplo + conversor
```

Os testes cobrem escala e arredondamento, validação de receita do usuário,
conversor (volume, massa e densidade), catálogo de técnicas, demo/grafico
determinísticos e o servidor (health, página, POSTs, 404/405).

## Privacidade

Tudo roda na sua máquina: servidor apenas em `127.0.0.1`, sem CDN, sem
telemetria, sem chamadas de rede. Suas receitas nunca saem do seu
computador.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
