# Atlas Personalizare – varianta privată (cu parolă)

Pe GitHub stă doar „ușa”: ecranul de parolă și aspectul aplicației, fără textele și fără pozele atlasului.
Tot conținutul stă în Google Drive, într-un dosar privat. Un script Google Apps Script verifică parola și trimite conținutul.

## Pasul 1 – Drive

1. În Drive creează dosarul **Atlas Personalizare**. Nu îl partaja cu nimeni.
2. Dezarhivează `atlas-personalizare-drive-privat.zip` și urcă în dosar:
   `atlas-app.js` și subdosarele `img`, `thumb`, `slides`.
3. Copiază ID-ul dosarului: partea de după `/folders/` din adresă.

## Pasul 2 – Scriptul Google

1. script.google.com → **Proiect nou** → redenumește-l „Atlas Personalizare”.
2. Șterge ce e în `Code.gs` și lipește conținutul fișierului `Code.gs` primit.
3. Completează `ID_DOSAR` (sus în cod) → 💾 Salvează.
4. Din lista de funcții alege **instalare** → **Run** → acceptă permisiunile
   (apare „Google hasn't verified this app” → *Advanced* → *Go to Atlas Personalizare* → *Allow*; e scriptul tău, rulat în contul tău).
5. **Execution log** arată parola ta de administrator. În dosar apare foaia **Atlas Personalizare – Parole**.
6. **Deploy → New deployment** → ⚙ → **Web app**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   → **Deploy** → copiază **Web app URL** (se termină în `/exec`).

## Pasul 3 – GitHub

1. Deschide `config.js` și pune linkul de la pasul 2.6 în locul textului `PUNE_AICI_LINKUL_SCRIPTULUI`.
2. Urcă în repository: `index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`.
3. Settings → Pages → Branch `main`, `/ (root)` → Save.

## Parole

Foaia **Atlas Personalizare – Parole** din dosar:

| Nume | Parolă | Rol | Activ | Ultima intrare |
|---|---|---|---|---|
| Ovi | (generată) | admin | DA | |
| Coleg 1 | parola lui | citire | DA | |

- **admin** – vede atlasul și poate adăuga, modifica și șterge poze în „Pozele mele”.
- **citire** – doar vede.
- Persoană nouă: un rând nou. Pentru o parolă aleatorie rulează în script funcția `genereazaParola`.
- Acces oprit: **Activ → NU**. Se aplică în cel mult 5 minute; persoana e scoasă automat din aplicație.
- Coloana „Ultima intrare” arată când a intrat fiecare.

## Pozele mele

Se salvează în dosarul `mine` din Drive, iar lista lor în `mine.json`. Le văd toți cei cu parolă; doar adminii le pot modifica.
Ai poze proprii salvate în varianta veche, pe telefon? Deschide aplicația pe același telefon → 👤 **Cont** → **Urcă în Drive**.
Sau urcă un fișier de copie `.json` făcut cu versiunea veche.

## Actualizări

- Text sau cod nou al atlasului: înlocuiește `atlas-app.js` în Drive (*Manage versions → Upload new version*, ca să păstreze același fișier).
- Poze noi în atlas: pune-le în subdosarul potrivit, cu numele cerut (ex. `GL_1658.webp`). Scriptul le găsește singur.
- Ai modificat `Code.gs`: Deploy → Manage deployments → ✎ → Version: **New version** → Deploy (linkul rămâne același).
