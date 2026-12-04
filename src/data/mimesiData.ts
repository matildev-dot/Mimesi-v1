export type ScopeOptionId =
  | 'brand_reputation'
  | 'corporate_press'
  | 'competitor'
  | 'sector_topics';

export type SourcesOptionId =
  | 'stampa_periodici'
  | 'web_agenzie'
  | 'radio_tv'
  | 'all_360';

export type InsightGoalOptionId =
  | 'relevant_only'
  | 'competitor_comparison'
  | 'volume_ave'
  | 'management_brief';

export type DeliveryOptionId =
  | 'periodic_report'
  | 'real_time_alerts'
  | 'dashboard_platform'
  | 'hybrid_mix';

export interface QuizAnswers {
  scope: ScopeOptionId | null;
  sources: SourcesOptionId | null;
  insightGoal: InsightGoalOptionId | null;
  delivery: DeliveryOptionId | null;
}

export interface LeadInfo {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  role: string;
  privacyAccepted: boolean;
}

export interface QuizOption<T extends string> {
  id: T;
  label: string;
  detail: string;
}

export interface QuizStepConfig<T extends string> {
  stepNumber: 1 | 2 | 3 | 4;
  shortLabel: string;
  key: keyof QuizAnswers;
  question: string;
  helper: string;
  options: QuizOption<T>[];
}

export const QUIZ_STEPS: [
  QuizStepConfig<ScopeOptionId>,
  QuizStepConfig<SourcesOptionId>,
  QuizStepConfig<InsightGoalOptionId>,
  QuizStepConfig<DeliveryOptionId>
] = [
  {
    stepNumber: 1,
    shortLabel: '01. Cosa monitorare',
    key: 'scope',
    question: 'Cosa vuoi monitorare?',
    helper: 'Seleziona l’area principale su cui impostare la raccolta delle fonti.',
    options: [
      {
        id: 'brand_reputation',
        label: 'Brand e reputazione',
        detail: 'Menzioni aziendali, sentiment, crisi e posizionamento del marchio.',
      },
      {
        id: 'corporate_press',
        label: 'Rassegna stampa corporate',
        detail: 'Copertura istituzionale su stampa nazionale, locale, web e broadcast.',
      },
      {
        id: 'competitor',
        label: 'Competitor',
        detail: 'Confronto della presenza mediatica, lanci prodotto e Share of Voice.',
      },
      {
        id: 'sector_topics',
        label: 'Settore e temi',
        detail: 'Normative, scenari di mercato, sostenibilità e trend verticali.',
      },
    ],
  },
  {
    stepNumber: 2,
    shortLabel: '02. Fonti',
    key: 'sources',
    question: 'Quali fonti ti interessano?',
    helper: 'Indica i canali media prioritari da includere nel perimetro di monitoraggio.',
    options: [
      {
        id: 'stampa_periodici',
        label: 'Stampa nazionale, locale e periodici',
        detail: 'Quotidiani, settimanali, mensili economici e testate verticali di settore.',
      },
      {
        id: 'web_agenzie',
        label: 'Web, blog e agenzie di stampa',
        detail: 'Portali news, testate online, lanci d’agenzia in tempo reale e blog.',
      },
      {
        id: 'radio_tv',
        label: 'Radio, TV e trasmissioni economiche',
        detail: 'Monitoraggio audio-video, telegiornali, approfondimenti e trascrizioni.',
      },
      {
        id: 'all_360',
        label: 'Copertura integrata a 360°',
        detail: 'Mix completo tra stampa, web, agenzie, radio/TV e social media.',
      },
    ],
  },
  {
    stepNumber: 3,
    shortLabel: '03. Informazioni',
    key: 'insightGoal',
    question: 'Quali informazioni vuoi ottenere?',
    helper: 'Scegli il livello di sintesi e analisi più utile per il tuo lavoro.',
    options: [
      {
        id: 'relevant_only',
        label: 'Selezione delle notizie più rilevanti',
        detail: 'Filtro editoriale mirato per eliminare il rumore e leggere ciò che conta.',
      },
      {
        id: 'competitor_comparison',
        label: 'Confronto mediatico e posizionamento',
        detail: 'Analisi della presenza rispetto ai competitor su testate e temi chiave.',
      },
      {
        id: 'volume_ave',
        label: 'Volumi, sentiment e valore media (AVE)',
        detail: 'Metriche quantitative su copertura, reach stimata e tono delle uscite.',
      },
      {
        id: 'management_brief',
        label: 'Sintesi esecutive per il management',
        detail: 'Executive summary e lettura dei trend pronti per Direzione e CDA.',
      },
    ],
  },
  {
    stepNumber: 4,
    shortLabel: '04. Ricezione',
    key: 'delivery',
    question: 'Come vuoi ricevere i risultati?',
    helper: 'Indica la modalità di consegna più adatta al ritmo del tuo team.',
    options: [
      {
        id: 'periodic_report',
        label: 'Report periodico via email / PDF',
        detail: 'Rassegna strutturata mattutina, settimanale o mensile pronta da condividere.',
      },
      {
        id: 'real_time_alerts',
        label: 'Alert tempestivi in tempo reale',
        detail: 'Notifiche immediate su uscite prioritarie, agenzie e testate Tier 1.',
      },
      {
        id: 'dashboard_platform',
        label: 'Piattaforma web e app mobile',
        detail: 'Portale interattivo e app iOS/Android con archivio storico e filtri.',
      },
      {
        id: 'hybrid_mix',
        label: 'Soluzione mista (Report + Alert + App)',
        detail: 'Rassegna mattutina integrata con notifiche real-time e dashboard.',
      },
    ],
  },
];

