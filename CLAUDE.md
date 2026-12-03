# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Koníček 🐴 = „Tinder pro koně“, jen frontend. Před prací na funkci nebo vzhledu si přečti `podklady/brief.md`
a `podklady/skica.png`. Složku `podklady/` nemaž ani nepřesouvej.

## Příkazy

- `npm run dev` · `npm run build` (typy + build) · `npm test` · `npm run format` (linter záměrně není)
- Jeden test: `npx vitest run src/lib/soubor.test.ts -t "název"`

## Pravidla

- Funkční komponenty s pojmenovaným exportem, jedna komponenta na soubor v `src/components/`.
- Logika bez Reactu patří do `src/lib/` a má test vedle (`*.test.ts`).
- Texty v UI česky a s humorem, kód anglicky.
- Barvy, fonty a zaoblení jen z design tokenů (proměnných) v `src/index.css` (`@theme`).
- Žádné nové závislosti bez zeptání. Animace a tahání dělá `motion` (import z `motion/react`).
- Než řekneš „hotovo“, musí projít `npm run build` a `npm test`.
- Commity malé, zprávy česky v rozkazovacím způsobu.
- Vzhled teplý, žádný fialový gradient ani „AI vzhled“; hlavně mobil, ale hezky i na počítači.
- Přístupnost: klávesnice, popisky pro čtečky, respektovat „omezit animace“.

## Na co nenarazit

- Relativní importy bez přípony `.tsx`: dev server ji snese, build spadne.
- Vitest běží v prostředí `node` a bere jen `src/**/*.test.ts` (žádný jsdom).
- `photo` v `podklady/kone.json` je relativní k `podklady/` a Vite tuto složku sám neservíruje.
- Data mají záměrné extrémy (`age: 3200`, `distanceKm: 0.2` i `1840`).
- Shoda = ♥ koni s `likesYou: true`. Shody i viděné koně musí přežít obnovení (`localStorage`).
- Větve `origin/krok-*` jsou checkpointy workshopu; bez výslovné žádosti z nich nic nepřebírej.
