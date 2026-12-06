# Képernyőképek cseréje / Replacing Gallery Screenshots

Ez a mappa jelenleg 4 SVG helyőrzőt tartalmaz. Valódi játékon belüli képernyőképekre (PNG, JPG vagy WebP, ajánlott 16:9 arány, pl. `1920x1080` vagy `1280x720`) az alábbi módon cserélheted őket:

1. Másold be a képeidet ebbe a mappába (pl. `01-frontier-town.webp`, `02-dynamic-sky-snow.webp`, `03-canyon-mine.webp`, `04-launcher-client.webp`).
2. Nyisd meg a `../../js/site-config.js` fájlt, és módosítsd a `screenshots` tömbben a `src` (valamint opcionálisan a `captionHu` / `captionEn`) mezőket az új fájlnevekre.
3. Töröld a régi `.svg` helyőrzőket, majd commitold és pushold a változtatást a `main` ágra.
