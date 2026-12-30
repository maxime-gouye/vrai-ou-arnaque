"""Génère l'icône, l'aperçu de partage et la photo de Mini App (640x360)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RACINE = Path(__file__).resolve().parent.parent
POLICE = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FOND, TEXTE, DOUX, ACCENT, VRAI, FAUX = "#0c0f16", "#eef1f8", "#a9b3c9", "#ffc94a", "#4ade9a", "#ff7a7a"

def affiche(l, h, dest):
    im = Image.new("RGB", (l, h), FOND)
    d = ImageDraw.Draw(im)
    k = l / 1200
    def t(y, s, taille, couleur):
        d.text((l / 2, y * h / 630), s, font=ImageFont.truetype(POLICE, int(taille * k)), fill=couleur, anchor="mm")
    t(80, "LE FUTUR PRATIQUE", 34, DOUX)
    t(200, "Vrai ou", 128, TEXTE)
    t(335, "arnaque ?", 128, ACCENT)
    for x, mot, c in ((340, "Vrai", VRAI), (860, "Arnaque", FAUX)):
        d.rounded_rectangle([(x - 210) * k, 440 * h / 630, (x + 210) * k, 545 * h / 630], radius=26 * k, outline=c, width=max(2, int(5 * k)))
        d.text((x * k, 492 * h / 630), mot, font=ImageFont.truetype(POLICE, int(52 * k)), fill=c, anchor="mm")
    t(590, "5 situations par jour", 30, DOUX)
    im.save(dest, optimize=True)

def icone(dest):
    im = Image.new("RGB", (512, 512), FOND)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([56, 80, 456, 390], radius=70, fill=ACCENT)
    d.polygon([(130, 370), (130, 460), (240, 385)], fill=ACCENT)
    d.text((256, 235), "?", font=ImageFont.truetype(POLICE, 250), fill=FOND, anchor="mm")
    im.save(dest, optimize=True)

affiche(1200, 630, RACINE / "docs/apercu.png")
affiche(640, 360, RACINE / "tools/miniapp-640x360.png")
icone(RACINE / "docs/icone.png")
