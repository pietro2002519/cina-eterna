# Cina Eterna
[Museo digitale d’arte cinese](https://pietro2002519.github.io/cina-eterna/) · Progetto individuale di Ipermedia e AI

Il museo si rivolge a studenti e visitatori italofoni che si avvicinano all’arte cinese. Permette di confrontare 30 oggetti dalla dinastia Shang ai Qing, individuare un materiale in epoche diverse e creare una raccolta personale senza registrarsi.

## Percorsi

| Pagina | Funzione |
| --- | --- |
| [Home](https://pietro2002519.github.io/cina-eterna/index.html) | Introduzione e tre opere in primo piano |
| [Collezione](https://pietro2002519.github.io/cina-eterna/collezione.html) | Ricerca per testo e filtri combinabili |
| [Dinastie](https://pietro2002519.github.io/cina-eterna/dinastie.html) | Nove periodi con collegamenti al catalogo filtrato |
| [Opera](https://pietro2002519.github.io/cina-eterna/opera.html?id=132819) | Immagine intera, descrizione e dati del museo |
| [Preferiti](https://pietro2002519.github.io/cina-eterna/preferiti.html) | Selezione locale ed esportazione CSV |
| [Il progetto](https://pietro2002519.github.io/cina-eterna/progetto.html) | Confronto fra due opere, finalità e crediti |

## Dati e funzionamento

HTML, CSS e JavaScript nativi. GitHub Pages serve la radice del ramo main. Non è richiesta compilazione. Per provare tutte le funzioni usare il sito pubblico. Aprendo index.html da disco si consulta una copia statica dei dati. I browser possono isolare i preferiti fra file locali.

Il curatore aggiorna le righe di [Google Sheets pubblicato in CSV](https://docs.google.com/spreadsheets/d/e/2PACX-1vSb1d9HQ1v0SBtiKRbUpKVH8UIj40UdlJkmtaR8b3obk4sCfLYPc62IIgb1-QCp2SIVKQYF1lCyDRp6/pub?gid=0&single=true&output=csv). Le modifiche sono visibili al successivo caricamento dopo la ripubblicazione di Google. In caso di errore il sito segnala l’uso della copia dati/opere.json. Per il formato e le copie locali si veda la [scheda dati](dati/SCHEMA.md).

[Papa Parse 5.5.3](https://cdn.jsdelivr.net/npm/papaparse@5.5.3/papaparse.min.js) da jsDelivr gestisce virgole e virgolette nei testi del foglio ed esporta i preferiti con protezione dalle formule. [Licenza MIT](https://github.com/mholt/PapaParse/blob/5.5.3/LICENSE).

La [Open Access API del Cleveland Museum of Art](https://openaccess-api.clevelandart.org/) restituisce senza chiave titolo originale, numero d’inventario e misure per [id dell’opera](https://openaccess-api.clevelandart.org/api/artworks/132819?fields=id,title,measurements,accession_number). Se il servizio non risponde, rimangono disponibili il testo locale, la foto e il collegamento al museo.

## Fonti e licenze

- Fotografie, dati delle opere e riferimenti cronologici derivano dalle schede del [Cleveland Museum of Art](https://www.clevelandart.org/open-access), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Ogni scheda rimanda all’originale tramite il numero d’inventario. Immagine di apertura di [Du Jin](https://www.clevelandart.org/art/1954.582).
- [EB Garamond](font/ebgaramond.txt) e [DM Sans](font/dmsans.txt) da Google Fonts, SIL OFL 1.1. I file sono ospitati nel progetto.
- Testi italiani e codice realizzati con ChatGPT e Codex (GPT-6). Il [resoconto](progettazione/resoconto-ai.md) documenta il contributo dell’AI.

[**Moodboard con il cavallo Tang · PDF**](https://pietro2002519.github.io/cina-eterna/progettazione/moodboard.pdf?v=b2cd0bc)

[![Moodboard con il cavallo Tang, ritagli di carta e schizzi a matita](progettazione/cavallo-tang.png)](https://pietro2002519.github.io/cina-eterna/progettazione/moodboard.pdf?v=b2cd0bc)

## Prove ripetibili

Aprire le pagine a 375, 768 e 1280 px. Provare Tab e Invio, verificare lingua, titoli, struttura delle intestazioni, alternative alle immagini e contrasto. Cercare “cavallo”, salvarlo, aprire Preferiti e scaricare il CSV. Cercare “zzzzz” per nessun risultato. Con gli strumenti del browser rallentare la rete, bloccare il CSV e poi anche il JSON per distinguere caricamento, copia di riserva ed errore. Bloccare la richiesta API nella pagina Opera e controllare che il pulsante dei preferiti resti attivo.

