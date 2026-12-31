import { podcastCauses } from "./podcastCauses";
import type { Cause, SourceLink } from "../types/medical";
import { additionalCauseSeeds } from "./additionalCauses";
import { prepareContent } from "./contentReview";
import { criticalCauseSeeds } from "./criticalCauseSeeds";
import { clinicalCauses } from "./clinicalCauses";
import { evidence, statPearls } from "./evidence";

const baseCauses: Cause[] = [
  {
    id: "sturz-prellung-fraktur",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Fraktur und Weichteilschaden"],
    emergencyWhen: "Offene Fraktur, fehlender Puls oder neue motorische bzw. sensible Ausfälle nach Verletzung.",
    relatedCauses: ["nicht-akzidentelles-trauma"],
    title: "Sturz, Prellung, Fraktur",
    category: "trauma",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "orthopaedie", "innere-medizin"],
    shortDescription:
      "Häufige mechanische Verletzungen können Schmerzen, Funktionsverlust, Schwellung und sekundäre Komplikationen erklären.",
    examples: ["Distorsion", "Radiusfraktur", "Schenkelhalsfraktur"],
    typicalClues: ["Trauma-Ereignis", "Druckschmerz", "Belastungsschmerz", "Hämatom"],
    redFlags: ["Fehlstellung", "Durchblutungs- oder Sensibilitätsstörung", "Offene Fraktur"],
    relatedSymptoms: ["Schmerz", "Schwellung", "Bewegungseinschränkung", "Synkope"],
    sources: [
      evidence.fracture,
      statPearls("NBK551678", "Fracture Healing Overview", "2026-09-14", "2026-12-28"),
      statPearls("NBK470338", "Blunt Force Trauma", "2023-08-07", "2026-12-28")
    ],
    tags: ["sturz", "fraktur", "prellung", "orthopädie", "unfall"],
    hasMajorRedFlags: true
  },
  {
    id: "schaedel-hirn-trauma",
    lastSourceReview: "2026-12-27",
    title: "Schädel-Hirn-Trauma",
    category: "trauma",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["neurologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Von der Gehirnerschütterung bis zur intrakraniellen Blutung: Unfallhergang, Bewusstseinslage, neurologische Ausfälle und Gerinnungsmedikation gemeinsam beurteilen.",
    examples: ["Commotio cerebri", "Subduralhämatom", "Kontusionsblutung"],
    typicalClues: ["Kopfanprall", "Amnesie", "Kopfschmerz", "Übelkeit"],
    redFlags: ["Bewusstseinsstörung", "Neurologisches Defizit", "Antikoagulation", "Krampfanfall", "Erbrechen oder anhaltender Kopfschmerz nach Kopfverletzung"],
    relatedSymptoms: ["Kopfschmerz", "Schwindel", "Erbrechen", "Verwirrtheit"],
    relatedCauses: ["schlaganfall-tia", "drogen-intoxikation"],
    sources: [evidence.headInjury, statPearls("NBK557861", "Traumatic Brain Injury", "2025-02-17")],
    tags: ["sht", "kopfverletzung", "blutung", "trauma"],
    hasMajorRedFlags: true
  },
  {
    id: "thoraxtrauma",
    lastSourceReview: "2026-12-27",
    title: "Thoraxtrauma",
    category: "trauma",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["pneumologie", "kardiologie", "allgemeinmedizin"],
    shortDescription:
      "Thoraxverletzungen können Rippenfrakturen, Pneumothorax, Lungenkontusion oder kardiale Begleitprobleme verursachen.",
    examples: ["Rippenfraktur", "Pneumothorax", "Lungenkontusion"],
    typicalClues: ["Thoraxschmerz nach Trauma", "Atemabhängiger Schmerz", "Dyspnoe"],
    redFlags: ["Atemnot", "Hypotonie", "Zyanose", "Instabiler Thorax"],
    relatedSymptoms: ["Thoraxschmerz", "Dyspnoe", "Husten", "Synkope"],
    practicalNotes: ["Ein unauffälliger Thoraxultraschall (eFAST) schließt einen Pneumothorax nicht aus."],
    relatedCauses: ["pneumothorax", "tamponade"],
    sources: [evidence.majorTrauma, statPearls("NBK482194", "Thoracic Trauma", "2026-02-15")],
    tags: ["thorax", "pneumothorax", "rippenfraktur", "atemnot"],
    hasMajorRedFlags: true
  },
  {
    id: "abdominaltrauma",
    lastSourceReview: "2026-12-27",
    title: "Abdominaltrauma",
    category: "trauma",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["gastroenterologie", "allgemeinmedizin", "urologie"],
    shortDescription:
      "Bauchtrauma kann Organverletzung, Blutung oder Hohlorganperforation verursachen, auch bei initial diskreten Zeichen.",
    examples: ["Milzverletzung", "Leberläsion", "Nierenkontusion"],
    typicalClues: ["Bauchschmerz nach Unfall", "Abwehrspannung", "Flankenschmerz"],
    redFlags: ["Kreislaufinstabilität", "Peritonismus", "Synkope", "Makrohämaturie"],
    relatedSymptoms: ["Bauchschmerz", "Schwindel", "Hämaturie", "Übelkeit"],
    practicalNotes: ["Eine unauffällige FAST-Sonographie schließt eine intra- oder retroperitoneale Blutung nicht aus."],
    relatedCauses: ["nierentrauma", "akutes-abdomen"],
    sources: [evidence.majorTrauma, statPearls("NBK431087", "Blunt Abdominal Trauma", "2026-10-23")],
    tags: ["bauchtrauma", "blutung", "milz", "leber", "hämaturie"],
    hasMajorRedFlags: true
  },
  {
    id: "iatrogenes-trauma",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Iatrogener Pneumothorax als Eingriffskomplikation"],
    emergencyWhen: "Starke Blutung, akute Atemnot, Kreislaufinstabilität oder Peritonismus nach einem Eingriff.",
    title: "Iatrogenes Trauma",
    category: "trauma",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "innere-medizin", "urologie", "gynaekologie"],
    shortDescription:
      "Diagnostische oder therapeutische Eingriffe können Blutungen, Perforationen, Nervenläsionen oder lokale Komplikationen auslösen.",
    examples: ["Postinterventionelle Blutung", "Katheterkomplikation", "Nervenläsion"],
    typicalClues: ["Zeitlicher Bezug zu Eingriff", "Neue Schmerzen", "Fieber oder Blutung nach Prozedur"],
    redFlags: ["Sepsiszeichen", "Starke Blutung", "Akutes Abdomen", "Neurologisches Defizit"],
    relatedSymptoms: ["Fieber", "Bauchschmerz", "Blutung", "Schmerz"],
    relatedCauses: ["pneumothorax", "arzneimittelnebenwirkung", "sepsis"],
    sources: [
      evidence.endoscopyComplications,
      statPearls("NBK570638", "Medical Error Prevention and Root Cause Analysis", "2026-01-31"),
      statPearls("NBK526057", "Iatrogenic Pneumothorax", "2024-03-09")
    ],
    tags: ["iatrogen", "eingriff", "komplikation", "postoperativ"],
    hasMajorRedFlags: true
  },
  {
    id: "autoimmunthyreoiditis-basedow",
    emergencyWhen: "Verdacht auf thyreotoxische Krise, etwa bei Fieber, ausgeprägter Tachykardie und Bewusstseinsstörung.",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Hashimoto und Basedow: Funktionslage"],
    title: "Autoimmunthyreoiditis / Morbus Basedow",
    category: "autoimmun",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Hashimoto-Thyreoiditis und Morbus Basedow können unterschiedliche Funktionsstörungen verursachen. Eine normale Hormonlage schließt eine Autoimmunthyreoiditis nicht aus.",
    examples: ["Hashimoto-Thyreoiditis", "Morbus Basedow", "Thyreoiditis mit Funktionswechsel"],
    typicalClues: ["Gewichtsänderung", "Tachykardie oder Bradykardie", "Wärme- oder Kälteintoleranz"],
    redFlags: ["Thyreotoxische Krise", "Schwere Bradykardie", "Augenschmerz bei Orbitopathie"],
    relatedSymptoms: ["Müdigkeit", "Gewichtsverlust", "Palpitationen", "Schwindel"],
    relatedCauses: ["schilddruesenfunktionsstoerungen", "angststoerung-panikattacken"],
    sources: [
      evidence.thyroidStorm,
      evidence.thyrotoxicCrisis,
      evidence.thyroid,
      statPearls("NBK459262", "Hashimoto Thyroiditis", "2026-02-06", "2026-12-28"),
      statPearls("NBK448195", "Graves Disease", "2023-06-20", "2026-12-28")
    ],
    tags: ["schilddrüse", "hashimoto", "basedow", "tsh", "autoimmun"],
    hasMajorRedFlags: true
  },
  {
    id: "rheumatoide-arthritis",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Persistierende Synovitis und Laborgrenzen"],
    title: "Rheumatoide Arthritis",
    category: "autoimmun",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["rheumatologie", "allgemeinmedizin", "orthopaedie"],
    shortDescription:
      "Anhaltende Synovitis, oft an kleinen Gelenken und symmetrisch. Auch bei unauffälligen Entzündungswerten oder negativer Serologie früh rheumatologisch abklären.",
    examples: ["Frühe Polyarthritis", "Seropositive RA", "Extraartikuläre Manifestationen"],
    typicalClues: ["Morgensteifigkeit", "Schwellung von Fingergrund- oder Mittelgelenken", "Entzündungswerte können erhöht sein"],
    redFlags: ["Akut rotes heißes Einzelgelenk", "Fieber", "Neurologische Zeichen bei HWS-Beteiligung"],
    relatedSymptoms: ["Gelenkschmerz", "Müdigkeit", "Fieber", "Gewichtsverlust"],
    relatedCauses: ["sepsis"],
    sources: [evidence.joint, evidence.arthritis, statPearls("NBK441999", "Rheumatoid Arthritis", "2023-05-25", "2026-12-28")],
    tags: ["rheuma", "arthritis", "autoimmun", "gelenke"],
    hasMajorRedFlags: true
  },
  {
    id: "systemischer-lupus-erythematodes",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Nieren- und Blutbildbeteiligung"],
    title: "Systemischer Lupus erythematodes",
    category: "autoimmun",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["rheumatologie", "nephrologie", "dermatologie"],
    shortDescription:
      "Systemische Autoimmunerkrankung mit Haut-, Gelenk-, Nieren-, Blutbild- und ZNS-Manifestationen.",
    examples: ["Lupusnephritis", "Kutane Manifestation", "Serositis"],
    typicalClues: ["Photosensitivität", "Arthralgien", "Proteinurie", "Zytopenien"],
    redFlags: ["Akute Nierenfunktionseinschränkung", "Krampfanfall", "Thrombose", "Schwere Zytopenie"],
    relatedSymptoms: ["Müdigkeit", "Ausschlag", "Gelenkschmerz", "Fieber"],
    relatedCauses: ["lupusnephritis", "arzneimittel-lupus"],
    sources: [evidence.lupus, evidence.lupusKidney, statPearls("NBK535405", "Systemic Lupus Erythematosus", "2026-09-14")],
    tags: ["sle", "lupus", "proteinurie", "autoimmun"],
    hasMajorRedFlags: true
  },
  {
    id: "zoeliakie",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Malabsorption und Testvoraussetzungen"],
    practicalNotes: [
      "Eine bereits glutenfreie Kost kann die Aussagekraft von Serologie und Biopsie vermindern. Glutenexposition vor der Diagnostik erfragen."
    ],
    title: "Zöliakie",
    category: "autoimmun",
    frequency: "relevant",
    urgency: "ambulant",
    specialties: ["gastroenterologie", "paediatrie", "allgemeinmedizin", "ernaehrungsmedizin"],
    shortDescription:
      "Glutenassoziierte Autoimmunenteropathie mit gastrointestinalen, hämatologischen oder unspezifischen Beschwerden.",
    examples: ["Malabsorption", "Eisenmangelanämie", "Gedeihstörung"],
    typicalClues: ["Chronische Diarrhoe", "Blähungen", "Eisenmangel", "Gewichtsverlust"],
    redFlags: ["Schwere Dehydratation", "Ausgeprägter Gewichtsverlust", "Blut im Stuhl"],
    relatedSymptoms: ["Bauchschmerz", "Gewichtsverlust", "Anämie", "Müdigkeit"],
    relatedCauses: ["gastroenteritis-intraabdominelle-infektion", "kolorektales-karzinom"],
    sources: [evidence.celiac, statPearls("NBK441900", "Celiac Disease", "2026-09-13", "2026-12-28")],
    tags: ["zöliakie", "gluten", "malabsorption", "anämie"],
    hasMajorRedFlags: false
  },
  {
    id: "typ-1-diabetes-lada",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Polyurie, Gewichtsverlust und Ketoazidose"],
    emergencyWhen: "Verdacht auf Ketoazidose, etwa bei Erbrechen, tiefer Atmung oder Bewusstseinsstörung.",
    practicalNotes: ["Eine Ketoazidose kann die Erstmanifestation sein. Fehlende Inselautoantikörper schließen Typ 1 nicht sicher aus."],
    title: "Typ-1-Diabetes / LADA",
    category: "autoimmun",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["diabetologie", "endokrinologie", "allgemeinmedizin"],
    shortDescription:
      "Autoimmune Insulinsekretionsstörung, die akut oder langsam progredient mit Hyperglykämie auffallen kann.",
    examples: ["Klassischer Typ-1-Diabetes", "Langsam fortschreitender autoimmuner Diabetes im Erwachsenenalter (LADA)"],
    typicalClues: ["Polyurie", "Polydipsie", "Gewichtsverlust", "Hyperglykämie"],
    redFlags: ["Ketoazidose", "Erbrechen", "Kussmaul-Atmung", "Bewusstseinseintrübung"],
    relatedSymptoms: ["Polyurie/Polydipsie", "Gewichtsverlust", "Müdigkeit", "Bauchschmerz"],
    relatedCauses: ["diabetes-hypoglykaemie-hyperglykaemie", "substanzbezogene-stoerungen"],
    sources: [evidence.peptide, evidence.crises, statPearls("NBK507713", "Type 1 Diabetes", "2026-11-02", "2026-12-28")],
    tags: ["diabetes", "lada", "autoantikörper", "ketoazidose"],
    hasMajorRedFlags: true
  },
  {
    id: "bronchialkarzinom",
    emergencyWhen: "Starke Hämoptyse, akute Atemnot, Stridor oder neue fokale neurologische Ausfälle.",
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["Hämoptysen und persistierender Husten"],
    title: "Bronchialkarzinom",
    category: "neoplastisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["pneumologie", "onkologie", "allgemeinmedizin"],
    shortDescription:
      "Lungenkarzinome können Husten, Dyspnoe, Hämoptysen, Gewichtsverlust oder paraneoplastische Zeichen verursachen.",
    examples: ["Nicht-kleinzelliges Lungenkarzinom", "Kleinzelliges Lungenkarzinom", "Pancoast-Tumor"],
    typicalClues: ["Persistierender Husten", "Raucheranamnese", "Gewichtsverlust", "Hämoptysen"],
    redFlags: ["Hämoptysen", "Obere Einflussstauung", "Neurologische Ausfälle", "Ruhedyspnoe"],
    relatedSymptoms: ["Dyspnoe", "Gewichtsverlust", "Thoraxschmerz", "Husten"],
    relatedCauses: ["atemwegsinfekt-pneumonie", "lungenembolie"],
    sources: [evidence.cord, evidence.cancer, evidence.coughSpecialist, statPearls("NBK482357", "Lung Cancer", "2023-05-08", "2026-12-31")],
    tags: ["lungenkrebs", "karzinom", "hämoptyse", "tumor"],
    hasMajorRedFlags: true
  },
  {
    id: "kolorektales-karzinom",
    emergencyWhen: "Verdacht auf Darmverschluss, Peritonitis oder kreislaufwirksame Blutung.",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Blutverlust und Anämie"],
    title: "Kolorektales Karzinom",
    category: "neoplastisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["gastroenterologie", "onkologie", "allgemeinmedizin"],
    shortDescription:
      "Kolorektale Tumoren können Blutungen, Anämie, Stuhlgangsänderungen und abdominelle Beschwerden auslösen.",
    examples: ["Kolonkarzinom", "Rektumkarzinom"],
    typicalClues: ["Eisenmangelanämie", "Blut im Stuhl", "Neu veränderte Stuhlgewohnheiten"],
    redFlags: ["Ileuszeichen", "Starke Blutung", "Ungewollter Gewichtsverlust"],
    relatedSymptoms: ["Anämie", "Bauchschmerz", "Gewichtsverlust", "Müdigkeit"],
    relatedCauses: ["zoeliakie", "hereditaere-tumorsyndrome"],
    sources: [evidence.giBleed, evidence.cancer, statPearls("NBK470380", "Colon Cancer", "2025-02-27", "2026-12-28")],
    tags: ["darmkrebs", "anämie", "okkultes blut", "tumor"],
    hasMajorRedFlags: true
  },
  {
    id: "mammakarzinom",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Haut- und Mamillenveränderungen"],
    title: "Mammakarzinom",
    category: "neoplastisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["gynaekologie", "onkologie", "allgemeinmedizin"],
    shortDescription:
      "Brustkrebs kann als tastbarer Knoten, Hautveränderung, Sekretion oder systemische/metastatische Symptomatik auffallen.",
    examples: ["Invasives Mammakarzinom", "DCIS", "Metastasierte Erkrankung"],
    typicalClues: ["Knoten", "Einziehung", "Mamillensekretion", "Asymmetrie"],
    redFlags: ["Neu aufgetretener harter Knoten", "Entzündliche Brustveränderung", "Knochenschmerz mit Schwäche"],
    relatedSymptoms: ["Knoten in der Brust", "Mamillensekretion", "Knochenschmerz"],
    relatedCauses: ["knochenmetastasen"],
    sources: [evidence.cancer, statPearls("NBK482286", "Breast Cancer", "2024-02-25", "2026-12-27"), {
      title: "gesund.bund.de: Brustkrebs, mögliche Anzeichen",
      url: "https://gesund.bund.de/brustkrebs", type: "sonstiges", accessedAt: "2026-12-27"
    }],
    tags: ["brustkrebs", "mamma", "knoten", "tumor"],
    hasMajorRedFlags: true
  },
  {
    id: "prostatakarzinom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Knochenschmerz und Rückenmarkgefährdung"],
    emergencyWhen: "Neue Lähmung, Sensibilitäts- oder Blasenstörung bei möglicher Rückenmarkkompression.",
    title: "Prostatakarzinom",
    category: "neoplastisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["urologie", "onkologie", "allgemeinmedizin"],
    shortDescription:
      "Prostatakarzinome sind häufig asymptomatisch, können aber Harnbeschwerden, Knochenschmerz oder Allgemeinsymptome verursachen.",
    examples: ["Lokal begrenztes Karzinom", "Metastatische Erkrankung", "Knochenmetastasen"],
    typicalClues: ["PSA-Kontext", "Miktionsbeschwerden", "Knochenschmerz", "Alter"],
    redFlags: ["Akuter Harnverhalt", "Querschnittsymptome", "Starke Knochenschmerzen"],
    relatedSymptoms: ["Rückenschmerz", "Miktionsbeschwerden", "Gewichtsverlust", "Müdigkeit"],
    relatedCauses: ["genetische-nierenerkrankungen", "haematologische-neoplasien"],
    sources: [evidence.cancer, evidence.cord, statPearls("NBK470550", "Prostate Cancer", "2024-10-04", "2026-12-28")],
    tags: ["prostata", "psa", "urologie", "tumor"],
    hasMajorRedFlags: true
  },
  {
    id: "haematologische-neoplasien",
    emergencyWhen: "Fieber bei Neutropenie, Sepsisverdacht oder schwere Blutung.",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Leukämie und Lymphom: Blutbild und B-Symptome"],
    title: "Hämatologische Neoplasien",
    category: "neoplastisch",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["onkologie", "innere-medizin", "allgemeinmedizin", "haematologie"],
    shortDescription:
      "Leukämien, Lymphome und Plasmazellerkrankungen können B-Symptome, Zytopenien, Infekte oder Knochenschmerz erklären.",
    examples: ["Akute Leukämie", "Lymphom", "Multiples Myelom"],
    typicalClues: ["B-Symptome", "Lymphknotenvergrößerung", "Infektneigung", "Anämie"],
    redFlags: ["Blastenverdacht", "Schwere Zytopenie", "Hyperkalzämie", "Sepsiszeichen"],
    relatedSymptoms: ["Fieber unklarer Genese", "Anämie", "Gewichtsverlust", "Hyperkalzämie"],
    relatedCauses: ["sepsis", "kolorektales-karzinom"],
    sources: [evidence.sepsis, evidence.neutropenia, evidence.cancer, statPearls("NBK560490", "Leukemia", "2023-01-17", "2026-12-28"), statPearls("NBK560826", "Lymphoma", "2023-07-17", "2026-12-28")],
    tags: ["leukämie", "lymphom", "myelom", "b-symptome"],
    hasMajorRedFlags: true
  },
  {
    id: "arzneimittelnebenwirkung",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Medikationsanamnese und zeitlicher Verlauf"],
    emergencyWhen: "Atemwegs- oder Kreislaufbeteiligung, ausgedehnte Blasenbildung mit Schleimhautbefall oder schwere Hypoglykämie.",
    title: "Arzneimittelnebenwirkung",
    category: "toxisch-medikamentoes",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "innere-medizin", "nephrologie"],
    shortDescription:
      "Neue Beschwerden können mit Beginn oder Dosisänderung eines Medikaments zusammenhängen. Der zeitliche Zusammenhang allein beweist die Ursache nicht.",
    examples: ["ACE-Hemmer-Husten", "NSAR-Nierenschaden", "Statinassoziierte Myalgie"],
    typicalClues: ["Neue Medikation", "Dosissteigerung", "Symptombesserung nach Absetzen"],
    redFlags: ["Anaphylaxie", "Stevens-Johnson-Syndrom", "Schwere Hypoglykämie", "Akutes Nierenversagen"],
    relatedSymptoms: ["Schwindel", "Husten", "Müdigkeit", "Exanthem"],
    relatedCauses: ["polypharmazie-interaktionen", "niereninsuffizienz-uraemie"],
    sources: [evidence.drugAllergy, evidence.medicationReview, statPearls("NBK599521", "Adverse Drug Reactions", "2024-01-10")],
    tags: ["nebenwirkung", "medikament", "pharmakologie", "toxisch"],
    hasMajorRedFlags: true
  },
  {
    id: "polypharmazie-interaktionen",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Sturzrisiko unter Mehrfachmedikation"],
    title: "Polypharmazie / Interaktionen",
    category: "toxisch-medikamentoes",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "innere-medizin", "nephrologie"],
    shortDescription:
      "Bei mehreren Arzneimitteln können Wechselwirkungen unter anderem Stürze, Blutungen, Verwirrtheit und Elektrolytstörungen begünstigen.",
    practicalNotes: ["Tatsächlich eingenommene Mittel einschließlich Bedarfsmedikation, frei verkäuflicher und pflanzlicher Präparate erfassen."],
    examples: ["Antikoagulation plus NSAR", "QT-Verlängerung", "Serotonerges Syndrom"],
    typicalClues: ["Lange Medikamentenliste", "Ältere Patientinnen und Patienten", "Nierenfunktionsabfall"],
    redFlags: ["Synkope", "Delir", "Blutung", "Rhythmusstörung"],
    relatedSymptoms: ["Schwindel", "Synkope", "Verwirrtheit", "Blutung"],
    relatedCauses: ["arzneimittelnebenwirkung", "elektrolytstoerungen"],
    sources: [evidence.medicationReview, statPearls("NBK532953", "Polypharmacy", "2024-02-12")],
    tags: ["polypharmazie", "interaktion", "qt", "delir"],
    hasMajorRedFlags: true
  },
  {
    id: "alkohol",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Intoxikation versus Entzug"],
    emergencyWhen: "Atemdepression, Bewusstseinsstörung, Entzugsdelir oder Krampfanfall.",
    title: "Alkohol",
    category: "toxisch-medikamentoes",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "psychiatrie", "gastroenterologie"],
    shortDescription:
      "Akute Alkoholvergiftung, Entzug und längerfristige Organschäden unterscheiden. Alkoholgeruch erklärt eine Bewusstseinsstörung nicht sicher.",
    examples: ["Alkoholintoxikation", "Entzugssyndrom", "Alkoholische Hepatitis"],
    typicalClues: ["Fötor", "Tremor", "Erhöhte Leberwerte", "Sturzereignisse"],
    redFlags: ["Delirium tremens", "Krampfanfall", "Gastrointestinale Blutung", "Suizidalität"],
    relatedSymptoms: ["Schwindel", "Bauchschmerz", "Müdigkeit", "Verwirrtheit"],
    relatedCauses: ["substanzbezogene-stoerungen", "depression"],
    sources: [
      evidence.withdrawal,
      statPearls("NBK557381", "Ethanol Toxicity", "2026-09-27", "2026-12-28"),
      statPearls("NBK436003", "Alcohol Use Disorder: Screening, Evaluation, and Management", "2024-03-16", "2026-12-28")
    ],
    tags: ["alkohol", "entzug", "leber", "sucht"],
    hasMajorRedFlags: true
  },
  {
    id: "drogen-intoxikation",
    lastSourceReview: "2026-12-27",
    title: "Drogen / Intoxikation",
    category: "toxisch-medikamentoes",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["allgemeinmedizin", "psychiatrie", "innere-medizin"],
    shortDescription:
      "Intoxikationen können Bewusstsein, Kreislauf, Atmung, Temperatur, Psyche und Laborwerte akut verändern.",
    examples: ["Opioidintoxikation", "Stimulanzien", "Mischintoxikation"],
    typicalClues: ["Bewusstseinsveränderung", "Pupillenveränderung", "Auffälliger Vitalparameterverlauf"],
    redFlags: ["Atemdepression", "Hyperthermie", "Krampfanfall", "Koma"],
    relatedSymptoms: ["Verwirrtheit", "Synkope", "Dyspnoe", "Agitation"],
    relatedCauses: ["substanzbezogene-stoerungen", "schaedel-hirn-trauma"],
    sources: [evidence.opioidToxicity, statPearls("NBK470415", "Opioid Toxicity", "2025-01-22"), statPearls("NBK538482", "3,4-Methylenedioxymethamphetamine (MDMA) Toxicity", "2024-01-17")],
    tags: ["intoxikation", "drogen", "opioide", "notfall"],
    hasMajorRedFlags: true
  },
  {
    id: "umwelt-berufstoxine",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["CO als Expositionsbeispiel, Pulsoxymetrie"],
    emergencyWhen: "Verdacht auf akute Kohlenmonoxidvergiftung oder schwere inhalative Schädigung.",
    practicalNotes: ["Eine unauffällige konventionelle Pulsoxymetrie schließt eine CO-Vergiftung nicht aus."],
    title: "Umwelt- und Berufstoxine",
    category: "toxisch-medikamentoes",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "pneumologie", "dermatologie"],
    shortDescription:
      "Arbeitsplatz- oder Umweltbelastungen können Atemwegs-, Haut-, neurologische oder systemische Beschwerden auslösen.",
    examples: ["Kohlenmonoxid", "Lösungsmittel", "Staub- und Asbestexposition"],
    typicalClues: ["Arbeitsplatzbezug", "Mehrere Betroffene", "Besserung im Urlaub", "Expositionsanamnese"],
    redFlags: ["CO-Verdacht", "Bewusstseinsstörung", "Schwere Dyspnoe", "Neurologische Defizite"],
    relatedSymptoms: ["Kopfschmerz", "Dyspnoe", "Schwindel", "Exanthem"],
    relatedCauses: ["bronchialkarzinom", "atemwegsinfekt-pneumonie", "kohlenmonoxidvergiftung"],
    sources: [evidence.coGuideline, evidence.co, statPearls("NBK557888", "Carbon Monoxide Poisoning", "2026-06-18", "2026-12-28")],
    tags: ["toxine", "beruf", "umwelt", "co", "asbest"],
    hasMajorRedFlags: true
  },
  {
    id: "diabetes-hypoglykaemie-hyperglykaemie",
    lastSourceReview: "2026-12-27",
    emergencyWhen: "Fremdhilfebedürftige Hypoglykämie oder Verdacht auf Ketoazidose bzw. hyperosmolares Syndrom.",
    title: "Diabetes mellitus / Hypoglykämie / Hyperglykämie",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["diabetologie", "endokrinologie", "allgemeinmedizin"],
    shortDescription:
      "Dysglykämien erklären Müdigkeit, Polyurie, Gewichtsverlust, Verwirrtheit, Infektneigung oder akute Entgleisungen.",
    examples: ["Typ-2-Diabetes", "Hypoglykämie", "Hyperosmolares Syndrom"],
    typicalClues: ["Polyurie", "Polydipsie", "Messbare Glukoseabweichung", "Infekte"],
    redFlags: ["Ketoazidose", "Schwere Hypoglykämie", "Bewusstseinsstörung", "Dehydratation"],
    relatedSymptoms: ["Polyurie/Polydipsie", "Müdigkeit", "Gewichtsverlust", "Verwirrtheit"],
    relatedCauses: ["typ-1-diabetes-lada", "mody", "hhs", "diabetische-ketoazidose", "hypoglykaemie"],
    sources: [evidence.hypo, evidence.crises, statPearls("NBK534841", "Hypoglycemia", "2022-12-26"), statPearls("NBK482142", "Hyperosmolar Hyperglycemic Syndrome", "2023-08-12")],
    tags: ["diabetes", "hypoglykämie", "hyperglykämie", "hba1c"],
    hasMajorRedFlags: true
  },
  {
    id: "schilddruesenfunktionsstoerungen",
    emergencyWhen: "Verdacht auf thyreotoxische Krise oder Myxödemkoma, etwa bei schwerer Bewusstseinsstörung und auffälliger Körpertemperatur.",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Primäre versus zentrale Funktionsstörung"],
    practicalNotes: ["Bei möglicher zentraler Störung TSH und freies T4 gemeinsam beurteilen. Ein unauffälliges TSH allein reicht dann nicht."],
    title: "Schilddrüsenfunktionsstörungen",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Hypo- und Hyperthyreose können kardiovaskuläre, psychische, gastrointestinale und muskuläre Symptome erzeugen.",
    examples: ["Hypothyreose", "Hyperthyreose", "Thyreoiditis"],
    typicalClues: ["TSH-Abweichung", "Gewichtsänderung", "Tachykardie", "Obstipation oder Diarrhoe"],
    redFlags: ["Thyreotoxische Krise", "Myxödemkoma", "Vorhofflimmern mit Instabilität"],
    relatedSymptoms: ["Müdigkeit", "Palpitationen", "Gewichtsverlust", "Schwindel"],
    relatedCauses: ["autoimmunthyreoiditis-basedow", "angststoerung-panikattacken"],
    sources: [
      evidence.thyroidStorm,
      evidence.centralThyroid,
      evidence.thyrotoxicCrisis,
      evidence.thyroid,
      statPearls("NBK519536", "Hypothyroidism", "2024-02-18", "2026-12-28"),
      statPearls("NBK537053", "Hyperthyroidism", "2023-03-19", "2026-12-28")
    ],
    tags: ["tsh", "schilddrüse", "hypothyreose", "hyperthyreose"],
    hasMajorRedFlags: true
  },
  {
    id: "elektrolytstoerungen",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Elektrolytverschiebungen und Rhythmusrisiko"],
    emergencyWhen: "Krampfanfall, Bewusstseinsstörung, schwere Hyperkaliämie oder bedrohliche Rhythmusstörung.",
    title: "Elektrolytstörungen",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["innere-medizin", "nephrologie", "endokrinologie"],
    shortDescription:
      "Natrium-, Kalium-, Calcium- oder Magnesiumstörungen können unspezifisch beginnen und rasch neurologisch oder kardial relevant werden.",
    examples: ["Hyponatriämie", "Hyperkaliämie", "Hyperkalzämie"],
    typicalClues: ["Laborabweichung", "Medikamente", "Nierenfunktion", "Dehydratation"],
    redFlags: ["Krampfanfall", "Rhythmusstörung", "Schwere Hyperkaliämie", "Bewusstseinsstörung"],
    relatedSymptoms: ["Hyponatriämie", "Hyperkaliämie", "Hyperkalzämie", "Müdigkeit", "Verwirrtheit"],
    relatedCauses: ["niereninsuffizienz-uraemie", "polypharmazie-interaktionen"],
    sources: [evidence.sodiumDiagnosis, evidence.potassium, evidence.hypokalemia, statPearls("NBK541123", "Electrolytes", "2023-07-24")],
    tags: ["natrium", "kalium", "calcium", "elektrolyte"],
    hasMajorRedFlags: true
  },
  {
    id: "nebenniereninsuffizienz-cushing",
    lastSourceReview: "2026-12-27",
    emergencyWhen: "Verdacht auf Nebennierenkrise, etwa bei Hypotonie mit Erbrechen oder Schock.",
    title: "Nebenniereninsuffizienz / Cushing-Syndrom",
    category: "endokrin-metabolisch",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["endokrinologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Störungen der Cortisolachse können Schwäche, Blutdruckprobleme, Infektanfälligkeit, Gewichtsänderung und Elektrolytstörungen erklären.",
    examples: ["Primäre Nebenniereninsuffizienz", "Sekundäre Insuffizienz", "Cushing-Syndrom"],
    typicalClues: ["Hyperpigmentierung", "Hypotonie", "Steroidanamnese", "Stammfettsucht"],
    redFlags: ["Addison-Krise", "Schock", "Schwere Hyponatriämie", "Sepsisverdacht"],
    relatedSymptoms: ["Müdigkeit", "Gewichtsverlust", "Hyponatriämie", "Schwindel"],
    relatedCauses: ["nebenniereninsuffizienz", "cushing-syndrom", "autoimmunthyreoiditis-basedow", "elektrolytstoerungen"],
    sources: [evidence.adrenalCrisis, evidence.cushingNiddk, statPearls("NBK499968", "Adrenal Crisis", "2025-02-15"), statPearls("NBK441832", "Adrenal Insufficiency", "2023-08-17"), statPearls("NBK448184", "Cushing Disease", "2023-02-27")],
    tags: ["cortisol", "addison", "cushing", "nebennieren"],
    hasMajorRedFlags: true
  },
  {
    id: "niereninsuffizienz-uraemie",
    lastSourceReview: "2026-12-27",
    emergencyWhen: "Lungenödem, schwere Elektrolytstörung oder Anurie.",
    title: "Niereninsuffizienz / Urämie",
    category: "endokrin-metabolisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["nephrologie", "innere-medizin", "allgemeinmedizin"],
    shortDescription:
      "Akute oder chronische Nierenfunktionsstörung kann Elektrolyte, Volumenstatus, Blutdruck, Anämie und Medikamentenspiegel beeinflussen.",
    examples: ["Akutes Nierenversagen", "Chronische Nierenkrankheit", "Urämisches Syndrom"],
    typicalClues: ["Kreatininanstieg", "Ödeme", "Hypertonie", "Urämische Beschwerden"],
    redFlags: ["Hyperkaliämie", "Lungenödem", "Urämische Perikarditis", "Anurie"],
    relatedSymptoms: ["Müdigkeit", "Dyspnoe", "Hyperkaliämie", "Anämie"],
    relatedCauses: ["akutes-nierenversagen", "chronische-niereninsuffizienz", "genetische-nierenerkrankungen", "polypharmazie-interaktionen"],
    sources: [evidence.aki, statPearls("NBK441859", "Uremia", "2024-03-29"), statPearls("NBK441896", "Acute Kidney Injury", "2026-08-17")],
    tags: ["niere", "urämie", "kreatinin", "hyperkaliämie"],
    hasMajorRedFlags: true
  },
  {
    id: "angststoerung-panikattacken",
    practicalNotes: ["Bekannte Panikattacken erklären neue oder andersartige Brustschmerzen nicht automatisch. Zeitkritische körperliche Ursachen parallel prüfen."],
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Panikattacke und akute somatische Warnzeichen"],
    title: "Angststörung / Panikattacken",
    category: "psychosomatisch-psychiatrisch",
    frequency: "haeufig",
    urgency: "ambulant",
    specialties: ["psychiatrie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Angst und Panik können körperliche Symptome stark prägen und sollen gleichwertig geprüft werden, ohne somatische Red Flags zu übergehen.",
    examples: ["Panikattacke", "Generalisierte Angststörung", "Agoraphobie"],
    typicalClues: ["Anfallsartige Angst", "Hyperventilation", "Palpitationen", "Vermeidungsverhalten"],
    redFlags: ["Akuter oder ungewohnter Thoraxschmerz", "Synkope", "Neurologisches Defizit", "Akute Selbstgefährdung"],
    relatedSymptoms: ["Thoraxschmerz", "Dyspnoe", "Schwindel", "Palpitationen"],
    relatedCauses: ["akutes-koronarsyndrom", "schilddruesenfunktionsstoerungen"],
    sources: [evidence.neuro, evidence.chest, statPearls("NBK430973", "Panic Disorder", "2023-08-06", "2026-12-28")],
    tags: ["angst", "panik", "hyperventilation", "psychiatrie"],
    hasMajorRedFlags: true
  },
  {
    id: "depression",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Anhedonie und Suizidalität"],
    emergencyWhen: "Akute Suizidgefahr oder andere unmittelbar drohende Selbst- oder Fremdgefährdung.",
    title: "Depression",
    category: "psychosomatisch-psychiatrisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["psychiatrie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Depressive Erkrankungen können Schlaf, Energie, Schmerz, Appetit, Kognition und somatische Beschwerdewahrnehmung beeinflussen.",
    examples: ["Depressive Episode", "Rezidivierende Depression", "Depression bei körperlicher Erkrankung"],
    typicalClues: ["Anhedonie", "Niedergeschlagenheit", "Schlafstörung", "Müdigkeit"],
    redFlags: ["Suizidalität", "Psychotische Symptome", "Nicht essen oder trinken", "Delirverdacht"],
    relatedSymptoms: ["Müdigkeit", "Gewichtsverlust", "Schlafstörung", "Schmerz"],
    relatedCauses: ["alkohol", "haematologische-neoplasien"],
    sources: [evidence.depression, statPearls("NBK559078", "Major Depressive Disorder", "2023-04-10", "2026-12-28")],
    tags: ["depression", "suizid", "müdigkeit", "psychiatrie"],
    hasMajorRedFlags: true
  },
  {
    id: "somatische-belastungsstoerung",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Positive Merkmale statt Ausschlussdiagnose"],
    practicalNotes: ["Viele Voruntersuchungen oder fehlende organische Erklärungen sind keine Diagnosekriterien. Neue Warnzeichen eigenständig beurteilen."],
    title: "Somatische Belastungsstörung",
    category: "psychosomatisch-psychiatrisch",
    frequency: "relevant",
    urgency: "ambulant",
    specialties: ["psychiatrie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Belastende körperliche Symptome mit anhaltend unverhältnismäßigen Gedanken, Ängsten oder Verhaltensweisen. Eine körperliche Erkrankung kann gleichzeitig vorliegen.",
    examples: ["Anhaltend starke Gesundheitsängste bei belastenden körperlichen Symptomen"],
    typicalClues: ["Erhebliche Beeinträchtigung im Alltag", "Übermäßiger Zeit- und Energieaufwand für die Beschwerden", "Anhaltender Verlauf"],
    redFlags: ["Neue fokale Defizite", "Fieber", "Ungewollter Gewichtsverlust", "Akute Verschlechterung"],
    relatedSymptoms: ["Bauchschmerz", "Kopfschmerz", "Schwindel", "Müdigkeit"],
    relatedCauses: ["kolorektales-karzinom", "systemischer-lupus-erythematodes"],
    sources: [evidence.somaticDistress, statPearls("NBK532253", "Somatic Symptom Disorder", "2026-09-17")],
    tags: ["psychosomatik", "funktionell", "belastung", "somatisch"],
    hasMajorRedFlags: false
  },
  {
    id: "essstoerungen",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Anorexie und körperliche Instabilität"],
    emergencyWhen: "Schwere Elektrolytstörung, Kreislaufinstabilität, schwere Mangelernährung oder akute Suizidgefahr.",
    title: "Essstörungen",
    category: "psychosomatisch-psychiatrisch",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["psychiatrie", "paediatrie", "allgemeinmedizin", "ernaehrungsmedizin"],
    shortDescription:
      "Essstörungen können Gewichtsveränderung, Elektrolytstörungen, Kreislaufprobleme, endokrine Folgen und hohe psychische Belastung verursachen.",
    examples: ["Anorexia nervosa", "Bulimia nervosa", "Binge-Eating-Störung"],
    typicalClues: ["Gewichtsverlust", "Restriktives Essen", "Erbrechen", "Körperbildbelastung"],
    redFlags: ["Bradykardie", "Synkope", "Schwere Hypokaliämie", "Suizidalität"],
    relatedSymptoms: ["Gewichtsverlust", "Schwindel", "Synkope", "Elektrolytstörung"],
    relatedCauses: ["elektrolytstoerungen", "depression"],
    sources: [evidence.eating, statPearls("NBK459148", "Anorexia Nervosa", "2023-08-28", "2026-12-28")],
    tags: ["essstörung", "anorexie", "bulimie", "gewicht"],
    hasMajorRedFlags: true
  },
  {
    id: "substanzbezogene-stoerungen",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Kontrollverlust, Toleranz und Entzug"],
    emergencyWhen: "Atemdepression, Entzugskrampf, Delir oder akute Suizidgefahr.",
    title: "Substanzbezogene Störungen",
    category: "psychosomatisch-psychiatrisch",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["psychiatrie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Substanzkonsum und Abhängigkeit beeinflussen Symptome, Diagnostik, Adhärenz, Unfallrisiko und akute Entzugssituationen.",
    examples: ["Alkoholgebrauchsstörung", "Opioidgebrauchsstörung", "Benzodiazepinabhängigkeit"],
    typicalClues: ["Toleranzentwicklung", "Entzugssymptome", "Kontrollverlust", "Soziale Folgen"],
    redFlags: ["Entzugskrampf", "Atemdepression", "Suizidalität", "Delir"],
    relatedSymptoms: ["Schlafstörung", "Schwindel", "Verwirrtheit", "Bauchschmerz"],
    relatedCauses: ["alkohol", "drogen-intoxikation"],
    sources: [evidence.withdrawal, statPearls("NBK549783", "Drug Addiction", "2024-01-10", "2026-12-28")],
    tags: ["sucht", "substanz", "entzug", "psychiatrie"],
    hasMajorRedFlags: true
  },
  {
    id: "atemwegsinfekt-pneumonie",
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["Pneumonie und Atemnot"],
    emergencyWhen: "Schwere Atemnot, akute Hypoxämie, Bewusstseinsstörung oder Schockzeichen.",
    title: "Atemwegsinfekt / Pneumonie",
    category: "infektion",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "pneumologie", "infektiologie"],
    shortDescription:
      "Atemwegsinfektionen reichen vom viralen Infekt bis zur Pneumonie. Atemarbeit, Oxygenierung, Kreislauf und Bewusstseinslage mitbeurteilen.",
    examples: ["Viraler Infekt", "Ambulant erworbene Pneumonie", "Influenza/COVID-19"],
    typicalClues: ["Husten", "Fieber oder Schüttelfrost", "Auskultationsbefund", "Dyspnoe"],
    redFlags: ["Hypoxie", "Tachypnoe", "Sepsiszeichen", "Immunsuppression"],
    relatedSymptoms: ["Akutes Fieber", "Dyspnoe", "Thoraxschmerz", "Husten"],
    relatedCauses: ["bronchialkarzinom", "lungenembolie"],
    sources: [evidence.coughSpecialist, evidence.pneumoniaSeverity, evidence.sepsis, statPearls("NBK430749", "Community-Acquired Pneumonia", "2026-10-05", "2026-12-31")],
    tags: ["pneumonie", "husten", "infekt", "fieber"],
    hasMajorRedFlags: true
  },
  {
    id: "pyelonephritis-harnwegsinfekt",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Oberer Harnwegsinfekt und Obstruktion"],
    emergencyWhen: "Infekt mit Harnstau, Anurie oder Verdacht auf Urosepsis.",
    practicalNotes: ["Flankenschmerz und Fieber sprechen für eine mögliche Nierenbeteiligung. Fehlende Dysurie schließt diese nicht aus."],
    title: "Harnwegsinfekt / Pyelonephritis",
    category: "infektion",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["allgemeinmedizin", "urologie", "nephrologie"],
    shortDescription:
      "Harnwegsinfekte können lokal begrenzt oder als Pyelonephritis und Urosepsis systemisch relevant werden.",
    examples: ["Zystitis", "Pyelonephritis", "Urosepsis"],
    typicalClues: ["Dysurie", "Pollakisurie", "Flankenschmerz", "Fieber oder Schüttelfrost bei Pyelonephritis"],
    redFlags: ["Sepsiszeichen", "Schwangerschaft", "Immunsuppression", "Nierenstau"],
    relatedSymptoms: ["Fieber", "Flankenschmerz", "Bauchschmerz", "Schwindel"],
    relatedCauses: ["niereninsuffizienz-uraemie", "sepsis"],
    sources: [evidence.stones, evidence.sepsis, statPearls("NBK519537", "Acute Pyelonephritis", "2024-02-28", "2026-12-27"), {
      title: "NIDDK: Symptome einer Nierenbeckenentzündung",
      url: "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis/symptoms-causes",
      type: "manual", accessedAt: "2026-12-27"
    }],
    tags: ["harnwegsinfekt", "pyelonephritis", "urosepsis", "dysurie"],
    hasMajorRedFlags: true
  },
  {
    id: "gastroenteritis-intraabdominelle-infektion",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Gastroenteritis versus akutes Abdomen"],
    emergencyWhen: "Peritonismus, Kreislaufinstabilität oder Sepsisverdacht.",
    title: "Gastroenteritis / intraabdominelle Infektion",
    category: "infektion",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["gastroenterologie", "allgemeinmedizin", "infektiologie"],
    shortDescription:
      "Bei Erbrechen und Durchfall auch andere abdominale Ursachen bedenken. Lokalisierter Schmerz oder Abwehrspannung passen nicht zu einer unkomplizierten Gastroenteritis.",
    examples: ["Gastroenteritis", "Appendizitis", "Divertikulitis"],
    typicalClues: ["Diarrhoe", "Erbrechen", "Fieber", "Lokaler Druckschmerz"],
    redFlags: ["Peritonismus", "Blutige Diarrhoe", "Dehydratation", "Sepsiszeichen"],
    relatedSymptoms: ["Bauchschmerz", "Fieber", "Erbrechen", "Diarrhoe"],
    relatedCauses: ["abdominaltrauma"],
    sources: [
      evidence.infection,
      statPearls("NBK459328", "Acute Abdomen", "2025-02-15", "2026-12-28"),
      statPearls("NBK518995", "Viral Gastroenteritis", "2025-05-04", "2026-12-28")
    ],
    tags: ["gastroenteritis", "appendizitis", "divertikulitis", "bauch"],
    hasMajorRedFlags: true
  },
  {
    id: "haut-weichteilinfektion",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Abgrenzung tiefer Weichteilinfektion"],
    emergencyWhen: "Verdacht auf nekrotisierende Infektion, insbesondere bei unverhältnismäßigem Schmerz, rascher Ausbreitung oder Kreislaufstörung.",
    title: "Haut- und Weichteilinfektion",
    category: "infektion",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["dermatologie", "allgemeinmedizin", "infektiologie"],
    shortDescription:
      "Lokale Hautinfektionen können rasch progredient werden, besonders bei Diabetes, Immunsuppression oder tiefen Weichteilinfektionen.",
    examples: ["Erysipel", "Abszess", "Nekrotisierende Fasziitis"],
    typicalClues: ["Rötung", "Überwärmung", "Schmerz", "Schwellung"],
    redFlags: ["Disproportionaler Schmerz", "Blasen/Nekrosen", "Systemtoxizität", "Rasche Ausbreitung"],
    relatedSymptoms: ["Fieber", "Exanthem", "Schmerz", "Schwellung"],
    relatedCauses: ["diabetes-hypoglykaemie-hyperglykaemie", "sepsis"],
    sources: [evidence.invasiveSoftTissue, evidence.sepsis, statPearls("NBK549770", "Cellulitis", "2025-12-13", "2026-12-28")],
    tags: ["erysipel", "abszess", "haut", "fasziitis"],
    hasMajorRedFlags: true
  },
  {
    id: "sepsis",
    lastSourceReview: "2026-12-27",
    title: "Sepsis",
    category: "infektion",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["innere-medizin", "infektiologie", "allgemeinmedizin"],
    shortDescription:
      "Lebensbedrohliche Organdysfunktion durch eine fehlregulierte Reaktion auf eine Infektion. Fehlendes Fieber schließt eine Sepsis nicht aus. Erhöhtes Laktat allein beweist sie nicht.",
    examples: ["Pneumogene Sepsis", "Urosepsis", "Abdominelle Sepsis"],
    typicalClues: ["Infektfokus", "Fieber, Schüttelfrost oder Untertemperatur", "Tachykardie", "Tachypnoe", "Hypotonie", "Verwirrtheit"],
    redFlags: ["Schock", "Laktaterhöhung", "Organversagen", "Bewusstseinsstörung"],
    relatedSymptoms: ["Akutes Fieber", "Hypotonie", "Akute Bewusstseinsstörung", "Dyspnoe"],
    relatedCauses: ["pyelonephritis-harnwegsinfekt", "atemwegsinfekt-pneumonie"],
    sources: [evidence.sepsis, statPearls("NBK430939", "Septic Shock", "2026-11-02", "2026-12-27"), {
      title: "WHO: Sepsis und Warnzeichen",
      url: "https://www.who.int/news-room/fact-sheets/detail/sepsis", type: "sonstiges", accessedAt: "2026-12-27"
    }],
    tags: ["sepsis", "schock", "infektion", "notfall"],
    hasMajorRedFlags: true
  },
  {
    id: "familiaere-hypercholesterinaemie",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["LDL und frühe koronare Erkrankung"],
    title: "Familiäre Hypercholesterinämie",
    category: "angeboren",
    frequency: "relevant",
    urgency: "ambulant",
    specialties: ["kardiologie", "allgemeinmedizin", "endokrinologie"],
    shortDescription:
      "Genetisch erhöhtes LDL führt zu frühem atherosklerotischem Risiko und familiärer Häufung kardiovaskulärer Ereignisse.",
    examples: ["Heterozygote familiäre Hypercholesterinämie", "Homozygote familiäre Hypercholesterinämie"],
    typicalClues: ["Sehr hohes LDL", "Frühe KHK in Familie", "Sehnenxanthome"],
    redFlags: ["Sehr hohes LDL bereits in jungen Jahren", "Vorzeitiger Myokardinfarkt bei Betroffenen oder nahen Angehörigen"],
    relatedSymptoms: ["LDL-Cholesterin erhöht"],
    relatedCauses: ["akutes-koronarsyndrom", "schlaganfall-tia"],
    sources: [evidence.familialLipids, statPearls("NBK556009", "Familial Hypercholesterolemia", "2022-09-26", "2026-12-27")],
    tags: ["ldl", "familiär", "cholesterin", "kardiovaskulär"],
    hasMajorRedFlags: true
  },
  {
    id: "mody",
    practicalNotes: ["In der Schwangerschaft ist der MODY-Subtyp für die Betreuung wichtig. Bei Entgleisung die Akutdiagnostik nicht bis zur Typklärung aufschieben."],
    emergencyWhen: "Verdacht auf Ketoazidose unabhängig vom vermuteten Diabetestyp.",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Erkrankungsalter und Vererbung"],
    title: "MODY",
    category: "angeboren",
    frequency: "selten",
    urgency: "ambulant",
    specialties: ["diabetologie", "endokrinologie", "paediatrie"],
    shortDescription:
      "Monogene Diabetesformen können bei jungen Menschen mit familiärer Häufung und atypischer Diabeteskonstellation auffallen.",
    examples: ["GCK-MODY", "HNF1A-MODY", "HNF4A-MODY"],
    typicalClues: ["Junges Alter", "Mehrgenerationen-Familienanamnese", "Keine typische Insulinresistenz"],
    redFlags: ["Ausgeprägte Hyperglykämie", "Erbrechen, tiefe Atmung oder Bewusstseinsstörung bei möglicher Ketoazidose"],
    relatedSymptoms: ["Polyurie/Polydipsie", "Müdigkeit", "Gewichtsverlust"],
    relatedCauses: ["diabetes-hypoglykaemie-hyperglykaemie", "typ-1-diabetes-lada"],
    sources: [evidence.crises, evidence.monogenicPregnancy, evidence.peptide, statPearls("NBK532900", "Maturity Onset Diabetes in the Young", "2023-08-14", "2026-12-28")],
    tags: ["mody", "monogen", "diabetes", "genetik"],
    hasMajorRedFlags: true
  },
  {
    id: "angeborene-herzfehler",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Ventrikelseptumdefekt als Beispiel"],
    title: "Angeborene Herzfehler",
    category: "angeboren",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["kardiologie", "paediatrie", "allgemeinmedizin"],
    shortDescription:
      "Angeborene Herzfehler können im Kindesalter oder später mit Dyspnoe, Zyanose, Synkope, Rhythmusstörungen oder Leistungsknick auffallen.",
    examples: ["Vorhofseptumdefekt", "Ventrikelseptumdefekt", "Fallot-Tetralogie"],
    typicalClues: ["Herzgeräusch", "Zyanose", "Belastungsintoleranz", "Bekannte Vorgeschichte"],
    redFlags: ["Synkope bei Belastung", "Zyanose", "Akute Herzinsuffizienz", "Arrhythmie"],
    relatedSymptoms: ["Dyspnoe", "Synkope", "Palpitationen", "Müdigkeit"],
    relatedCauses: ["aortenisthmusstenose", "herzinsuffizienz", "tachyarrhythmie-bradyarrhythmie"],
    sources: [evidence.congenitalHeart, evidence.coarctation, statPearls("NBK470330", "Ventricular Septal Defect", "2024-10-16")],
    tags: ["herzfehler", "angeboren", "zyanose", "herzgeräusch"],
    hasMajorRedFlags: true
  },
  {
    id: "angeborene-gerinnungsstoerungen",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Erbliche Blutungsneigung und Thrombophilie unterscheiden"],
    title: "Angeborene Gerinnungsstörungen",
    category: "angeboren",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["innere-medizin", "paediatrie", "gynaekologie", "haematologie"],
    shortDescription:
      "Bei Hämatomen, starker Regelblutung oder Nachblutungen an eine erbliche Blutungsneigung denken. Eine erbliche Thrombophilie erhöht dagegen das Risiko venöser Thrombosen.",
    examples: ["Von-Willebrand-Syndrom", "Hämophilie", "Thrombophilie"],
    typicalClues: ["Familienanamnese", "Hämatome", "OP-Blutungen", "Venöse Thrombose in jungem Alter"],
    redFlags: ["Intrakranielle Blutung", "Lungenembolie", "Schwere Blutung", "Schwangerschaftskomplikation"],
    relatedSymptoms: ["Blutung", "Anämie", "Dyspnoe", "Beinschwellung"],
    relatedCauses: ["tiefe-venenthrombose", "lungenembolie"],
    sources: [evidence.vonWillebrand, evidence.thrombophilia, statPearls("NBK470265", "Hemophilia A", "2026-09-08")],
    tags: ["gerinnung", "hämophilie", "thrombophilie", "blutung"],
    hasMajorRedFlags: true
  },
  {
    id: "genetische-nierenerkrankungen",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["ADPKD als Beispiel"],
    title: "Genetische Nierenerkrankungen",
    category: "angeboren",
    frequency: "relevant",
    urgency: "zeitnah",
    specialties: ["nephrologie", "paediatrie", "allgemeinmedizin"],
    shortDescription:
      "Genetische Nierenerkrankungen können Hypertonie, Proteinurie, Hämaturie, Zysten oder progrediente Niereninsuffizienz verursachen.",
    examples: ["ADPKD", "Alport-Syndrom", "Tubulopathien"],
    typicalClues: ["Familienanamnese", "Hämaturie", "Proteinurie", "Zystennieren"],
    redFlags: ["Rascher Kreatininanstieg", "Maligne Hypertonie", "Makrohämaturie mit Schmerzen"],
    relatedSymptoms: ["Hypertonie", "Hämaturie", "Müdigkeit", "Flankenschmerz"],
    relatedCauses: ["niereninsuffizienz-uraemie", "systemischer-lupus-erythematodes"],
    sources: [evidence.adpkd, statPearls("NBK532934", "Autosomal Dominant Polycystic Kidney Disease", "2024-03-20", "2026-12-28")],
    tags: ["niere", "genetik", "adpkd", "alport"],
    hasMajorRedFlags: true
  },
  {
    id: "akutes-koronarsyndrom",
    lastSourceReview: "2026-12-27",
    practicalNotes: ["Ein normales Ruhe-EKG schließt ein ACS nicht aus. Bei akutem Verdacht mit anhaltenden Beschwerden die Notfallversorgung nicht durch weitere Tests verzögern."],
    title: "Akutes Koronarsyndrom",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "notfall",
    specialties: ["kardiologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Zeitkritische myokardiale Ischämie mit typischem oder atypischem Thoraxschmerz, Dyspnoe, vegetativen Symptomen oder Leistungsknick.",
    examples: ["STEMI", "NSTEMI", "Instabile Angina pectoris"],
    typicalClues: ["Retrosternaler Druck", "Ausstrahlung", "Kaltschweißigkeit", "Risikofaktoren"],
    redFlags: ["Anhaltender Thoraxschmerz", "Kreislaufinstabilität", "ST-Hebung", "Synkope"],
    relatedSymptoms: ["Thoraxschmerz", "Dyspnoe", "Synkope", "Übelkeit"],
    relatedCauses: ["familiaere-hypercholesterinaemie", "lungenembolie"],
    sources: [evidence.chest, evidence.acuteChest, statPearls("NBK459157", "Acute Coronary Syndrome", "2026-07-05")],
    searchBoostTerms: ["Herzinfarkt", "Myokardinfarkt"],
    tags: ["ACS", "Herzinfarkt", "Thoraxschmerz", "Notfall"],
    hasMajorRedFlags: true
  },
  {
    id: "schlaganfall-tia",
    practicalNotes: ["Zeitpunkt des Symptombeginns oder des letzten sicher unauffälligen Zustands erfragen. Bei Verdacht sofort den Rettungsdienst alarmieren, auch wenn sich Ausfälle zurückbilden."],
    evidenceNotes: ["Fokalneurologie, TIA und zeitkritische Schlaganfallabklärung"],
    lastSourceReview: "2026-12-28",
    searchBoostTerms: ["AVS", "Akutes vestibuläres Syndrom", "Transitorische ischämische Attacke"],
    title: "Schlaganfall / TIA",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "notfall",
    specialties: ["neurologie", "allgemeinmedizin", "kardiologie"],
    shortDescription:
      "Plötzliche fokale Ausfälle können auf Ischämie oder Blutung hinweisen. Auch vollständig zurückgebildete Ausfälle sind bei Verdacht auf eine transitorische ischämische Attacke (TIA) ein Notfall.",
    examples: ["Ischämischer Schlaganfall", "TIA", "Intrazerebrale Blutung"],
    typicalClues: ["FAST-Zeichen", "Akute Sprachstörung", "Hemiparese", "Gesichtsfeldstörung"],
    redFlags: ["Akutes neurologisches Defizit", "Bewusstseinsstörung", "Starker Vernichtungskopfschmerz"],
    relatedSymptoms: ["Schwindel", "Kopfschmerz", "Sprachstörung", "Lähmung"],
    relatedCauses: ["schaedel-hirn-trauma", "tachyarrhythmie-bradyarrhythmie"],
    sources: [evidence.acuteStroke, evidence.tia, statPearls("NBK535369", "Acute Stroke: Evaluation and Management", "2026-09-14", "2026-12-28"), statPearls("NBK459143", "Transient Ischemic Attack", "2026-06-17", "2026-12-28")],
    tags: ["schlaganfall", "tia", "fast", "neurologie"],
    hasMajorRedFlags: true
  },
  {
    id: "lungenembolie",
    practicalNotes: ["Bei Kreislaufinstabilität sofortige Notfallbeurteilung. Bei stabilen Erwachsenen die klinische Vortestwahrscheinlichkeit vor der D-Dimer-Diagnostik einschätzen. Ein erhöhter D-Dimer-Wert beweist keine Embolie."],
    evidenceNotes: ["Klinische Wahrscheinlichkeit und Kreislaufstatus"],
    lastSourceReview: "2026-12-28",
    searchBoostTerms: ["LE", "Lungenarterienembolie"],
    title: "Lungenembolie",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "relevant",
    urgency: "notfall",
    specialties: ["pneumologie", "kardiologie", "allgemeinmedizin", "angiologie", "innere-medizin"],
    shortDescription:
      "Pulmonale Embolien können Dyspnoe, Thoraxschmerz, Synkope, Tachykardie und Hypoxie verursachen.",
    examples: ["Segmentale Embolie", "Massive Lungenembolie", "Embolie bei TVT"],
    typicalClues: ["Plötzliche Dyspnoe", "Pleuritischer Schmerz", "Beinschwellung", "Risikofaktoren"],
    redFlags: ["Synkope", "Hypotonie", "Hypoxie", "Rechtsherzbelastung"],
    relatedSymptoms: ["Dyspnoe", "Thoraxschmerz", "Synkope", "Beinschwellung"],
    relatedCauses: ["angeborene-gerinnungsstoerungen"],
    sources: [evidence.veins, evidence.acutePe, evidence.pe, statPearls("NBK560551", "Acute Pulmonary Embolism", "2024-12-11", "2026-12-28")],
    tags: ["lungenembolie", "thrombose", "dyspnoe", "notfall"],
    hasMajorRedFlags: true
  },
  {
    id: "herzinsuffizienz",
    lastSourceReview: "2026-12-27",
    emergencyWhen: "Akute Ruhedyspnoe, Lungenödem oder Schockzeichen.",
    title: "Herzinsuffizienz",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["kardiologie", "allgemeinmedizin", "innere-medizin"],
    shortDescription:
      "Herzinsuffizienz verursacht Dyspnoe, Ödeme, Leistungsknick und kann akut dekompensieren.",
    examples: ["HFrEF", "HFpEF", "Akute Dekompensation"],
    typicalClues: ["Belastungsdyspnoe", "Ödeme", "Orthopnoe", "Erhöhtes NT-proBNP"],
    redFlags: ["Lungenödem", "Ruhedyspnoe", "Hypotonie", "Zyanose"],
    relatedSymptoms: ["Dyspnoe", "Müdigkeit", "Beinschwellung", "Gewichtszunahme"],
    relatedCauses: ["akutes-koronarsyndrom", "tachyarrhythmie-bradyarrhythmie"],
    sources: [evidence.acuteHeartFailure, statPearls("NBK430873", "Heart Failure (Congestive Heart Failure)", "2025-02-26")],
    tags: ["herzinsuffizienz", "ödeme", "dyspnoe", "ntprobnp"],
    hasMajorRedFlags: true
  },
  {
    id: "periphere-arterielle-verschlusskrankheit",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Akute versus chronische Ischämie"],
    emergencyWhen: "Plötzlich kalte, schmerzhafte oder blasse Extremität, insbesondere mit Taubheit oder Kraftverlust.",
    title: "Periphere arterielle Verschlusskrankheit",
    category: "vaskulaer-kardiovaskulaer",
    frequency: "haeufig",
    urgency: "zeitnah",
    specialties: ["kardiologie", "allgemeinmedizin", "orthopaedie", "angiologie"],
    shortDescription:
      "Atherosklerotische Durchblutungsstörung der Extremitäten mit Claudicatio, Wundheilungsstörung oder kritischer Ischämie.",
    examples: ["Claudicatio intermittens", "Chronische extremitätenbedrohende Ischämie"],
    typicalClues: ["Belastungsschmerz", "Kalte Extremität", "Fehlende Pulse", "Wunden"],
    redFlags: ["Akut kaltes blasses Bein", "Ruheschmerz", "Nekrose", "Neurologischer Ausfall"],
    relatedSymptoms: ["Beinschmerz", "Wunde", "Taubheit", "Kalte Extremität"],
    relatedCauses: ["diabetes-hypoglykaemie-hyperglykaemie", "familiaere-hypercholesterinaemie"],
    sources: [evidence.pad, statPearls("NBK430745", "Peripheral Arterial Disease", "2026-10-09", "2026-12-28")],
    tags: ["pavk", "claudicatio", "ischämie", "gefäße"],
    hasMajorRedFlags: true
  }
];

const mergeStringLists = (base: string[] | undefined, addition: string[] | undefined) =>
  Array.from(new Set([...(base ?? []), ...(addition ?? [])]));

const mergeSources = (base: SourceLink[] | undefined, addition: SourceLink[] | undefined) => {
  const byUrl = new Map<string, SourceLink>();
  [...(base ?? []), ...(addition ?? [])].forEach((source) => byUrl.set(source.url, source));
  return Array.from(byUrl.values());
};

const mergeCause = (base: Cause, addition: Partial<Cause>): Cause => ({
  ...base,
  ...addition,
  specialties: mergeStringLists(base.specialties, addition.specialties) as Cause["specialties"],
  examples: mergeStringLists(base.examples, addition.examples),
  typicalClues: mergeStringLists(base.typicalClues, addition.typicalClues),
  redFlags: mergeStringLists(base.redFlags, addition.redFlags),
  relatedSymptoms: mergeStringLists(base.relatedSymptoms, addition.relatedSymptoms),
  relatedCauses: mergeStringLists(base.relatedCauses, addition.relatedCauses),
  tags: mergeStringLists(base.tags, addition.tags),
  sources: mergeSources(base.sources, addition.sources),
  synonyms: mergeStringLists(base.synonyms, addition.synonyms),
  searchBoostTerms: mergeStringLists(base.searchBoostTerms, addition.searchBoostTerms),
  symptomEntryIds: mergeStringLists(base.symptomEntryIds, addition.symptomEntryIds),
  practicalNotes: mergeStringLists(base.practicalNotes, addition.practicalNotes)
});

const isCompleteCause = (cause: Partial<Cause>): cause is Cause =>
  Boolean(
    cause.id &&
      cause.title &&
      cause.category &&
      cause.frequency &&
      cause.urgency &&
      cause.specialties &&
      cause.shortDescription &&
      cause.examples &&
      cause.typicalClues &&
      cause.redFlags &&
      cause.relatedSymptoms &&
      cause.sources &&
      cause.tags &&
      typeof cause.hasMajorRedFlags === "boolean"
  );

const causeAugmentations: Partial<Cause>[] = [...additionalCauseSeeds, ...criticalCauseSeeds];

const mergedCauses = causeAugmentations.reduce<Cause[]>((items, seed) => {
  const existingIndex = items.findIndex((cause) => cause.id === seed.id);

  if (existingIndex >= 0) {
    const nextItems = [...items];
    nextItems[existingIndex] = mergeCause(nextItems[existingIndex], seed);
    return nextItems;
  }

  if (isCompleteCause(seed)) {
    return [...items, seed];
  }

  return items;
}, baseCauses);

const allCauses = [...mergedCauses, ...podcastCauses, ...clinicalCauses];
export const causes = allCauses.filter(item => item.reviewStatus !== "draft").map(prepareContent);
export const causeById = new Map(causes.map(cause => [cause.id, cause]));
export const unpublishedCauses = allCauses.filter(item => item.reviewStatus === "draft");
