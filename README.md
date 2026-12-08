# Moje garáž – PWA

Webová verze aplikace. Bez App Store, bez Swiftu, funguje offline.

## Nahrání na GitHub (jednou)
1. Na github.com vytvoř **veřejný** repozitář (např. `moje-garaz`).
2. Nahraj do jeho kořene **obsah** této složky (index.html, app.js, style.css, sw.js, manifest.webmanifest, složku icons).
3. Repozitář → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, složka `/ (root)` → Save.
4. Za minutu bude aplikace na `https://TVOJE-JMENO.github.io/moje-garaz/`.

## Instalace na iPhonu (ty i kamarádi)
1. Otevři odkaz v **Safari** (ne v Chrome).
2. Sdílet → **Přidat na plochu**.
3. Spouštěj z ikony na ploše. Po prvním otevření funguje i bez internetu.

## Důležité
- Každý má vlastní data jen ve svém telefonu. Fotky jdou do úložiště aplikace, ne do Fotek.
- Aplikaci vždy používej z ikony na ploše; data v Safari a na ploše jsou oddělená.
- Smazání ikony z plochy smaže i data. Zálohuj v Nastavení → Zálohovat do souboru.
- Aktualizace: změň soubory na GitHubu a v `sw.js` zvyš `garaz-v1` na `garaz-v2`.
