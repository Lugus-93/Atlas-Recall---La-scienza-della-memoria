# Memory Dungeon: Recall RPG - Piano Play Store

## Posizionamento

App educativa gamificata per trasformare qualsiasi argomento in un viaggio di memorizzazione cosmica: mappa interstellare, mostri-domanda, active recall, spaced repetition, sfide giornaliere e applicazione reale.

Titolo consigliato:
`Memory Dungeon: Recall RPG`

Sottotitolo:
`Diventa un eroe di cultura interstellare combattendo domande e accendendo costellazioni mentali.`

## Modello free/premium

Free senza pubblicità:
- dungeon manuali illimitati;
- schede e ripassi base;
- mappa del percorso;
- sfide giornaliere standard;
- grafici essenziali;
- export/import locale.

Premium:
- dungeon avanzati e template per esami, lingue, sport, codice, medicina, diritto e business;
- widget avanzato con prossima stanza, mostro del giorno e streak;
- analisi avanzata di stabilità, carico e punti deboli;
- più varianti di active recall;
- piani lunghi e boss settimanali.

Accesso proprietario:
- prevedere un `Creator Pass` locale o account admin che sblocca sempre tutte le funzioni per il proprietario.

## Requisiti tecnici Play Store

- Pubblicare come app Android, non solo file HTML.
- Usare Android App Bundle `.aab`.
- Target aggiornato: per le regole attuali di Google Play, nuove app e aggiornamenti devono targettizzare almeno Android 15 / API 35.
- Per acquisti premium usare Google Play Billing.
- Per widget usare un App Widget Android nativo. Il template usa `RemoteViews`; Jetpack Glance è una possibile evoluzione.
- Aggiungere privacy policy, Data Safety form, descrizione chiara delle funzioni free/premium.

## Via rapida

1. Usa subito la versione locale aprendo `index.html`.
2. Per prova su telefono: carica questi file su hosting HTTPS e installa la PWA dalla schermata Home.
3. Per Play Store: creare wrapper Android WebView/TWA, collegare Billing, aggiungere widget nativo e generare `.aab`.

## Widget mobile

Il file web salva in `localStorage` la chiave:
`memory-dungeon-widget-state`

Contenuto:
- argomento attivo;
- livello;
- XP;
- progresso stanza/tesoro;
- prossima quest;
- schede in scadenza;
- nome utente e stile del viaggio;
- data aggiornamento.

Il wrapper Android può leggere questo stato tramite bridge WebView o storage condiviso e mostrarlo nel widget.
