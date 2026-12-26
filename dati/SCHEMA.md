# Scheda dati di Cina Eterna

## Catalogo
Il curatore gestisce 30 righe in [Google Sheets](https://docs.google.com/spreadsheets/d/e/2PACX-1vSb1d9HQ1v0SBtiKRbUpKVH8UIj40UdlJkmtaR8b3obk4sCfLYPc62IIgb1-QCp2SIVKQYF1lCyDRp6/pub?gid=0&single=true&output=csv). La prima riga contiene le intestazioni. Ogni riga successiva descrive una sola opera. Gli identificativi si trattano come testo per evitare conversioni numeriche automatiche.

| Campo | Tipo | Esempio | Uso |
| --- | --- | --- | --- |
| id | stringa numerica, chiave primaria | 132819 | Dettaglio, API e preferiti |
| titolo | testo | Cavallo sancai | Titolo italiano |
| periodo | categoria | Tang | Cronologia e filtro |
| data | testo | Fine VII–VIII secolo | Datazione storica con eventuale incertezza |
| materiale | categoria | Ceramica | Gruppo principale per il filtro |
| immagine | nome file | 67.jpg | Fotografia in immagini/ |
| alt | testo | Cavallo ocra in piedi con criniera chiara, sella gialla e finimenti verdi | Alternativa testuale |
| descrizione | testo | Segui il profilo della criniera fino alla sella. | Incipit della lettura visiva |
| inventario | stringa univoca | 1955.295 | Collegamento alla pagina del museo |

## Relazioni e aggiornamento
Una delle 9 epoche e uno dei 6 materiali principali possono riferirsi a più opere. Le categorie sono colonne del foglio unico. Le date e le introduzioni delle epoche si trovano in `periods` in app.js. La tabella cronologica include gli Stati combattenti, un periodo storico. Una richiesta per id restituisce la scheda del museo con titolo originale, misure e inventario. Il browser conserva da 0 a 30 identificativi distinti in localStorage. Non esiste un profilo utente remoto.

Il curatore modifica i testi nel foglio e attende la ripubblicazione automatica. Per una nuova opera inserisce un id CMA valido, verifica CC0 e aggiunge il JPG corrispondente. Mantiene i nomi delle colonne e aggiorna le copie di riserva JSON e JS a ogni revisione del catalogo. La home propone le prime tre righe, la collezione filtra tutte le righe e la scheda mostra una sola opera. La pagina dei preferiti permette di esportare la selezione.

```mermaid
erDiagram
  PERIODO ||--o{ OPERA : comprende
  MATERIALE ||--o{ OPERA : caratterizza
  OPERA ||--o| SCHEDA_CMA : integra
  OPERA ||--o| PREFERITO_LOCALE : salvata
  OPERA {
    string id PK
    string inventario UK
    string periodo FK
    string materiale FK
    string titolo
    string data
    string immagine
    string alt
    string descrizione
  }
  PERIODO {
    string nome PK
    string intervallo
    string introduzione
  }
  MATERIALE {
    string nome PK
  }
  SCHEDA_CMA {
    string id PK
    string title
    string measurements
    string accession_number
  }
  PREFERITO_LOCALE {
    string id FK
  }
```

