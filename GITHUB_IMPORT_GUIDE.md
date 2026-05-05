# Atlas Recall - Pacchetto GitHub pronto

Questa cartella contiene una versione pronta da caricare in un repository GitHub e pubblicare come web app.

## Cosa contiene

- `index.html`
- `app.js`
- `styles.css`
- `manifest.webmanifest`
- `icon.svg`
- `README.md`
- `PLAY_STORE_PLAN.md`
- `.github/workflows/deploy-pages.yml`
- `android-play-store-template/`

## Come usarla su GitHub

1. Crea un nuovo repository vuoto su GitHub.
2. Carica dentro il repository tutto il contenuto di questa cartella.
3. Se usi il branch `main` o `master`, il deploy su GitHub Pages e gia pronto tramite workflow.
4. In GitHub, abilita Pages se richiesto.
5. Apri l'URL pubblico generato e aggiungi l'app alla schermata Home del telefono.

## Salvataggio dati

Questa build e solo locale.

- salva in IndexedDB e storage del browser
- mantiene export e reset dall'interfaccia
- non usa sincronizzazione cloud

## Nota

Questo pacchetto e pensato per pubblicazione e importazione rapida, non come archivio grezzo di lavoro.
