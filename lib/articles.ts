import { articleValutazioneFornitori } from "./articles/valutazione-fornitori-pmi-puntualita-qualita";
import { articleMakeOrBuy } from "./articles/esternalizzare-attivita-aziendali-make-or-buy-pmi";
import { articleNuovoListino } from "./articles/aumentare-prezzi-nuovo-listino-clienti-pmi";
import { articleRichiesteInterne } from "./articles/regole-richieste-interne-urgenti-pmi";
import { articleProvaAssunzioneUfficio } from "./articles/prova-pratica-selezione-prima-assunzione-ufficio";
import { articlePreMortem } from "./articles/pre-mortem-lancio-progetto-pmi";
import { articleRitiroServizio } from "./articles/ritirare-servizio-catalogo-clienti-pmi";
import { articleOrdineMinimo } from "./articles/ordine-minimo-pmi-costo-ordini-piccoli";
import { articlePersonalizzazioni } from "./articles/personalizzazioni-clienti-opzioni-catalogo-pmi";
import { articleErroriOperativi } from "./articles/errori-operativi-ricorrenti-pmi";
import { articleLimiteLavori } from "./articles/limite-lavori-aperti-pmi";
import { articleDisservizioClienti } from "./articles/comunicare-disservizio-clienti-pmi";
import { articleIntervisteClienti } from "./articles/interviste-clienti-pmi";
import { articleRegistroDecisioni } from "./articles/registro-decisioni-pmi";
import { growthArticles } from "./growth-articles";
import { articleValutareProgettoAi } from "./articles/valutare-progetto-ai";
import type { Article } from "./article-types";
// Pezzi in prima persona (storia / opinione). Su questo dominio NON pubblichiamo
// guide how-to: quelle vivono sui siti dei brand, altrimenti ci cannibalizziamo.
import { articleEdiliziaInCloud } from "./articles/edilizia-in-cloud";
import { articleMarketingEdile } from "./articles/marketing-edile";
import { articleVenditaEdile } from "./articles/vendita-edile";
import { articleNumeriInEdilizia } from "./articles/numeri-in-edilizia";
import { articleComeHoIniziato } from "./articles/come-ho-iniziato";
import { articlePercheSetteBrand } from "./articles/perche-sette-brand";
import { articlePercheNonSiDigitalizzano } from "./articles/perche-non-si-digitalizzano";
import { articleAiInCantiere } from "./articles/ai-in-cantiere";
import { articleDaQualeLevaPartire } from "./articles/da-quale-leva-partire";
import { articleMarketingEdileFuffa } from "./articles/marketing-edile-fuffa";
import { articleVendereSenzaSvendere } from "./articles/vendere-senza-svendere";
// Articoli PROGRAMMATI (escono da soli alla loro data, 3 a settimana —
// vedi docs/calendario-editoriale.md e publishedArticles() qui sotto).
import { articlePrezzoGiusto } from "./articles/prezzo-giusto-in-edilizia";
import { articleImpresaCheDependeDaTe } from "./articles/impresa-che-dipende-da-te";
import { articleRiunioniRicorrenti } from "./articles/ridurre-riunioni-ricorrenti-pmi";
import { articleBackupPMI } from "./articles/backup-pmi-prova-ripristino";
import { articleDipendenzaCliente } from "./articles/dipendenza-cliente-principale-pmi";
import { articleConsegneFerie } from "./articles/passaggio-consegne-ferie-pmi";
import { articleAbbonamentiSoftware } from "./articles/gestire-abbonamenti-software-pmi-rinnovi";
import { articleProgettoPilota } from "./articles/quando-fermare-progetto-pilota-pmi";
import { articleDelegaOperativa } from "./articles/delega-operativa-pmi-limiti-approvazioni";
import { articleScegliereIClienti } from "./articles/scegliere-i-clienti";
import { articleSopralluogoEVendita } from "./articles/sopralluogo-e-vendita";
import { articleCosaNonFareiFareAllAi } from "./articles/cosa-non-farei-fare-all-ai";
import { articleQuantoCostaUnOra } from "./articles/quanto-costa-un-ora-di-squadra";
import { articlePrimoDipendente } from "./articles/primo-dipendente";
import { articlePassaparolaNonStrategia } from "./articles/passaparola-non-strategia";
import { articleCosaGuardoPrimaDellaCrescita } from "./articles/cosa-guardo-prima-della-crescita";
// Articoli lunghi keyword-driven (ricerca keyword: docs/keyword-research-2026-08.md)
import { articleComeFarCrescere } from "./articles/come-far-crescere-impresa-edile";
import { articleQuantoGuadagna } from "./articles/quanto-guadagna-impresa-edile";
import { articleDigitalizzareImpresa } from "./articles/digitalizzare-impresa-edile";
// Infornata settembre (7-25 set): angoli marketing/vendita in prima persona
// che rimandano ai brand per la parte operativa (anti-cannibalizzazione).
import { articleQuantoSpendevoInPubblicita } from "./articles/quanto-spendevo-in-pubblicita";
import { articleFollowUpCheNonFacevo } from "./articles/follow-up-che-non-facevo";
import { articleIncassareNonEGuadagnare } from "./articles/incassare-non-e-guadagnare";
import { articleErroreDiMarketing } from "./articles/errore-di-marketing-imprese-edili";
import { articleCantierePersoDiVista } from "./articles/cantiere-perso-di-vista";
import { articleFotoDeiCantieri } from "./articles/foto-dei-cantieri";
import { articleSubappaltoPattiChiari } from "./articles/subappalto-patti-chiari";
import { articleBurocraziaEdileEAi } from "./articles/burocrazia-edile-e-ai";
import { articlePercheDicoDiNo } from "./articles/perche-dico-di-no";

