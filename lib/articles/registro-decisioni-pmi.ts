import type { Article } from "../article-types";

export const articleRegistroDecisioni: Article = {
  "slug": "registro-decisioni-pmi",
  "title": "Registro delle decisioni in una PMI: cosa scrivere e quando riaprire una scelta",
  "seoTitle": "Registro delle decisioni PMI: come impostarlo",
  "excerpt": "Un esempio pratico per registrare motivi, alternative e condizioni di revisione senza trasformare ogni riunione in un verbale.",
  "date": "2026-12-15",
  "readingTime": "11 min",
  "category": "Metodo",
  "author": "Florin Andriciuc",
  "cover": "/blog/covers/registro-decisioni-pmi.webp",
  "coverAlt": "Due persone confrontano appunti su un tavolo di lavoro con quaderno e portatile.",
  "coverCaption": "Immagine illustrativa generata con IA.",
  "body": [
    {
      "type": "p",
      "text": "Un registro delle decisioni è un elenco consultabile di scelte importanti, con il motivo per cui sono state prese e le condizioni che le farebbero cambiare. Non è il resoconto di una riunione. Se una piccola impresa decide di centralizzare le richieste dei clienti, la scheda deve permettere a una persona assente di capire quale flusso vale oggi, quali alternative sono state scartate e quale segnale indicherebbe che la scelta non funziona più. Non occorre trascrivere la discussione: occorre conservare ciò che serve a prendere la decisione successiva."
    },
    {
      "type": "h2",
      "text": "Quali decisioni meritano una scheda"
    },
    {
      "type": "p",
      "text": "Una scelta merita una scheda quando modifica il modo di lavorare di più di una persona, crea un impegno difficile da invertire o dipende da un’ipotesi che potrebbe non reggere. L’acquisto di un apparecchio sostitutivo identico a quello rotto difficilmente richiede un documento a sé. Cambiare il canale attraverso cui entrano tutti gli ordini, invece, può condizionare chi risponde ai clienti, come si misura il lavoro e che cosa accade in caso di assenza. Chi entra in azienda dopo un mese deve poter distinguere la nuova regola da una preferenza momentanea."
    },
    {
      "type": "p",
      "text": "Il criterio non è la dimensione del verbale né il prezzo della scelta. Una soluzione gratuita può produrre costi di coordinamento o una dipendenza che diventa visibile solo nel tempo. All’opposto, una decisione costosa ma completamente coperta da una procedura già approvata può essere rappresentata molto bene dalla pratica che la autorizza. Il registro non deve ripetere ciò che già si trova in un contratto, in un ticket o nel bilancio: deve aggiungere il motivo operativo e un rimando alla prova pertinente."
    },
    {
      "type": "p",
      "text": "Un modo per capire se stai archiviando troppo è provare a leggere i titoli senza aprire le schede. Ti aspetti voci come «Da febbraio, le richieste in garanzia entrano in un’unica coda» e non una cronologia come «Riunione del mercoledì» o «Note operative». Il titolo dovrebbe anticipare una scelta o una domanda ancora aperta. Su questo si gioca la possibilità di trovare il documento entro un minuto anche dopo un cambio di ruolo o quando la persona che aveva organizzato l’incontro è assente."
    },
    {
      "type": "h2",
      "text": "Cosa scrivere in una pagina"
    },
    {
      "type": "p",
      "text": "I [criteri del Government Digital Service per documentare le scelte di architettura](https://gds-way.digital.cabinet-office.gov.uk/standards/architecture-decisions.html) sono un punto di partenza utile: conservare il contesto, la scelta e le conseguenze. Sono nati per le scelte tecniche, non sono un obbligo per le imprese italiane. L’adattamento più piccolo è una pagina che riporta la domanda concreta, il vincolo che conta, le alternative reali, il decisore e la data. Poi esplicita che cosa cambia subito e quale evento richiede di tornare sulla decisione."
    },
    {
      "type": "p",
      "text": "Il contesto dovrebbe essere un fatto controllabile e un limite, non una narrazione retrospettiva in cui la scelta appare inevitabile. «Tre addetti hanno segnalato che due caselle contengono copie della stessa richiesta» è un’informazione che si può circoscrivere. «Il processo non funziona» non permette di capire se il problema sia il volume, la responsabilità o lo strumento. Quando una stima è ancora provvisoria, scrivilo vicino al numero. Un mese dopo nessuno dovrebbe scambiare un’ipotesi di partenza per un dato osservato."
    },
    {
      "type": "p",
      "text": "Racconta almeno l’alternativa che qualcuno avrebbe potuto scegliere sinceramente. Le opzioni non devono essere confezionate per far vincere quella già preferita. Mantenere il flusso esistente con una sola modifica può essere una soluzione plausibile: costa poco, è veloce da adottare e lascia aperti alcuni problemi. Se la scarti perché richiede due controlli manuali per ogni richiesta, scrivilo. Chi legge potrà verificare quanto cambia il giudizio quando il volume sale o quando un controllo diventa automatico."
    },
    {
      "type": "p",
      "text": "Chiudi la parte operativa separando il proprietario della decisione dal responsabile del prossimo passo. La persona che può cambiare la regola non è necessariamente chi configura la coda o aggiorna le istruzioni. Nella [guida alle riunioni ricorrenti](/blog/ridurre-riunioni-ricorrenti-pmi) il tema è quando serve vedersi; qui conta che la scelta rimanga accessibile anche a incontro concluso. Il registro può dire che la direzione decide se prorogare la soluzione, mentre chi coordina l’assistenza raccoglie i riscontri entro fine mese. Questa distinzione riduce il rischio che una decisione apparentemente completa rimanga senza seguito perché tutti avevano delegato il primo passo a qualcun altro."
    },
    {
      "type": "h2",
      "text": "Un esempio: la seconda casella non è il problema"
    },
    {
      "type": "p",
      "text": "Supponiamo che una piccola azienda di servizi abbia due caselle condivise per l’assistenza. L’azienda immaginaria campiona 24 richieste arrivate in una settimana. Cinque hanno una doppia conversazione aperta e quattro non hanno un assegnatario a metà giornata. Le due categorie possono sovrapporsi: non si possono sommare e proclamare nove clienti distinti coinvolti. Nel documento il tema non è «eliminare la seconda casella», ma «fare sì che ogni nuova richiesta abbia una sola scheda con un referente riconoscibile»."
    },
    {
      "type": "p",
      "text": "La prima opzione è lasciare entrambi gli indirizzi e far assegnare i messaggi in due elenchi separati. Richiede poco cambiamento per i clienti; lascia però ai dipendenti il compito di accorgersi quando una conversazione ritorna dall’altro ingresso. La seconda è conservare gli indirizzi come ingressi, facendoli confluire in una coda operativa unica. Occorre stabilire come identificare le copie e chi controlla le richieste non assegnate. La terza è sostituire subito entrambi gli indirizzi: aumenta il rischio di lasciare richieste vecchie senza risposta durante il passaggio."
    },
    {
      "type": "p",
      "text": "La scheda potrebbe dire che la direzione sceglie la seconda opzione per quattro settimane. Gli indirizzi esistenti restano raggiungibili, ma il personale non apre più due pratiche interne per la stessa richiesta. Il responsabile dell’assistenza controlla a metà giornata quelle prive di assegnazione. Le pratiche già aperte prima della partenza restano nel flusso precedente fino alla chiusura, salvo trasferimento identificato. Si evita così che il team cambi sistema proprio durante una risposta già avviata senza sapere dove ritrovare gli allegati."
    },
    {
      "type": "p",
      "text": "Dopo sette giorni, nell’esempio, un nuovo campione contiene 30 richieste e due doppioni. Due su trenta sono circa il sette per cento, contro circa il ventuno per cento iniziale. Il dato è incoraggiante ma non prova da solo che la coda unica sia la causa: i campioni sono piccoli e le settimane potrebbero essere diverse. La registrazione utile include le date, il criterio di campionamento e una nota su eventuali condizioni particolari. La decisione non cambia automaticamente a ogni oscillazione riportata nel foglio."
    },
    {
      "type": "h2",
      "text": "Definisci quando riaprire, non solo quando rileggere"
    },
    {
      "type": "p",
      "text": "Una revisione non è un obbligo a rimettere ai voti l’intera scelta. La revisione può durare dieci minuti se l’azienda ha indicato cosa osservare. Nell’esempio il punto decisivo potrebbe essere la presenza di richieste urgenti senza assegnatario per due settimane consecutive, oppure la scoperta che un tipo di cliente non riesce a continuare una conversazione già iniziata. Scrivere la condizione permette a chi fa il lavoro di segnalare un problema appena si presenta, senza aspettare la prossima riunione."
    },
    {
      "type": "p",
      "text": "Usa una data quando mancano dati che maturano col tempo e un evento quando il vincolo può cambiare domani. Il caso della coda ha senso rivederlo dopo quattro settimane, ma un messaggio urgente perso richiede attenzione subito. La data evita che l’impegno rimanga sperimentale per sempre; l’evento evita che la data diventi un divieto di intervenire prima. Se nessuno è nominato per raccogliere il segnale, tanto la data quanto l’evento restano decorativi."
    },
    {
      "type": "p",
      "text": "Un errore è definire il criterio solo dopo avere visto il risultato. Se a inizio prova contavano i doppioni, ma a fine prova si dice che è migliorata soltanto la velocità percepita, non significa che l’osservazione nuova sia inutile. Significa che non risponde alla domanda iniziale. Registra separatamente il risultato sulla metrica prevista e l’effetto scoperto dopo. Si può cambiare criterio, ma la scelta di cambiarlo è a sua volta un fatto da rendere leggibile."
    },
    {
      "type": "p",
      "text": "La scheda non deve diventare un contratto con il futuro. Una condizione che non avevi previsto può rendere sensato riaprire la scelta. In quel caso non è necessario forzare l’evento dentro un indicatore inadatto. Scrivi invece che cosa è cambiato e perché il nuovo fatto conta. La qualità del registro si vede dalla possibilità di dissentire con un motivo concreto, non dal numero di volte in cui il team conferma le decisioni già prese."
    },
    {
      "type": "h2",
      "text": "Proposta, decisione attiva e scelta sostituita"
    },
    {
      "type": "p",
      "text": "Il [Ministero della Giustizia britannico documenta nel proprio portale tecnico](https://dev.developer-portal.service.justice.gov.uk/docs/analytical-platform/adrs/adr-000-record-architecture-decisions) un sistema con stati che distinguono una proposta da una scelta accettata. Lo stesso principio applicato in una piccola azienda impedisce che una bozza trovata in una cartella sembri una regola operativa. Se il registro contiene sia ipotesi sia scelte applicabili, ogni riga deve dichiararlo. Un’etichetta sola in cima alla pagina non basta se poi il titolo copiato in chat perde lo stato."
    },
    {
      "type": "p",
      "text": "Quando una scelta cambia, non cancellare la vecchia scheda e non riscriverla come se fosse sempre esistita quella nuova. Indica che è stata sostituita, da quale scelta e con quale decorrenza. Se la coda unica diventa la regola stabile ma cambia il modo di trattare gli allegati, puoi conservare la parte ancora valida e citare la nuova decisione per l’eccezione. Chi controlla un caso precedente può così ricostruire la regola che valeva alla data del caso."
    },
    {
      "type": "p",
      "text": "Puoi correggere un errore materiale senza creare una procedura notarile per ogni refuso. Se invece cambia l’autorizzazione, il perimetro o il criterio che giustificava la decisione, rendilo visibile. Non confondere la data dell’ultima modifica del file con la data in cui cambia il lavoro. Una regola decisa il 15 per entrare in vigore il 22 deve dire entrambe le cose. Altrimenti una persona che trova il documento prima del 22 potrebbe applicarla giorni prima degli altri."
    },
    {
      "type": "h2",
      "text": "Come trovare e mantenere il registro"
    },
    {
      "type": "p",
      "text": "Un foglio con indice e link va bene se tutte le persone interessate possono consultarlo nel posto in cui lavorano già. Non occorre scegliere un nuovo software per conservare le prime cinque decisioni. Serve un indirizzo stabile, un modo per filtrare per area e una convenzione per i titoli. Evita che copia, allegato e versione corrente vivano in tre posti senza rimandi. Se condividi una modifica in chat, metti il collegamento al documento corrente anziché incollare un testo che rimarrà vecchio."
    },
    {
      "type": "p",
      "text": "Le prove non devono essere aperte a un pubblico più ampio di quello che già può consultarle. Nel registro è spesso sufficiente scrivere che il campione esiste e riferire il risultato aggregato, lasciando autorizzazioni e documenti originali nella sede appropriata. Non copiare messaggi di clienti, contratti o condizioni individuali solo per rendere la scheda più completa. Se una conclusione richiede allegati riservati, spiega che chi non può vederli deve chiedere al responsabile, senza includere dettagli che non gli servono."
    },
    {
      "type": "p",
      "text": "A differenza del [passaggio di consegne](/blog/passaggio-consegne-ferie-pmi), che trasferisce attività aperte, il registro conserva le ragioni di una scelta condivisa. Per iniziare, scegli una decisione ancora attiva che produce oggi una domanda ricorrente. Ricostruiscila con chi l’ha presa e fai leggere solo la scheda a una persona che non era presente. Chiedile che cosa deve fare domani, quando deve chiedere un’eccezione e dove può controllare se le condizioni sono cambiate. Le risposte sbagliate sono un test del documento, non dell’intelligenza del lettore. Aggiungi ciò che manca e rimuovi il testo che, pur accurato, non influenza nessuna di queste risposte."
    },
    {
      "type": "p",
      "text": "Dopo un mese controlla se il registro viene trovato e citato quando serve, non quante schede sono state create. Un segnale utile è che qualcuno abbia consultato una decisione prima di chiedere di rifare lo stesso confronto. Un altro è che un collega abbia trovato il motivo per cui una condizione non vale più e abbia portato un aggiornamento circostanziato. Se il foglio viene aperto soltanto da chi lo scrive, semplifica l’accesso e collega le schede alle procedure operative: aumentare il numero di pagine non risolve il problema."
    },
    {
      "type": "h2",
      "text": "Una prova di lettura alla cieca"
    },
    {
      "type": "p",
      "text": "Prendi una scheda una settimana dopo averla scritta. Nascondi il nome del progetto e l’elenco dei presenti. Leggi la domanda e la risposta come se ti fossero state inoltrate in un estratto. Se non riesci a riconoscere quale regola applicare, il problema può stare nel verbo: «valutiamo», «potremmo» e «adottiamo da lunedì» hanno conseguenze diverse. Rendere esplicito il verbo aiuta più che aggiungere un altro campo al modello."
    },
    {
      "type": "p",
      "text": "Verifica anche che la motivazione spieghi la rinuncia più importante. Una scelta che guadagna semplicità spesso rinuncia a una parte di autonomia locale; una scelta che evita un passaggio rischioso può lasciare aperto un costo di coordinamento. Se la scheda mostra soltanto i vantaggi, chi la leggerà non saprà se uno svantaggio emerso fosse previsto o se rappresenti una scoperta che cambia il quadro. La conseguenza più scomoda è spesso la notizia più utile da conservare."
    },
    {
      "type": "p",
      "text": "Infine, controlla il passaggio da decisione a prova. Nell’esempio la prova non finisce quando qualcuno attiva la coda: finisce quando si possono contare pratiche, doppioni e richieste ancora senza un referente, con lo stesso significato della settimana iniziale. Se quei dati non si raccolgono, scrivi che la decisione è stata applicata ma non ancora valutata. Questa separazione consente di ripartire dal punto giusto senza confondere il lavoro eseguito con il risultato ottenuto."
    }
  ]
};
