# Resoconto del lavoro con l’AI

Strumento utilizzato: ChatGPT con Codex, modello GPT-6. Questa relazione distingue le scelte dello studente dalle operazioni svolte dall’assistente.

## Sessione 1

**Richiesta.** Tradurre le istruzioni italiane, chiarire i vincoli e valutare un tema di cultura tradizionale cinese. Lo studente ha proposto arte e architettura e ha affidato all’AI la scelta fra le due.

**Decisioni.** È stata adottata la proposta di un museo con sei pagine in italiano. È stato scartato il primo itinerario urbano su Torino. Il catalogo permette di confrontare le epoche attraverso materiali ricorrenti.

**Verifica.** L’assistente ha confrontato il testo delle due copie del documento e individuato gli otto punti della consegna. Il documento lascia al docente la comunicazione della scadenza e del canale di invio.

## Sessione 2

**Richiesta.** Realizzare il sito e preparare i documenti. Lo studente ha autorizzato la pubblicazione del progetto e dei soli dati di catalogo.

**Lavoro svolto.** L’AI ha selezionato le opere, redatto i testi italiani, scritto HTML, CSS e JavaScript, preparato il foglio e prodotto la moodboard e la documentazione. Si è scelto Cleveland al posto del Metropolitan Museum per usare lo stesso identificativo per fotografie, schede originali e misure. Il colore del sigillo è stato scurito per migliorare il contrasto.

**Verifiche e correzioni.** L’assistente ha confrontato tutte le celle del CSV pubblico con quelle del file importato e corretto il collegamento al dipinto di Du Jin. Ha verificato in un browser locale le sei pagine a 375, 768 e 1280 px, il numero di h1, la larghezza, la ricerca senza risultati, il salvataggio, la rimozione e il download CSV. Per il cavallo l’API ha restituito l’inventario 1955.295. Simulando una risposta HTTP 404, il messaggio è rimasto nella scheda del museo. Con il foglio irraggiungibile viene segnalata la copia locale. Se manca anche la copia appare un errore. Un CSV con le sole intestazioni produce lo stato vuoto.

**Limiti.** Le verifiche descritte sono state eseguite dall’assistente. Le letture visive sono interpretazioni didattiche. Le schede originali permettono di controllare attribuzioni e datazioni.

## Sessione 3

**Richiesta.** Ricontrollare la consegna punto per punto, aprire gli allegati e correggere i difetti trovati.

**Modifiche.** L’assistente ha sostituito i collegamenti ai sorgenti HTML nel README con le pagine pubblicate. Ha corretto il testo alternativo del cavallo dopo averlo confrontato con la fotografia e allineato il nome accessibile del pulsante dei preferiti al testo visibile. Aprendo opera.html senza parametri si vede la prima opera. Un identificativo inesistente continua a produrre un messaggio specifico.

**Verifica.** Sul sito pubblicato l’assistente ha controllato le sei pagine alle tre larghezze richieste e ha provato la navigazione da tastiera. Ha confrontato le 30 righe con i dati di riserva, aperto le immagini e controllato gli inventari tramite API. Ha simulato la mancanza di dati e provato una richiesta con un identificativo inesistente. Il PDF è stato scaricato e visualizzato, i file Markdown sono stati aperti e l’archivio ZIP è stato controllato. I test automatici di accessibilità non sostituiscono una prova con utenti reali.
