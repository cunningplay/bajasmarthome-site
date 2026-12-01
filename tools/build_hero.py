"""Builds assets/casa-tossa.svg: the hero animation, a looping evening in a Tossá "Mediterráneo" house, from the 3D house
layers that Casa TJ's casa3d_gen.py draws (ha/www/casa/casa3d_*.svg). Those layers hold no text, people or live data.

    python3 tools/build_hero.py "../Casa TJ/ha/www/casa"

Each layer is embedded as a data-URI <image> (their internal ids would clash if inlined) and faded by CSS keyframes on
one LOOP-second timeline. The page's captions (index.html, .hero-cap) use the same LOOP and CUES; keep them in sync.
"""
import base64
import sys
from pathlib import Path

LOOP = 28.0
FADE = 0.6   # seconds for a light or an appliance to come up / go down

# Day (0-10 s): the appliances at work, each layer carrying its own motion (spin, bubbles, flame, rings, Robotina's route).
DAY = [("washer", 0.8, 8.0), ("dishwasher", 1.6, 8.6), ("dryer", 3.6, 9.4), ("heater", 2.4, 9.6), ("musica", 5.0, 9.8)]
ROBOT = (0.4, 9.2)       # Robotina out cleaning; on her dock the rest of the time
# Evening (10-27 s): dusk, the lights room by room, movie time, then "Buenas noches".
NIGHT = (10.0, 25.4)
LIGHTS = [
    ("porche_delantero", 11.0, 24.8), ("recibidor", 11.5, 22.8), ("sala", 12.0, 23.2), ("comedor", 12.5, 22.4),
    ("cocina", 13.0, 22.6), ("gabinete", 13.0, 22.6), ("cubo", 13.6, 23.0), ("pasillo_arriba", 14.1, 23.4),
    ("recamara_principal", 14.6, 24.0), ("recamara_vale", 15.1, 23.6), ("recamara_bri", 15.6, 23.8),
    ("bano_principal", 16.0, 17.2), ("porche_trasero", 16.4, 24.4), ("pasillo_lateral", 16.4, 24.4),
]
TV = (18.0, 22.0)        # movie time: the TV glows, the living room dims
SALA_DIM = 0.45
STAIRS_LIT = (13.6, 23.0)
# Captions in index.html (.hero-cap): c1 0-5, c2 5-10, c3 10-17.5, c4 17.5-22, c5 22-28.


def kf(name, pts):
    """@keyframes from [(seconds, opacity)], wrapped to the loop."""
    rows = []
    for t, o in pts:
        rows.append(f"{max(0, min(100, t / LOOP * 100)):.2f}% {{ opacity: {o} }}")
    return f"@keyframes {name} {{ {' '.join(rows)} }}"


def window(on, off, peak=1.0):
    return [(0, 0), (on, 0), (on + FADE, peak), (off, peak), (off + FADE, 0), (LOOP, 0)]


def main(src):
    src = Path(src)
    layers, css = [], []

    def add(name, file, pts, base_opacity=0):
        data = base64.b64encode((src / file).read_bytes()).decode()
        layers.append(f'<image class="{name}" href="data:image/svg+xml;base64,{data}" x="-439" y="-150" width="1175" height="831"/>')
        if pts:
            css.append(kf("k-" + name, pts))
            css.append(f".go .{name} {{ animation: k-{name} {LOOP}s linear infinite; }}")
        css.append(f".{name} {{ opacity: {base_opacity}; }}")

    n_on, n_off = NIGHT
    night = [(0, 0), (n_on, 0), (n_on + 1.5, 1), (n_off, 1), (n_off + 1.5, 0), (LOOP, 0)]
    add("base", "casa3d_base.svg", None, 1)
    add("noche", "casa3d_noche.svg", night)
    for room, on, off in LIGHTS:
        if room == "sala":
            t0, t1 = TV
            pts = [(0, 0), (on, 0), (on + FADE, 1), (t0, 1), (t0 + 1, SALA_DIM), (t1, SALA_DIM), (t1 + .5, 1), (off, 1), (off + FADE, 0), (LOOP, 0)]
        else:
            pts = window(on, off)
        add(room, f"casa3d_{room}.svg", pts)
    add("escalera", "casa3d_escalera.svg", None, 1)
    add("escalera_noche", "casa3d_escalera_noche.svg", night)
    add("escalera_luz", "casa3d_escalera_luz_noche.svg", window(*STAIRS_LIT))
    add("muros", "casa3d_muros.svg", None, 1)
    add("muros_noche", "casa3d_muros_noche.svg", night)
    for name, on, off in DAY:
        add(name, f"casa3d_{name}.svg", window(on, off))
    r0, r1 = ROBOT
    add("robotina_limpia", "casa3d_robotina_limpia.svg", window(r0, r1))
    add("robotina", "casa3d_robotina.svg", [(0, 1), (r0, 1), (r0 + .3, 0), (r1, 0), (r1 + FADE, 1), (LOOP, 1)], 1)
    add("tele", "casa3d_tele.svg", window(*TV))

    # Reduced motion: one still frame, evening with the lights on.
    still = ["noche", "escalera_noche", "muros_noche", "escalera_luz", "tele"] + [r for r, *_ in LIGHTS if r != "bano_principal"]
    css.append("@media (prefers-reduced-motion: reduce) { .go image { animation: none !important; } "
               + " ".join(f".{s} {{ opacity: 1 !important; }}" for s in still) + " }")

    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-439 -105 1175 776" role="img" '
           'aria-label="Casa modelo Mediterráneo: de día los aparatos trabajan, al anochecer las luces se encienden cuarto por cuarto">\n'
           f'<style>{" ".join(css)}</style>\n<g class="go">\n' + "\n".join(layers) + "\n</g>\n</svg>\n")
    out = Path(__file__).resolve().parent.parent / "assets" / "casa-tossa.svg"
    out.parent.mkdir(exist_ok=True)
    out.write_text(svg)
    print(f"{out} {len(svg) // 1024} KB")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "../Casa TJ/ha/www/casa")