export const ROLE_OPTIONS = [
  'Responsabile Comunicazione',
  'Corporate Communication Manager',
  'PR & Media Relations Manager',
  'Marketing Manager',
  'Ufficio Stampa',
  'Direzione / Management',
  'Altro ruolo',
];

export const TRUST_METRICS = [
  {
    value: '90.000',
    label: 'Fonti monitorate',
    detail: 'Stampa nazionale e locale, siti web, blog, agenzie e broadcast radio/TV.',
  },
  {
    value: 'Oltre 1.600',
    label: 'Clienti',
    detail: 'Aziende, agenzie di comunicazione, enti e istituzioni seguiti ogni giorno.',
  },
  {
    value: '36 milioni',
    label: 'Articoli digitalizzati in un anno',
    detail: 'Raccolta continua 7 giorni su 7 con tecnologia proprietaria e controllo qualità.',
  },
  {
    value: '25 anni',
    label: 'Di esperienza',
    detail: 'Sul mercato dal 2001 con analisti dedicati e conformità Repertorio Promopress.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Desidero esprimere il nostro apprezzamento per i servizi di rassegna stampa e media monitoring forniti da Mimesi S.r.l., con cui collaboriamo in modo continuativo dal 2016. Il servizio quotidiano di rassegna media, che copre stampa, web, radio e TV, è sempre stato di elevata qualità, sia nella tempestività che nell’accuratezza dei contenuti erogati. Mimesi si sta dimostrando un partner affidabile ed attento per il nostro team di comunicazione.',
    author: 'Giancarlo Sturloni',
    role: 'Responsabile della comunicazione',
    company: 'Greenpeace',
  },
  {
    quote:
      'Abbiamo scelto Mimesi perché ci offre un servizio di monitoraggio affidabile e completo, attraverso una piattaforma intuitiva e di facile consultazione.',
    author: 'Luigi Famulari',
    role: 'Chief Marketing Officer',
    company: 'Gruppo Fini S.p.A.',
  },
];

export interface ReportClip {
  id: string;
  source: string;
  channel: string;
  time: string;
  priority: 'Alta priorità' | 'Rilevante' | 'Monitoraggio';
  sentiment: 'Positivo' | 'Neutro' | 'Attenzione';
  headline: string;
  excerpt: string;
  ave: string;
}

export interface ReportTopic {
  topic: string;
  mentions: number;
  share: string;
  delta: string;
}

export interface DailyVolumePoint {
  day: string;
  stampa: number;
  web: number;
  broadcast: number;
  note?: string;
}

export interface SpecializedComparisonRow {
  label: string;
  secondaryLabel: string;
  valueText: string;
  percentage: number;
  toneText: string;
  highlight?: boolean;
}

