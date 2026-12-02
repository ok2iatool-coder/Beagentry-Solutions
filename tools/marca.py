# Identidad de Beagentry (2026-10-15). Mismo nombre, todo lo demas nuevo.
#
#     python beagentry/tools/marca.py
#
# El isotipo es una "b" minuscula hecha de dos piezas -un fuste y un cuenco- y
# un punto arriba a la derecha: la senal (desde 2026-12-02, del mismo color que la letra). Se lee como la inicial y como
# "algo encendido que avisa", que es lo que hace un agente. Todo sale de la
# geometria de abajo (rejilla de 64): el SVG de la web, el PNG para quien no
# lee SVG, el favicon, el icono de iPhone y la imagen de compartir. Si se toca
# una cota, se regenera todo y nada se desincroniza.
#
# Paleta: blanco y negro (2026-12-02). Antes llevaba la senal naranja #FF5A1F
# sobre papel crema #F6F4EF; se quito al pasar la web a minimalista.
#   tinta  #0A0A0A   papel  #FFFFFF   gris  #8C8C8C   linea  #EAEAEA

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

AQUI = Path(__file__).resolve().parent
DOCS = AQUI.parent / 'docs'
MARCA = DOCS / 'marca'
MARCA.mkdir(exist_ok=True)

TINTA, PAPEL, GRIS, LINEA = '#0A0A0A', '#FFFFFF', '#8C8C8C', '#EAEAEA'

# --- geometria, rejilla de 64 ---------------------------------------------
TESELA = dict(x=0, y=0, lado=64, radio=18)
FUSTE = dict(x=15, y=12, ancho=9, alto=40)           # x 15-24, y 12-52
CUENCO = dict(cx=34.5, cy=37.5, r=14.5, hueco=6.5)    # x 20-49, y 23-52
PUNTO = dict(cx=47.5, cy=15.5, r=5.5)


def svg_isotipo(fondo=TINTA, letra=PAPEL, punto=None, tesela=True):
    punto = punto or letra
    f, c, p = FUSTE, CUENCO, PUNTO
    r = f['ancho'] / 2
    # Fuste y pie en UN trazado que se mete 1 unidad dentro del anillo: si las
    # piezas solo se tocan, el antialiasing deja una costura fina entre ellas.
    ri = c['r'] - 1
    fuste = (f"M{f['x']} {f['y'] + r}a{r} {r} 0 0 1 {f['ancho']} 0V{c['cy']}H{c['cx'] - ri}"
             f"A{ri} {ri} 0 0 0 {c['cx']} {c['cy'] + ri}V{c['cy'] + c['r']}H{f['x'] + r}a{r} {r} 0 0 1 {-r} {-r}Z")
    # El cuenco es un anillo (evenodd). Va en su PROPIO trazado: si comparte
    # trazado con el fuste, evenodd convierte en hueco la zona donde se solapan.
    cuenco = (f"M{c['cx'] - c['r']} {c['cy']}a{c['r']} {c['r']} 0 1 0 {2 * c['r']} 0a{c['r']} {c['r']} 0 1 0 {-2 * c['r']} 0Z"
              f"M{c['cx'] - c['hueco']} {c['cy']}a{c['hueco']} {c['hueco']} 0 1 1 {2 * c['hueco']} 0a{c['hueco']} {c['hueco']} 0 1 1 {-2 * c['hueco']} 0Z")
    t = TESELA
    capa = f'<rect width="{t["lado"]}" height="{t["lado"]}" rx="{t["radio"]}" fill="{fondo}"/>' if tesela else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Beagentry">'
            f'{capa}<path fill="{letra}" d="{fuste}"/><path fill="{letra}" fill-rule="evenodd" d="{cuenco}"/>'
                        f'<circle cx="{p["cx"]}" cy="{p["cy"]}" r="{p["r"]}" fill="{punto}"/></svg>')