export type { Article, Block } from "./article-types";

const baseArticles: Article[] = [
  {
    slug: "preventivo-edile-excel-perche-ho-smesso",
    title: "Perché ho smesso di fare il preventivo su Excel (e cosa uso oggi)",
    excerpt:
      "Per anni ho preventivato di notte su fogli Excel che si rompevano da soli. Ecco cosa mi è costato davvero e come ho risolto il problema alla radice.",
    seoTitle: "Perché ho smesso di fare i preventivi su Excel",
    date: "2026-07-14",
    updated: "2026-08-06",
    readingTime: "6 min",
    category: "Gestione",
    relatedProject: "edilizia-in-cloud",
    body: [
      {
        type: "p",
        text: "Te lo dico da imprenditore, non da venditore di software: per anni ho fatto i preventivi come li fai tu adesso. La sera, dopo il cantiere, aprivo un file Excel copiato dal preventivo del mese prima. Cambiavo due numeri, dimenticavo di aggiornare i prezzi dei materiali, salvavo con un nome tipo \"preventivo_Rossi_DEF_2_vero.xlsx\" e speravo di aver fatto bene i conti.",
      },
      {
        type: "p",
        text: "Non era un problema di ordine. Era un problema di soldi. E ci ho messo troppo tempo a capirlo.",
      },
      { type: "h2", text: "Quanto costa davvero un preventivo su Excel" },
      {
        type: "p",
        text: "Il costo vero non è il tempo che ci passi la sera. Quello lo vedi. Il costo che non vedi è tutto il resto:",
      },
      {
        type: "ul",
        items: [
          "I prezzi dei materiali fermi a sei mesi fa, mentre il fornitore ha ritoccato tutto tre volte.",
          "Le voci di manodopera messe \"a occhio\", che ti mangiano il margine senza che tu te ne accorga.",
          "Il preventivo che parte senza sapere se su quella commessa ci guadagni o ci rimetti.",
          "Zero storico: ogni preventivo è un'isola, non impari niente da quelli vecchi.",
        ],
      },
      {
        type: "quote",
        text: "Un preventivo non serve a farti prendere il lavoro. Serve a farti prendere il lavoro giusto, al prezzo giusto.",
      },
      { type: "h2", text: "Il punto non è Excel. È che non hai un sistema" },
      {
        type: "p",
        text: "Il foglio di calcolo è solo il sintomo. Il problema è che preventivo, commessa, materiali, fatture e incassi vivono in posti diversi — un file qui, un blocco note lì, WhatsApp per il resto. Così non hai mai il quadro. E se non hai il quadro, non decidi: tiri a indovinare.",
      },
      {
        type: "p",
        text: "Quando ho smesso di rattoppare e ho deciso di costruire un sistema unico, è nato [EdiliziaInCloud](/ecosistema/edilizia-in-cloud). Non perché mancasse \"un altro gestionale\", ma perché quelli che c'erano erano fatti per i contabili, non per chi la mattina è in cantiere con gli stivali infangati.",
      },
      { type: "h2", text: "Cosa uso oggi (e cosa cambia)" },
      {
        type: "p",
        text: "Oggi il preventivo parte da un listino aggiornato, con manodopera e materiali reali. Quando il cliente firma, quel preventivo diventa una commessa: da lì vedo avanzamento, costi veri contro preventivati, DDT, magazzino e fattura. In un posto solo. E soprattutto: so, prima di firmare, se su quel lavoro ci guadagno.",
      },
      {
        type: "p",
        text: "Non ti sto dicendo di comprare un software. Ti sto dicendo di smettere di lavorare al buio. Che tu lo faccia con EdiliziaInCloud o in un altro modo, il salto è quello: passare dal foglio che ti dice \"quanto costa\" al sistema che ti dice \"quanto ci guadagni\". E se il tuo problema non è il preventivo ma il margine, ne ho scritto qui: [l'impresa edile non ha un problema di lavoro, ha un problema di margine](/blog/impresa-edile-problema-di-margine-non-di-lavoro).",
      },
    ],
    faq: [
      {
        q: "Excel va bene per iniziare?",
        a: "Per il primissimo preventivo sì. Ma nel momento in cui gestisci più commesse insieme, Excel smette di proteggerti: non ti dice se stai marginando e non tiene lo storico. Da lì in poi ti costa più di quanto ti fa risparmiare.",
      },
      {
        q: "Cambiare gestionale non è complicato?",
        a: "La parte difficile non è il software: è decidere di avere un metodo. Un buon gestionale per l'edilizia deve partire da come lavori tu — preventivo, cantiere, fattura — non costringerti a diventare un ragioniere.",
      },
    ],
  },
  {
    slug: "impresa-edile-problema-di-margine-non-di-lavoro",
    title: "L'impresa edile non ha un problema di lavoro. Ha un problema di margine",
    excerpt:
      "Fatturi tanto ma a fine anno non resta niente? Non ti serve più lavoro. Ti serve capire dove si perde l'utile. Ecco come guardo i numeri di un'impresa edile.",
    seoTitle: "L'impresa edile ha un problema di margine, non di lavoro",
    seoDescription:
      "Fatturi tanto ma a fine anno non resta niente? Non ti serve più lavoro: ti serve capire dove si perde l'utile. Come guardo i numeri di un'impresa edile.",
    date: "2026-07-09",
    updated: "2026-08-06",
    readingTime: "7 min",
    category: "Numeri",
    relatedProject: "numeri-in-edilizia",
    body: [
      {
        type: "p",
        text: "C'è una frase che sento in ogni cantiere d'Italia: \"Lavoro, lavoro, lavoro… ma alla fine dell'anno non mi resta niente\". La reazione istintiva è una sola: prendere altro lavoro. È esattamente la mossa sbagliata.",
      },
      {
        type: "p",
        text: "Se prendi altro lavoro senza sapere quanto margini, stai solo aumentando la velocità con cui perdi soldi. Più commesse, più caos, stesso utile — o peggio.",
      },
      { type: "h2", text: "Fatturato è vanità. Utile è realtà" },
      {
        type: "p",
        text: "L'imprenditore edile è quasi sempre orgoglioso del fatturato. \"Quest'anno ho fatto un milione e due\". Bello. Ma il fatturato è la cifra più inutile che esista se non sai cosa c'è sotto. Un milione di fatturato con l'8% di margine ti lascia in tasca meno di 500.000 di fatturato al 25%. Lavori il doppio per guadagnare la metà.",
      },
      {
        type: "quote",
        text: "Non è ricca l'impresa che fattura di più. È ricca l'impresa che, su ogni commessa, sa quanto le resta.",
      },
      { type: "h2", text: "I tre numeri che nessuno guarda (e dovrebbe)" },
      {
        type: "ul",
        items: [
          "Margine di commessa: quanto resta su ogni singolo cantiere, dopo materiali, manodopera e subappalti reali. Non stimati: reali.",
          "Costi di struttura: quanto ti costa tenere aperta l'impresa ogni mese, anche se non apri un cantiere. Ufficio, mezzi, amministrazione, tu.",
          "Punto di pareggio: quanto devi fatturare, con il tuo margine medio, solo per non rimetterci.",
        ],
      },
      {
        type: "p",
        text: "Se non conosci questi tre numeri, stai guidando un camion di notte senza fari. Magari arrivi. Magari finisci nel fosso. Ma non lo stai decidendo tu.",
      },
      { type: "h2", text: "Il controllo di gestione non è roba da grandi imprese" },
      {
        type: "p",
        text: "C'è questa idea che il controllo di gestione sia una cosa da multinazionali, con l'ufficio pieno di analisti. Falso. Il controllo di gestione è semplicemente rispondere a una domanda: \"Su questo lavoro, ci guadagno o ci rimetto?\". E rispondere prima di firmare, non a fattura pagata.",
      },
      {
        type: "p",
        text: "È per questo che ho costruito [Numeri in Edilizia](/ecosistema/numeri-in-edilizia): per dare all'imprenditore edile un metodo pratico — non un corso di ragioneria — per leggere i propri numeri e trasformare il lavoro in utile. Perché lavorare tanto lo sai già fare. Il problema è farlo rendere. E se non sai da dove cominciare, [scrivimi](/consulenza): capiamo insieme da quale numero partire.",
      },
    ],
    faq: [
      {
        q: "Da dove parto se non ho mai fatto controllo di gestione?",
        a: "Da una commessa sola. Prendi l'ultimo cantiere chiuso e ricostruisci i costi veri: materiali, manodopera, subappalti. Confrontali con quello che avevi preventivato. La differenza tra i due numeri è la tua prima, vera lezione.",
      },
      {
        q: "Mi serve un commercialista o un software?",
        a: "Il commercialista ti dice cos'è successo l'anno scorso ai fini fiscali. Il controllo di gestione ti dice cosa sta succedendo adesso, commessa per commessa, per decidere oggi. Sono due cose diverse: ti serve la seconda.",
      },
    ],
  },
];

