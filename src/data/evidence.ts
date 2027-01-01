import type { SourceLink } from "../types/medical";

// Dates refer to the material consulted, not clinical approval.
export function statPearls(id: string, title: string, edition: string, accessedAt = "2026-12-20"): SourceLink {
  return {
    title: `StatPearls: ${title} (Stand ${edition})`,
    url: `https://www.ncbi.nlm.nih.gov/books/${id}/`,
    type: "review", usage: "link-only", accessedAt
  };
}

export const evidence = {
  peSetting: {
    title: "Geersing et al. (2022): Ausschlussstrategien bei Embolieverdacht nach Versorgungsbereich, Metaanalyse individueller Daten",
    url: "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1003905",
    type: "review", usage: "link-only", accessedAt: "2026-12-31"
  },
  pneumoniaSigns: {
    title: "Marchello et al. (2019): Vitalzeichen und Lungenbefund bei ambulanten Atemwegsinfekten, systematische Übersicht",
    url: "https://www.jabfm.org/content/jabfp/32/2/234.full.pdf",
    type: "review", usage: "link-only", accessedAt: "2026-12-31"
  },
  voice: {
    title: "S2k 049-008: Dysphonien, Empfehlung 3 zur endoskopischen Abklärung länger als vier Wochen bestehender Heiserkeit",
    url: "https://register.awmf.org/assets/guidelines/049-008l_S2k_Diagnostik-Therapie-Stoerungen-der-Stimmfunktion-Dysphonien_2023-01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  peOxygen: {
    title: "RIETE (2026): Sauerstoffsättigung bei bestätigter Lungenembolie, Prognosestudie und kein Ausschlusstest",
    url: "https://doi.org/10.1016/j.eclinm.2026.103889",
    type: "studie", usage: "link-only", accessedAt: "2026-12-31"
  },
  hemoptysis: {
    title: "American Family Physician: Hämoptysen, Blutungsquelle und akute Gefährdung (2022)",
    url: "https://www.aafp.org/afp/2022/0200/p144",
    type: "review", usage: "link-only", accessedAt: "2026-12-31"
  },
  pneumoniaSeverity: {
    title: "NICE NG250: Beurteilung einer ambulant erworbenen Pneumonie bei Erwachsenen, Abschnitt 1.2",
    url: "https://www.nice.org.uk/guidance/ng250/resources/pneumonia-diagnosis-and-management-pdf-66144010347205",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  geriatricNutrition: {
    title: "DGEM 073-019: Klinische Ernährung und Hydrierung im Alter, II.1 und Dysphagie (2025)",
    url: "https://register.awmf.org/assets/guidelines/073-019l_S3_Klinische-Ernaehrung-Hydrierung-im-Alter_2025-09.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  ironAssessment: {
    title: "Onkopedia: Eisenmangel und Eisenmangelanämie, Ferritin und Entzündung (April 2025)",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/eisenmangel-und-eisenmangelanaemie/%40%40guideline/html/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  bleedingRisk: {
    title: "DGVS: Gastrointestinale Blutung, initiale Risikoeinschätzung (2025)",
    url: "https://www.dgvs.de/new-leitlinien/chapter_69b401126278e/chapter_69b4011279dac/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  palpitationsEcg: {
    title: "American Family Physician: Palpitationen, EKG und Symptomkorrelation (2017)",
    url: "https://www.aafp.org/afp/2017/1215/p784",
    type: "review", usage: "link-only", accessedAt: "2026-12-31"
  },
  bpMeasure: {
    title: "NVL Hypertonie: Messung, Diagnosebestätigung und sekundäre Ursachen, Kapitel 3",
    url: "https://www.leitlinien.de/themen/hypertonie/version-1/kapitel-3",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  ckdPrimary: {
    title: "DEGAM 053-048: Nierenkrankheit in der Hausarztpraxis, Abschnitt 6.2",
    url: "https://register.awmf.org/assets/guidelines/2025-02_053-048l_S3_Versorgung-PatientInnen-chronische-nicht-nierenersatz-therpapiepflichtige-Nierenkrankheit-Hausarztpraxis_01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  adultAspiration: {
    title: "Jang et al. (2022): Fremdkörper in den unteren Atemwegen, retrospektive Multizenterstudie an Erwachsenen",
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0269493",
    type: "studie", usage: "link-only", accessedAt: "2026-12-31"
  },
  dysphonia: {
    title: "AAO-HNSF: Abklärung der Dysphonie, beschleunigte Kehlkopfuntersuchung (2018, Zusammenfassung)",
    url: "https://pubmed.ncbi.nlm.nih.gov/29494316/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  coughSpecialist: {
    title: "DGP 020-003: Husten bei Erwachsenen, Tabellen 2 und 3 und Basisdiagnostik (2025)",
    url: "https://register.awmf.org/assets/guidelines/020-003l_S2k_Fachaerztliche-Diagnostik-Therapie-erwachsene-Patienten-Husten__2025-02_1.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-31"
  },
  dyspneaPractice: {
    title: "Hessisches Ärzteblatt: Dyspnoe in der internistisch-hausärztlichen Praxis (2020)",
    url: "https://www.laekh.de/heftarchiv/ausgabe/artikel/2020/dezember-2020/dyspnoe-herausforderung-in-der-internistisch-hausaerztlichen-praxis",
    type: "review", usage: "link-only", accessedAt: "2026-12-31"
  },
  chronicBreathlessness: {
    title: "NHS England: Chronische Atemnot, Erstbeurteilung und mehrere mögliche Ursachen",
    url: "https://www.england.nhs.uk/long-read/adult-breathlessness-pathway-pre-diagnosis-diagnostic-pathway-support-tool/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-31"
  },
  insomnia: {
    title: "S3-Leitlinie Insomnie bei Erwachsenen (2025): Anamnese und Schlaftagebuch",
    url: "https://register.awmf.org/assets/guidelines/063-003l_S3_Insomnie-bei-Erwachsenen_2025-04.pdf#page=5",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  metamizoleSafety: {
    title: "EMA: Warnzeichen einer Agranulozytose unter und nach Metamizol",
    url: "https://www.ema.europa.eu/en/news/ema-recommends-measures-minimise-serious-outcomes-known-side-effect-painkiller-metamizole",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-28"
  },
  nocturia: {
    title: "ICS: Definition der Nykturie und Hauptschlafzeit",
    url: "https://www.ics.org/committees/standardisation/terminologydiscussions/nocturia",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-28"
  },
  gout: {
    title: "NICE NG219: Gicht und Verdacht auf Gelenkinfektion",
    url: "https://www.nice.org.uk/guidance/ng219/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  uveitis: {
    title: "NICE NG65: Spondyloarthritis und akute anteriore Uveitis",
    url: "https://www.nice.org.uk/guidance/NG65/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acuteStroke: {
    title: "AHA/ASA 2026: Akuter ischämischer Schlaganfall, Initialbeurteilung",
    url: "https://pubmed.ncbi.nlm.nih.gov/41582814/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acutePe: {
    title: "AHA/ACC et al. 2026: Akute Lungenembolie bei Erwachsenen",
    url: "https://pubmed.ncbi.nlm.nih.gov/41712898/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  afDiagnosis: {
    title: "NICE NG196: Vorhofflimmern, EKG bei unregelmäßigem Puls",
    url: "https://www.nice.org.uk/guidance/ng196/resources/atrial-fibrillation-diagnosis-and-management-pdf-66142085507269#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  centralThyroid: {
    title: "Endocrine Society: Hypophyseninsuffizienz und zentrale Hypothyreose",
    url: "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  hypercalcemiaCancer: {
    title: "Endocrine Society: Tumorbedingte Hyperkalzämie",
    url: "https://www.endocrine.org/clinical-practice-guidelines/hypercalcemia",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  ppgl: {
    title: "Endocrine Society: Phäochromozytom und Paragangliom, Metanephrine",
    url: "https://pubmed.ncbi.nlm.nih.gov/24893135/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  ppglUpdate: {
    title: "Japan Endocrine Society 2025: Diagnostik und Krisen bei Phäochromozytom und Paragangliom",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12819074/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  autoimmuneHepatitis: {
    title: "EASL 2025: Autoimmunhepatitis und akute Verläufe",
    url: "https://pubmed.ncbi.nlm.nih.gov/40348684/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  wilson: {
    title: "EASL/ERN 2025: Morbus Wilson und akutes Leberversagen",
    url: "https://pubmed.ncbi.nlm.nih.gov/40089450/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  ironOverload: {
    title: "EASL 2022: Hämochromatose, Transferrinsättigung und Ferritin",
    url: "https://pubmed.ncbi.nlm.nih.gov/35662478/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  malariaDiagnosis: {
    title: "CDC: Malariaverdacht und wiederholte Blutmikroskopie",
    url: "https://www.cdc.gov/malaria/hcp/clinical-guidance/evaluation-and-diagnosis.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-28"
  },
  invasiveSoftTissue: {
    title: "IDSA: Haut- und Weichteilinfektionen, nekrotisierende Verläufe",
    url: "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  gcaEye: {
    title: "BSR: Augenärztliche Notfallbeurteilung bei Riesenzellarteriitis",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8027007/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  rhabdo: {
    title: "AAST: Konsens zur Rhabdomyolyse, Präsentation und Labor",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8804685/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acuteCalcium: {
    title: "Society for Endocrinology: Akute Hyperkalzämie bei Erwachsenen",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5314807/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  neutropenia: {
    title: "NICE CG151: Neutropenische Sepsis unter Tumortherapie",
    url: "https://www.nice.org.uk/guidance/cg151/resources/neutropenic-sepsis-prevention-and-management-in-people-with-cancer-pdf-35109626262469#page=13",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  convulsion: {
    title: "NICE NG217: Konvulsiver Status epilepticus, Abschnitt 7.1",
    url: "https://www.nice.org.uk/guidance/ng217/resources/epilepsies-in-children-young-people-and-adults-pdf-66143780239813#page=118",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acuteHeadache: {
    title: "NICE CG150: Kopfschmerz, Warnzeichen und Abklärungsbedarf",
    url: "https://www.nice.org.uk/guidance/cg150/resources/headaches-in-over-12s-diagnosis-and-management-pdf-35109624582853#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  leadExposure: {
    title: "WHO: Bleiexposition und schwere neurologische Symptome",
    url: "https://www.who.int/publications/b/57582",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  ckdMineral: {
    title: "KDIGO CKD-MBD: Calcium, Phosphat und PTH im Verlauf",
    url: "https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2017-CKD-MBD-Guideline.pdf#page=17",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  xlhAdult: {
    title: "Internationale Leitlinie: X-chromosomale Hypophosphatämie bei Erwachsenen",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12261105/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  lpA: {
    title: "NLA 2024: Lipoprotein(a) und kardiovaskuläres Risiko",
    url: "https://pubmed.ncbi.nlm.nih.gov/38565461/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  upperBleed: {
    title: "NICE CG141: Akute obere gastrointestinale Blutung",
    url: "https://www.nice.org.uk/guidance/cg141/resources/acute-upper-gastrointestinal-bleeding-in-over-16s-management-pdf-35109565796293#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  thyrotoxicCrisis: {
    title: "Japan Thyroid Association / Japan Endocrine Society: Thyreotoxische Krise",
    url: "https://pubmed.ncbi.nlm.nih.gov/27746415/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  hepaticFailure: {
    title: "EASL: Akutes Leberversagen, Gerinnungsstörung und Enzephalopathie",
    url: "https://pubmed.ncbi.nlm.nih.gov/28417882/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  liverInjury: {
    title: "ACG: Arzneimittelbedingte Leberschädigung einschließlich Nahrungsergänzungsmitteln",
    url: "https://pubmed.ncbi.nlm.nih.gov/33929376/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  clotRetention: {
    title: "Hicks & Li: Makrohämaturie und Koagelverhalt in der Notaufnahme",
    url: "https://pubmed.ncbi.nlm.nih.gov/17513531/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  ocularSyphilis: {
    title: "CDC: Neuro-, Augen- und Ohrsyphilis",
    url: "https://www.cdc.gov/syphilis/hcp/neurosyphilis-ocular-syphilis-otosyphilis/index.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-28"
  },
  igra: {
    title: "CDC: Aussagegrenzen von Interferon-Gamma-Tests bei Tuberkulose",
    url: "https://www.cdc.gov/tb/hcp/testing-diagnosis/interferon-gamma-release-assay.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-28"
  },
  pituitaryEmergency: {
    title: "Society for Endocrinology: Akute Hypophysenapoplexie",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5314810/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  hotJoint: {
    title: "NICE NG226: Atypische Befunde bei Arthrose",
    url: "https://www.nice.org.uk/guidance/ng226/resources/osteoarthritis-in-over-16s-diagnosis-and-management-pdf-66143839026373#page=17",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  myelomaTesting: {
    title: "NICE NG35: Diagnostik bei Myelomverdacht",
    url: "https://www.nice.org.uk/guidance/ng35/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  avpSafety: {
    title: "Society for Endocrinology: AVP-Mangel und fehlender Zugang zu Wasser",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013691/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  hcc: {
    title: "EASL 2025: Hepatozelluläres Karzinom",
    url: "https://pubmed.ncbi.nlm.nih.gov/39690085/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  restlessLegs: {
    title: "AASM: Restless-Legs-Syndrom und Eisenstatus",
    url: "https://pubmed.ncbi.nlm.nih.gov/39324694/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  fmf: {
    title: "EULAR/PReS: Familiäres Mittelmeerfieber, Aktualisierung 2024",
    url: "https://pubmed.ncbi.nlm.nih.gov/40234174/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  alport: {
    title: "ERKNet/ERA/ESPN 2024: Alport-Syndrom und Typ-IV-Kollagen",
    url: "https://pubmed.ncbi.nlm.nih.gov/39673454/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  periprosthetic: {
    title: "EBJIS: Definition der periprothetischen Gelenkinfektion",
    url: "https://pubmed.ncbi.nlm.nih.gov/33380199/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  gordon: {
    title: "GeneReviews: Pseudohypoaldosteronismus Typ II",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK65707/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  sjogren: {
    title: "BSR: Sjögren-Erkrankung bei Erwachsenen und Jugendlichen",
    url: "https://pubmed.ncbi.nlm.nih.gov/38621708/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  primaryPth: {
    title: "Fünfter internationaler Workshop: Primärer Hyperparathyreoidismus",
    url: "https://pubmed.ncbi.nlm.nih.gov/36245251/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  pancreaticNet: {
    title: "ENETS 2023: Funktionell aktive neuroendokrine Pankreastumoren",
    url: "https://pubmed.ncbi.nlm.nih.gov/37578384/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  vestibularCriteria: {
    title: "Bárány Society und IHS: Diagnosekriterien der vestibulären Migräne",
    url: "https://pubmed.ncbi.nlm.nih.gov/34719447/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  renalCrisis: {
    title: "Französische Empfehlungen: Sklerodermie und normotensive renale Krise",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8310704/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  monogenicPregnancy: {
    title: "Monogener Diabetes in der Schwangerschaft: Bedeutung des Subtyps",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10835499/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  pleuralDisease: {
    title: "British Thoracic Society: Pleuraerkrankungen und Erguss",
    url: "https://pubmed.ncbi.nlm.nih.gov/37553157/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  mesentericIschemia: {
    title: "WSES: Akute mesenteriale Ischämie",
    url: "https://pubmed.ncbi.nlm.nih.gov/36261857/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  hepaticVascular: {
    title: "EASL: Vaskuläre Lebererkrankungen einschließlich Budd-Chiari-Syndrom",
    url: "https://pubmed.ncbi.nlm.nih.gov/41224629/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  biliaryCholangitis: {
    title: "AGA/AASLD: Primär biliäre Cholangitis",
    url: "https://pubmed.ncbi.nlm.nih.gov/42914292/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  vertebralInfection: {
    title: "IDSA: Vertebrale Osteomyelitis bei Erwachsenen",
    url: "https://www.idsociety.org/practice-guideline/vertebral-osteomyelitis/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  malariaWho: {
    title: "WHO: Leitlinien zu Malaria",
    url: "https://www.who.int/publications-detail-redirect/guidelines-for-malaria",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  myocarditis: {
    title: "ACC 2024: Myokarditis bei Erwachsenen, Diagnostik und Risikoeinschätzung",
    url: "https://pubmed.ncbi.nlm.nih.gov/39665703/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  crohn: {
    title: "ACG: Morbus Crohn bei Erwachsenen",
    url: "https://pubmed.ncbi.nlm.nih.gov/40701562/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  bacterialOvergrowth: {
    title: "ACG: Bakterielle Fehlbesiedlung des Dünndarms",
    url: "https://pubmed.ncbi.nlm.nih.gov/32023228",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  cardiacAmyloid: {
    title: "ACC: Kardiale Amyloidose und Beteiligung weiterer Organe",
    url: "https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/01/19/14/49/2023-acc-consensus-on-cardiac-amyloidosis",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  gcaDiagnosis: {
    title: "BSR: Diagnostik und Behandlung der Riesenzellarteriitis",
    url: "https://pubmed.ncbi.nlm.nih.gov/31970405/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  renalTrauma: {
    title: "EAST: Nierenverletzung bei Erwachsenen",
    url: "https://pubmed.ncbi.nlm.nih.gov/36707832/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  splenicTrauma: {
    title: "WSES: Milztrauma bei Kindern und Erwachsenen",
    url: "https://pubmed.ncbi.nlm.nih.gov/28828034/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  schistosoma: {
    title: "CDC: Schistosomiasis, Diagnostik und Bedeutung der Hämaturie",
    url: "https://www.cdc.gov/schistosomiasis/hcp/diagnosis-testing/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-28"
  },
  esophagealEmergencies: {
    title: "WSES: Fremdkörper und Perforation der Speiseröhre",
    url: "https://pubmed.ncbi.nlm.nih.gov/31164915/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  rubella: {
    title: "CDC: Röteln, Schwangerschaft und Labordiagnostik",
    url: "https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-14-rubella.html",
    type: "manual", usage: "link-only", accessedAt: "2026-12-28"
  },
  b12Diagnosis: {
    title: "NICE NG239: Vitamin-B12-Mangel, Diagnose und neurologische Warnsignale",
    url: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acuteThroat: {
    title: "NICE NG84: Akute Halsschmerzen und schwere Komplikationen",
    url: "https://www.nice.org.uk/guidance/ng84/chapter/recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  nutrition: {
    title: "NICE CG32: Mangelernährung bei Erwachsenen, Gewichtsverlauf und Risikoeinschätzung",
    url: "https://www.nice.org.uk/guidance/cg32/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  irritableBowel: {
    title: "NICE CG61: Reizdarmsyndrom und Warnzeichen",
    url: "https://www.nice.org.uk/guidance/cg61/resources/irritablebowelsyndrome-in-adults-diagnosis-and-management-975562917829#page=11",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  alpha1: {
    title: "Empfehlungen zur Diagnostik und Behandlung des Alpha-1-Antitrypsinmangels",
    url: "https://pubmed.ncbi.nlm.nih.gov/39661838/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  polycythemia: {
    title: "Polycythaemia vera: Diagnostik und Thromboserisiko, Aktualisierung 2024",
    url: "https://pubmed.ncbi.nlm.nih.gov/37357958/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  cmvHiv: {
    title: "NIH: CMV-Erkrankung und Retinitis bei HIV",
    url: "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/cytomegalovirus",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  carcinoid: {
    title: "ENETS: Karzinoidsyndrom und kardiale Manifestationen",
    url: "https://pubmed.ncbi.nlm.nih.gov/35613326/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  fibromyalgia: {
    title: "Diagnosekriterien der Fibromyalgie und Begleiterkrankungen",
    url: "https://pubmed.ncbi.nlm.nih.gov/27916278/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-28"
  },
  renalCysts: {
    title: "Einfache Nierenzysten: Verlauf in einer longitudinalen CT-Studie",
    url: "https://pubmed.ncbi.nlm.nih.gov/35080631/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-28"
  },
  autoimmuneHemolysis: {
    title: "Internationaler Konsens zur Autoimmunhämolyse bei Erwachsenen",
    url: "https://pubmed.ncbi.nlm.nih.gov/31839434/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  neurocritical: {
    title: "Neurointensivmedizin: Klinische Zeichen erhöhten Hirndrucks",
    url: "https://pubmed.ncbi.nlm.nih.gov/38830063/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  coGuideline: {
    title: "S2k-Leitlinie zur Diagnostik und Therapie der Kohlenmonoxidvergiftung",
    url: "https://pubmed.ncbi.nlm.nih.gov/34867135/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  thyrotoxicosis: {
    title: "ATA: Ursachen einer Thyreotoxikose und Abgrenzung der Thyreoiditis",
    url: "https://pubmed.ncbi.nlm.nih.gov/27521067/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  gitelman: {
    title: "KDIGO-Konsens: Gitelman-Syndrom und hypokaliämische Alkalose",
    url: "https://pubmed.ncbi.nlm.nih.gov/28003083/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  breathTests: {
    title: "Europäische Leitlinie: Atemtests, Kohlenhydratmalabsorption und Symptome",
    url: "https://pubmed.ncbi.nlm.nih.gov/34431620/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  paraneoplastic: {
    title: "Aktualisierte Diagnosekriterien für neurologische paraneoplastische Syndrome",
    url: "https://pubmed.ncbi.nlm.nih.gov/34006622/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  fluidStatus: {
    title: "NICE CG174: Klinische Einschätzung des Volumenstatus bei stationären Erwachsenen",
    url: "https://www.nice.org.uk/guidance/cg174/chapter/Recommendations",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  acuteHiv: {
    title: "NIH: Frühe HIV-Infektion und Nachweis der HIV-RNA",
    url: "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/special-populations-early-acute-recent-hiv-infection",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  splenicInfarction: {
    title: "Akute Nieren- und Milzinfarkte: Klinik und Verlauf",
    url: "https://pubmed.ncbi.nlm.nih.gov/31593227/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  fatEmbolism: {
    title: "BJA Education: Klinik und Differenzialdiagnosen des Fettemboliesyndroms",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8377378/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  factitious: {
    title: "Artifizielle Störung: retrospektive Fallserie, diagnostische Kriterien",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8609835/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-28"
  },
  congenitalAvp: {
    title: "Internationaler Konsens zur angeborenen Vasopressinresistenz",
    url: "https://pubmed.ncbi.nlm.nih.gov/39438674/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  renalInfarction: {
    title: "Akuter Niereninfarkt: Fallserie zu Klinik und Befunden",
    url: "https://pubmed.ncbi.nlm.nih.gov/23204242/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-28"
  },
  boneFragility: {
    title: "GeneReviews: COL1A1- und COL1A2-assoziierte Osteogenesis imperfecta",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK1295/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  lithiumAvp: {
    title: "Lithium und Hypernatriämie: retrospektive Kohortenstudie",
    url: "https://pubmed.ncbi.nlm.nih.gov/31007893/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-28"
  },
  connectiveTissue: {
    title: "Mischkollagenose: japanische Diagnosekriterien und Organbeteiligung",
    url: "https://pubmed.ncbi.nlm.nih.gov/31903831/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  femoralNecrosis: {
    title: "Internationale Leitlinie: Nichttraumatische Hüftkopfnekrose",
    url: "https://pubmed.ncbi.nlm.nih.gov/41961916/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-28"
  },
  ebvRupture: {
    title: "Milzruptur bei Mononukleose: systematische Übersicht publizierter Fallberichte",
    url: "https://pubmed.ncbi.nlm.nih.gov/26563483/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  osteomalacia: {
    title: "Vitamin-D-Mangel und Osteomalazie: Muskelschwäche, Knochenschmerz und Frakturen",
    url: "https://pubmed.ncbi.nlm.nih.gov/33553992/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  metastasesImaging: {
    title: "Lebermetastasen: Bildgebung und pathologische Befunde",
    url: "https://pubmed.ncbi.nlm.nih.gov/36149824/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  lowPotassium: {
    title: "Akute Lähmung bei Hypokaliämie: Ursachen und Differenzialdiagnosen",
    url: "https://pubmed.ncbi.nlm.nih.gov/43055093/",
    type: "review", usage: "link-only", accessedAt: "2026-12-28"
  },
  cervicalDissection: {
    title: "AHA (2024): Dissektion der Halsarterien, Leitsymptome und Ischämierisiko",
    url: "https://professional.heart.org/en/science-news/treatment-and-outcomes-of-cervical-artery-dissection-in-adults/top-things-to-know",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  ckdNice: {
    title: "NICE NG203: Chronische Nierenkrankheit, Albuminurie und Verlaufskontrolle",
    url: "https://www.nice.org.uk/guidance/ng203",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  diabetesTyp2: {
    title: "MSD Manual: Diabetes mellitus Typ 2",
    url: "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-hypoglycemia/type-2-diabetes-mellitus",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  syncopeAafp: {
    title: "AAFP (2023): Synkope, Ersteinschätzung und Differenzialdiagnosen",
    url: "https://www.aafp.org/afp/2023/1100/syncope",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  syncopeManual: {
    title: "MSD Manual: Synkope",
    url: "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  anemiaAafp: {
    title: "AAFP (2018): Anämie bei älteren Erwachsenen",
    url: "https://www.aafp.org/afp/2018/1001/p437",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  dizzyAafp: {
    title: "AAFP (2023): Schwindel, zeitlicher Verlauf und Auslöser",
    url: "https://www.aafp.org/afp/2023/0500/dizziness",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  endoscopyComplications: {
    title: "NHS: Warnzeichen nach Koloskopie",
    url: "https://www.guysandstthomas.nhs.uk/health-information/colonoscopy/aftercare",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  opioidToxicity: {
    title: "WHO: Opioidüberdosierung und Atemdepression",
    url: "https://www.who.int/news-room/fact-sheets/detail/opioid-overdose",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  thyroidStorm: {
    title: "NHS: Thyreotoxische Krise und weitere Komplikationen",
    url: "https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/complications/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  unstableRhythm: {
    title: "Resuscitation Council UK (2025): Kreislaufinstabilität bei Tachy- und Bradyarrhythmien",
    url: "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  giBleed: {
    title: "NIDDK: Akute und chronische gastrointestinale Blutung",
    url: "https://www.niddk.nih.gov/health-information/digestive-diseases/gastrointestinal-bleeding/symptoms-causes",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  biliaryColic: {
    title: "NICE CG188: Gallensteine, Diagnostik und Bedeutung von Zufallsbefunden",
    url: "https://www.nice.org.uk/guidance/cg188/resources/gallstone-disease-diagnosis-and-management-pdf-35109819418309#page=7",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  tbSigns: {
    title: "WHO: Tuberkulose, Leitsymptome und Risikogruppen",
    url: "https://www.who.int/news-room/fact-sheets/detail/tuberculosis",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  hereditaryRisk: {
    title: "National Cancer Institute: Genetische Beratung und erbliche Krebsrisiken",
    url: "https://www.cancer.gov/about-cancer/causes-prevention/genetics/genetic-testing-fact-sheet",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  drugFever: {
    title: "Drug fever: a narrative review (2023)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10944987/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  heavyPeriods: {
    title: "NICE NG88: Starke Menstruationsblutung, Blutbild und Gerinnungsanamnese",
    url: "https://www.nice.org.uk/guidance/ng88/resources/heavy-menstrual-bleedingassessment-and-management-pdf-1837701412549#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  pituitarySarcoid: {
    title: "Hypothalamo-pituitary sarcoidosis: multizentrische Studie mit 24 Betroffenen (PubMed)",
    url: "https://pubmed.ncbi.nlm.nih.gov/22753675/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-27"
  },
  burnPotassium: {
    title: "MSD Manual: Hyperkaliämie bei Gewebeschaden und Verbrennungen",
    url: "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hyperkalemia",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  cushingNiddk: {
    title: "NIDDK: Cushing-Syndrom, Arzneimittel und klinische Zeichen",
    url: "https://www.niddk.nih.gov/health-information/endocrine-diseases/cushings-syndrome",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  hypotonicPolyuria: {
    title: "JCEM (2025): Approach to the Patient With Suspected Hypotonic Polyuria",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11747752/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  palpitationsAafp: {
    title: "American Family Physician (2024): Abklärung von Palpitationen und Rhythmusüberwachung",
    url: "https://www.aafp.org/afp/2024/0900/palpitations",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  acuteHeartFailure: {
    title: "NICE CG187: Akute Herzinsuffizienz, Lungenödem und kardiogener Schock",
    url: "https://www.nice.org.uk/guidance/cg187/resources/acute-heart-failure-diagnosis-and-management-pdf-35109817738693#page=12",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  systemicAnaphylaxis: {
    title: "Resuscitation Council UK (2025): Anaphylaxie mit oder ohne Hautzeichen",
    url: "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/special-circumstances-guidelines",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  acuteAorticSyndrome: {
    title: "CMAJ: Diagnosing acute aortic syndrome, kanadische Leitlinie zur Risikoeinschätzung",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7828987/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  interstitialLungDisease: {
    title: "NHLBI: Interstitielle Lungenerkrankungen, Beschwerden und Verlauf",
    url: "https://www.nhlbi.nih.gov/health/interstitial-lung-diseases/symptoms",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  lymphoedema: {
    title: "NHS: Lymphödem und Hinweise auf eine Infektion",
    url: "https://www.nhs.uk/conditions/lymphoedema/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  unknownPrimary: {
    title: "NICE CG104: Metastasen bei unbekanntem Primärtumor, Definition und Abklärung",
    url: "https://www.nice.org.uk/guidance/cg104/evidence/full-guideline-pdf-134697133#page=25",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  drugHypotension: {
    title: "American Family Physician (2022): Orthostatische Hypotonie, auslösende Medikamente",
    url: "https://www.aafp.org/afp/2022/0100/p39",
    type: "review", usage: "link-only", accessedAt: "2027-01-01"
  },
  childProteinuria: {
    title: "American Family Physician (2017): Proteinurie im Kindesalter und erster Morgenurin",
    url: "https://www.aafp.org/afp/2017/0215/p248",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  caffeine: {
    title: "BfR: Gesundheitliche Bewertung von Energydrinks",
    url: "https://www.bfr.bund.de/lebensmittel-und-futtermittelsicherheit/gesundheitliche-risikobewertung-spezieller-lebensmittelgruppen/ausgewaehlte-lebensmittel/gesundheitliche-bewertung-von-energydrinks/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  adultDermatomyositis: {
    title: "DermNet: Adult-onset dermatomyositis",
    url: "https://dermnetnz.org/topics/adult-onset-dermatomyositis",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  drugLupus: {
    title: "DermNet: Drug-induced lupus erythematosus",
    url: "https://dermnetnz.org/topics/drug-induced-lupus-erythematosus",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  klinefelterThrombosis: {
    title: "Zöller et al. (2016): Venöse Thromboembolien bei Klinefelter-Syndrom, schwedische Registerstudie",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4889210/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-27"
  },
  wfs1Spectrum: {
    title: "GeneReviews: WFS1 Spectrum Disorder",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK4144/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  pageKidney: {
    title: "Page Kidney: Etiology, Renal Function Outcomes and Risk for Future Hypertension (Fallserie)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8108801/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-27"
  },
  gravesDermopathy: {
    title: "NIDDK: Morbus Basedow, Haut- und Augenbeteiligung",
    url: "https://www.niddk.nih.gov/health-information/endocrine-diseases/graves-disease",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  stillDisease: {
    title: "EULAR/PReS (2024): Morbus Still, Empfehlung 10 zum Makrophagenaktivierungssyndrom",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11672000/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  paratFhh: {
    title: "ESE PARAT 2021: Familiäre hypokalziurische Hyperkalzämie und Grenzen der Urindiagnostik",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8789028/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  geneticAvpDeficiency: {
    title: "MedlinePlus Genetics: Arginine vasopressin deficiency",
    url: "https://medlineplus.gov/genetics/condition/arginine-vasopressin-deficiency/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  geneticAvpResistance: {
    title: "MedlinePlus Genetics: Arginine vasopressin resistance",
    url: "https://medlineplus.gov/genetics/condition/arginine-vasopressin-resistance/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  immobilizationCalcium: {
    title: "Endotext: Approach to Hypercalcemia, Abschnitt Immobilization",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK279129/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  anemiaClinical: {
    title: "MSD Manual: Anämie, klinische Zeichen und Differenzialdiagnostik",
    url: "https://www.msdmanuals.com/professional/hematology/approach-to-the-patient-with-anemia/evaluation-of-anemia",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  aplastic: {
    title: "British Society for Haematology: Aplastische Anämie bei Erwachsenen (2024)",
    url: "https://b-s-h.org.uk/guidelines/guidelines/guidelines-for-the-diagnosis-and-management-of-adult-aplastic-anaemia",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  neutropenicFever: {
    title: "Onkopedia: Fieber bei Neutropenie als hämatologischer Notfall",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/fieber-unbekannter-genese-fuo-bei-neutropenischen-patienten/%40%40raw/pdf/index.pdf#page=4",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  castleman: {
    title: "Internationaler Konsens: Diagnostische Kriterien der idiopathischen multizentrischen Castleman-Erkrankung",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5364342/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  histiocytosis: {
    title: "National Cancer Institute: Langerhans-Zell-Histiozytose, Organ- und Hypophysenbefall",
    url: "https://www.cancer.gov/types/langerhans/hp/langerhans-treatment-pdq",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  mds: {
    title: "Onkopedia: Myelodysplastische Neoplasien, Befunde und Abgrenzung",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/myelodysplastische-neoplasien-myelodysplastische-syndrome-mds/%40%40guideline/html/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  pnh: {
    title: "Onkopedia: Paroxysmale nächtliche Hämoglobinurie, Hämolyse und Thromboserisiko",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/paroxysmale-naechtliche-haemoglobinurie-pnh/%40%40guideline/html/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  mgrs: {
    title: "Europäischer Konsens zur monoklonalen Gammopathie renaler Signifikanz",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13284707/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  microColitis: {
    title: "NIDDK: Diagnostik der mikroskopischen Kolitis und Rolle der Biopsien",
    url: "https://www.niddk.nih.gov/health-information/digestive-diseases/microscopic-colitis/diagnosis",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  somatostatin: {
    title: "Endotext: Somatostatinom und klinisch manifestes Hormonsyndrom",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK279034/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  bilirubinTransport: {
    title: "MSD Manual: Dubin-Johnson- und Rotor-Syndrom",
    url: "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/approach-to-the-patient-with-liver-disease/inborn-metabolic-disorders-causing-hyperbilirubinemia",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  polycysticLiver: {
    title: "KDIGO 2025: Leberzysten bei ADPKD, Kapitel 5",
    url: "https://kdigo.org/wp-content/uploads/2021/01/KDIGO-2025-ADPKD-Guideline-Key-Takeaways-Chapters-1-10.pdf#page=5",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  congestion: {
    title: "MSD Manual: Stauungsleber bei Rechtsherzinsuffizienz",
    url: "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/vascular-disorders-of-the-liver/congestive-hepatopathy",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  malabsorption: {
    title: "MSD Manual: Malabsorption, Diarrhö und Gewichtsverlust",
    url: "https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/overview-of-malabsorption",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  pepticUlcer: {
    title: "NIDDK: Magen- und Duodenalulkus, Ursachen und Komplikationen",
    url: "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  cyclicVomiting: {
    title: "NIDDK: Zyklisches Erbrechen, Verlauf und mögliche Auslöser",
    url: "https://www.niddk.nih.gov/health-information/digestive-diseases/cyclic-vomiting-syndrome/symptoms-causes",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  toxoplasmosis: {
    title: "CDC: Toxoplasmose bei Schwangerschaft und Immunsuppression",
    url: "https://www.cdc.gov/toxoplasmosis/symptoms/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  bartonella: {
    title: "CDC: Katzenkratzkrankheit, Übertragung und Lymphknotenschwellung",
    url: "https://www.cdc.gov/bartonella/about/about-cat-scratch-disease.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  metalFever: {
    title: "NIOSH: Zinkoxid und Symptome des Metallrauchfiebers",
    url: "https://www.cdc.gov/niosh/npg/npgd0675.html",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  aspergilloma: {
    title: "IDSA: Aspergillom und Hämoptysen, Empfehlungen 89 und 90",
    url: "https://www.idsociety.org/practice-guideline/aspergillosis/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  salivary: {
    title: "AAFP: Entzündungen und Abflussstörungen der Speicheldrüsen (2024)",
    url: "https://www.aafp.org/afp/2024/0600/salivary-gland-disorders",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  parvovirus: {
    title: "CDC: Gelenkbeschwerden bei Parvovirus B19",
    url: "https://www.cdc.gov/infection-control/hcp/healthcare-personnel-epidemiology-control/parvovirus.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  mumps: {
    title: "CDC: Mumps, Parotitis und weitere Organbeteiligung",
    url: "https://www.cdc.gov/mumps/signs-symptoms/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  lupus: {
    title: "American College of Rheumatology: Systemischer Lupus erythematodes",
    url: "https://rheumatology.org/patients/lupus",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  lupusKidney: {
    title: "KDIGO 2024: Nierenbeteiligung bei SLE, Abbildung 1",
    url: "https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline-1.pdf#page=16",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  somaticDistress: {
    title: "American Psychiatric Association: Somatische Belastungsstörung und mögliche Begleiterkrankungen",
    url: "https://www.psychiatry.org/patients-families/somatic-symptom-disorder/what-is-somatic-symptom-disorder/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  congenitalHeart: {
    title: "CDC: Angeborene Herzfehler, Formen und Symptome",
    url: "https://www.cdc.gov/heart-defects/about/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  coarctation: {
    title: "AHA: Aortenisthmusstenose und Blutdruckunterschiede",
    url: "https://www.heart.org/en/health-topics/congenital-heart-defects/about-congenital-heart-defects/coarctation-of-the-aorta-coa",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  vonWillebrand: {
    title: "CDC: Von-Willebrand-Syndrom und Blutungsneigung",
    url: "https://www.cdc.gov/von-willebrand/about/index.html",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  thrombophilia: {
    title: "ASH: Erbliche Thrombophilie und Indikationen zur Testung",
    url: "https://www.hematology.org/resources/clinical-practice-guidelines/venous-thromboembolism-guidelines/thrombophilia",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  drugAllergy: {
    title: "NICE CG183: Allergische Arzneimittelreaktionen, Anaphylaxie und schwere Hautreaktionen",
    url: "https://www.nice.org.uk/guidance/cg183/resources/drug-allergy-diagnosis-and-management-35109811020229#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  medicationReview: {
    title: "NICE NG5: Strukturierte Medikationsprüfung, Abschnitt 1.4",
    url: "https://www.nice.org.uk/guidance/ng5/resources/medicines-optimisation-the-safe-and-effective-use-of-medicines-to-enable-the-best-possible-outcomes-51041805253",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  brugada: {
    title: "NHS: Brugada-Syndrom, Synkopen und Fieber",
    url: "https://www.nhs.uk/conditions/brugada-syndrome/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  longQT: {
    title: "GeneReviews: Long-QT-Syndrom, erbliche und erworbene Faktoren",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK1129/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  cardiorenal: {
    title: "CJASN: Kardiorenales Syndrom, Stauung und Nierendurchblutung",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10356127/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  periodicParalysis: {
    title: "GeneReviews: Hyperkaliämische periodische Paralyse, Kalium im und zwischen Anfällen",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK1496/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  arsenic: {
    title: "WHO: Akute und chronische Arsenexposition",
    url: "https://www.who.int/news-room/fact-sheets/detail/arsenic",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  adrenalBleeding: {
    title: "JCEM: Nebennierenblutung und Risiko der Nebennierenkrise",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9999363/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  emboli: {
    title: "MSD Manual: Infektiöse Endokarditis, septische Embolien und Organbefall",
    url: "https://www.msdmanuals.com/professional/cardiovascular-disorders/endocarditis/infective-endocarditis",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  porphyria: {
    title: "AGA: Akute hepatische Porphyrien, initiale Urindiagnostik (Empfehlung 2)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10335308/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  gbm: {
    title: "KDIGO: Anti-GBM-Erkrankung, Kapitel 11, Hinweise 11.1.1 und 11.2.1",
    url: "https://kdigo.org/wp-content/uploads/2024/05/KDIGO-2021-Glomerular-Diseases-Guideline_English_2024-Chapter-Updates.pdf#page=91",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  cast: {
    title: "IMWG: Nierenfunktionsstörung beim Multiplen Myelom, freie Leichtketten und Urinprotein",
    url: "https://www.myeloma.org/resource-library/imwg-recommendations-managing-multiple-myeloma-related-renal-impairment",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  tamponade: {
    title: "MSD Manual: Traumatische Herzbeuteltamponade, Befunde und Echokardiographie",
    url: "https://www.msdmanuals.com/professional/injuries-poisoning/thoracic-trauma/cardiac-tamponade",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  tachycardia: {
    title: "AHA 2025: Erweiterte Reanimation bei Erwachsenen, Tachykardien und Kreislaufstabilität",
    url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  wernicke: {
    title: "NICE CG100: Wernicke-Enzephalopathie bei Alkoholproblemen, Abschnitt 1.2",
    url: "https://www.nice.org.uk/guidance/cg100/resources/alcoholuse-disorders-diagnosis-and-management-of-physical-complications-pdf-35109322251973#page=8",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  headInjury: {
    title: "NICE NG232: Kopfverletzungen, Risikokonstellationen und Erstbeurteilung",
    url: "https://www.nice.org.uk/guidance/ng232/resources/head-injury-assessment-and-early-management-pdf-66143892774085#page=9",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  majorTrauma: {
    title: "NICE NG39: Schwerverletzte, Thoraxtrauma und Grenzen der FAST-Sonographie",
    url: "https://www.nice.org.uk/guidance/ng39/resources/major-trauma-assessment-and-initial-management-pdf-1837400761285",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  childProtection: {
    title: "NICE CG89: Kinderschutz bei unklaren Verletzungen, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/cg89/resources/child-maltreatment-when-to-suspect-maltreatment-in-under-18s-pdf-975697287109",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  acuteAbdomen: {
    title: "AAFP: Akute Bauchschmerzen bei Erwachsenen, dringliche Befunde (2023)",
    url: "https://www.aafp.org/afp/2023/0600/acute-abdominal-pain-adults",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  pancreatitis: {
    title: "NICE NG104: Akute Pankreatitis, Klinik und Lipasebefund",
    url: "https://www.nice.org.uk/guidance/ng104/resources/pancreatitis-pdf-66141537952453#page=8",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  pancreaticElastase: {
    title: "UEG: Exokrine Pankreasinsuffizienz, Stuhlelastase und Probenqualität",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11866322/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  nodosum: {
    title: "Pérez-Garza et al.: Erythema nodosum, Auslöser und Diagnostik (2021)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7938036/",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  thrombocytosis: {
    title: "Onkopedia: Essenzielle Thrombozythämie, Abgrenzung reaktiver Formen",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/essentielle-oder-primaere-thrombozythaemie-et/%40%40guideline/html/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  plateletPotassium: {
    title: "EJIFCC: Thrombozytenzahl und Kaliumbestimmung im Serum (2022)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9644095/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-27"
  },
  familialLipids: {
    title: "NICE CG71: Familiäre Hypercholesterinämie erkennen, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/cg71/resources/familial-hypercholesterolaemia-identification-and-management-pdf-975623384005#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  appendicitis: {
    title: "NHS: Appendizitis, Leitsymptome und atypische Verläufe",
    url: "https://www.nhs.uk/conditions/appendicitis/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  acuteChest: {
    title: "NICE CG95: Verdacht auf ACS, Abschnitte 1.2.1 und 1.2.2",
    url: "https://www.nice.org.uk/guidance/cg95/resources/recentonset-chest-pain-of-suspected-cardiac-origin-assessment-and-diagnosis-pdf-975751034821#page=10",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  thunderclap: {
    title: "NICE NG228: Donnerschlagkopfschmerz und Verdacht auf Subarachnoidalblutung, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/ng228/resources/subarachnoid-haemorrhage-caused-by-a-ruptured-aneurysm-diagnosis-and-management-pdf-66143842385605#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  cerebralVeins: {
    title: "AHA: Zerebrale Venenthrombose, Klinik und Risikofaktoren (2024)",
    url: "https://professional.heart.org/en/science-news/diagnosis-and-management-of-cerebral-venous-thrombosis/top-things-to-know",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  detachment: {
    title: "National Eye Institute: Netzhautablösung, Warnzeichen",
    url: "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  angleClosure: {
    title: "National Eye Institute: Akuter Winkelblock",
    url: "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma/types-glaucoma",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  gbs: {
    title: "WHO: Guillain-Barré-Syndrom, Verlauf und Überwachung",
    url: "https://www.who.int/news-room/fact-sheets/detail/guillain-barr%C3%A9-syndrome",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  lowBack: {
    title: "WHO: Spezifische und unspezifische Kreuzschmerzen",
    url: "https://www.who.int/news-room/fact-sheets/detail/low-back-pain",
    type: "review", usage: "link-only", accessedAt: "2026-12-27"
  },
  troponin: {
    title: "ACC: Hochsensitives Troponin und akuter Brustschmerz",
    url: "https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2022/07/14/18/12/High-Sensitivity-CTn-and-2021-Chest-Pain",
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  },
  obstetricItch: {
    title: "RCOG: Intrahepatische Schwangerschaftscholestase",
    url: "https://www.rcog.org.uk/media/xzwha1lm/intrahepatic-cholestasis-of-pregnancy-patient-information-leaflet.pdf",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-20"
  },
  fracture: {
    title: "NICE NG37: Komplexe Frakturen und Gefäßverletzungen",
    url: "https://www.nice.org.uk/guidance/ng37/resources/fractures-complex-assessment-and-managementpdf-1837397402053",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  arthritis: {
    title: "NICE NG100: Frühe Synovitis und rheumatoide Arthritis",
    url: "https://www.nice.org.uk/guidance/ng100/resources/rheumatoid-arthritis-in-adults-management-pdf-66141531233989",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  veins: {
    title: "NICE NG158: Thromboseverdacht und rasche Bildgebung",
    url: "https://www.nice.org.uk/guidance/ng158/resources/venous-thromboembolic-diseases-diagnosis-management-and-thrombophilia-testing-pdf-66141847001797",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  thyroid: {
    title: "NICE NG145: Schilddrüsendiagnostik, Abschnitt 1.2",
    url: "https://www.nice.org.uk/guidance/ng145/resources/thyroid-disease-ssessment-and-management-pdf-66141781496773",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  cancer: {
    title: "NICE NG12: Tumorwarnzeichen und Abklärung",
    url: "https://www.nice.org.uk/guidance/ng12/resources/suspected-cancer-recognition-and-referral-pdf-1837268071621",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  ckd: {
    title: "KDIGO 2024: Chronische Nierenkrankheit und Albuminurie",
    url: "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  renalAnemia: {
    title: "KDIGO 2026: Anämie bei CKD, Eisenstatus",
    url: "https://kdigo.org/wp-content/uploads/2026/01/KDIGO-2026-Anemia-in-CKD-Guideline-Executive-Summary.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  neuro: {
    title: "NICE NG127: Akute Schwäche, neurologische Warnzeichen",
    url: "https://www.nice.org.uk/guidance/ng127/resources/suspected-neurological-conditions-recognition-and-referral-pdf-66141663923653",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  adpkd: {
    title: "KDIGO 2025: ADPKD und zerebrale Aneurysmen",
    url: "https://kdigo.org/wp-content/uploads/2025/01/KDIGO-2025-ADPKD-Guideline_Executive-Summary.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  joint: {
    title: "EBJIS SANJO: Septische Arthritis am nativen Gelenk",
    url: "https://jbji.copernicus.org/articles/8/29/2023/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  urine: {
    title: "AUA/SUFU: Mikrohämaturie, Empfehlungen 2 bis 8 (2025)",
    url: "https://www.auanet.org/guidelines-and-quality/guidelines/microhematuria",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  stones: {
    title: "EAU: Urolithiasis, infizierter Harnstau und Anurie",
    url: "https://uroweb.org/guidelines/urolithiasis/chapter/guidelines",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  steroid: {
    title: "ESE und Endocrine Society: Glukokortikoidbedingte Nebenniereninsuffizienz",
    url: "https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  peptide: {
    title: "ADA/EASD 2026: Typ-1-Diabetes bei Erwachsenen, C-Peptid",
    url: "https://diabetesjournals.org/care/article/49/12/2124/172498/The-Management-of-Type-1-Diabetes-in-Adults-The",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  fever: {
    title: "Clinical Infectious Diseases: Aktuelle Einordnung von FUO bei Erwachsenen",
    url: "https://academic.oup.com/cid/article/82/6/909/8726777",
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  },
  arteritis: {
    title: "BSR: Riesenzellarteriitis und akute Sehstörungen",
    url: "https://academic.oup.com/rheumatology/article-pdf/59/3/487/33534671/kez664.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  syncope: {
    title: "NICE CG109: Bewusstseinsverlust ab 16 Jahren, Warnzeichen, Orthostase und Rhythmusdiagnostik",
    url: "https://www.nice.org.uk/guidance/cg109/resources/transient-loss-of-consciousness-blackouts-in-over-16s-pdf-35109337368517",
    type: "leitlinie", usage: "link-only", accessedAt: "2027-01-01"
  },
  syncopeCohort: {
    title: "de Ruiter et al. (2018): Mehrere mögliche Ursachen von Synkopen im höheren Alter, Spezialambulanz",
    url: "https://pubmed.ncbi.nlm.nih.gov/28520944/",
    type: "studie", usage: "link-only", accessedAt: "2027-01-01"
  },
  valves: {
    title: "NICE NG208: Verdacht auf einen Herzklappenfehler, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/ng208/resources/heart-valve-disease-presenting-in-adults-investigation-and-management-pdf-66143721453253#page=6",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  meningitis: {
    title: "NICE NG240: Bakterielle Meningitis, Empfehlungen 1.1.4–1.1.6",
    url: "https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029#page=12",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  encephalitis: {
    title: "NHS: Frühe und schwere Zeichen einer Enzephalitis",
    url: "https://www.nhs.uk/conditions/encephalitis/symptoms/",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  diverticulitis: {
    title: "NICE NG147: Akute Divertikulitis und Komplikationen, Abschnitt 1.3",
    url: "https://www.nice.org.uk/guidance/ng147/resources/diverticular-disease-diagnosis-and-management-pdf-66141784856005#page=10",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  cord: {
    title: "NICE NG234: Metastasen und Rückenmarkkompression",
    url: "https://www.nice.org.uk/guidance/ng234/resources/spinal-metastases-and-metastatic-spinal-cord-compression-pdf-66143896133317",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  b12: {
    title: "NICE NG239: Evidenzbericht B zu Vitamin-B12-Mangel",
    url: "https://www.nice.org.uk/guidance/ng239/evidence/b-risk-factors-and-symptoms-and-signs-for-vitamin-b12-deficiency-pdf-13316000798",
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  },
  reflux: {
    title: "AWMF 021-013: Refluxkrankheit und Alarmsymptome",
    url: "https://register.awmf.org/assets/guidelines/021-013l_S2k_Gastrooesophageale-Refluxkrankheit-eosinophile_Oesophagitis_2023-09.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  asthma: {
    title: "AWMF 020-009: Diagnostik von Asthma",
    url: "https://register.awmf.org/assets/guidelines/020-009l_S2k_Fachaerztliche-Diagnostik-Therapie-von-Asthma_2023-07.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  infection: {
    title: "AWMF 021-024: Gastrointestinale Infektionen",
    url: "https://register.awmf.org/assets/guidelines/021-024l_S2k_Gastrointestinale_Infektionen_2023-11_1.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  fatigue: {
    title: "DEGAM 053-002: Müdigkeit, Untersuchung und Basisdiagnostik, Kapitel 5",
    url: "https://register.awmf.org/assets/guidelines/053-002l_S3_Muedigkeit_2023-01_01.pdf#page=15",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  meCfs: {
    title: "NICE NG206: Verdacht auf ME/CFS, Abschnitt 1.2",
    url: "https://www.nice.org.uk/guidance/ng206/resources/myalgic-encephalomyelitis-or-encephalopathychronic-fatigue-syndrome-diagnosis-and-management-pdf-66143718094021#page=12",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  postCovid: {
    title: "WHO: Post-COVID-Erkrankung, Symptome und Verlauf",
    url: "https://www.who.int/news-room/fact-sheets/detail/post-covid-19-condition-(long-covid)",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  sleepApnoea: {
    title: "NICE NG202: Verdacht auf obstruktive Schlafapnoe, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/ng202/resources/obstructive-sleep-apnoeahypopnoea-syndrome-and-obesity-hypoventilation-syndrome-in-over-16s-pdf-66143711375557#page=9",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  itch: {
    title: "AWMF 013-048: Chronischer Pruritus",
    url: "https://register.awmf.org/assets/guidelines/013-048l_S2k_Diagnostik-Therapie-chronischer-Pruritus_2026-09_01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  cough: {
    title: "DEGAM 053-013: Husten, Tabellen 5.1 und 6.1 (Vergleichsfassung 2021/22, abgelaufen 12/2025)",
    url: "https://register.awmf.org/assets/guidelines/053-013l_S3_akuter-und-chronischer-Husten_2025-11.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  eating: {
    title: "NICE NG69: Essstörungen, akute Gefährdung",
    url: "https://www.nice.org.uk/guidance/ng69/resources/eating-disorders-re-cognition-and-treatment-pdf-1837582159813",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  celiac: {
    title: "NICE NG20: Voraussetzungen der Zöliakiediagnostik",
    url: "https://www.nice.org.uk/guidance/ng20/resources/coeliac-disease-recognition-assessment-and-management-pdf-1837325178565",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  depression: {
    title: "NICE NG222: Depression und akute Selbstgefährdung",
    url: "https://www.nice.org.uk/guidance/ng222/resources/depression-in-adults-treatment-and-management-pdf-66143832307909",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  masld: {
    title: "EASL/EASD/EASO 2024: MASLD und Fibroserisiko",
    url: "https://easlcampus.eu/sites/default/files/2024-08/EASL_CPGs_management_of_MASLD.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  copd: {
    title: "NVL COPD: Spirometrie bei COPD-Verdacht",
    url: "https://register.awmf.org/assets/guidelines/nvl-003k_S3_COPD_2026-02.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  pad: {
    title: "AHA/ACC 2024: Akute Extremitätenischämie",
    url: "https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2024/2024-PAD-guideline-slide-set.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  lyme: {
    title: "AWMF 013-044: Kutane Lyme-Borreliose",
    url: "https://register.awmf.org/assets/guidelines/013-044l_S2k_Kutane_Lyme_Borreliose_2024-06.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  igan: {
    title: "KDIGO 2025: IgA-Nephropathie",
    url: "https://kdigo.org/wp-content/uploads/2025/09/KDIGO-2025-IgAN-IgAV-Guideline.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  diabeticKidney: {
    title: "ADA 2027, Kapitel 11: Albuminurie und Nierenerkrankungen bei Diabetes",
    url: "https://diabetesjournals.org/care/article/50/Supplement_1/S279/173021/11-Chronic-Kidney-Disease-and-Risk-Management",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  anca: {
    title: "KDIGO 2024: ANCA-assoziierte Vaskulitis",
    url: "https://kdigo.org/wp-content/uploads/2024/05/KDIGO-2024-ANCA-Vasculitis-Guideline.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  ovary: {
    title: "Internationale Leitlinie: PMOS/PCOS, Terminologie 2026",
    url: "https://www.monash.edu/__data/assets/pdf_file/0009/4360095/Updated-PMOS-Guideline-12-June26.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  retina: {
    title: "AHA: Zentralarterienverschluss der Netzhaut",
    url: "https://professional.heart.org/en/science-news/management-of-central-retinal-artery-occlusion",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  malaria: {
    title: "CDC Yellow Book: Malaria bei Reisenden",
    url: "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/malaria.html",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  },
  implant: {
    title: "Vergleich diagnostischer Kriterien bei Protheseninfekt, EBJIS-Definition",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9533249/pdf/",
    type: "studie", usage: "link-only", accessedAt: "2026-12-20"
  },
  withdrawal: {
    title: "NICE CG100: Komplikationen des Alkoholentzugs",
    url: "https://www.nice.org.uk/guidance/cg100/evidence/full-guideline-pdf-134509213",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  cholangitis: {
    title: "ASGE: Akute Cholangitis, Notfallmanagement (2021)",
    url: "https://www.asge.org/docs/default-source/default-document-library/piis0016510720351117.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  tokyo: {
    title: "Tokyo Guidelines: Cholangitis, Tabelle 1 (2018)",
    url: "https://sites.duke.edu/gifellowship/files/2019/08/Tokyo-guidelines-2018-acute-cholangitis.pdf#page=4",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  crises: {
    title: "ADA/EASD et al.: Konsensbericht zu DKA und HHS bei Erwachsenen (2024)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  hypo: {
    title: "ADA 2027, Kapitel 6: Hypoglykämie und hyperglykämische Krisen",
    url: "https://diabetesjournals.org/care/article/50/Supplement_1/S144/173032/6-Glycemic-Goals-Hypoglycemia-and-Hyperglycemic",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  diabetesDiagnosis: {
    title: "ADA 2027, Kapitel 2: Diabetesdiagnostik bei eingeschränkter Aussagekraft des HbA1c",
    url: "https://diabetesjournals.org/care/article/50/Supplement_1/S27/173031/2-Diagnosis-and-Classification-of-Diabetes",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  hba1c: {
    title: "NIDDK: Aussage und Grenzen des HbA1c",
    url: "https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  sglt2: {
    title: "MHRA: Ketoazidose unter SGLT2-Hemmern auch bei nahezu normaler Glukose",
    url: "https://www.gov.uk/drug-safety-update/sglt2-inhibitors-canagliflozin-dapagliflozin-empagliflozin-risk-of-diabetic-ketoacidosis",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-27"
  },
  sodiumDiagnosis: {
    title: "Europäische Leitlinie: Differenzierung der Hyponatriämie, Abschnitte 6.2 und 6.3",
    url: "https://academic.oup.com/ejendo/article/170/3/G1/6668028",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  adrenalCrisis: {
    title: "NICE NG243: Nebennierenkrise erkennen und behandeln, Abschnitte 1.6 und 1.7",
    url: "https://www.nice.org.uk/guidance/ng243/resources/adrenal-insufficiency-identification-and-management-pdf-66143954919877#page=26",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  pregnancy: {
    title: "NICE NG126: Ektope Schwangerschaft, Abschnitt 1.4",
    url: "https://www.nice.org.uk/guidance/ng126/resources/ectopic-pregnancy-and-miscarriage-diagnosis-and-initial-management-pdf-66141662244037#page=13",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  preeclampsia: {
    title: "AWMF 015-018: Hypertensive Schwangerschaftserkrankungen, S. 35 und 103 (2024)",
    url: "https://register.awmf.org/assets/guidelines/015-018l_S2k_Hypertensive-Erkrankungen-Schwangerschaft-HES-Diagnostik-Therapie_2024-07.pdf#page=35",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  aneurysm: {
    title: "NICE NG156: Bauchaortenaneurysma, Abschnitt 1.1.7",
    url: "https://www.nice.org.uk/guidance/ng156/resources/abdominal-aortic-aneurysm-diagnosisand-management-pdf-66141843642565",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  potassium: {
    title: "UKKA: Hyperkaliämie bei Erwachsenen, Abschnitte 14–15 (2026)",
    url: "https://guidelines.ukkidney.org/wp-content/uploads/2026/06/FINAL-VERSION-UKKA-CLINICAL-PRACTICE-GUIDELINE-MANAGEMENT-OF-HYPERKALAEMIA-IN-ADULTS-UPDATED-JULY-2026.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  hypokalemia: {
    title: "AAFP: Hypo- und Hyperkaliämie, Akutbeurteilung (2023)",
    url: "https://www.aafp.org/afp/2023/0100/potassium-disorders-hypokalemia-hyperkalemia",
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  },
  sodium: {
    title: "Society for Endocrinology: Symptomatische Hyponatriämie bei Erwachsenen (2022)",
    url: "https://www.endocrinology.org/media/xhrhxhxm/emergency-management-of-severe-and-moderately-severely-symptomatic-hyponatraemia-in-adult-patients-2022.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  foot: {
    title: "NICE NG19: Diabetischer Fuß, akute Gefährdung",
    url: "https://www.nice.org.uk/guidance/ng19/evidence/full-guidance-pdf-15672915543#page=18",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  charcot: {
    title: "IWGDF: Aktiver Charcot-Fuß, Entlastung (2023)",
    url: "https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-Guidelines-2023.pdf#page=317",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  vertigo: {
    title: "DEGAM 053-018: Schwindel, Lagerung und akutes vestibuläres Syndrom",
    url: "https://register.awmf.org/assets/guidelines/053-018l_S2k_Schwindel-in-der-Hausarztpraxis_2026-09_01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  grace: {
    title: "SAEM GRACE-3: Akuter Schwindel, Empfehlungen 2–7",
    url: "https://www.saem.org/publications/grace/grace-3",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  hearing: {
    title: "NICE NG98: Hörminderung bei Erwachsenen, Abschnitt 1.1",
    url: "https://www.nice.org.uk/guidance/ng98/resources/hearing-loss-in-adults-assessment-and-management-pdf-1837761878725#page=5",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  tia: {
    title: "gesund.bund.de: TIA als Notfall",
    url: "https://gesund.bund.de/transitorische-ischaemische-attacke-tia",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-20"
  },
  co: {
    title: "CDC: Kohlenmonoxidvergiftung, Klinik und Pulsoxymetrie",
    url: "https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/index.html",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  },
  chest: {
    title: "DEGAM 053-023: Brustschmerz, ACS und Brustwandsyndrom",
    url: "https://register.awmf.org/assets/guidelines/053-023l_S3_Brustschmerz%E2%80%93primaeraerztliche-Versorgung_2025-07.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  migraine: {
    title: "IHS: ICHD-3, Migräne ohne Aura",
    url: "https://ichd-3.org/1-migraine/1-1-migraine-without-aura/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  },
  vestibular: {
    title: "IHS: ICHD-3, vestibuläre Migräne",
    url: "https://ichd-3.org/appendix/a1-migraine/a1-6-episodic-syndromes-that-may-be-associated-with-migraine/a1-6-6-vestibular-migraine/",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  },
  aki: {
    title: "NICE NG148: Akute Nierenschädigung, Abschnitte 1.3–1.5",
    url: "https://www.nice.org.uk/guidance/ng148/resources/acute-kidney-injury-preventiondetection-and-management-pdf-66141786535621",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  gfr: {
    title: "KDIGO: Kreatinindynamik bei AKI, Anhang zur Messmethodik",
    url: "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-AKI-Suppl-Appendices-A-F_March2012.pdf#page=11",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  bp: {
    title: "NVL Hypertonie, Abschnitt 7.5",
    url: "https://register.awmf.org/assets/guidelines/nvl-009l_S3_Hypertonie_2023-06.pdf#page=78",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  aldosterone: {
    title: "Endocrine Society: Primärer Aldosteronismus, Empfehlung 1 (2025)",
    url: "https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  sepsis: {
    title: "AWMF 079-001: Sepsis, Definition und Erstmaßnahmen (2025)",
    url: "https://register.awmf.org/assets/guidelines/079-001l_S3_Sepsis-Praevention-Diagnose-Therapie-Nachsorge_2025-07.pdf#page=22",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  pe: {
    title: "AWMF 065-002: Lungenembolie, klinische Präsentation (2023)",
    url: "https://register.awmf.org/assets/guidelines/065-002l_S2k_Venenthrombose-Lungenembolie_2023-09.pdf#page=58",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  ileus: {
    title: "WSES: Adhäsionsbedingte Dünndarmobstruktion (Abstract)",
    url: "https://pubmed.ncbi.nlm.nih.gov/29946347/",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  hemolysis: {
    title: "MSD: Hämolyse, Ursachen und Laborkonstellationen",
    url: "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/overview-of-hemolytic-anemia",
    type: "manual", usage: "link-only", accessedAt: "2026-12-27"
  },
  tma: {
    title: "Onkopedia: Thrombotische Mikroangiopathie, Diagnostik und Differenzialdiagnosen",
    url: "https://www.onkopedia.com/de/onkopedia/guidelines/thrombotische-mikroangiopathie-tma/%40%40guideline/html/index.html",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-27"
  },
  cup: {
    title: "National Cancer Institute: CUP, Definition und Diagnostik",
    url: "https://www.cancer.gov/types/unknown-primary/hp/unknown-primary-treatment-pdq",
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  },
  nephrosclerosis: {
    title: "MSD: Hypertensive Nephrosklerose, Diagnostik",
    url: "https://www.msdmanuals.com/professional/nephrology/renovascular-disorders/hypertensive-arteriolar-nephrosclerosis",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  },
  siadh: {
    title: "MSD: SIADH, Ätiologie und Diagnostik",
    url: "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/syndrome-of-inappropriate-adh-secretion-siadh",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
  }
} satisfies Record<string, SourceLink>;