export interface PersonalizedReportData {
  configSummary: string;
  scopeLabel: string;
  sourcesLabel: string;
  insightLabel: string;
  deliveryLabel: string;
  periodLabel: string;
  reportTitle: string;
  reportSubtitle: string;
  specializedModule: {
    title: string;
    subtitle: string;
    rows: SpecializedComparisonRow[];
  };
  kpis: {
    label: string;
    value: string;
    subtext: string;
  }[];
  sourceBreakdown: {
    channel: string;
    count: number;
    percentage: number;
    detail: string;
  }[];
  dailyTrend: DailyVolumePoint[];
  topThemes: ReportTopic[];
  alerts: ReportClip[];
  executiveSummary: string[];
  recommendedSetup: string;
}

const SCOPE_LABELS: Record<ScopeOptionId, string> = {
  brand_reputation: 'Brand e reputazione',
  corporate_press: 'Rassegna stampa corporate',
  competitor: 'Competitor',
  sector_topics: 'Settore e temi',
};

const SOURCES_LABELS: Record<SourcesOptionId, string> = {
  stampa_periodici: 'Stampa e periodici',
  web_agenzie: 'Web, blog e agenzie',
  radio_tv: 'Radio e TV',
  all_360: 'Copertura integrata 360°',
};

const INSIGHT_LABELS: Record<InsightGoalOptionId, string> = {
  relevant_only: 'Selezione notizie rilevanti',
  competitor_comparison: 'Confronto competitivo',
  volume_ave: 'Volumi, sentiment e AVE',
  management_brief: 'Sintesi per il management',
};

const DELIVERY_LABELS: Record<DeliveryOptionId, string> = {
  periodic_report: 'Report periodico via email / PDF',
  real_time_alerts: 'Alert tempestivi in tempo reale',
  dashboard_platform: 'Piattaforma web e app mobile',
  hybrid_mix: 'Soluzione mista (Report + Alert + App)',
};

export function getOptionLabel(
  key: keyof QuizAnswers,
  value: string | null
): string | null {
  if (!value) return null;
  if (key === 'scope') return SCOPE_LABELS[value as ScopeOptionId] ?? null;
  if (key === 'sources') return SOURCES_LABELS[value as SourcesOptionId] ?? null;
  if (key === 'insightGoal') return INSIGHT_LABELS[value as InsightGoalOptionId] ?? null;
  if (key === 'delivery') return DELIVERY_LABELS[value as DeliveryOptionId] ?? null;
  return null;
}

