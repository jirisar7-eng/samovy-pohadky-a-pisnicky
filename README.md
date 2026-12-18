# Samovy pohádky a písničky (SK: Samove rozprávky a pesničky)

Alfa kostra **0.1.0** schválená Jiřím 18. 12. 2026, zdroj v tomto repu; žádný deploy ani publikování.
Vlastní krátké pohádky a písničky CZ+SK a večerní režim pro děti 2–10 let.
Návrh: `../projekty-se-samem-navrhy/03-SAMOVY-POHADKY-A-PISNICKY.md`
a společné základy `00-SPOLECNE-ZAKLADY.md`.

## Obsah alfy
- 3 moduly × 4 položky CZ+SK, **jen vlastní texty**, odborně neověřeno:
  Pohádky (4 vlastní příběhy s otázkou na porozumění) ·
  Písničky (4 vlastní říkanky) · Večerní režim (rituál, tlumené světlo,
  časovač usínání 5/10/15 min).
- Max. 3 možnosti, bez časových limitů, pokrok jen lokálně. Audio/TTS zatím
  prepared a vypnuté.
- Rodičovská sekce podle jednotného základu: 5 kategorií, PIN jen na chráněné
  věci (profily, souhlasy, záloha, mazání), aktualizace bez PINu,
  Účet rodiče (Synthesis ID) prepared a vypnutý.
- `control-registrace.json`: prepared, hidden (skrytá karta), všechny přepínače off.

## Struktura
- `src/obsah.mjs` — moduly, příběhy a písničky CZ+SK
- `src/aplikace.mjs` — stav, výběr modulu, odpověď/výběr, lokální pokrok
- `src/rodice.mjs` — rodičovská sekce a PIN brány
- `nahled.html` — mobilní náhled 390 px (domov, moduly, ukázka, rodiče)
- `testy/*.test.mjs` — obsah, logika, PIN brány, žádná adresa/tajemství v datech
- `screenshoty/` — screenshot náhledu

## Testy
```bash
npm test
```

## Brány
Nic se nepushuje, nenasazuje ani nepublikuje bez schválení konkrétní verze
Jiřím. Před vydáním: rozšíření na 10 pohádek dle návrhu, kvalita TTS/audia,
odborná revize, test na zařízení, repo a skrytá karta v rozcestníku přes Control.
