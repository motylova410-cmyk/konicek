---
name: novy-kun
description: Přidá do appky Koníček nového koně – vymyslí český profil s vtipným bio a nakreslí SVG obrázek ve stylu ostatních. Použij, kdykoli chce uživatelka přidat, vymyslet nebo nakreslit nového koně, poníka, jednorožce nebo jiného „koně“ do seznamky, i když neřekne slovo skill (např. „přidej koně, co miluje kávu“, „chybí nám tam nějaký pirát“).
---

# Nový kůň

Podle popisu od uživatelky přidej jednoho koně: záznam do `src/data/horses.ts` a obrázek `public/kone/<id>.svg`.
Popis: $ARGUMENTS

Když popis chybí úplně, zeptej se na něj. Když v něm chybí jen detaily (věk, plemeno…), vymysli je
a na konci je vyjmenuj, ať je může upravit. Neptej se na každé pole zvlášť.

## 1. Profil

Nejdřív si přečti `src/data/horses.ts`, ať se neopakuje jméno, vtip ani barevnost a sedí tón.

| Pole         | Pravidla                                                                  |
| ------------ | ------------------------------------------------------------------------- |
| `id`         | jméno malými písmeny bez diakritiky a mezer (`zofka`), nesmí už existovat |
| `name`       | česky, nejlépe do 12 znaků, delší se na mobilu láme                       |
| `age`        | číslo, může být i vtipně extrémní, když to sedí k postavě                 |
| `breed`      | skutečné plemeno nebo vtipné („Houpací kůň“)                              |
| `distanceKm` | číslo                                                                     |
| `likesYou`   | `true` = po ♥ vznikne shoda. Podle popisu, jinak zvol sama a řekni to     |
| `bio`        | česky, vtipné, v první osobě, **nejvýš 90 znaků** včetně mezer a emoji    |
| `interests`  | přesně 3, krátké (1–2 slova), navzájem různé                              |
| `photo`      | `kone/<id>.svg`                                                           |

Nový záznam přidej na konec pole. Stávající koně neměň a do `podklady/` nezapisuj, je to původní zadání.

## 2. Obrázek

Zkopíruj obsah [sablona.svg](sablona.svg) do `public/kone/<id>.svg` a nahraď všechny `{{...}}`.
Tvary hlavy, uší, krku a čumáku neupravuj, právě díky nim koně vypadají jako jedna rodina.

**Barvy** (hex):

- `{{BG_TOP}}`, `{{BG_BOTTOM}}`: světlé pastelové pozadí, spodní o něco sytější. Zvol jiné, než má většina koní.
- `{{COAT}}`: srst. `{{MUZZLE}}`: čumák, světlejší než srst. `{{NECK}}`: krk, tmavší než srst.
- `{{MANE}}`: hříva, musí být na srsti i na pozadí dobře vidět.

**`{{MARKING}}`**: znak na čele, ořízne se tvarem hlavy. Lysina, hvězdička, puntíky, nebo nic.

```svg
<g clip-path="url(#head)"><path d="M288,236 Q300,226 312,236 L322,520 Q326,586 300,600 Q274,586 278,520 Z" fill="#fffaf2" opacity=".95"/></g>
```

**`{{EYES}}`**: jedna ze dvou variant. Pro světlou srst oči s řasami:

```svg
<ellipse cx="240" cy="388" rx="20" ry="25" fill="#2a2230"/><circle cx="246" cy="378" r="7" fill="#fff"/><circle cx="234" cy="398" r="3" fill="#fff" opacity=".8"/>
<path d="M224,370 l-14,-10 M220,380 l-16,-4" stroke="#2a2230" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="360" cy="388" rx="20" ry="25" fill="#2a2230"/><circle cx="366" cy="378" r="7" fill="#fff"/><circle cx="354" cy="398" r="3" fill="#fff" opacity=".8"/>
<path d="M376,370 l14,-10 M380,380 l16,-4" stroke="#2a2230" stroke-width="4" stroke-linecap="round"/>
```

Pro tmavou srst oči s bělmem, aby nezanikly:

```svg
<ellipse cx="240" cy="388" rx="27" ry="32" fill="#f4eef6"/><ellipse cx="240" cy="388" rx="20" ry="25" fill="#2a2230"/><circle cx="246" cy="378" r="7" fill="#fff"/><circle cx="234" cy="398" r="3" fill="#fff" opacity=".8"/>
<ellipse cx="360" cy="388" rx="27" ry="32" fill="#f4eef6"/><ellipse cx="360" cy="388" rx="20" ry="25" fill="#2a2230"/><circle cx="366" cy="378" r="7" fill="#fff"/><circle cx="354" cy="398" r="3" fill="#fff" opacity=".8"/>
```

**`{{ACCESSORY}}`**: jeden výrazný doplněk podle popisu (klobouk, brýle, mašle, květinový věnec, sluchátka…).
Právě podle něj se kůň pozná, tak ať je velký a jednoduchý: pár tvarů, plné barvy. Souřadnice pro umístění:

- oči: (240, 388) a (360, 388); čelo a patka: kolem (300, 210); uši končí u y = 104
- tlama: kolem (300, 660); krk: od y = 700 dolů

Appka obrázek ořezává (hlavně na nízkých mobilech), proto drž doplněk v rozmezí x 150–450 a y 100–700.
Pro inspiraci se podívej na `public/kone/doubek.svg` (brýle) a `pepik.svg` (mašle).

## 3. Kontrola

1. Ověř délku bio, od oka se snadno splete:
   `node -e "console.log([...process.argv[1]].length)" "text bio"`
2. V `public/kone/<id>.svg` nezůstalo žádné `{{`.
3. `npm run build` a `npm test` projdou.
4. Otevři ve vestavěném prohlížeči `/kone/<id>.svg` na běžícím dev serveru a udělej screenshot.
   Doplněk musí být poznat a nesmí zakrývat oči (výjimkou jsou brýle, páska přes oko a podobně). Když to nevypadá dobře, uprav a zkontroluj znovu.

Na závěr ukaž profil, obrázek a údaje, které v popisu nebyly. Commituj jen na požádání.