// Tutti gli articoli (anche quelli programmati nel futuro), ordinati per data.
export const articles: Article[] = [
  articleValutazioneFornitori,
  articleMakeOrBuy,
  articleNuovoListino,
  articleRichiesteInterne,
  articleProvaAssunzioneUfficio,
  articlePreMortem,
  articleRitiroServizio,
  articleOrdineMinimo,
  articlePersonalizzazioni,
  articleErroriOperativi,
  articleLimiteLavori,
  articleDisservizioClienti,
  articleIntervisteClienti,
  articleRegistroDecisioni,
  articleBackupPMI,
  articleDipendenzaCliente,
  articleConsegneFerie,
  articleAbbonamentiSoftware,
  articleRiunioniRicorrenti,
  articleProgettoPilota,
  articleDelegaOperativa,
  ...growthArticles,
  articleValutareProgettoAi,
  articleQuantoSpendevoInPubblicita,
  articleFollowUpCheNonFacevo,
  articleIncassareNonEGuadagnare,
  articleErroreDiMarketing,
  articleCantierePersoDiVista,
  articleFotoDeiCantieri,
  articleSubappaltoPattiChiari,
  articleBurocraziaEdileEAi,
  articlePercheDicoDiNo,
  articleComeFarCrescere,
  articleQuantoGuadagna,
  articleDigitalizzareImpresa,
  articlePrezzoGiusto,
  articleImpresaCheDependeDaTe,
  articleScegliereIClienti,
  articleSopralluogoEVendita,
  articleCosaNonFareiFareAllAi,
  articleQuantoCostaUnOra,
  articlePrimoDipendente,
  articlePassaparolaNonStrategia,
  articleCosaGuardoPrimaDellaCrescita,
  articleDaQualeLevaPartire,
  articleMarketingEdileFuffa,
  articleVendereSenzaSvendere,
  articleAiInCantiere,
  articlePercheSetteBrand,
  articlePercheNonSiDigitalizzano,
  articleComeHoIniziato,
  articleEdiliziaInCloud,
  articleVenditaEdile,
  articleMarketingEdile,
  articleNumeriInEdilizia,
  ...baseArticles,
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

/** Solo gli articoli già usciti. Le pagine che listano il blog DEVONO usare
 *  questa funzione (chiamata a render time, con ISR attivo): così gli articoli
 *  con data futura restano invisibili e compaiono da soli alla loro data,
 *  senza bisogno di un nuovo deploy. */
export function publishedArticles(): Article[] {
  const today = todayISO();
  return articles.filter((a) => a.date <= today);
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
