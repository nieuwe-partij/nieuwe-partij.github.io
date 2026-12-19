#!/usr/bin/env python3
"""Bouwt data/gemeenten-kieskringen.js opnieuw op.

- Gemeenten: Wikidata (CC0), alle huidige Belgische gemeenten met hun NIS-code.
  De kieskring volgt uit de NIS-code (provincie; Brussel is een eigen kieskring).
- Kaart: provinciegrenzen uit mathiasleroy/Belgium-Geographic-Data (MIT),
  vereenvoudigd met Douglas-Peucker zodat het bestand klein blijft.

Gebruik:  python3 scripts/build_data.py
Alleen de standaardbibliotheek van Python is nodig.
"""
import json
import math
import pathlib
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "gemeenten-kieskringen.js"
UA = {"User-Agent": "partij-starterkit/1.0", "Accept": "application/sparql-results+json"}

PROV_URL = ("https://raw.githubusercontent.com/mathiasleroy/Belgium-Geographic-Data/"
            "master/dist/polygons/geojson/Belgium.provinces.WGS84.geojson")
SPARQL = """SELECT ?nl ?fr ?mul ?nis WHERE {
  ?m wdt:P31 wd:Q493522; wdt:P1567 ?nis.
  FILTER NOT EXISTS { ?m wdt:P576 ?einde }
  OPTIONAL { ?m rdfs:label ?nl FILTER(lang(?nl)="nl") }
  OPTIONAL { ?m rdfs:label ?fr FILTER(lang(?fr)="fr") }
  OPTIONAL { ?m rdfs:label ?mul FILTER(lang(?mul)="mul") }
}"""
PROV_KEYS = {"04000": "BRU", "10000": "ANT", "20001": "VBR", "20002": "WBR", "30000": "WVL",
             "40000": "OVL", "50000": "HEN", "60000": "LUI", "70000": "LIM", "80000": "LUX",
             "90000": "NAM"}
WAALS = {"HEN", "LUI", "LUX", "NAM", "WBR"}
TOLERANTIE = 0.003  # graden; groter = eenvoudiger kaart


def haal(url, headers=UA):
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60) as r:
        return json.load(r)


def kieskring(nis):
    if nis.startswith("21"):
        return "BRU"
    if nis[:2] in ("23", "24"):
        return "VBR"
    if nis.startswith("25"):
        return "WBR"
    return {"1": "ANT", "3": "WVL", "4": "OVL", "5": "HEN", "6": "LUI",
            "7": "LIM", "8": "LUX", "9": "NAM"}[nis[0]]


def gemeenten():
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": SPARQL})
    rijen = haal(url)["results"]["bindings"]
    uniek = set()
    for r in rijen:
        nl, fr, mul = (r.get(k, {}).get("value") for k in ("nl", "fr", "mul"))
        kk = kieskring(r["nis"]["value"])
        naam = nl or fr or mul
        if kk == "BRU" and nl and fr and nl != fr:
            naam = f"{nl} / {fr}"
        elif kk in WAALS and fr:
            naam = f"{fr} ({nl})" if nl and nl != fr else fr
        uniek.add((naam, kk))
    return sorted(uniek, key=lambda t: t[0].lower())


def vereenvoudig(pts, eps):
    if len(pts) < 4:
        return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]
    lengte = math.hypot(dx, dy) or 1e-12
    verste, index = 0, 0
    for i in range(1, len(pts) - 1):
        p = pts[i]
        d = abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / lengte
        if d > verste:
            verste, index = d, i
    if verste <= eps:
        return [a, b]
    return vereenvoudig(pts[:index + 1], eps)[:-1] + vereenvoudig(pts[index:], eps)


def ring(r):
    # Gesloten ringen in twee helften splitsen, anders vallen begin en eind samen.
    h = len(r) // 2
    pts = vereenvoudig(r[:h + 1], TOLERANTIE)[:-1] + vereenvoudig(r[h:], TOLERANTIE)
    return [[round(x, 4), round(y, 4)] for x, y in pts]


def vormen():
    vormen = []
    for f in haal(PROV_URL, {"User-Agent": UA["User-Agent"]})["features"]:
        geo = f["geometry"]
        polys = geo["coordinates"] if geo["type"] == "MultiPolygon" else [geo["coordinates"]]
        polys = [[ring(r) for r in p] for p in polys]
        vormen.append({"id": PROV_KEYS[f["properties"]["AdPrKey"]],
                       "polys": [p for p in polys if len(p[0]) >= 4]})
    return vormen


def main():
    gem = gemeenten()
    vrm = vormen()
    js = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    OUT.write_text(
        "/* Gegenereerd door scripts/build_data.py. Niet met de hand aanpassen. */\n"
        f"const GEMEENTEN={js([list(g) for g in gem])};\n"
        f"const VORMEN={js(vrm)};\n", encoding="utf-8")
    print(f"{len(gem)} gemeenten, {len(vrm)} kieskringen -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as fout:
        raise SystemExit(f"Ophalen mislukt ({fout.code} bij {fout.url[:60]}...). "
                         "Wikidata beperkt soms tijdelijk het aantal vragen; probeer over een paar minuten opnieuw. "
                         "Het bestaande databestand is niet aangepast.")
