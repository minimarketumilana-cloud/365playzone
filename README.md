# 365PlayZone – hry zdarma v prohlížeči

Webový portál s hrami: hraní přímo v prohlížeči, stažení hry jako jednoho souboru a instalace webu na plochu.

## Co je hotové

- Úvod ve třech jazycích: čeština, angličtina, vietnamština
- **Sudoku**: Sudoku dne (každý den nová hádanka) a náhodné hry, tři obtížnosti, poznámky, nápověda, zpět, ukládání rozehrané hry
- **Dáma**: česká dáma proti počítači (povinné skákání, dáma má při skákání přednost, vícenásobný skok se dokončuje), tři úrovně soupeře, zpět, ukládání rozehrané hry
- **Solitaire** (Klondike): přetahování karet i klepnutí pro rychlý přesun, ovládání klávesnicí, zpět, ukládání rozehrané hry
- **Had**: sbírání zboží, ovládání šipkami, WASD, tahem prstu i tlačítky, pauza
- **Pexeso**: tři velikosti plochy (4×4, 4×6, 6×6), počet tahů, čas a nejlepší výsledek
- **Prší**: 1 hráč proti dvěma botům; 7 přidává karty, 8 a eso přeskakují, Q mění barvu; hra hlásí tahy botů
- Čas ve hrách Sudoku, Pexeso a Solitaire jde skrýt (volba se pamatuje pro všechny hry)
- Všechny hry jdou ovládat klávesnicí a mají popisky pro čtečky obrazovky
- Stažení každé hry jako jednoho souboru, který funguje i offline
- Instalace webu na plochu (PWA) a offline režim přes service worker

## Jazyk

Jazyk se bere z prohlížeče (`navigator.languages`). Když žádný z podporovaných nesedí, použije se angličtina. Ruční volba přepínačem v záhlaví se uloží do prohlížeče (`localStorage`), účet není potřeba. Adresa IP se nepoužívá.

## Struktura

- `index.html` – úvodní stránka s katalogem
- `hry/sudoku.html`, `hry/dama.html`, `hry/pexeso.html`, `hry/solitaire.html`, `hry/prsi.html`, `hry/hadi.html` – hry; každá je jeden soubor bez externích závislostí
- `sw.js` – service worker (offline režim)
- `manifest.webmanifest`, `icons/` – instalace na plochu
- `tools/make-icons.js` – vygeneruje PNG ikony (bez externích knihoven)
- `tools/serve.js` – lokální server pro vyzkoušení (bez závislostí, jen Node.js)

## Spuštění na počítači

Service worker funguje jen přes HTTP, ne při přímém otevření souboru. Ve složce projektu spusťte vestavěný server (nemá žádné závislosti, stačí Node.js):

```powershell
node tools/serve.js
```

Pak otevřete http://127.0.0.1:8765

## Přidání hry

1. Zkopírujte `hry/hadi.html` jako `hry/nazev.html` a upravte hru. Texty jsou v objektu `I18N` na začátku skriptu.
2. Přidejte kartu do `index.html` (texty pro všechny tři jazyky).
3. Přidejte cestu do pole `ASSETS` v `sw.js` a zvyšte `CACHE` (teď `pz-v5`, příště `pz-v6`).

## Zveřejnění

Web běží na https://365playzone.com přes GitHub Pages z větve `main`. Každý push do `main` se tedy zveřejní.

## Zatím není hotovo

- Zásady ochrany osobních údajů a podmínky (nutné před zveřejněním a před obchody)
- Aplikace pro Google Play a App Store
- Jazykové adresy (`/cs`, `/en`, `/vi`) pro vyhledávače; zatím jazyk přepíná JavaScript
- Další hry z plánu: Mini Market Rush, Shelf Hop
