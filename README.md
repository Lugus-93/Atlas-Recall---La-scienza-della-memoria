# Atlas Recall

Atlas Recall è una web app locale, pronta anche come base GitHub e Android wrapper, pensata per:

- capire un argomento velocemente;
- trasformarlo in schede utili;
- ripassarlo con richiamo attivo e tempi adattivi;
- applicarlo in casi reali;
- tenere insieme memoria, idee, pratica e supporti di autoregolazione.

## Struttura dell'app

- `Percorso`: crea il piano da un argomento e lo adatta al macro-insieme giusto.
- `Schede`: costruisce flashcard brevi, chiare e riutilizzabili.
- `Studio`: usa active recall, timer e valutazione della risposta.
- `Oggi`: genera priorità e ripassi del giorno.
- `Pratica`: trasforma la memoria in applicazione reale.
- `Mappa`: collega note, nessi, contrasti e applicazioni.
- `Idee`: aiuta a generare insight e a verificare la validità ecologica.
- `Ansia`: offre strumenti pratici di grounding, ABC, ERP e monitoraggio personale.
- `Dati`: mostra carico, stabilità memoria, copertura e suggerimenti.
- `Archivio`: conserva argomenti, domini e schede.

## Avvio rapido

1. Apri `index.html` nel browser.
2. Inserisci un nome utente.
3. Vai su `Percorso` e scrivi l'argomento.
4. Genera il piano.
5. Crea o genera le prime schede.
6. Vai su `Studio` per il richiamo attivo.
7. Usa `Oggi`, `Pratica`, `Mappa` e `Idee` per consolidare davvero.

## File principali

- `index.html`: struttura completa dell'interfaccia.
- `styles.css`: tema, layout e componenti.
- `app.js`: logica dell'app, persistenza, timer, ripassi, supporti e dashboard.
- `manifest.webmanifest`: installazione come web app.
- `android-play-store-template/`: wrapper Android già pronto come base di pubblicazione.

## Salvataggio dati

L'app salva in locale usando IndexedDB e fallback storage del browser.
Importazione ed esportazione sono già incluse dall'interfaccia.

I dati restano locali: non è prevista sincronizzazione cloud.

## GitHub

Questa cartella è pronta per essere caricata in un repository GitHub come progetto statico.

Passaggi minimi:

1. crea un nuovo repository;
2. carica questi file;
3. mantieni `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `icon.svg` e la cartella Android;
4. pubblica come static site o continua lo sviluppo da lì.

## Nota

La sezione `Ansia` è uno strumento di auto-monitoraggio e supporto pratico.  
Non sostituisce un professionista, una terapia o un servizio di emergenza.