export function buildPersonalizedReport(
  answers: QuizAnswers,
  lead: LeadInfo | null
): PersonalizedReportData {
  const scope = answers.scope ?? 'brand_reputation';
  const sources = answers.sources ?? 'all_360';
  const insightGoal = answers.insightGoal ?? 'relevant_only';
  const delivery = answers.delivery ?? 'hybrid_mix';
  const companyDisplay = lead?.company?.trim() || 'La tua Azienda';

  const scopeLabel = SCOPE_LABELS[scope];
  const sourcesLabel = SOURCES_LABELS[sources];
  const insightLabel = INSIGHT_LABELS[insightGoal];
  const deliveryLabel = DELIVERY_LABELS[delivery];

  const isCompetitor = scope === 'competitor';
  const isReputation = scope === 'brand_reputation';
  const isSector = scope === 'sector_topics';

  const reportTitle = isCompetitor
    ? 'Estratto dimostrativo: Confronto Competitor e Presenza Mediatica'
    : isReputation
    ? 'Estratto dimostrativo: Brand Monitoring e Analisi Reputazionale'
    : isSector
    ? 'Estratto dimostrativo: Osservatorio di Settore e Temi Emergenti'
    : 'Estratto dimostrativo: Rassegna Stampa Corporate e Testate Chiave';

  const reportSubtitle = isCompetitor
    ? 'Struttura orientata al confronto della visibilità tra il tuo brand e i principali concorrenti su testate e temi strategici.'
    : isReputation
    ? 'Struttura focalizzata su menzioni dirette, distribuzione del sentiment e segnalazione tempestiva di uscite critiche.'
    : isSector
    ? 'Struttura dedicata al monitoraggio di normative, driver ESG, innovazione e trend di mercato.'
    : 'Struttura editoriale quotidiana con gerarchia per autorevolezza delle testate e sintesi per il management.';

  const specializedModule = isCompetitor
    ? {
        title: 'Confronto della presenza mediatica (Share of Voice)',
        subtitle:
          'Confronto simulato della visibilità tra il tuo brand e tre player di riferimento sul perimetro configurato.',
        rows: [
          {
            label: companyDisplay,
            secondaryLabel: '148 uscite · Presenza in crescita',
            valueText: '35%',
            percentage: 35,
            toneText: 'Sentiment positivo: 72%',
            highlight: true,
          },
          {
            label: 'Competitor A (Benchmark leader)',
            secondaryLabel: '126 uscite · Focus prodotto',
            valueText: '30%',
            percentage: 30,
            toneText: 'Sentiment positivo: 61%',
          },
          {
            label: 'Competitor B (Player nazionale)',
            secondaryLabel: '88 uscite · Stampa locale e trade',
            valueText: '21%',
            percentage: 21,
            toneText: 'Sentiment positivo: 54%',
          },
          {
            label: 'Competitor C (Challenger)',
            secondaryLabel: '56 uscite · Prevalenza web',
            valueText: '14%',
            percentage: 14,
            toneText: 'Sentiment positivo: 58%',
          },
        ],
      }
    : isReputation
    ? {
        title: 'Analisi del sentiment e presidio reputazionale',
        subtitle:
          'Ripartizione simulata del tono delle menzioni aziendali e individuazione delle notizie da presidiare.',
        rows: [
          {
            label: 'Copertura positiva',
            secondaryLabel: 'Interviste, riconoscimenti, piani di sviluppo',
            valueText: '64%',
            percentage: 64,
            toneText: '119 uscite',
            highlight: true,
          },
          {
            label: 'Copertura neutra / informativa',
            secondaryLabel: 'Citazioni di mercato, rassegne di comparto',
            valueText: '25%',
            percentage: 25,
            toneText: '47 uscite',
          },
          {
            label: 'Uscite da presidiare (Attenzione)',
            secondaryLabel: 'Dibattiti normativi o segnalazioni critiche',
            valueText: '11%',
            percentage: 11,
            toneText: '20 uscite',
          },
        ],
      }
    : isSector
    ? {
        title: 'Mappa dei temi emergenti nel settore',
        subtitle:
          'Incidenza simulata degli argomenti più discussi dalle testate verticali ed economiche nelle ultime 2 settimane.',
        rows: [
          {
            label: 'Transizione digitale e adozione AI',
            secondaryLabel: 'Trend in accelerazione (+9,4%)',
            valueText: '33%',
            percentage: 33,
            toneText: '112 uscite',
            highlight: true,
          },
          {
            label: 'Normativa europea, compliance ed ESG',
            secondaryLabel: 'Forte copertura su stampa economica (+5,2%)',
            valueText: '26%',
            percentage: 26,
            toneText: '89 uscite',
          },
          {
            label: 'Costi di filiera e competitività',
            secondaryLabel: 'Copertura stabile (+1,8%)',
            valueText: '19%',
            percentage: 19,
            toneText: '64 uscite',
          },
          {
            label: 'Investimenti e finanza d’impresa',
            secondaryLabel: 'Approfondimenti periodici',
            valueText: '22%',
            percentage: 22,
            toneText: '77 uscite',
          },
        ],
      }
    : {
        title: 'Copertura per fascia di testate (Rassegna Corporate)',
        subtitle:
          'Distribuzione simulata delle uscite in base all’autorevolezza editoriale del perimetro monitorato.',
        rows: [
          {
            label: 'Quotidiani economici e nazionali (Tier 1)',
            secondaryLabel: 'Il Sole 24 Ore, Corriere della Sera, Repubblica',
            valueText: '34%',
            percentage: 34,
            toneText: '63 uscite',
            highlight: true,
          },
          {
            label: 'Agenzie di stampa e portali B2B',
            secondaryLabel: 'ANSA, Adnkronos, Radiocor, testate verticali',
            valueText: '38%',
            percentage: 38,
            toneText: '71 uscite',
          },
          {
            label: 'Stampa locale e regionale',
            secondaryLabel: 'Edizioni territoriali e camere di commercio',
            valueText: '18%',
            percentage: 18,
            toneText: '34 uscite',
          },
          {
            label: 'Radio, TV e approfondimenti multimediali',
            secondaryLabel: 'Radio 24, Rai News 24, Class CNBC',
            valueText: '10%',
            percentage: 10,
            toneText: '18 uscite',
          },
        ],
      };

  const kpis = [
    {
      label: isCompetitor
        ? 'Uscite tracciate (Brand + Competitor)'
        : isSector
        ? 'Uscite sui temi di settore'
        : 'Uscite selezionate',
      value: isCompetitor ? '418' : isSector ? '342' : '186',
      subtext: 'Dato simulato · Ultimi 14 giorni',
    },
    {
      label: isReputation
        ? 'Indice sentiment positivo / neutro'
        : isCompetitor
        ? 'Share of Voice stimata'
        : 'Copertura potenziale',
      value: isReputation ? '89,4%' : isCompetitor ? '35,4%' : '14,2 M',
      subtext: isReputation
        ? 'Dato simulato · 10,6% da presidiare'
        : isCompetitor
        ? 'Dato simulato vs 3 competitor'
        : 'Dato simulato su testate Tier 1',
    },
    {
      label: 'AVE stimato (Valore Equivalente)',
      value: isCompetitor ? '€ 642.000' : '€ 318.400',
      subtext: 'Dato simulato · Calcolo ponderato',
    },
    {
      label: 'Testate nel perimetro di esempio',
      value: isSector ? '1.840' : '920',
      subtext: `Focus: ${sourcesLabel}`,
    },
  ];

  // Adjust breakdown weights visibly according to selected sources
  const sourceBreakdown =
    sources === 'stampa_periodici'
      ? [
          {
            channel: 'Stampa nazionale, locale e periodica',
            count: isCompetitor ? 248 : 118,
            percentage: 63,
            detail: 'Il Sole 24 Ore, Corriere della Sera, Repubblica, testate verticali',
          },
          {
            channel: 'Web, portali verticali e agenzie',
            count: isCompetitor ? 112 : 46,
            percentage: 25,
            detail: 'ANSA, Adnkronos, Radiocor, portali economici e B2B',
          },
          {
            channel: 'Radio, TV e trasmissioni economiche',
            count: isCompetitor ? 26 : 10,
            percentage: 6,
            detail: 'Radio 24, Rai News 24, Sky TG24, Class CNBC',
          },
          {
            channel: 'Social media e conversazioni qualificate',
            count: isCompetitor ? 32 : 12,
            percentage: 6,
            detail: 'LinkedIn corporate, X, community editoriali di settore',
          },
        ]
      : sources === 'web_agenzie'
      ? [
          {
            channel: 'Web, portali verticali e agenzie',
            count: isCompetitor ? 276 : 124,
            percentage: 67,
            detail: 'ANSA, Adnkronos, Radiocor, portali economici e B2B',
          },
          {
            channel: 'Stampa nazionale, locale e periodica',
            count: isCompetitor ? 76 : 34,
            percentage: 18,
            detail: 'Il Sole 24 Ore, Corriere della Sera, testate verticali',
          },
          {
            channel: 'Social media e conversazioni qualificate',
            count: isCompetitor ? 46 : 19,
            percentage: 10,
            detail: 'LinkedIn corporate, X, community editoriali di settore',
          },
          {
            channel: 'Radio, TV e trasmissioni economiche',
            count: isCompetitor ? 20 : 9,
            percentage: 5,
            detail: 'Radio 24, Rai News 24, Sky TG24',
          },
        ]
      : sources === 'radio_tv'
      ? [
          {
            channel: 'Radio, TV e trasmissioni economiche',
            count: isCompetitor ? 184 : 86,
            percentage: 46,
            detail: 'Radio 24, Rai News 24, Sky TG24, Class CNBC, emittenti regionali',
          },
          {
            channel: 'Web, portali verticali e agenzie',
            count: isCompetitor ? 132 : 58,
            percentage: 31,
            detail: 'ANSA, Adnkronos, portali streaming e testate news',
          },
          {
            channel: 'Stampa nazionale, locale e periodica',
            count: isCompetitor ? 70 : 28,
            percentage: 15,
            detail: 'Riprese editoriali su quotidiani e periodici TV/radio',
          },
          {
            channel: 'Social media e conversazioni qualificate',
            count: isCompetitor ? 32 : 14,
            percentage: 8,
            detail: 'Clip condivise e commenti su LinkedIn e X',
          },
        ]
      : [
          {
            channel: 'Web, portali verticali e agenzie',
            count: isCompetitor ? 212 : 91,
            percentage: 49,
            detail: 'ANSA, Adnkronos, Radiocor, portali economici e B2B',
          },
          {
            channel: 'Stampa nazionale, locale e periodica',
            count: isCompetitor ? 114 : 62,
            percentage: 33,
            detail: 'Il Sole 24 Ore, Corriere della Sera, Repubblica, testate verticali',
          },
          {
            channel: 'Social media e conversazioni qualificate',
            count: isCompetitor ? 64 : 19,
            percentage: 10,
            detail: 'LinkedIn corporate, X, community editoriali di settore',
          },
          {
            channel: 'Radio, TV e trasmissioni economiche',
            count: isCompetitor ? 28 : 14,
            percentage: 8,
            detail: 'Radio 24, Rai News 24, Sky TG24, Class CNBC',
          },
        ];

  const dailyTrend: DailyVolumePoint[] = [
    { day: '19 Nov', stampa: 4, web: 7, broadcast: 1 },
    { day: '20 Nov', stampa: 5, web: 9, broadcast: 1 },
    { day: '21 Nov', stampa: 8, web: 14, broadcast: 2, note: 'Comunicato trimestrale' },
    { day: '22 Nov', stampa: 6, web: 11, broadcast: 2 },
    { day: '23 Nov', stampa: 3, web: 5, broadcast: 0 },
    { day: '24 Nov', stampa: 2, web: 4, broadcast: 0 },
    { day: '25 Nov', stampa: 5, web: 8, broadcast: 1 },
    { day: '26 Nov', stampa: 7, web: 12, broadcast: 2 },
    { day: '27 Nov', stampa: 10, web: 18, broadcast: 3, note: 'Picco intervista e piano investimenti' },
    { day: '28 Nov', stampa: 7, web: 13, broadcast: 1 },
    { day: '29 Nov', stampa: 5, web: 9, broadcast: 1 },
    { day: '30 Nov', stampa: 4, web: 7, broadcast: 0 },
    { day: '01 Dic', stampa: 6, web: 10, broadcast: 1 },
    { day: '02 Dic', stampa: 8, web: 14, broadcast: 2 },
  ];

  const topThemes: ReportTopic[] = isCompetitor
    ? [
        { topic: `Posizionamento ${companyDisplay} vs Player Tier 1`, mentions: 124, share: '29,7%', delta: '+6,2%' },
        { topic: 'Innovazione di prodotto e investimenti digitali', mentions: 98, share: '23,4%', delta: '+4,1%' },
        { topic: 'Governance, ESG e filiera sostenibile', mentions: 81, share: '19,4%', delta: '+2,8%' },
        { topic: 'Partnership strategiche e M&A di settore', mentions: 67, share: '16,0%', delta: '-1,3%' },
        { topic: 'Scenario normativo ed export europeo', mentions: 48, share: '11,5%', delta: '+1,9%' },
      ]
    : isSector
    ? [
        { topic: 'Transizione digitale e adozione AI nei processi', mentions: 112, share: '32,7%', delta: '+9,4%' },
        { topic: 'Normativa europea, compliance e bilancio ESG', mentions: 89, share: '26,0%', delta: '+5,2%' },
        { topic: 'Costi operativi e competitività della filiera', mentions: 64, share: '18,7%', delta: '+1,8%' },
        { topic: 'Investimenti e finanza d’impresa', mentions: 45, share: '13,2%', delta: '-0,7%' },
        { topic: 'Talenti, formazione manageriale e welfare', mentions: 32, share: '9,4%', delta: '+2,1%' },
      ]
    : [
        { topic: `Piano industriale e crescita di ${companyDisplay}`, mentions: 64, share: '34,4%', delta: '+11,2%' },
        { topic: 'Qualità del servizio e centralità del cliente', mentions: 43, share: '23,1%', delta: '+4,6%' },
        { topic: 'Sostenibilità, ESG e impatto sul territorio', mentions: 36, share: '19,4%', delta: '+3,1%' },
        { topic: 'Leadership e interventi istituzionali', mentions: 25, share: '13,4%', delta: '+1,5%' },
        { topic: 'Scenari di mercato e confronto con il settore', mentions: 18, share: '9,7%', delta: '-0,9%' },
      ];

  const alerts: ReportClip[] = [
    {
      id: 'clip-1',
      source: 'Il Sole 24 Ore',
      channel: 'Stampa Nazionale · Pag. 18',
      time: 'Oggi · 07:12',
      priority: 'Alta priorità',
      sentiment: 'Positivo',
      headline: isCompetitor
        ? `${companyDisplay} accelera sulla quota di mercato mentre i principali competitor rivedono i listini`
        : isSector
        ? `Nuove linee guida di settore: le imprese accelerano su transizione digitale ed efficienza`
        : `${companyDisplay}, nuovo piano di sviluppo: focus su innovazione, filiera e solidità operativa`,
      excerpt:
        'Esempio illustrativo di uscita su edizione nazionale con sintesi editoriale, citazione del management e inquadramento del contesto.',
      ave: '€ 28.500',
    },
    {
      id: 'clip-2',
      source: 'ANSA / Agenzia Economia',
      channel: 'Agenzia di Stampa · Real-time',
      time: 'Ieri · 16:40',
      priority: 'Alta priorità',
      sentiment: isReputation ? 'Attenzione' : 'Neutro',
      headline: isReputation
        ? `Dibattito sulla regolamentazione di settore: attenzione alta sulle dichiarazioni degli operatori`
        : isCompetitor
        ? `Competitor A annuncia una nuova partnership tecnologica per il mercato europeo`
        : `Osservatorio di settore: cresce l’attenzione degli investitori su efficienza energetica e governance`,
      excerpt: isReputation
        ? 'Lancio d’agenzia simulato ripreso da 11 testate online: evidenziato dal servizio alert per eventuale valutazione dell’ufficio stampa.'
        : 'Lancio simulato ripreso dai principali portali economici nazionali con confronto tra i principali operatori.',
      ave: '€ 14.200',
    },
    {
      id: 'clip-3',
      source: 'Radio 24 · Focus Economia',
      channel: 'Audio / Video Broadcast',
      time: 'Ieri · 18:15',
      priority: 'Rilevante',
      sentiment: 'Positivo',
      headline: `Intervento sui nuovi modelli organizzativi e la tenuta competitiva delle imprese italiane`,
      excerpt:
        'Esempio di clip audio indicizzata e trascritta dopo la messa in onda, con minutaggio esatto e accesso al player multimediale.',
      ave: '€ 9.800',
    },
  ];

  const executiveSummary = [
    `Nel modello simulato per ${companyDisplay} (${scopeLabel.toLowerCase()}), la configurazione privilegia le fonti "${sourcesLabel.toLowerCase()}" con l’obiettivo di ottenere: ${insightLabel.toLowerCase()}.`,
    insightGoal === 'management_brief'
      ? 'L’impaginazione apre con una sintesi esecutiva per Direzione e stakeholder interni, anteponendo le notizie ad alto impatto strategico alle riprese operative.'
      : insightGoal === 'competitor_comparison'
      ? 'Il modulo di benchmarking mette in evidenza il peso mediatico rispetto ai principali competitor, isolando i temi su cui ciascun player concentra la propria comunicazione.'
      : insightGoal === 'volume_ave'
      ? 'L’incrocio simulato tra volumi, AVE e autorevolezza delle testate consente di valutare la qualità della copertura oltre al semplice conteggio delle uscite.'
      : 'Il filtro editoriale assistito riduce le riprese ridondanti e consegna in apertura esclusivamente le uscite con reale impatto sugli obiettivi di comunicazione.',
    `Modalità di consegna configurata: ${deliveryLabel}, con possibilità di calibrare parole chiave e perimetro fonti insieme a un consulente Mimesi dedicato.`,
  ];

  return {
    configSummary: `${scopeLabel} · ${sourcesLabel} · ${insightLabel} · ${deliveryLabel}`,
    scopeLabel,
    sourcesLabel,
    insightLabel,
    deliveryLabel,
    periodLabel: 'Dati simulati a scopo illustrativo · Finestra 14 giorni',
    reportTitle,
    reportSubtitle,
    specializedModule,
    kpis,
    sourceBreakdown,
    dailyTrend,
    topThemes,
    alerts,
    executiveSummary,
    recommendedSetup:
      delivery === 'real_time_alerts'
        ? 'Alert istantanei via email/app su keyword critiche + riepilogo giornaliero serale'
        : delivery === 'dashboard_platform'
        ? 'Accesso multi-utente a piattaforma web e app Mimesi con export per il management'
        : delivery === 'periodic_report'
        ? 'Rassegna stampa quotidiana alle 07:30 + report analitico mensile in PDF/PPT'
        : 'Rassegna mattutina alle 07:30 + alert real-time Tier 1 + piattaforma e app condivise',
  };
}
