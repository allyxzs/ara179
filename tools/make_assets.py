#!/usr/bin/env python3
"""Gera assets/logo.svg, assets/print.png e assets/demo.gif do ARA 179
com PIL, refletindo a UI vinho/preto + tábua de madeira + neon laranja."""
import os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(RAIZ, "assets")
os.makedirs(ASSETS, exist_ok=True)

FUNDO = (29, 15, 20)
VIDRO = (52, 26, 34)
BORDA = (140, 80, 60)
LARANJA = (255, 122, 26)
AMBAR = (255, 176, 32)
CREME = (255, 233, 220)
MUTED = (201, 154, 138)
MADEIRA = [(201, 141, 84), (189, 129, 73), (210, 154, 95), (196, 136, 80)]
FICHA = (255, 248, 238)
TINTA = (43, 22, 8)


def fonte(tamanho, negrito=False):
    candidatos = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for c in candidatos:
        if os.path.exists(c):
            return ImageFont.truetype(c, tamanho)
    return ImageFont.load_default()


LOGO = """<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="56" fill="#1d0f14"/>
  <rect x="40" y="64" width="176" height="128" rx="24" fill="#c98d54"/>
  <rect x="40" y="96" width="176" height="10" fill="#bd8149"/>
  <rect x="40" y="128" width="176" height="10" fill="#d29a5f"/>
  <rect x="40" y="160" width="176" height="10" fill="#bd8149"/>
  <circle cx="192" cy="84" r="10" fill="#1d0f14"/>
  <path d="M78 158 L128 96 L178 158 Z" fill="#ff7a1a"/>
  <path d="M128 96 q6 -22 26 -26" fill="none" stroke="#7ac74f" stroke-width="10" stroke-linecap="round"/>
</svg>
"""

# (nome, qtd base 12, qtd 24 porções)
INGREDIENTES = [
    ("cenoura", "270 g", "540 g"),
    ("óleo", "1 xícara", "2 xícaras"),
    ("açúcar", "2 xícaras", "4 xícaras"),
    ("farinha de trigo", "2 ½ xícaras", "5 xícaras"),
    ("ovos", "4 un.", "8 un."),
    ("fermento em pó", "1 col. sopa", "2 col. sopa"),
]


def desenhar(porcoes=24):
    img = Image.new("RGB", (1280, 800), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    for i in range(260):
        d.ellipse([1010 - i, -240 - i // 2, 1460 - i, 220 - i // 2], fill=(255, 122, 26, 1))
    d.text((48, 36), "ARA 179", font=fonte(40, True), fill=LARANJA)
    d.text((252, 36), "· Cozinha Essencial", font=fonte(40, True), fill=CREME)
    d.text((48, 88), "Técnicas, cortes e receitas base — na tábua, sem sair da sua máquina.",
           font=fonte(19), fill=MUTED)
    # tábua
    d.rounded_rectangle([48, 140, 760, 700], 28, fill=MADEIRA[0])
    for i, x in enumerate(range(48, 760, 92)):
        d.rectangle([x, 140, min(x + 46, 760), 700], fill=MADEIRA[i % len(MADEIRA)])
    d.rounded_rectangle([48, 140, 760, 700], 28, outline=(90, 50, 20), width=6)
    d.ellipse([688, 162, 726, 200], fill=FUNDO, outline=(90, 50, 20), width=5)
    # ficha
    d.rounded_rectangle([92, 188, 700, 652], 20, fill=FICHA)
    d.text((126, 216), "Bolo de cenoura com cobertura", font=fonte(30, True), fill=TINTA)
    d.text((126, 258), f"{porcoes} porções · 60 min · fator {porcoes // 12}×",
           font=fonte(18), fill=(138, 90, 51))
    y = 308
    for nome, base, dobrado in INGREDIENTES:
        qtd = dobrado if porcoes == 24 else base
        d.text((126, y), nome, font=fonte(21), fill=TINTA)
        d.text((666, y), qtd, font=fonte(21, True), fill=(194, 78, 10), anchor="ra")
        d.line([126, y + 36, 666, y + 36], fill=(220, 190, 160), width=1)
        y += 54
    # painel escalar
    d.rounded_rectangle([792, 140, 1232, 420], 22, fill=VIDRO, outline=BORDA)
    d.text((824, 166), "Escalar por porções", font=fonte(24, True), fill=CREME)
    for cx, simbolo in [(880, "−"), (1140, "+")]:
        d.ellipse([cx - 30, 230, cx + 30, 290], fill=LARANJA)
        d.text((cx, 238), simbolo, font=fonte(34, True), fill=(255, 244, 232), anchor="ma")
    d.text((1010, 222), str(porcoes), font=fonte(64, True), fill=LARANJA, anchor="ma")
    d.text((1010, 306), "porções", font=fonte(17), fill=MUTED, anchor="ma")
    d.text((824, 352), "Sal e fermento não escalam linear:", font=fonte(16), fill=MUTED)
    d.text((824, 378), "comece com menos, prove e ajuste.", font=fonte(16), fill=MUTED)
    # conversor
    d.rounded_rectangle([792, 448, 1232, 700], 22, fill=VIDRO, outline=BORDA)
    d.text((824, 474), "Conversor de medidas", font=fonte(24, True), fill=CREME)
    d.text((824, 532), "2 ½ xícaras de farinha", font=fonte(24), fill=CREME)
    d.text((824, 574), "= 312 g", font=fonte(40, True), fill=AMBAR)
    d.text((824, 636), "densidade 0,52 g/ml · xícara de 240 ml", font=fonte(16), fill=MUTED)
    d.text((48, 736), "127.0.0.1:1790 · local e privado · sem rede externa",
           font=fonte(16), fill=MUTED)
    return img


def main():
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(LOGO)
    desenhar(24).save(os.path.join(ASSETS, "print.png"))
    quadros = [desenhar(12), desenhar(12), desenhar(24), desenhar(24)]
    # quadros distintos para a animação não colapsar
    quadros[1].putpixel((0, 0), (30, 16, 21))
    quadros[3].putpixel((0, 0), (30, 16, 21))
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=900, loop=0)
    print("assets gerados: logo.svg, print.png, demo.gif")


if __name__ == "__main__":
    main()
