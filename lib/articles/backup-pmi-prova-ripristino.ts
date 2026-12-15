import type { Article } from "../article-types";

export const articleBackupPMI: Article = {
  "slug": "backup-pmi-prova-ripristino",
  "title": "Backup in una PMI: come verificare che si riesca davvero a ripartire",
  "seoTitle": "Backup PMI: come fare una prova di ripristino",
  "excerpt": "Un esempio pratico per misurare quanti dati mancano, quanto tempo serve per riprendere il lavoro e che cosa non hai ancora verificato.",
  "date": "2026-12-15",
  "readingTime": "11 min",
  "category": "Metodo",
  "author": "Florin Andriciuc",
  "cover": "/blog/covers/backup-pmi-prova-ripristino.webp",
  "coverAlt": "Un portatile, un disco esterno e una mano che controlla i documenti su una scrivania.",
  "coverCaption": "Immagine illustrativa generata con IA.",
  "body": [
    {
      "type": "p",
      "text": "Un backup è utile quando permette di tornare a lavorare, non quando il pannello mostra soltanto una spunta verde. Per verificare che una piccola impresa sappia ripartire, scegli un'attività precisa, ripristina una copia in un ambiente separato e fai svolgere a una persona un compito vero con dati fittizi o autorizzati. Registra quanto indietro devi tornare, quanto tempo impieghi e che cosa rimane inutilizzabile. Non serve simulare un incidente sul sistema in produzione. Serve dimostrare, in condizioni controllate, che i dati recuperati bastano per riprendere almeno il lavoro dichiarato."
    },
    {
      "type": "h2",
      "text": "Parti da un lavoro da riprendere"
    },
    {
      "type": "p",
      "text": "La domanda iniziale non è «di quanti gigabyte abbiamo una copia?». È «che cosa deve riuscire a fare l'ufficio entro la prima mezza giornata?». Una piccola azienda può scegliere di rispondere alle richieste già assegnate, preparare le consegne del giorno oppure recuperare gli ordini confermati. Sono attività che hanno confini chiari. «Tornare operativi», al contrario, può voler dire cose diverse per chi gestisce le vendite, per chi prepara il materiale e per chi si occupa degli accessi."
    },
    {
      "type": "p",
      "text": "Supponiamo che l'attività prioritaria sia preparare le spedizioni del mattino. Il risultato non è aprire una cartella con un elenco ordini. È riuscire a distinguere spedizioni confermate e sospese, ricostruire gli allegati utili e far firmare a una persona autorizzata una lista pronta per il magazzino. Nel test non si manda nulla all'esterno. La lista rimane nell'ambiente di prova, con etichette che impediscono di confonderla con un documento da usare davvero."
    },
    {
      "type": "p",
      "text": "Definisci anche un'attività che non è inclusa. Per esempio, poter preparare quella lista non prova che l'azienda possa emettere fatture, incassare o recuperare un appuntamento dal calendario. Questa esclusione è una tutela contro l'ottimismo a fine prova. Se il verbale dice «ripresa delle spedizioni confermate», non va trasformato in «ripresa di tutti i processi». Un test piccolo che dimostra una capacità precisa vale più di un test grande di cui nessuno è in grado di dire che cosa abbia controllato."
    },
    {
      "type": "h2",
      "text": "Dai un numero a due domande diverse"
    },
    {
      "type": "p",
      "text": "Il primo numero riguarda i dati: quanti minuti o quante ore di lavoro recente puoi perdere o ricostruire prima di rendere impraticabile il processo? È il senso del punto di ripristino atteso. Il secondo riguarda il tempo: quanto può rimanere ferma l'attività prima che il ritardo diventi inaccettabile? È il senso del tempo di ripristino atteso. Sono domande diverse perché puoi recuperare una copia molto recente e impiegare ore a renderla disponibile, oppure riaprire rapidamente una copia troppo vecchia."
    },
    {
      "type": "p",
      "text": "Non scegliere le soglie in base alla frequenza già impostata nel servizio. Partire da «abbiamo una copia notturna, quindi un giorno va bene» scambia un limite tecnico per una decisione aziendale. Chiedi invece quanto lavoro viene inserito tra due copie e se esiste una fonte indipendente per ricostruirlo. Se tre persone aggiornano lo stato degli ordini contemporaneamente, perdere due ore può voler dire decine di verifiche. Se in quelle due ore non entra niente, una copia più vecchia può ancora bastare per il compito definito."
    },
    {
      "type": "p",
      "text": "Fissa anche l'istante da cui parte il cronometro. Se l'azienda impiega mezz'ora a capire chi è autorizzato a dichiarare il blocco, azzerare il tempo quando il tecnico apre il pannello nasconde proprio quella mezz'ora. In una simulazione annunciata non puoi misurare fedelmente il tempo di rilevamento di un incidente inatteso. Puoi però misurare il tragitto dalla dichiarazione del blocco alla consegna del primo risultato controllato, e annotare ciò che è rimasto fuori."
    },
    {
      "type": "h2",
      "text": "Verifica dati e dipendenze nell'ambiente separato"
    },
    {
      "type": "p",
      "text": "La prova deve avvenire in un ambiente di test, con autorizzazioni e dati adeguati. Un esercizio su record sintetici è spesso il punto di partenza più semplice, perché consente di inserire eccezioni note, contare i risultati e non allargare la circolazione di dati dei clienti. Non copiare file reali in un servizio nuovo o sul dispositivo personale per comodità. Se il responsabile autorizza un test con dati effettivi, deve anche chiarire chi può vederli, come vengono protetti e quando il materiale di prova sarà rimosso."
    },
    {
      "type": "p",
      "text": "Prepara un piccolo insieme di riscontri prima di cominciare: un ordine sospeso, uno confermato con due allegati, uno con una modifica successiva e una riga di cui conosci la provenienza. Per ciascuno scrivi il risultato atteso. Contare le righe dopo il recupero è utile, ma è solo il primo controllo. Una copia può contenere lo stesso numero di ordini e aver perso il legame con la versione corretta di un allegato. Quando l'allegato cambia la consegna, questo è un errore operativo anche se le righe sono tutte presenti."
    },
    {
      "type": "p",
      "text": "Controlla infine ciò che sta attorno ai dati. Serve una persona che possa accedere senza usare l'identità di un collega assente. Servono un programma in grado di leggere il formato, le informazioni su quale copia scegliere e un modo per identificare la versione corretta dei dati. Una copia custodita altrove può essere una risorsa preziosa, ma non compensa un account di recupero non disponibile o un formato che soltanto il sistema fermo sa aprire. Annota queste dipendenze invece di risolverle in silenzio durante l'esercizio."
    },
    {
      "type": "h2",
      "text": "Un esempio ipotetico con tre verdetti"
    },
    {
      "type": "p",
      "text": "Una PMI immaginaria vuole produrre la lista spedizioni entro due ore dalla dichiarazione di indisponibilità e perdere al massimo un'ora di aggiornamenti. Il fermo simulato è alle 10:00. L'ultima copia sana verificata è delle 08:40. Dalla copia mancano quindi fino a ottanta minuti di aggiornamenti: il limite di sessanta minuti non è rispettato, anche se il software offre un messaggio di recupero riuscito. In questo esempio la copia è valida, ma non è abbastanza recente per il traguardo fissato."
    },
    {
      "type": "p",
      "text": "Dopo ottantacinque minuti la cartella è consultabile. Servono ancora quindici minuti per associare gli allegati agli ordini e venticinque per controllare dieci spedizioni, comprese due righe sospese. La lista verificata è disponibile alle 12:05, dopo centoventicinque minuti. Il limite operativo di centoventi minuti è superato di cinque. Fermare il cronometro a ottantacinque avrebbe premiato l'apertura dei file, non la ripresa del lavoro. Non avrebbe nemmeno misurato l'attività di verifica che protegge da una consegna sbagliata."
    },
    {
      "type": "p",
      "text": "C'è un terzo risultato. Nove spedizioni sono ricostruibili, mentre una resta sospesa perché il riferimento all'allegato non è verificabile. L'addetto la isola, non la tratta come valida per far tornare il totale. Il verbale distingue quindi tre esiti: anzianità della copia fuori soglia, tempo complessivo fuori soglia, e processo parzialmente praticabile con un'eccezione identificata. Nessuno di questi numeri è una soglia consigliata per imprese reali. Servono a mostrare perché una sola casella spuntata non racconta il recupero."
    },
    {
      "type": "h2",
      "text": "Non sostituire le prove con un piano scritto"
    },
    {
      "type": "p",
      "text": "La [guida della CISA](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf) raccomanda di mantenere copie offline cifrate dei dati critici e di provarne regolarmente disponibilità e integrità in uno scenario di recupero. Questo principio non obbliga una PMI a costruire un esercizio enorme prima di capire se riesce ad aprire una copia. Invitando chi svolge il lavoro a verificare il primo risultato, la prova può essere più piccola e più severa nello stesso tempo. Il responsabile tecnico vede se il recupero funziona; il responsabile del processo vede se quel recupero è sufficiente."
    },
    {
      "type": "p",
      "text": "Come nel [passaggio di consegne di una PMI](/blog/passaggio-consegne-ferie-pmi), conta che chi subentra possa agire senza istruzioni a voce. Un piano scritto aiuta quando dice dove iniziare, chi decide e che cosa non fare. Non basta se non viene usato durante la prova. Fai trovare alla persona incaricata solo le istruzioni che avrebbe davvero a disposizione, e non anticipare a voce i passaggi mancanti. Se si blocca perché non conosce il nome della copia o il criterio con cui scegliere la data, il blocco è un risultato utile. Correggere il documento dopo il test riduce una dipendenza che altrimenti sarebbe rimasta invisibile."
    },
    {
      "type": "p",
      "text": "Non replicare un incidente o bloccare i colleghi per rendere l'esercizio più realistico. Una simulazione sicura può verificare i passaggi essenziali senza rischiare di sovrascrivere i dati correnti o spedire documenti. Se una parte non può essere dimostrata senza toccare la produzione, riportala come non verificata. In casi delicati serve il coinvolgimento di chi gestisce il servizio o della sicurezza aziendale, e l'esercizio va concordato con anticipo. Il limite scelto non va superato in nome della completezza del verbale."
    },
    {
      "type": "h2",
      "text": "Distingui la copia dall'operatività"
    },
    {
      "type": "p",
      "text": "Una cartella sincronizzata è comoda per continuare un lavoro tra dispositivi. Ma la comodità di sincronizzazione non dimostra che tu possa risalire al contenuto precedente quando un file viene cancellato, alterato o reso non leggibile. Anche le funzioni di cronologia e recupero dipendono dalle regole del servizio e dal tipo di dato. La domanda da porre è concreta: quale versione è stata recuperata, da quale data, e a quali persone era accessibile quando l'originale non era disponibile?"
    },
    {
      "type": "p",
      "text": "Lo stesso vale per un esportatore. Un file contiene una fotografia utile, ma può non conservare allegati, note, relazioni o stati. Valuta il formato a partire dal lavoro da riprendere: per leggere un ordine può bastare un documento; per ricostruire la coda delle consegne può servire una struttura che lega ordine, righe e anomalie. Un archivio di consultazione non è necessariamente una copia che può essere ricaricata in un altro ambiente. Questo è un limite da annotare, non un motivo per scartare qualsiasi esportazione."
    },
    {
      "type": "p",
      "text": "Il risultato può evidenziare che la priorità è rendere leggibili due colonne, non comprare subito un sistema più costoso. Oppure può mostrare che il sistema attuale è adeguato come archivio ma non per una ripartenza in due ore. In entrambi i casi il test rende più precisa la conversazione con chi fornisce il servizio. Invece di chiedere genericamente se i dati sono protetti, puoi chiedere quale copia è disponibile, quali dipendenze comprende e quando potrai provare di nuovo il passaggio mancante."
    },
    {
      "type": "h2",
      "text": "Chiudi con un verbale che cambi qualcosa"
    },
    {
      "type": "p",
      "text": "Un verbale breve dovrebbe indicare attività provata, orario del fermo simulato, momento della copia disponibile, momento della prima consegna utilizzabile ed eccezioni ancora aperte. Dovrebbe anche dire se il test ha escluso ripristino di altri strumenti, integrità storica o avvisi a clienti. Se il cronometro si è fermato perché un collega ha trovato una scorciatoia, descrivila: una soluzione una tantum non equivale a una procedura che regge in sua assenza. Tieni il verbale in un posto accessibile alle persone autorizzate anche quando il sistema principale non funziona."
    },
    {
      "type": "p",
      "text": "Scegli una sola correzione prioritaria e una persona che possa farla. Nell'esempio delle spedizioni potrebbe essere aumentare la frequenza utile delle copie, dimostrare una via alternativa per ricostruire gli aggiornamenti o ridurre il tempo del controllo allegati. Per decidere, confronta il tempo richiesto con il danno che il ritardo genera nel lavoro. Una correzione elegante che non cambia la prima consegna può venire dopo. La correzione che impedisce di confondere un ordine sospeso con uno confermato ha invece un valore immediato."
    },
    {
      "type": "p",
      "text": "Programma una nuova prova dopo quel cambiamento e ripeti lo stesso compito con una piccola variante. Se prima avevi un allegato mancante, introduci un allegato presente ma vecchio, senza dire in anticipo quale sia. Il confronto sarà utile solo se le condizioni principali restano stabili e se il dato nuovo obbliga davvero le persone a verificare invece di ripetere a memoria. Conserva lo storico delle decisioni, non un punteggio astratto: a ogni giro dovresti sapere quale lavoro è dimostrato e quale resta da provare."
    },
    {
      "type": "p",
      "text": "Una prova riuscita non elimina il rischio di un episodio diverso. Ti dice però che una determinata squadra, in una configurazione nota, è riuscita a ripartire entro limiti espliciti. Questo è un risultato più concreto di una conferma automatica e anche più utile per scegliere investimenti. Quando devi decidere tra comprare più spazio, aggiornare una procedura o formare una seconda persona, sai quale ostacolo ha davvero fermato il lavoro e quale intervento puoi verificare con un nuovo esercizio."
    },
    {
      "type": "h2",
      "text": "Che cosa vale la pena verificare nel secondo giro"
    },
    {
      "type": "p",
      "text": "Una prova successiva non deve essere più complicata per forza. Puoi cambiare un presupposto alla volta: rendere indisponibile nel test la persona che conosce meglio il programma, scegliere una copia precedente o richiedere un ordine con una revisione tardiva. Annota prima quale risposta ti aspetti e quale risultato renderebbe necessario fermarsi. In questo modo distingui un miglioramento del procedimento da un effetto di familiarità con l'esercizio. Se tutto funziona soltanto quando il tecnico suggerisce quale archivio aprire, non hai ancora dimostrato che la squadra sappia ripartire con le istruzioni scritte."
    },
    {
      "type": "p",
      "text": "Una domanda finale aiuta a mantenere concreto il controllo: domani, con un processo diverso e gli stessi limiti di accesso, che cosa potremmo dimostrare senza aiuto esterno? La risposta può essere modesta. Anche una dichiarazione come «sappiamo ripristinare la lista degli ordini, ma dobbiamo ancora provare gli allegati» è utile a chi decide le priorità. Rende esplicita la differenza tra un'attività nota e una capacità solo presunta, senza trasformare la prova in un giudizio sulle persone."
    }
  ]
};
