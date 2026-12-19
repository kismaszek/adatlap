# adatlap

Karbantartási adatlapok megjelenítője QR-kódos címkékhez. Az oldal statikus (GitHub Pages:
https://kismaszek.github.io/adatlap/), **adatot nem tárol**: minden a címke QR-kódjában van, a cím `#` utáni részében,
amit a böngésző nem küld el a szervernek. Az első megnyitás után a telefon elmenti az oldalt (service worker), így
internet nélkül is megnyílik.

A címkéket az otthoni címkenyomtató „Adatlap” fülén lehet szerkeszteni és nyomtatni
(`kismaszek/otthoni-cimkenyomtato`, `app/static/adatlap.js`).

## Formátum

`https://kismaszek.github.io/adatlap/#1<base64url(deflate-raw(JSON))>`, a JSON egy tömb:

```
[1, kategória, név, alcím, egység ("h" | "km" | ""), címke dátuma (ÉÉÉÉ-HH-NN), adatok, tételek, megjegyzések]
adatok:       [[kulcs, érték, megjegyzés?], ...]
tételek:      [[név, időköz (h/km), időköz (hónap), utoljára (ÉÉÉÉ-HH-NN), utoljára (h/km), következő (szöveg), megjegyzés], ...]
megjegyzések: ["szöveg, **félkövér** használható", ...]
```

A tételek végéről az üres mezők elhagyhatók. A „Következő” az utolsó alkalomból és az időközből számolódik; ha
a `következő` szöveg ki van töltve, az látszik helyette. Az állapot (Rendben / Hamarosan: 60 napon belül / Lejárt) csak
dátumból számolható: a kézi `következő` szövegből, ha dátumnak néz ki (`2033` → január 1., `2027. 05.` → a hónap
1-je, `2027. 05. 14.`; az `2030–31` alakú tartomány az első évet veszi), különben az utolsó dátum + hónap-időközből.

Ha a formátum változik, a nyomtatóoldal kódolóját (`adatlap.js`) is igazítani kell, és a régi címkék miatt az `1`-es
változatot tovább kell tudni olvasni.
