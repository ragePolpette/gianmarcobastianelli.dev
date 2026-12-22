import type { Locale } from '../i18n';

/** Locale-neutral route of the services page; the Italian slug differs. */
export const servicesPath: Record<Locale, string> = {
  en: '/services/',
  it: '/servizi/',
};

export interface ServicePackage {
  name: string;
  price: string;
  detail: string;
  points: string[];
}

export interface ServicesContent {
  title: string;
  eyebrow: string;
  lead: string;
  description: string;
  intro: string[];
  packages: ServicePackage[];
  howTitle: string;
  how: string[];
  cta: string;
  ctaLink: string;
  note: string;
}

/**
 * Consulting packages and public prices, in one place: the services page and
 * the home block both read from here. Prices decided 2026-12-22, low end of
 * the Italian market, all public.
 */
export const services: Record<Locale, ServicesContent> = {
  it: {
    title: 'Servizi',
    eyebrow: 'Consulenza',
    lead: "AI integration per chi tratta dati sensibili, a prezzo fisso.",
    description:
      'Consulenza AI local-first: audit 690 €, prototipo da 2.900 €, integrazione in produzione da 4.900 €, consulenza 50 €/ora. I dati restano dove sono, l\'AI lavora sopra.',
    intro: [
      "Lavoro con aziende e studi che vorrebbero usare l'AI su documenti e dati interni, ma non possono mandarli a un servizio esterno. Contratti, dati clienti, documenti fiscali: il problema non è l'AI, è dove finiscono i dati.",
      "Io costruisco l'integrazione al contrario: i dati restano dove sono, l'AI lavora sopra. Modelli locali quando serve, anonimizzazione quando non basta.",
      "Se dall'analisi emerge che l'AI non ti serve, te lo dico. Mi è capitato di consigliare uno script da duecento righe invece di un progetto da migliaia di euro, e lo rifarei.",
    ],
    packages: [
      {
        name: 'Audit AI',
        price: '690 €',
        detail: 'Una settimana. Per capire se e dove l\'AI ti fa risparmiare tempo davvero.',
        points: [
          'Analisi di 2-3 processi candidati: documenti, ticket, ricerca interna, report',
          'Valutazione privacy e fattibilità tecnica per ciascuno',
          'Piano concreto: cosa costruire, in che ordine, con che costi',
          'Documento di 5-8 pagine + call di presentazione di 1 ora',
        ],
      },
      {
        name: 'Prototipo local-first',
        price: 'da 2.900 €',
        detail: '2-4 settimane. Un caso d\'uso vero, funzionante sui tuoi dati, senza esporli.',
        points: [
          'Ricerca semantica su documenti interni, assistente su ticket e knowledge base, anonimizzazione automatica, estrazione dati da PDF e fatture',
          'Modelli locali (Ollama) o provider a tua scelta, con anonimizzazione dove serve',
          'Integrazione con i sistemi che hai già: database, gestionale, cartelle condivise',
          'Prototipo funzionante, documentazione e sessione di passaggio',
        ],
      },
      {
        name: 'Integrazione in produzione',
        price: 'da 4.900 €',
        detail: 'Dal prototipo al sistema che il team usa ogni giorno.',
        points: [
          'Hardening, autenticazione, logging, monitoraggio',
          'Deploy sulla tua infrastruttura o VPS',
          'Formazione del team e supporto per il primo mese',
          'Tempi da definire dopo audit o prototipo',
        ],
      },
      {
        name: 'Consulenza a ore',
        price: '50 €/ora',
        detail: 'Minimo 4 ore, anche da remoto.',
        points: [
          'Revisioni tecniche e scelte architetturali',
          'Second opinion su fornitori AI',
          'Affiancamento al tuo team',
        ],
      },
      {
        name: 'Siti e app',
        price: 'su preventivo',
        detail: 'Siti vetrina, landing, piccole app gestionali.',
        points: ['Prezzo fisso concordato prima, niente sorprese'],
      },
    ],
    howTitle: 'Come lavoro',
    how: [
      'Prezzo fisso per pacchetto, concordato prima di iniziare.',
      'Aggiornamenti settimanali brevi, senza riunioni inutili.',
      'Codice e documentazione tuoi, nessun lock-in: se domani vuoi continuare da solo o con un altro fornitore, puoi.',
      "Niente hype: se una cosa si risolve con uno script invece che con l'AI, te lo dico.",
    ],
    cta: 'Scrivimi cosa ti blocca, non la soluzione che hai in mente. Se posso aiutarti te lo dico, e ti dico anche quanto costa.',
    ctaLink: 'Contatti',
    note: 'Prezzi IVA esclusa se applicabile. Disponibilità limitata: lavoro su un progetto alla volta.',
  },
  en: {
    title: 'Services',
    eyebrow: 'Consulting',
    lead: 'AI integration for sensitive data, at a fixed price.',
    description:
      'Local-first AI consulting: audit €690, prototype from €2,900, production integration from €4,900, consulting €50/hour. Your data stays where it is; the AI works on top of it.',
    intro: [
      'I work with companies and firms that would like to use AI on internal documents and data, but cannot send them to an external service. Contracts, client data, fiscal documents: the problem is not the AI, it is where the data ends up.',
      'I build the integration the other way round: the data stays where it is, the AI works on top of it. Local models when needed, anonymization when that is not enough.',
      "If the analysis shows you don't need AI, I'll tell you. I have recommended a two-hundred-line script instead of a project worth thousands of euros, and I would do it again.",
    ],
    packages: [
      {
        name: 'AI audit',
        price: '€690',
        detail: 'One week. To work out whether and where AI actually saves you time.',
        points: [
          'Analysis of 2-3 candidate processes: documents, tickets, internal search, reports',
          'Privacy and technical feasibility assessment for each',
          'A concrete plan: what to build, in what order, at what cost',
          'A 5-8 page document plus a one-hour presentation call',
        ],
      },
      {
        name: 'Local-first prototype',
        price: 'from €2,900',
        detail: '2-4 weeks. One real use case, working on your data, without exposing it.',
        points: [
          'Semantic search over internal documents, an assistant over tickets and knowledge bases, automatic anonymization, data extraction from PDFs and invoices',
          'Local models (Ollama) or a provider of your choice, with anonymization where needed',
          'Integration with the systems you already have: database, ERP, shared folders',
          'A working prototype, documentation and a handover session',
        ],
      },
      {
        name: 'Production integration',
        price: 'from €4,900',
        detail: 'From prototype to the system the team uses every day.',
        points: [
          'Hardening, authentication, logging, monitoring',
          'Deployment on your infrastructure or VPS',
          'Team training and support for the first month',
          'Timeline defined after the audit or prototype',
        ],
      },
      {
        name: 'Hourly consulting',
        price: '€50/hour',
        detail: 'Minimum 4 hours, remote is fine.',
        points: [
          'Technical reviews and architecture choices',
          'Second opinions on AI vendors',
          'Working alongside your team',
        ],
      },
      {
        name: 'Websites and apps',
        price: 'on quote',
        detail: 'Showcase sites, landing pages, small management apps.',
        points: ['Fixed price agreed up front, no surprises'],
      },
    ],
    howTitle: 'How I work',
    how: [
      'Fixed price per package, agreed before starting.',
      'Short weekly updates, no useless meetings.',
      'Code and documentation are yours, no lock-in: if tomorrow you want to continue alone or with another vendor, you can.',
      "No hype: if something is better solved with a script than with AI, I'll tell you.",
    ],
    cta: "Tell me what's blocking you, not the solution you have in mind. If I can help, I'll tell you, and I'll tell you what it costs too.",
    ctaLink: 'Contact',
    note: 'Prices exclude VAT where applicable. Limited availability: I work on one project at a time.',
  },
};
