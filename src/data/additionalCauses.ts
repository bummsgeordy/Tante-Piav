import { evidence, statPearls } from "./evidence";
import type { Cause } from "../types/medical";

export const additionalCauseSeeds: Partial<Cause>[] = [
  {
    id: "essenzielle-hypertonie",
    title: "Essenzielle arterielle Hypertonie",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["allgemeinmedizin", "innere-medizin", "kardiologie"],
    shortDescription:
      "Häufigste Form der Hypertonie; Diagnose nach Ausschluss offensichtlicher sekundärer Ursachen und Bestätigung durch wiederholte Messungen.",
    examples: ["primäre Hypertonie", "alters- und lebensstilassoziierte Hypertonie"],
    typicalClues: ["langsame Entwicklung", "positive Familienanamnese", "Adipositas oder metabolisches Syndrom"],
    redFlags: ["sehr hoher Blutdruck", "Endorganschaden", "junger Beginn", "Hypokaliämie", "therapieresistente Hypertonie"],
    relatedSymptoms: ["hoher-blutdruck"],
    symptomEntryIds: ["hoher-blutdruck"],
    searchBoostTerms: ["Bluthochdruck", "Hypertonie", "hoher Blutdruck"],
    tags: ["Hypertonie", "Blutdruck", "kardiovaskulär"],
    hasMajorRedFlags: true,
    sources: [
      {
        title: "Nationale VersorgungsLeitlinie Hypertonie",
        url: "https://www.leitlinien.de/themen/hypertonie",
        type: "leitlinie",
        usage: "open-reference"
      },
      {
        title: "AHA/ACC 2025 High Blood Pressure Guideline",
        url: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356",
        type: "leitlinie",
        usage: "link-only"
      }
    ]
  },
  {
    id: "primaerer-hyperaldosteronismus",
    title: "Primärer Hyperaldosteronismus",
    category: "endokrin-metabolisch",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "kardiologie", "nephrologie", "innere-medizin"],
    shortDescription:
      "Häufige endokrine Ursache sekundärer Hypertonie; besonders bei resistenter Hypertonie oder Hypokaliämie mitdenken.",
    examples: ["aldosteronproduzierendes Adenom", "bilaterale adrenale Hyperplasie"],
    typicalClues: ["Hypertonie", "Hypokaliämie möglich, aber nicht obligat", "therapieresistente Hypertonie", "Nebenniereninzidentalom"],
    redFlags: ["schwere Hypokaliämie", "Arrhythmie", "therapieresistente Hypertonie"],
    relatedSymptoms: ["hoher-blutdruck", "hypokaliaemie"],
    symptomEntryIds: ["hoher-blutdruck"],
    searchBoostTerms: ["Conn-Syndrom", "Aldosteron", "Renin", "Hypokaliämie", "sekundäre Hypertonie"],
    tags: ["Hyperaldosteronismus", "Conn", "sekundäre Hypertonie", "Hypokaliämie"],
    hasMajorRedFlags: true,
    sources: [
      {
        title: "NCBI Bookshelf: Secondary Hypertension",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK544305/",
        type: "review"
      },
      {
        title: "Endocrine Society: Primary Aldosteronism Guideline 2025",
        url: "https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2",
        type: "leitlinie",
        usage: "open-reference"
      }
    ]
  },
  {
    id: "phaeochromozytom-paragangliom",
    title: "Phäochromozytom / Paragangliom",
    category: "endokrin-metabolisch",
    frequency: "selten",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "kardiologie", "innere-medizin"],
    shortDescription:
      "Seltene, aber wichtige Ursache paroxysmaler Hypertonie, Palpitationen, Schwitzen und Kopfschmerzen.",
    examples: ["Nebennierenmark-Tumor", "extraadrenales Paragangliom"],
    typicalClues: ["anfallsartige Hypertonie", "Kopfschmerz", "Schwitzen", "Palpitationen", "Blässe oder Tremor"],
    redFlags: ["hypertensive Krise", "Tachyarrhythmie", "perioperative Krise"],
    relatedSymptoms: ["hoher-blutdruck", "palpitationen-tachykardie", "gewichtsabnahme"],
    symptomEntryIds: ["hoher-blutdruck", "palpitationen-tachykardie", "gewichtsabnahme"],
    searchBoostTerms: ["Katecholamine", "Metanephrine", "paroxysmale Hypertonie", "Schwitzen"],
    tags: ["Phäochromozytom", "Paragangliom", "Hypertonie", "Palpitationen"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK589700", "Pheochromocytoma", "2024-11-07")]
  },
  {
    id: "chronische-niereninsuffizienz",
    title: "Chronische Nierenkrankheit / CKD",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["nephrologie", "diabetologie", "kardiologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Chronisch reduzierte Nierenfunktion und/oder Zeichen von Nierenschädigung; eng verbunden mit Hypertonie, Diabetes, Proteinurie und kardiovaskulärem Risiko.",
    examples: ["diabetische Nephropathie", "hypertensive Nephropathie", "glomeruläre Erkrankungen"],
    typicalClues: ["Über mindestens drei Monate: eGFR unter 60 ml/min/1,73 m² oder Zeichen einer Nierenschädigung wie persistierende Albuminurie", "Hypertonie", "Anämie", "Elektrolytstörungen"],
    redFlags: ["rascher eGFR-Abfall", "Proteinurie plus Hämaturie", "Hyperkaliämie", "Überwässerung", "urämische Symptome"],
    relatedSymptoms: ["proteinurie", "hoher-blutdruck", "nierenschwaeche-egfr-abfall", "muedigkeit-leistungsknick", "gewichtszunahme-oedeme"],
    symptomEntryIds: ["proteinurie", "hoher-blutdruck", "nierenschwaeche-egfr-abfall", "muedigkeit-leistungsknick", "gewichtszunahme-oedeme"],
    searchBoostTerms: ["CKD", "eGFR", "Kreatinin", "Albuminurie", "Niereninsuffizienz"],
    tags: ["CKD", "Niereninsuffizienz", "Albuminurie", "Hypertonie", "Diabetes"],
    hasMajorRedFlags: true,
    sources: [
      {
        title: "National Kidney Foundation: Kriterien für CKD",
        url: "https://www.kidney.org/what-criteria-ckd",
        type: "sonstiges"
      },
      {
        title: "KDIGO 2024 CKD Guideline",
        url: "https://kdigo.org/guidelines/ckd-evaluation-and-management/",
        type: "leitlinie",
        usage: "open-reference"
      },
      {
        title: "NICE NG203: Chronic kidney disease",
        url: "https://www.nice.org.uk/guidance/ng203",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "herzinsuffizienz",
    symptomEntryIds: ["dyspnoe-luftnot", "gewichtszunahme-oedeme", "muedigkeit-leistungsknick", "hoher-blutdruck"],
    searchBoostTerms: ["HF", "HFrEF", "HFpEF", "Ödeme", "NT-proBNP", "Orthopnoe"],
    practicalNotes: ["Rasche Gewichtszunahme spricht bei passender Klinik eher für Flüssigkeitsretention als für Fettmasse."],
    relatedSymptoms: ["Dyspnoe", "Ödeme", "Gewichtszunahme", "Müdigkeit", "Orthopnoe", "dyspnoe-luftnot", "gewichtszunahme-oedeme"],
    sources: [
      {
        title: "AHA/ACC/HFSA 2022 Heart Failure Guideline",
        url: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001063",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "hypothyreose",
    title: "Hypothyreose",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["endokrinologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Häufige endokrine Ursache von Müdigkeit, Kälteintoleranz, Gewichtszunahme, Obstipation, trockener Haut und depressiver Verstimmung.",
    examples: ["Hashimoto-Thyreoiditis", "postoperativ", "Radiojodtherapie", "medikamentös z. B. Amiodaron/Lithium"],
    typicalClues: ["Müdigkeit", "Kälteintoleranz", "Gewichtszunahme", "Obstipation", "Bradykardie"],
    redFlags: ["Myxödemkoma", "schwere Bradykardie", "Hypothermie", "Vigilanzminderung"],
    relatedSymptoms: ["muedigkeit-leistungsknick", "gewichtszunahme-oedeme", "hyponatriaemie"],
    symptomEntryIds: ["muedigkeit-leistungsknick", "gewichtszunahme-oedeme", "hyponatriaemie"],
    searchBoostTerms: ["TSH hoch", "fT4 niedrig", "Hashimoto", "Unterfunktion"],
    tags: ["Hypothyreose", "Hashimoto", "Müdigkeit", "Gewichtszunahme", "Hyponatriämie"],
    hasMajorRedFlags: true,
    sources: [
      {
        title: "NICE CKS: Hypothyroidism",
        url: "https://cks.nice.org.uk/topics/hypothyroidism/",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "hyperthyreose",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Verdacht auf thyreotoxische Krise mit Fieber, ausgeprägter Tachykardie und Bewusstseinsstörung.",
    title: "Hyperthyreose / Thyreotoxikose",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "kardiologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Endokrine Ursache von Gewichtsverlust, Palpitationen, Tremor, Wärmeintoleranz, Tachykardie und Vorhofflimmern.",
    examples: ["Morbus Basedow", "funktionelle Autonomie", "Thyreoiditis", "exogene Schilddrüsenhormone"],
    typicalClues: ["Gewichtsverlust", "Tachykardie", "Tremor", "Schwitzen", "innere Unruhe"],
    redFlags: ["thyreotoxische Krise", "Vorhofflimmern", "Herzinsuffizienz", "Fieber/Vigilanzminderung"],
    relatedSymptoms: ["gewichtsabnahme", "palpitationen-tachykardie", "dyspnoe-luftnot"],
    symptomEntryIds: ["gewichtsabnahme", "palpitationen-tachykardie", "dyspnoe-luftnot"],
    searchBoostTerms: ["TSH supprimiert", "Basedow", "T3", "T4", "Thyreotoxikose"],
    tags: ["Hyperthyreose", "Basedow", "Gewichtsverlust", "Tachykardie", "Vorhofflimmern"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK537053", "Hyperthyroidism", "2023-03-19"), statPearls("NBK448195", "Graves Disease", "2023-06-20")]
  },
  {
    id: "cushing-syndrom",
    title: "Cushing-Syndrom / Glukokortikoidexzess",
    category: "endokrin-metabolisch",
    frequency: "selten",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "diabetologie", "kardiologie", "innere-medizin"],
    shortDescription:
      "Seltene, aber wichtige Ursache von zentraler Gewichtszunahme, Hypertonie, Diabetes, Muskelschwäche, Hämatomneigung und Osteoporose; exogene Steroide sind häufigste Ursache.",
    examples: ["iatrogen durch Glukokortikoide", "ACTH-abhängig", "adrenal"],
    typicalClues: ["zentrale Adipositas", "Striae rubrae", "proximale Muskelschwäche", "Hypertonie", "Diabetes", "Osteoporose"],
    redFlags: ["schwere Hypokaliämie", "Infektanfälligkeit", "psychische Dekompensation", "Frakturen"],
    relatedSymptoms: ["gewichtszunahme-oedeme", "hoher-blutdruck", "muedigkeit-leistungsknick"],
    symptomEntryIds: ["gewichtszunahme-oedeme", "hoher-blutdruck", "muedigkeit-leistungsknick"],
    searchBoostTerms: ["Cortisol", "ACTH", "Striae", "Steroid", "Glukokortikoid"],
    tags: ["Cushing", "Cortisol", "Hypertonie", "Diabetes", "Gewichtszunahme"],
    hasMajorRedFlags: true,
    sources: [
      {
        title: "NIDDK: Cushing's Syndrome",
        url: "https://www.niddk.nih.gov/health-information/endocrine-diseases/cushings-syndrome",
        type: "manual"
      },
      {
        title: "Endocrine Society Clinical Practice Guidelines",
        url: "https://www.endocrine.org/clinical-practice-guidelines",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "diabetes-mellitus-entgleisung",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Verdacht auf DKA oder HHS, etwa bei tiefer Atmung, starker Austrocknung oder Vigilanzstörung.",
    relatedCauses: ["hhs", "diabetische-ketoazidose"],
    title: "Diabetes mellitus / Hyperglykämische Entgleisung",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["diabetologie", "endokrinologie", "innere-medizin", "allgemeinmedizin", "nephrologie", "kardiologie"],
    shortDescription:
      "Eine Hyperglykämie kann Polyurie, Durst und Gewichtsverlust verursachen. Ketoazidose und hyperosmolares Syndrom sind akute Notfälle.",
    examples: ["Typ-2-Diabetes", "Typ-1-Diabetes", "LADA", "Steroid-induzierte Hyperglykämie", "HHS", "DKA"],
    typicalClues: ["Polyurie", "Polydipsie", "Müdigkeit", "Gewichtsverlust", "Infektionen", "Glukosurie"],
    redFlags: ["Ketone", "Azidose", "Erbrechen", "Bauchschmerz", "Tachypnoe", "Bewusstseinsstörung", "Exsikkose"],
    relatedSymptoms: ["polyurie-polydipsie", "gewichtsabnahme", "muedigkeit-leistungsknick", "uebelkeit-erbrechen"],
    symptomEntryIds: ["polyurie-polydipsie", "gewichtsabnahme", "muedigkeit-leistungsknick", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Hyperglykämie", "DKA", "HHS", "Polyurie", "Polydipsie", "HbA1c"],
    tags: ["Diabetes", "Hyperglykämie", "DKA", "HHS", "Polyurie", "Gewichtsverlust"],
    hasMajorRedFlags: true,
    sources: [evidence.crises, statPearls("NBK507713", "Type 1 Diabetes", "2026-11-02")]
  },
  {
    id: "nebenniereninsuffizienz",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Verdacht auf Nebennierenkrise, besonders bei Erbrechen, Hypotonie, Schock oder Bewusstseinsstörung.",
    title: "Nebenniereninsuffizienz / Nebennierenkrise",
    category: "endokrin-metabolisch",
    frequency: "selten",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Wichtige endokrine Differenzialdiagnose bei Müdigkeit, Gewichtsverlust, Hypotonie, Hyponatriämie, Übelkeit/Erbrechen und Bauchschmerz.",
    examples: ["Morbus Addison", "sekundäre Nebenniereninsuffizienz", "Steroidabsetzen", "Hypophysenerkrankung"],
    typicalClues: ["Müdigkeit", "Gewichtsverlust", "Salzhunger", "Hypotonie", "Hyperpigmentierung bei primärer Form", "Hyponatriämie"],
    redFlags: ["Schock", "schwere Hypotonie", "Erbrechen", "Fieber/Infekt", "Hypoglykämie", "Bewusstseinsstörung"],
    relatedSymptoms: ["muedigkeit-leistungsknick", "gewichtsabnahme", "hyponatriaemie", "uebelkeit-erbrechen"],
    symptomEntryIds: ["muedigkeit-leistungsknick", "gewichtsabnahme", "hyponatriaemie", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Addison", "Cortisol niedrig", "ACTH", "Nebennierenkrise", "Hyponatriämie"],
    tags: ["Nebenniereninsuffizienz", "Addison", "Hyponatriämie", "Gewichtsverlust", "Hypotonie"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK499968", "Adrenal Crisis", "2025-02-15"), statPearls("NBK441832", "Adrenal Insufficiency", "2023-08-17")]
  },
  {
    id: "vasovagale-synkope",
    title: "Vasovagale / Reflexsynkope",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["allgemeinmedizin", "innere-medizin", "kardiologie"],
    shortDescription:
      "Häufige, meist benigne Synkopenform durch Reflexantwort mit Vasodilatation und/oder Bradykardie.",
    examples: ["Synkope bei Schmerz", "Synkope nach langem Stehen", "Situative Synkope"],
    typicalClues: ["Prodromi", "Übelkeit", "Schweißigkeit", "Auslöser", "rasche Erholung"],
    redFlags: ["fehlende Prodromi", "Belastungssynkope", "Synkope im Liegen", "Herzerkrankung"],
    relatedSymptoms: ["synkope-kollaps", "Schwindel", "Übelkeit"],
    symptomEntryIds: ["synkope-kollaps"],
    searchBoostTerms: ["Reflexsynkope", "vasovagal", "Ohnmacht", "Kollaps"],
    tags: ["Synkope", "Reflex", "vasovagal", "orthostatisch"],
    hasMajorRedFlags: true,
    sources: [
      { title: "AAFP: Syncope Evaluation", url: "https://www.aafp.org/pubs/afp/issues/2023/1100/syncope.html", type: "review" },
      { title: "MSD Manual Professional: Syncope", url: "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/syncope", type: "manual" }
    ]
  },
  {
    id: "orthostatische-hypotonie",
    title: "Orthostatische Hypotonie",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["allgemeinmedizin", "innere-medizin", "kardiologie", "neurologie"],
    shortDescription:
      "Blutdruckabfall beim Aufstehen, häufig durch Volumenmangel, Medikamente, autonome Dysfunktion oder Alter.",
    examples: ["Volumenmangel", "autonome Neuropathie", "medikamentös verstärkte Orthostase"],
    typicalClues: ["Schwindel beim Aufstehen", "Präsynkope", "Sturz", "Besserung im Liegen"],
    redFlags: ["Synkope mit Verletzung", "persistierende Hypotonie", "GI-Blutung", "neurologische Defizite"],
    relatedSymptoms: ["synkope-kollaps", "schwindel-vertigo"],
    symptomEntryIds: ["synkope-kollaps", "schwindel-vertigo"],
    searchBoostTerms: ["Orthostase", "Blutdruckabfall", "Präsynkope", "Aufstehen"],
    tags: ["Orthostase", "Hypotonie", "Schwindel", "Synkope"],
    hasMajorRedFlags: true,
    sources: [
      { title: "AAFP: Syncope Evaluation", url: "https://www.aafp.org/pubs/afp/issues/2023/1100/syncope.html", type: "review" },
      { title: "AAFP: Dizziness Evaluation", url: "https://www.aafp.org/pubs/afp/issues/2023/0500/dizziness.html", type: "review" }
    ]
  },
  {
    id: "tachyarrhythmie-bradyarrhythmie",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Synkope, Kreislaufinstabilität, Thoraxschmerz, akute Luftnot oder anhaltende ventrikuläre Tachykardie.",
    relatedCauses: ["supraventrikulaere-tachykardie", "ventrikulaere-tachykardie", "vorhofflattern", "vorhofflimmern"],
    title: "Tachy- oder Bradyarrhythmie",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["kardiologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Rhythmusstörungen können Synkope, Palpitationen, Schwindel, Dyspnoe oder hämodynamische Instabilität verursachen.",
    examples: ["Vorhofflimmern mit schneller Überleitung", "AV-Block", "ventrikuläre Tachykardie"],
    typicalClues: ["Palpitationen", "unregelmäßiger Puls", "plötzlicher Beginn", "EKG-Auffälligkeit"],
    redFlags: ["Synkope", "Thoraxschmerz", "Hypotonie", "bekannte Herzerkrankung"],
    relatedSymptoms: ["synkope-kollaps", "palpitationen-tachykardie", "schwindel-vertigo", "dyspnoe-luftnot"],
    symptomEntryIds: ["synkope-kollaps", "palpitationen-tachykardie", "schwindel-vertigo", "dyspnoe-luftnot"],
    searchBoostTerms: ["Rhythmusstörungen", "Tachyarrhythmie", "Bradyarrhythmie", "Herzrhythmusstörung"],
    tags: ["Arrhythmie", "Synkope", "Palpitationen", "EKG"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK441972", "Supraventricular Tachycardia", "2025-02-18"), statPearls("NBK532954", "Ventricular Tachycardia", "2026-03-23")]
  },
  {
    id: "aortenstenose-strukturelle-herzerkrankung",
    title: "Aortenstenose / strukturelle Herzerkrankung",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["kardiologie", "innere-medizin"],
    shortDescription:
      "Strukturelle Herzerkrankungen können Belastungssynkope, Dyspnoe, Thoraxschmerz oder Leistungsknick erklären.",
    examples: ["Aortenstenose", "hypertrophe Kardiomyopathie", "pulmonale Hypertonie"],
    typicalClues: ["Belastungssymptome", "Herzgeräusch", "Synkope", "Dyspnoe"],
    redFlags: ["Belastungssynkope", "Ruhedyspnoe", "Hypotonie", "Thoraxschmerz"],
    relatedSymptoms: ["synkope-kollaps", "dyspnoe-luftnot", "brustschmerz"],
    symptomEntryIds: ["synkope-kollaps", "dyspnoe-luftnot", "brustschmerz"],
    searchBoostTerms: ["Aortenstenose", "Herzgeräusch", "HOCM", "Kardiomyopathie"],
    tags: ["Aortenstenose", "Herzerkrankung", "Synkope", "Herzgeräusch"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK557628", "Aortic Stenosis", "2023-04-16")]
  },
  {
    id: "gastrointestinale-blutung",
    lastSourceReview: "2026-12-20",
    title: "Gastrointestinale Blutung",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["gastroenterologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Akute oder chronische GI-Blutung kann Anämie, Bauchschmerz, Synkope oder Kreislaufinstabilität verursachen.",
    examples: ["Ulkusblutung", "Divertikelblutung", "Tumorblutung"],
    typicalClues: ["Meläna", "Hämatochezie", "Hämatemesis", "Eisenmangel", "Antikoagulation"],
    redFlags: ["Schock", "Synkope", "rascher Hb-Abfall", "Bluterbrechen", "Teerstuhl"],
    relatedSymptoms: ["anaemie", "akuter-bauchschmerz", "synkope-kollaps"],
    symptomEntryIds: ["anaemie", "akuter-bauchschmerz", "synkope-kollaps"],
    searchBoostTerms: ["GI-Blutung", "Meläna", "Hämatochezie", "Hämatemesis", "okkulte Blutung"],
    tags: ["Blutung", "Anämie", "Gastroenterologie", "Notfall"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK470300", "Upper Gastrointestinal Bleeding", "2024-08-17"), statPearls("NBK459328", "Acute Abdomen", "2025-02-15")]
  },
  {
    id: "appendizitis",
    lastSourceReview: "2026-12-20",
    title: "Appendizitis",
    category: "infektion",
    frequency: "haeufig",
    urgency: "notfall",
    specialties: ["gastroenterologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Häufige chirurgische Ursache akuter Bauchschmerzen, klassisch rechts unten, aber klinisch variabel.",
    examples: ["unkomplizierte Appendizitis", "perforierte Appendizitis"],
    typicalClues: ["periumbilikaler Beginn", "Wanderung nach rechts unten", "Fieber", "Übelkeit"],
    redFlags: ["Peritonismus", "Sepsiszeichen", "freie Luft/Perforation", "Schwangerschaft"],
    relatedSymptoms: ["akuter-bauchschmerz", "uebelkeit-erbrechen", "fieber-unklarer-genese"],
    symptomEntryIds: ["akuter-bauchschmerz", "uebelkeit-erbrechen", "fieber-unklarer-genese"],
    searchBoostTerms: ["Blinddarm", "McBurney", "rechtsseitiger Unterbauchschmerz"],
    tags: ["Appendizitis", "Bauchschmerz", "Fieber", "Chirurgie"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK493193", "Appendicitis", "2024-02-12"), statPearls("NBK459328", "Acute Abdomen", "2025-02-15")]
  },
  {
    id: "gallensteine-cholezystitis",
    lastSourceReview: "2026-12-20",
    relatedCauses: ["akute-cholezystitis", "choledocholithiasis", "akute-cholangitis", "pankreatitis"],
    title: "Gallensteine / biliäre Kolik",
    category: "zusatz",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["gastroenterologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Ein vorübergehender Abflussverschluss kann starke Oberbauchschmerzen verursachen. Ein Stein allein bedeutet keine Infektion.",
    examples: ["Symptomatische Gallenblasensteine", "Biliäre Kolik"],
    typicalClues: ["Rechter Oberbauch oder Epigastrium", "Übelkeit", "Anfallsartiger Verlauf"],
    redFlags: ["Ikterus plus Fieber", "Sepsis", "Peritonismus", "Pankreatitiszeichen"],
    relatedSymptoms: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    symptomEntryIds: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Gallenblase", "Biliäre Kolik"],
    tags: ["Cholelithiasis", "Gallensteine", "Kolik"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK459370", "Gallstones (Cholelithiasis)", "2026-06-19"), statPearls("NBK459171", "Acute Cholecystitis", "2025-07-06")]
  },
  {
    id: "pankreatitis",
    lastSourceReview: "2026-12-20",
    relatedCauses: ["choledocholithiasis", "gallensteine-cholezystitis", "alkohol"],
    title: "Akute Pankreatitis",
    category: "zusatz",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["gastroenterologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Entzündung des Pankreas, häufig biliär oder alkoholassoziiert, mit Oberbauchschmerz und Übelkeit/Erbrechen.",
    examples: ["biliäre Pankreatitis", "alkoholassoziierte Pankreatitis", "medikamentös"],
    typicalClues: ["gürtelförmiger Oberbauchschmerz", "Erbrechen", "Lipase erhöht", "Alkohol/Gallensteine"],
    redFlags: ["Schock", "Hypoxie", "Organversagen", "Fieber/Sepsis", "starke Schmerzen"],
    relatedSymptoms: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    symptomEntryIds: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Lipase", "Pankreas", "Oberbauch", "Gürtelschmerz"],
    tags: ["Pankreatitis", "Lipase", "Bauchschmerz", "Alkohol", "Gallensteine"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK482468", "Acute Pancreatitis", "2025-08-02")]
  },
  {
    id: "ileus",
    lastSourceReview: "2026-12-20",
    title: "Ileus / Darmobstruktion",
    category: "zusatz",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["gastroenterologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Mechanische Passagebehinderung oder funktionelle Darmlähmung können zu Distension, Schmerzen, Erbrechen und Stuhlverhalt führen. Ischämie als mögliche Ursache oder Komplikation beachten.",
    examples: ["Bridenileus", "Tumorobstruktion", "paralytischer Ileus"],
    typicalClues: ["Distension", "Erbrechen", "Voroperationen", "Stuhlverhalt"],
    redFlags: ["Peritonismus", "Ischämieverdacht", "Sepsis", "Kreislaufinstabilität"],
    relatedSymptoms: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    symptomEntryIds: ["akuter-bauchschmerz", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Darmverschluss", "Obstruktion", "Stuhlverhalt", "Briden"],
    tags: ["Ileus", "Darmverschluss", "Bauchschmerz", "Erbrechen"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK558937", "Ileus", "2023-08-23"), statPearls("NBK448079", "Small Bowel Obstruction", "2025-01-19"), evidence.ileus]
  },
  {
    id: "eisenmangelanaemie",
    title: "Eisenmangelanämie",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "innere-medizin", "gastroenterologie", "gynaekologie"],
    shortDescription:
      "Häufige Anämieursache durch Blutverlust, erhöhten Bedarf oder Malabsorption; Ursache des Eisenmangels muss aktiv gesucht werden.",
    examples: ["GI-Blutung", "starke Menstruation", "Zöliakie", "Schwangerschaft"],
    typicalClues: ["Ferritin niedrig", "Transferrinsättigung niedrig", "Mikrozytose", "Müdigkeit"],
    redFlags: ["GI-Blutung", "Gewichtsverlust", "rascher Hb-Abfall", "postmenopausaler/neuer Eisenmangel"],
    relatedSymptoms: ["anaemie", "muedigkeit-leistungsknick", "gewichtsabnahme"],
    symptomEntryIds: ["anaemie", "muedigkeit-leistungsknick", "gewichtsabnahme"],
    searchBoostTerms: ["Eisen", "Ferritin", "Transferrinsättigung", "mikrozytär", "Blutarmut"],
    tags: ["Eisenmangel", "Anämie", "Ferritin", "GI-Blutung"],
    hasMajorRedFlags: true,
    sources: [
      { title: "NEJM: Iron-Deficiency Anemia", url: "https://www.nejm.org/doi/full/10.1056/NEJMra1401038", type: "review" },
      { title: "MSD Manual Professional: Iron Deficiency Anemia", url: "https://www.msdmanuals.com/professional/hematology-and-oncology/anemias-caused-by-deficient-erythropoiesis/iron-deficiency-anemia", type: "manual" }
    ]
  },
  {
    id: "vitamin-b12-folatmangel",
    title: "Vitamin-B12- oder Folatmangel",
    category: "endokrin-metabolisch",
    frequency: "relevant",
    urgency: "ambulant",
    specialties: ["allgemeinmedizin", "innere-medizin", "gastroenterologie", "neurologie"],
    shortDescription:
      "Megaloblastäre Anämie durch B12- oder Folatmangel; B12-Mangel kann neurologische Symptome verursachen.",
    examples: ["perniziöse Anämie", "Malabsorption", "vegane Ernährung", "Medikamente"],
    typicalClues: ["Makrozytose", "Glossitis", "Parästhesien", "Gangunsicherheit"],
    redFlags: ["neurologische Ausfälle", "Panzytopenie", "schwere Anämie"],
    relatedSymptoms: ["anaemie", "muedigkeit-leistungsknick", "schwindel-vertigo"],
    symptomEntryIds: ["anaemie", "muedigkeit-leistungsknick", "schwindel-vertigo"],
    searchBoostTerms: ["B12", "Folat", "makrozytär", "perniziöse Anämie", "Megaloblasten"],
    tags: ["B12", "Folat", "Anämie", "Neurologie"],
    hasMajorRedFlags: true,
    sources: [{ title: "MSD Manual Professional: Evaluation of Anemia", url: "https://www.msdmanuals.com/professional/hematology-and-oncology/approach-to-the-patient-with-anemia/evaluation-of-anemia", type: "manual" }]
  },
  {
    id: "anaemie-chronische-entzuendung-ckd",
    title: "Anämie bei chronischer Entzündung oder CKD",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["innere-medizin", "nephrologie", "rheumatologie", "allgemeinmedizin"],
    shortDescription:
      "Normozytäre oder gemischte Anämie bei chronischer Entzündung, CKD, Tumorerkrankung oder Infektion.",
    examples: ["CKD-Anämie", "rheumatische Entzündung", "chronische Infektion", "Malignom"],
    typicalClues: ["CRP erhöht", "Ferritin normal/hoch", "eGFR reduziert", "normozytär"],
    redFlags: ["Panzytopenie", "B-Symptomatik", "rascher Hb-Abfall", "Nierenversagen"],
    relatedSymptoms: ["anaemie", "muedigkeit-leistungsknick", "nierenschwaeche-egfr-abfall"],
    symptomEntryIds: ["anaemie", "muedigkeit-leistungsknick", "nierenschwaeche-egfr-abfall"],
    searchBoostTerms: ["Anemia of chronic disease", "CKD-Anämie", "Entzündungsanämie", "EPO"],
    tags: ["Anämie", "CKD", "Entzündung", "Ferritin"],
    hasMajorRedFlags: true,
    sources: [
      { title: "AAFP: Anemia in Older Adults", url: "https://www.aafp.org/pubs/afp/issues/2018/1001/p437.html", type: "review" },
      { title: "KDIGO Guidelines", url: "https://kdigo.org/guidelines/", type: "leitlinie" }
    ]
  },
  {
    id: "haemolyse",
    lastSourceReview: "2026-12-20",
    relatedCauses: ["autoimmunhaemolyse", "paroxysmale-naechtliche-haemoglobinurie", "thrombotische-mikroangiopathie"],
    title: "Hämolyse",
    category: "zusatz",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["innere-medizin", "onkologie", "rheumatologie"],
    shortDescription:
      "Beschleunigter Erythrozytenabbau mit Anämie, Ikterus, erhöhtem LDH/indirektem Bilirubin und Retikulozytose.",
    examples: ["autoimmune Hämolyse", "mechanische Hämolyse", "medikamentös", "angeborene Hämoglobinopathie"],
    typicalClues: ["Ikterus", "dunkler Urin", "LDH erhöht", "Haptoglobin niedrig", "Retikulozyten hoch"],
    redFlags: ["rascher Hb-Abfall", "Hämoglobinurie", "Nierenversagen", "Thrombopenie/Schistocyten"],
    relatedSymptoms: ["anaemie", "muedigkeit-leistungsknick"],
    symptomEntryIds: ["anaemie", "muedigkeit-leistungsknick"],
    searchBoostTerms: ["Hämolyse", "LDH", "Haptoglobin", "Coombs", "Schistozyten"],
    tags: ["Hämolyse", "Anämie", "Autoimmun", "Ikterus"],
    hasMajorRedFlags: true,
    sources: [evidence.hemolysis]
  },
  {
    id: "raas-mra-hyperkaliaemie",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Starker oder rascher Kaliumanstieg, Muskelschwäche oder auffälliges EKG.",
    title: "RAAS-/MRA-assoziierte Hyperkaliämie",
    category: "toxisch-medikamentoes",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["nephrologie", "kardiologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "ACE-Hemmer, ARB, MRA und Kombinationen können besonders bei CKD, Diabetes, Herzinsuffizienz oder AKI Hyperkaliämie auslösen.",
    examples: ["ACE-Hemmer plus Spironolacton", "ARB bei CKD", "Trimethoprim-Kombination"],
    typicalClues: ["Medikamentenstart/Dosissteigerung", "CKD", "Kaliumpräparate", "AKI"],
    redFlags: ["EKG-Veränderungen", "Kalium stark erhöht", "Muskelschwäche", "AKI"],
    relatedSymptoms: ["hyperkaliaemie", "nierenschwaeche-egfr-abfall"],
    symptomEntryIds: ["hyperkaliaemie", "nierenschwaeche-egfr-abfall"],
    searchBoostTerms: ["ACE-Hemmer", "ARB", "Spironolacton", "Eplerenon", "RAAS", "MRA"],
    tags: ["Hyperkaliämie", "RAAS", "Medikamente", "CKD"],
    hasMajorRedFlags: true,
    sources: [evidence.potassium, evidence.hypokalemia]
  },
  {
    id: "pseudohyperkaliaemie",
    lastSourceReview: "2026-12-20",
    emergencyWhen: "Starke oder rasche Kaliumerhöhung bis zur Klärung wie potenziell echte Hyperkaliämie beurteilen.",
    title: "Pseudohyperkaliämie",
    category: "endokrin-metabolisch",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["innere-medizin", "allgemeinmedizin", "nephrologie"],
    shortDescription:
      "Messartefakt im Rahmen der Kaliumabklärung, keine Stoffwechselstörung. Ein stark erhöhter Kaliumwert erfordert auch bei Verdacht auf einen Messfehler sofortige Abklärung.",
    examples: ["Hämolyse der Probe", "starkes Faustballen", "Thrombozytose/Leukozytose"],
    typicalClues: ["hämolytische Probe", "Diskrepanz zu Vorwerten", "deutlich höheres Serumkalium als gleichzeitig gemessenes Plasmakalium"],
    redFlags: ["stark erhöhter oder rasch steigender Kaliumwert", "EKG-Veränderungen", "Muskelschwäche oder Herzrhythmusstörungen"],
    practicalNotes: ["Beschwerdefreiheit und ein unauffälliges EKG schließen eine echte Hyperkaliämie nicht aus.", "Bei Verdacht zeitgleich abgenommene Serum- und Lithium-Heparin-Plasmaproben zügig vergleichen. Die Notfallversorgung darf sich dadurch nicht verzögern."],
    relatedCauses: ["hyperkaliaemie"],
    relatedSymptoms: ["hyperkaliaemie"],
    symptomEntryIds: ["hyperkaliaemie"],
    searchBoostTerms: ["Hämolyse Probe", "Präanalytik", "falsch erhöhtes Kalium"],
    tags: ["Pseudohyperkaliämie", "Kalium", "Präanalytik"],
    hasMajorRedFlags: true,
    sources: [evidence.potassium, evidence.hypokalemia]
  },
  {
    id: "rhabdomyolyse",
    lastSourceReview: "2026-12-20",
    title: "Rhabdomyolyse",
    category: "trauma",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["innere-medizin", "nephrologie", "allgemeinmedizin"],
    shortDescription:
      "Muskelzerfall kann Hyperkaliämie, AKI, Myoglobinurie und systemische Komplikationen verursachen.",
    examples: ["Immobilisation", "Trauma", "Statinassoziiert", "Krampfanfall", "Intoxikation"],
    typicalClues: ["Muskelschmerz", "Schwäche", "dunkler Urin", "CK stark erhöht"],
    redFlags: ["Hyperkaliämie", "AKI", "Kompartmentsyndrom", "Arrhythmie"],
    relatedSymptoms: ["hyperkaliaemie", "nierenschwaeche-egfr-abfall"],
    symptomEntryIds: ["hyperkaliaemie", "nierenschwaeche-egfr-abfall"],
    searchBoostTerms: ["CK", "Myoglobin", "Muskelzerfall", "dunkler Urin"],
    tags: ["Rhabdomyolyse", "Hyperkaliämie", "AKI", "Trauma"],
    hasMajorRedFlags: true,
    sources: [statPearls("NBK448168", "Rhabdomyolysis", "2025-07-07"), evidence.aki]
  },
  {
    id: "benigner-paroxysmaler-lagerungsschwindel",
    lastSourceReview: "2026-12-20",
    title: "Benigner paroxysmaler Lagerungsschwindel",
    category: "zusatz",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["hno", "allgemeinmedizin", "neurologie"],
    shortDescription:
      "Verlagerte Otokonien in einem Bogengang des Innenohrs lösen kurze Drehschwindelattacken bei Lagewechsel aus.",
    examples: ["posteriorer Bogengang", "horizontaler Bogengang"],
    typicalClues: ["Sekunden dauernd", "lagegetriggert", "Dix-Hallpike passend", "zwischen Attacken besser"],
    redFlags: ["neurologische Defizite", "neuer starker Kopfschmerz", "Gangunfähigkeit", "atypischer Nystagmus"],
    relatedSymptoms: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    symptomEntryIds: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    searchBoostTerms: ["BPPV", "Lagerungsschwindel", "Dix-Hallpike", "Epley"],
    tags: ["Schwindel", "BPPV", "Vertigo", "Lagerung"],
    hasMajorRedFlags: true,
    sources: [evidence.vertigo, statPearls("NBK470308", "Benign Paroxysmal Positional Vertigo", "2025-11-30")]
  },
  {
    id: "vestibulaere-migraene",
    lastSourceReview: "2026-12-20",
    relatedCauses: ["migraene"],
    title: "Vestibuläre Migräne",
    category: "zusatz",
    frequency: "relevant",
    urgency: "ambulant",
    specialties: ["hno", "neurologie", "allgemeinmedizin"],
    shortDescription:
      "Episodischer Schwindel im Zusammenhang mit Migräneanamnese, Kopfschmerz, Photophobie oder Phonophobie.",
    examples: ["Schwindelattacken mit Migränesymptomen", "Migräneäquivalent"],
    typicalClues: ["wiederkehrende Episoden", "Migräne", "Licht-/Lärmempfindlichkeit", "Übelkeit"],
    redFlags: ["erstmaliger schwerer Kopfschmerz", "fokale Defizite", "anhaltende Gangunfähigkeit"],
    relatedSymptoms: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    symptomEntryIds: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    searchBoostTerms: ["vestibuläre Migräne", "Migräneschwindel", "Photophobie", "Phonophobie"],
    tags: ["Schwindel", "Migräne", "Vertigo", "Neurologie"],
    hasMajorRedFlags: true,
    sources: [evidence.vestibular, evidence.vertigo]
  },
  {
    id: "vestibularisneuritis",
    lastSourceReview: "2026-12-20",
    relatedCauses: ["schlaganfall-tia", "kleinhirnblutung"],
    emergencyWhen: "Zentrale oder unklare Befunde, neue Hörminderung oder schwere Gangunsicherheit: sofortige Schlaganfallabklärung.",
    title: "Akute unilaterale Vestibulopathie (Vestibularisneuritis)",
    category: "zusatz",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["hno", "neurologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Periphere Ursache eines akuten vestibulären Syndroms (AVS). Vor der Zuordnung zentrale Ursachen wie Kleinhirn- oder Hirnstamminfarkt dringend abgrenzen.",
    examples: ["akute unilaterale Vestibulopathie", "postinfektiöse Neuritis"],
    typicalClues: ["anhaltender Drehschwindel", "Übelkeit", "Nystagmus", "Gangunsicherheit"],
    redFlags: ["HINTS zentral", "fokale neurologische Zeichen", "neuer Kopf-/Nackenschmerz", "Gangunfähigkeit"],
    relatedSymptoms: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    symptomEntryIds: ["schwindel-vertigo", "uebelkeit-erbrechen"],
    searchBoostTerms: ["Vestibularisneuritis", "akutes vestibuläres Syndrom", "HINTS"],
    tags: ["Schwindel", "Vestibularisneuritis", "AVS", "Schlaganfall"],
    hasMajorRedFlags: true,
    sources: [evidence.vertigo, evidence.grace]
  }
];