def pinta_isotipo(lado, fondo=TINTA, letra=PAPEL, punto=None, tesela=True, ss=8):
    """El mismo dibujo en PIL, supermuestreado para que los bordes salgan limpios."""
    punto = punto or letra
    k = lado * ss / 64
    img = Image.new('RGBA', (lado * ss, lado * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    S = lambda *v: [round(x * k) for x in v]
    if tesela:
        d.rounded_rectangle(S(0, 0, 64, 64), radius=round(TESELA['radio'] * k), fill=fondo)
    f, c, p = FUSTE, CUENCO, PUNTO
    r = f['ancho'] / 2
    d.ellipse(S(f['x'], f['y'], f['x'] + f['ancho'], f['y'] + f['ancho']), fill=letra)
    d.rectangle(S(f['x'], f['y'] + r, f['x'] + f['ancho'], c['cy']), fill=letra)
    d.ellipse(S(c['cx'] - c['r'], c['cy'] - c['r'], c['cx'] + c['r'], c['cy'] + c['r']), fill=letra)
    d.rectangle(S(f['x'] + r, c['cy'], c['cx'], f['y'] + f['alto']), fill=letra)
    d.rectangle(S(f['x'], c['cy'], f['x'] + r, f['y'] + f['alto'] - r), fill=letra)
    d.ellipse(S(f['x'], f['y'] + f['alto'] - f['ancho'], f['x'] + f['ancho'], f['y'] + f['alto']), fill=letra)
    hueco = fondo if tesela else (0, 0, 0, 0)
    d.ellipse(S(c['cx'] - c['hueco'], c['cy'] - c['hueco'], c['cx'] + c['hueco'], c['cy'] + c['hueco']), fill=hueco)
    d.ellipse(S(p['cx'] - p['r'], p['cy'] - p['r'], p['cx'] + p['r'], p['cy'] + p['r']), fill=punto)
    return img.resize((lado, lado), Image.LANCZOS)


def og():
    W, H = 1200, 630
    img = Image.new('RGB', (W, H), PAPEL)
    d = ImageDraw.Draw(img)
    # Como la web: titular en semibold (no negrita), texto ligero y una sola
    # linea fina de 1 px. Sin franja de color.
    titular = ImageFont.truetype('C:/Windows/Fonts/seguisb.ttf', 74)
    texto = ImageFont.truetype('C:/Windows/Fonts/segoeuil.ttf', 32)
    peq = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 22)
    logo = pinta_isotipo(96)
    img.paste(logo, (80, 80), logo)
    d.text((196, 101), 'Beagentry', font=ImageFont.truetype('C:/Windows/Fonts/seguisb.ttf', 44), fill=TINTA)
    d.text((80, 262), 'Webs y automatizaciones', font=titular, fill=TINTA)
    d.text((80, 346), 'para negocios de verdad.', font=titular, fill=GRIS)
    d.text((80, 462), 'Ves tu web hecha antes de pagar nada. Lista en 48 horas.', font=texto, fill=TINTA)
    d.line((80, 540, W - 80, 540), fill=LINEA, width=1)
    d.text((80, 580), 'WEBS · AUTOMATIZACIONES · LABS', font=peq, fill=GRIS, anchor='ls')
    d.text((W - 80, 580), 'beagentry.com', font=peq, fill=TINTA, anchor='rs')
    img.save(DOCS / 'og.png', optimize=True)


def perfil(lado=1080):
    """Foto de perfil para redes. Instagram la recorta en CIRCULO: con la tesela
    redondeada dentro quedaban cuatro esquinas de papel; aqui el fondo es la
    tinta entera y la 'b' va centrada por su caja (fuste x15, punto y10..y52)."""
    img = Image.new('RGB', (lado, lado), TINTA)
    L = round(lado * 0.80)                      # 64 unidades = L px
    marca = pinta_isotipo(L, tesela=False, letra=PAPEL)
    cx, cy = (15 + 53) / 2, (10 + 52) / 2       # centro de la caja de la b + punto
    x0, y0 = round(lado / 2 - cx * L / 64), round(lado / 2 - cy * L / 64)
    img.paste(marca, (x0, y0), marca)
    REDES = AQUI.parent / 'redes'
    REDES.mkdir(exist_ok=True)
    img.save(REDES / 'perfil.png', optimize=True)


if __name__ == '__main__':
    perfil()
    (MARCA / 'isotipo.svg').write_text(svg_isotipo(), encoding='utf-8')
    (MARCA / 'isotipo-papel.svg').write_text(svg_isotipo(fondo=PAPEL, letra=TINTA), encoding='utf-8')
    (MARCA / 'isotipo-solo.svg').write_text(svg_isotipo(tesela=False, letra=TINTA), encoding='utf-8')
    (DOCS / 'favicon.svg').write_text(svg_isotipo(), encoding='utf-8')
    pinta_isotipo(512).save(DOCS / 'logo.png', optimize=True)
    pinta_isotipo(180).save(DOCS / 'apple-touch-icon.png', optimize=True)
    pinta_isotipo(48).save(MARCA / 'favicon-48.png', optimize=True)
    og()
    print('marca: isotipo.svg, logo.png, favicon.svg, apple-touch-icon.png, og.png')
