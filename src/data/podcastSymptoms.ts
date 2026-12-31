import { evidence, statPearls } from "./evidence";
import type { SymptomEntry } from "../types/symptom";
import { causeById } from "./causes";
import { references } from "./podcastSources";
import { acuteDiarrhea, chronicDiarrhea, cough, multipleJoints, singleJoint } from "./practiceGuides";

// Die Fachzuordnung folgt den tatsächlich verlinkten Ursachen. Die Zusatzgruppe
// außerhalb von TANTE PIAV bekommt keinen künstlichen Akronymbuchstaben.
function finding(entry: Omit<SymptomEntry, "tags" | "specialties" | "piavCategories"> & { tags?: string[] }): SymptomEntry {
  const links = [...entry.commonCauseIds, ...entry.importantCauseIds, ...entry.rareButImportantCauseIds, ...(entry.mimicCauseIds ?? [])]
    .flatMap(id => causeById.get(id) ?? []);
  return {
    ...entry,
    tags: entry.tags ?? [],
    specialties: [...new Set(links.flatMap(cause => cause.specialties))],
    piavCategories: [...new Set(links.map(cause => cause.category).filter(id => id !== "zusatz"))]
  };
}

export const podcastFindings: SymptomEntry[] = [
  finding({
    id: "nachtschweiss", title: "Nachtschweiß", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["B-Symptome und Lymphom"],
    synonyms: ["Nächtliches Schwitzen", "Schwitzen in der Nacht"],
    tags: ["B-Symptomatik", "Schweißausbrüche"],
    shortDescription: "Verlauf, Medikamente und Begleitsymptome sind wichtiger als Schwitzen allein.",
    redFlags: ["Fieber mit Kreislaufinstabilität", "Gewichtsverlust oder persistierende Lymphknoten"],
    suggestedBasicWorkup: ["Temperatur und Gewichtsverlauf objektivieren", "Infektionsrisiko, Herzgeräusche und Lymphknoten prüfen"],
    commonCauseIds: ["arzneimittelnebenwirkung", "hyperthyreose", "angststoerung-panikattacken", "exogene-thyreotoxikose"],
    importantCauseIds: ["tuberkulose", "lymphom", "endokarditis", "hiv"],
    rareButImportantCauseIds: ["vaskulitis-polymyalgia-rheumatica", "polycythaemia-vera", "riesenzellarteriitis", "chronische-infektion"],
    sources: [evidence.cancer, statPearls("NBK560826", "Lymphoma", "2023-07-17", "2026-12-28"), references.nachtschweiss]
  }),
  finding({
    id: "ikterus", title: "Ikterus / Gelbsucht", kind: "befund",
    evidenceNotes: ["Cholestase und Cholangitis auch ohne vollständige Trias"],
    lastSourceReview: "2026-12-28",
    synonyms: ["Gelbe Augen", "Hyperbilirubinämie", "Sklerenikterus", "Schmerzloser Ikterus"],
    shortDescription: "Bilirubinanstieg kann vor, in oder nach der Leber entstehen. Schmerzlosigkeit ist keine Entwarnung.",
    redFlags: ["Ikterus mit Fieber oder Schüttelfrost: Cholangitis sofort abklären, auch ohne Oberbauchschmerz.", "Neue Verwirrtheit, Blutung oder Kreislaufinstabilität"],
    suggestedBasicWorkup: ["Direktes und indirektes Bilirubin, Leberwerte und Hämolysezeichen unterscheiden", "Bei Abflussverdacht Sonografie erwägen"],
    commonCauseIds: ["choledocholithiasis", "virushepatitis"],
    importantCauseIds: ["pankreaskarzinom", "cholangiokarzinom", "dili", "haemolyse", "akute-cholangitis"],
    rareButImportantCauseIds: ["bilirubin-transport", "budd-chiari"],
    sources: [evidence.cholangitis, evidence.hepaticFailure, statPearls("NBK482279", "Cholestatic Jaundice", "2025-01-19", "2026-12-28"), evidence.tokyo, references.ikterus]
  }),
  finding({
    id: "leberwerte", title: "Erhöhte Leberwerte / Cholestase", kind: "labor",
    evidenceNotes: ["Hepatozelluläres und cholestatisches Muster; Leberfunktion separat beurteilen"],
    lastSourceReview: "2026-12-28",
    synonyms: ["Gallenstau", "Gamma-GT", "GGT", "AP erhöht", "Transaminasen", "Leberwerterhöhung"],
    shortDescription: "Das Verhältnis von Transaminasen und Cholestaseparametern hilft, das Muster einzugrenzen. Eine erhöhte AP kann auch aus dem Knochen stammen.",
    redFlags: ["Entzündungszeichen bei Cholestase oder Gallengangshindernis: Cholangitis sofort abklären, auch ohne sichtbaren Ikterus.", "Neue Gerinnungsstörung oder Bewusstseinsveränderung"],
    suggestedBasicWorkup: ["Vorwerte, Medikamente, Alkohol und Infektanamnese", "Bilirubin, INR und Bildgebung im Kontext"],
    commonCauseIds: ["masld", "alkohol", "dili", "choledocholithiasis"],
    importantCauseIds: ["virushepatitis", "autoimmunhepatitis", "lebermetastasen", "herzinsuffizienz", "stauungsleber", "akute-cholangitis"],
    rareButImportantCauseIds: ["pbc", "psc", "morbus-wilson", "alpha-1-antitrypsinmangel", "haemochromatose"],
    sources: [evidence.cholangitis, evidence.hepaticFailure, statPearls("NBK482489", "Liver Function Tests", "2026-06-08", "2026-12-28"), evidence.tokyo, references.leberwerte]
  }),
  finding({
    id: "polyarthritis", title: "Gelenkschmerzen / Polyarthritis", kind: "symptom",
    guide: multipleJoints,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NICE NG100 1.1.1: Synovitis klinisch einordnen, Überweisung nicht durch Labor verzögern. Bei akut heißem Gelenk auch SANJO beachten."],
    synonyms: ["Polyarthralgie", "Arthralgien", "Gelenkschmerzen", "Wandernde Gelenkschmerzen"],
    tags: ["Gelenkschwellung", "Morgensteifigkeit"],
    shortDescription: "Schmerzen ohne Synovitis von einer entzündlichen Mehrgelenkbeteiligung unterscheiden.",
    redFlags: [
      "Neues heißes Gelenk, Fieber mit starken Gelenkschmerzen, Purpura oder neue Organbeteiligung: sofort beurteilen."
    ],
    suggestedBasicWorkup: ["Verteilung, Morgensteife und Hautbefund prüfen", "Infekte, Expositionen und Medikamente einbeziehen", "Persistierende unklare Synovitis früh rheumatologisch abklären, bei mehreren Gelenken dringend. Normale Entzündungswerte oder negative Antikörper schließen eine rheumatoide Arthritis nicht aus."],
    commonCauseIds: ["arthrose", "rheumatoide-arthritis"],
    importantCauseIds: ["systemischer-lupus-erythematodes", "reaktive-arthritis", "spondyloarthritis", "septische-arthritis", "virale-arthritis"],
    rareButImportantCauseIds: ["sarkoidose-granulomatoese-erkrankung", "syphilis", "paraneoplasie", "mischkollagenose"],
    sources: [evidence.joint, evidence.arthritis, statPearls("NBK537170", "Polyarticular Arthritis", "2025-08-09", "2026-12-31"), references.polyarthritis]
  }),
  finding({
    id: "monoarthritis", title: "Akute Monoarthritis", kind: "syndrom",
    guide: singleJoint,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NICE NG219 1.1.4 und EBJIS SANJO, Fragen 2–5: Verdacht am nativen Gelenk rasch abklären. Nicht auf Prothesen übertragen."],
    synonyms: ["Monoarthritis", "Heißes Gelenk", "Geschwollenes Handgelenk"],
    tags: ["Gelenkschwellung", "Gelenkerguss"],
    shortDescription: "Ein plötzlich geschwollenes, schmerzhaftes Gelenk kann infektiös sein, auch ohne Fieber.",
    redFlags: [
      "Akutes heißes Gelenk mit Bewegungsschmerz: Infektion auch ohne Fieber sofort abklären. Systemische Krankheitszeichen, Prothese oder Immunsuppression erhöhen die Sorge."
    ],
    suggestedBasicWorkup: ["Bei Infektionsverdacht sofortige Abklärung einschließlich Gelenkpunktat", "Kristalle schließen eine Infektion nicht aus"],
    commonCauseIds: ["gicht", "cppd", "sturz-prellung-fraktur"],
    importantCauseIds: ["septische-arthritis", "reaktive-arthritis", "protheseninfekt"],
    rareButImportantCauseIds: ["borreliose"],
    sources: [
      evidence.arthritis,
      evidence.gout, evidence.joint, statPearls("NBK542164", "Monoarticular Arthritis", "2023-08-07", "2026-12-31"), references.monoarthritis]
  }),
  finding({
    id: "haematurie", title: "Hämaturie / Mikrohämaturie", kind: "befund",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Teststreifen, Mikroskopie und Abklärung unter Gerinnungshemmung"],
    synonyms: ["Blut im Urin", "Mikrohämaturie", "Erythrozyturie", "Makrohämaturie"],
    shortDescription: "Ein positiver Teststreifen auf Blut ist nicht mit einer mikroskopisch bestätigten Hämaturie gleichzusetzen.",
    redFlags: [
      "Koagel mit Harnverhalt",
      "Fieber und Flankenschmerz",
      "Kreatininanstieg oder Proteinurie",
      "Auch schmerzlose sichtbare Hämaturie zeitnah abklären."
    ],
    suggestedBasicWorkup: [
      "Probengewinnung und Sediment prüfen",
      "Glomeruläre Hinweise und urologisches Risikoprofil getrennt bewerten. Eine Gerinnungshemmung ersetzt die Abklärung nicht.",
      "Bei vermutetem Harnwegsinfekt nach Behandlung kontrollieren, ob die Hämaturie verschwunden ist."
    ],
    commonCauseIds: ["pyelonephritis-harnwegsinfekt", "urolithiasis"],
    importantCauseIds: ["iga-nephropathie", "glomerulonephritis", "blasenkarzinom", "nierenzellkarzinom", "oberes-urothelkarzinom"],
    rareButImportantCauseIds: ["alport-syndrom", "duenne-basalmembran", "niereninfarkt", "haemorrhagische-zystitis"],
    sources: [
      evidence.cancer,
      evidence.urine,
      statPearls("NBK534213", "Gross and Microscopic Hematuria", "2025-11-30"),
      references.haematurie
    ]
  }),
  finding({
    id: "hyperglykaemie", title: "Hyperglykämie / erhöhter Blutzucker", kind: "labor",
    lastSourceReview: "2026-12-27",
    tags: ["HHS", "DKA", "Hyperosmolares Koma", "HbA1c erhöht"],
    synonyms: ["Hohe Glukose", "Zucker hoch", "Überzuckerung"],
    shortDescription: "Stress- oder medikamentenbedingte Hyperglykämie von einem persistierenden Diabetes unterscheiden. Negative Antikörper schließen Typ 1 nicht sicher aus.",
    redFlags: ["Erbrechen mit Ketonen oder tiefer Atmung", "Exsikkose oder Vigilanzstörung"],
    suggestedBasicWorkup: [
      "Aktuelle Glukose im Messkontext beurteilen. Der HbA1c spiegelt die letzten zwei bis drei Monate wider, nicht die akute Situation.",
      "Bei Ketoazidoseverdacht sofort Ketone und Säure-Basen-Status prüfen, unter SGLT2-Hemmern auch bei nahezu normaler Glukose.",
      "Bei verändertem Erythrozytenumsatz, etwa durch Hämolyse, kann der HbA1c täuschen. Für die Diabetesdiagnose dann die Plasmaglukose heranziehen.",
      "Bei unklarem Diabetestyp Insulinsekretion und Antikörper im Kontext bewerten."
    ],
    commonCauseIds: ["diabetes-hypoglykaemie-hyperglykaemie", "steroid-hyperglykaemie"],
    importantCauseIds: ["typ-1-diabetes-lada", "diabetes-mellitus-entgleisung", "cushing-syndrom", "pankreaskarzinom", "diabetische-ketoazidose", "pankreopriver-diabetes", "hhs"],
    rareButImportantCauseIds: ["mody", "akromegalie", "glukagonom", "mitochondrialer-diabetes"],
    sources: [evidence.diabetesDiagnosis, evidence.crises, evidence.sglt2, evidence.hba1c, evidence.diabetesTyp2, references.steroidHyperglykaemie, references.niceDiabetesTyp1]
  }),
  finding({
    id: "unterzuckerung", title: "Unterzuckerungsgefühl / Hypoglykämie", kind: "symptom",
    lastSourceReview: "2026-12-27",
    synonyms: ["Unterzucker", "Unterzuckerung", "Niedriger Blutzucker"],
    tags: ["Zittern bei Hunger", "Whipple-Trias"],
    shortDescription: "Die Whipple-Trias hilft bei der diagnostischen Einordnung. Bei Diabetes bedeutet notwendige Fremdhilfe wegen geistiger oder körperlicher Beeinträchtigung eine schwere Hypoglykämie, unabhängig vom dokumentierten Messwert.",
    redFlags: ["Bei Krampf, Bewusstlosigkeit oder fehlender Selbsthilfefähigkeit sofortige Notfallhilfe. Nicht die Besserung abwarten.", "Wiederkehrende schwere Episoden"],
    suggestedBasicWorkup: ["Glukose während der Symptome sowie Einnahme von Insulin oder Sulfonylharnstoffen erfassen", "Mahlzeitenbezug und Organfunktion einordnen"],
    commonCauseIds: ["hypoglykaemie", "arzneimittelnebenwirkung", "diabetes-hypoglykaemie-hyperglykaemie"],
    importantCauseIds: ["alkohol", "nebenniereninsuffizienz", "leberzirrhose-portalhypertension", "sepsis"],
    rareButImportantCauseIds: ["insulinom", "glykogenose", "insulin-autoimmunsyndrom"],
    sources: [evidence.hypo, references.hypoglykaemie]
  }),
  finding({
    id: "husten", title: "Husten", kind: "symptom",
    lastSourceReview: "2026-12-31", guide: cough,
    evidenceNotes: ["DGP Tabellen 2 und 3: akute Gefährdung und anhaltende Heiserkeit unterscheiden. DEGAM als älterer hausärztlicher Vergleich, keine neue inhaltliche Fassung 2025."],
    synonyms: ["Reizhusten", "Tussis", "Chronischer Husten"],
    tags: ["Auswurf", "Stridor", "Heiserkeit", "Tachypnoe", "Zyanose", "Hämoptysen"],
    shortDescription: "Zuerst Atemweg und Kreislauf beurteilen. Dann Beginn, Dauer, Stimmveränderung, Auswurf, Expositionen und Medikamente einordnen.",
    redFlags: [
      "Stridor, Zyanose, schwere akute Atemnot oder Fieber mit Instabilität: sofortige Notfallversorgung.",
      "Akuter Thoraxschmerz, Bluthusten, neue Luftnot, Tachypnoe oder ausgeprägte Tachykardie: unverzüglich abklären.",
      "Anhaltende Heiserkeit bei längerem Husten: rasche HNO-Abklärung, bei Atemwegsgefährdung sofort."
    ],
    suggestedBasicWorkup: ["Atemarbeit, Atemfrequenz, Puls und Sauerstoffsättigung zusammen einschätzen.", "Rauch- und Infektionsanamnese, Gewichtsverlauf sowie Medikamente einschließlich ACE-Hemmern prüfen."],
    commonCauseIds: ["atemwegsinfekt-pneumonie", "asthma", "copd", "arzneimittelnebenwirkung"],
    importantCauseIds: ["bronchialkarzinom", "herzinsuffizienz", "tuberkulose", "lungenembolie", "pneumothorax"],
    rareButImportantCauseIds: ["fremdkoerper-atemwege", "larynxkarzinom", "anca-vaskulitis", "interstitielle-lungenerkrankung"],
    sources: [evidence.coughSpecialist, evidence.voice, evidence.dysphonia, evidence.hemoptysis, evidence.adultAspiration,
      evidence.pneumoniaSigns, evidence.copd, evidence.dyspneaPractice, evidence.pe, evidence.chest, evidence.cough,
      statPearls("NBK459302", "Spontaneous Pneumothorax", "2025-07-22", "2026-12-31"),
      statPearls("NBK493221", "Cough: Evaluation and Management", "2026-01-31", "2026-12-31"),
      statPearls("NBK430791", "Chronic Cough", "2024-10-07", "2026-12-31"), references.husten]
  }),
  finding({
    id: "nykturie", title: "Nykturie / nächtliches Wasserlassen", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Schlafunterbrechung und Miktionsprotokoll"],
    synonyms: ["Nächtlicher Harndrang", "Nächtliches Wasserlassen", "Nachts zur Toilette"],
    tags: ["Nächtliche Polyurie"],
    shortDescription: "Nykturie bedeutet Aufwachen zum Wasserlassen während der Hauptschlafzeit. Sie belegt weder eine erhöhte 24-Stunden-Urinmenge noch eine nächtliche Polyurie.",
    redFlags: ["Luftnot mit zunehmenden Ödemen", "Fieber mit Flankenschmerz", "Austrocknung oder Verwirrtheit"],
    suggestedBasicWorkup: ["Trink- und Miktionsprotokoll mit Mengen und Schlafzeiten", "Schlafstörungen, Ödeme, Medikamente und Glukose berücksichtigen"],
    commonCauseIds: ["prostatahyperplasie", "diuretika", "obstruktive-schlafapnoe", "diabetes-mellitus-entgleisung"],
    importantCauseIds: ["herzinsuffizienz", "pyelonephritis-harnwegsinfekt", "hyperkalzaemie"],
    rareButImportantCauseIds: ["avp-defizienz-zentraler-diabetes-insipidus", "nephrogener-diabetes-insipidus"],
    sources: [evidence.sleepApnoea, evidence.nocturia, statPearls("NBK518987", "Nocturia", "2024-02-17", "2026-12-28"), references.nykturie, references.haeufigeMiktion]
  }),
  finding({
    id: "tagesschlaefrigkeit", title: "Tagesschläfrigkeit", kind: "symptom",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Einschlafneigung und Schlafmangel"],
    synonyms: ["Tagesmüdigkeit", "Einschlafneigung", "Sekundenschlaf"],
    tags: ["Atempausen", "Schnarchen"],
    shortDescription: "Ungewolltes Einschlafen von unspezifischer Erschöpfung unterscheiden.",
    redFlags: ["Einschlafen am Steuer", "Akut eingeschränkte Weckbarkeit oder Atemstörung"],
    suggestedBasicWorkup: [
      "Schlafdauer, beobachtete Atempausen, Schichtdienst und sedierende Substanzen erfragen",
      "Bei ungewolltem Einschlafen Verkehrssicherheit beachten. Bei Schlafattacken und Kataplexien an Narkolepsie denken."
    ],
    commonCauseIds: ["schlafmangel-schlafstoerung", "obstruktive-schlafapnoe", "arzneimittelnebenwirkung", "alkohol"],
    importantCauseIds: ["hypothyreose", "depression"],
    rareButImportantCauseIds: ["parkinson"],
    sources: [
      evidence.fatigue, evidence.sleepApnoea,
      statPearls("NBK459236", "Narcolepsy", "2023-06-12"),
      statPearls("NBK585065", "Idiopathic Hypersomnia", "2023-07-31"),
      references.schlafstoerungen
    ]
  }),
  finding({
    id: "knochenschmerz", title: "Knochenschmerzen", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Metastasen und Frakturen"],
    synonyms: ["Diffuse Knochenschmerzen", "Skelettschmerz", "Knochenschmerz"],
    shortDescription: "Fokaler Belastungsschmerz und diffuse Beschwerden haben unterschiedliche Ursachen. Gelenk- und Muskelschmerz abgrenzen.",
    redFlags: ["Bei möglicher Rückenmarkkompression: neue Schwäche, Gangstörung, Gefühlsverlust oder Blasen- und Darmstörung sofort abklären.", "Verdacht auf pathologische Fraktur", "Fieber oder progredienter Ruheschmerz"],
    suggestedBasicWorkup: ["Lokalisation, Verletzung, Tumoranamnese und Medikamente", "Bildgebung sowie Calcium, Phosphat und AP je nach Befund"],
    commonCauseIds: ["sturz-prellung-fraktur", "osteoporose-fraktur"],
    importantCauseIds: ["multiples-myelom", "knochenmetastasen", "osteomyelitis", "osteomalazie", "osteonekrose"],
    rareButImportantCauseIds: ["osteogenesis-imperfecta", "hypophosphataemische-rachitis", "akromegalie", "langerhanszell-histiozytose"],
    sources: [
      evidence.cord,
      statPearls("NBK507911", "Bone Metastasis", "2023-07-31", "2026-12-28"),
      references.knochenmetastasen,
      references.osteomyelitis,
      references.osteomalazie
    ]
  }),
  finding({
    id: "kalium-niedrig", title: "Hypokaliämie", kind: "labor",
    lastSourceReview: "2026-12-27",
    synonyms: ["Kalium niedrig", "Kaliummangel", "Kaliumverlust"],
    shortDescription: "Gastrointestinale Verluste, renale Ausscheidung und Umverteilung unterscheiden. Hypertonie kann auf Mineralokortikoidwirkung hinweisen.",
    redFlags: ["Ausgeprägter Kaliummangel, Arrhythmie, deutliche EKG-Veränderung oder Lähmung: sofortige Notfallbeurteilung."],
    suggestedBasicWorkup: ["Verlauf, EKG, Magnesium und Säure-Basen-Status", "Medikamente, Blutdruck und Urinkalium im Kontext"],
    commonCauseIds: ["diuretika", "gastroenteritis-intraabdominelle-infektion"],
    importantCauseIds: ["primaerer-hyperaldosteronismus", "cushing-syndrom", "renovaskulaere-hypertonie"],
    rareButImportantCauseIds: ["liddle", "salzverlust-tubulopathien", "lakritz", "hypokaliaemische-periodische-paralyse"],
    sources: [evidence.hypokalemia, statPearls("NBK559178", "Hypokalemic Periodic Paralysis", "2025-11-28", "2026-12-27"), references.hypokaliaemie]
  }),
  finding({
    id: "halsschmerzen", title: "Halsschmerzen / Schluckschmerz", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Pharyngitis und Atemwegsgefährdung"],
    synonyms: ["Odynophagie", "Halsweh", "Schmerz beim Schlucken"],
    tags: ["Schmerzhafte Schilddrüse"],
    shortDescription: "Rachen, Halsweichteile und Schilddrüse können ähnliche Schmerzen verursachen.",
    redFlags: ["Stridor oder Speichelstau bei Schluckunfähigkeit", "Halsschmerzen während oder kurz nach der Einnahme von Metamizol, auch ohne Fieber", "Einseitiger Schmerz mit neurologischem Ausfall"],
    suggestedBasicWorkup: ["Atemweg, Rachen und Hals untersuchen", "Bei Verdacht auf Agranulozytose Metamizol sofort absetzen und unverzüglich ärztlich abklären, einschließlich Differenzialblutbild."],
    commonCauseIds: ["tonsillopharyngitis", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["ebv", "thyreoiditis-de-quervain", "abszess", "oropharynxkarzinom"],
    rareButImportantCauseIds: ["agranulozytose", "halsarteriendissektion", "fremdkoerper-oesophagus"],
    sources: [evidence.metamizoleSafety, evidence.acuteThroat, statPearls("NBK559007", "Acute Pharyngitis", "2024-10-06", "2026-12-28"), references.halsschmerzen]
  }),
  finding({
    id: "halsschwellung", title: "Halsschwellung / Halsknoten", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Zysten, Lymphknoten und Tumorwarnzeichen"],
    synonyms: ["Halsraumforderung", "Knoten am Hals", "Halszyste"],
    shortDescription: "Lymphknoten, Schilddrüse, Speicheldrüsen und angeborene Zysten unterscheiden.",
    redFlags: ["Rasche Größenzunahme mit Atemnot", "Anhaltender harter Knoten oder Heiserkeit"],
    suggestedBasicWorkup: ["Verlauf und Lokalisation, Mund- und Rachenbefund", "Sonografie und gezielte HNO-Abklärung je nach Befund"],
    commonCauseIds: ["tonsillopharyngitis", "ebv", "sialadenitis"],
    importantCauseIds: ["schilddruesenkarzinom", "lymphom", "oropharynxkarzinom", "abszess"],
    rareButImportantCauseIds: ["halszyste"],
    sources: [
      evidence.cancer,
      statPearls("NBK499914", "Branchial Cleft Anomalies", "2025-05-27", "2026-12-28"),
      statPearls("NBK513250", "Lymphadenopathy", "2026-09-09", "2026-12-28"),
      references.halszyste
    ]
  }),
  finding({
    id: "globusgefuehl", title: "Globusgefühl", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Abgrenzung zur Dysphagie"],
    synonyms: ["Kloß im Hals", "Fremdkörpergefühl im Hals"],
    shortDescription: "Ein Kloßgefühl zwischen Mahlzeiten ist von einer echten Passagebehinderung zu unterscheiden.",
    redFlags: ["Neue Dysphagie, Gewichtsverlust oder Schmerzen", "Atemnot oder Speichelstau"],
    suggestedBasicWorkup: ["Bezug zum Schlucken und Untersuchungsbefund klären", "Psychische Belastung und organische Ursachen parallel beachten"],
    commonCauseIds: ["gastrooesophagealer-reflux", "angststoerung-panikattacken"],
    importantCauseIds: ["fremdkoerper-oesophagus", "thyreoiditis-de-quervain"],
    rareButImportantCauseIds: ["oropharynxkarzinom", "oesophaguskarzinom"],
    sources: [evidence.cancer, evidence.reflux, statPearls("NBK519548", "Laryngopharyngeal Reflux", "2025-11-29", "2026-12-28"), references.globusgefuehl]
  }),
  finding({
    id: "dysphagie", title: "Dysphagie / Verschlucken", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Passagestörung und Aspiration"],
    synonyms: ["Schluckstörung", "Schluckbeschwerden", "Steckenbleiben", "Presbyphagie"],
    shortDescription: "Probleme beim Einleiten des Schluckens von einem Steckenbleiben nach dem Schlucken abgrenzen.",
    redFlags: [
      "Speichelstau, Atemnot oder akute neurologische Zeichen: sofortige Notfallbeurteilung.",
      "Neue oder fortschreitende Dysphagie auch ohne Gewichtsverlust zügig abklären."
    ],
    suggestedBasicWorkup: ["Aspirationsrisiko und neurologischen Status prüfen", "Feste und flüssige Nahrung unterscheiden"],
    commonCauseIds: ["parkinson", "gastrooesophagealer-reflux"],
    importantCauseIds: ["schlaganfall-tia", "oesophaguskarzinom", "oropharynxkarzinom", "fremdkoerper-oesophagus", "myasthenia-gravis"],
    rareButImportantCauseIds: ["dermatomyositis", "systemische-sklerose"],
    sources: [evidence.neuro, evidence.esophagealEmergencies, evidence.cancer, evidence.reflux, statPearls("NBK559174", "Dysphagia", "2023-11-18", "2026-12-28"), references.dysphagie]
  }),
  finding({
    id: "hoerminderung", title: "Hörminderung", kind: "symptom",
    lastSourceReview: "2026-12-27",
    synonyms: ["Schwerhörigkeit", "Hörverlust", "Hörstörung"],
    tags: ["Verstopftes Ohr", "Ohr verstopft", "Dumpfes Hören"],
    shortDescription: "Zuerst den zeitlichen Verlauf klären. Ursachen im Gehörgang und Mittelohr von einer Schallempfindungsstörung unterscheiden.",
    redFlags: ["Plötzlicher ein- oder beidseitiger Hörverlust ohne erklärenden Außen- oder Mittelohrbefund: sofort fachärztlich abklären.", "Bei neuen neurologischen Ausfällen sofortige Schlaganfallabklärung."],
    suggestedBasicWorkup: [
      "Beginn, Seitenvergleich, Lärm und Medikamente erfassen. Otoskopie und Hörprüfung.",
      "NICE NG98: Bei Erwachsenen mit nicht durch Außen- oder Mittelohrbefunde erklärtem Hörverlust, der innerhalb von höchstens drei Tagen in den letzten 30 Tagen entstand, sofortige Zuweisung zur Beurteilung binnen 24 Stunden."
    ],
    commonCauseIds: ["cerumenpfropf", "paukenerguss", "altersschwerhoerigkeit", "arzneimittelnebenwirkung"],
    importantCauseIds: ["schaedel-hirn-trauma", "meningitis", "hoersturz", "schlaganfall-tia"],
    rareButImportantCauseIds: ["alport-syndrom", "mitochondrialer-diabetes"],
    sources: [evidence.hearing, evidence.vertigo, references.hoerminderung]
  }),
  finding({
    id: "steppergang", title: "Steppergang / Fußheberschwäche", kind: "befund",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Peripherer Nerv, Nervenwurzel und zentrale Läsion"],
    synonyms: ["Fallfuß", "Fußheberparese", "Fußheberschwäche", "Steppergang"],
    shortDescription: "Bei Fußheberschwäche neben einer Druckläsion am Fibulaköpfchen auch eine L5-Radikulopathie sowie zentrale Ursachen bedenken.",
    redFlags: [
      "Plötzliche Lähmung: Schlaganfall ausschließen.",
      "Neue Blasen- oder Darmfunktionsstörung oder Reithosenanästhesie: sofortige Abklärung auf ein Kaudasyndrom."
    ],
    suggestedBasicWorkup: ["Gangbild, Kraftverteilung, Sensibilität und Reflexe prüfen", "Druckbelastung und Rückenbeschwerden erfragen"],
    commonCauseIds: ["peronaeusparese"],
    importantCauseIds: ["l5-radikulopathie", "diabetische-neuropathie", "schlaganfall-tia"],
    rareButImportantCauseIds: ["kaudasyndrom", "anca-vaskulitis"],
    sources: [evidence.neuro, statPearls("NBK554393", "Foot Drop", "2025-05-01", "2026-12-27"), references.peronaeusparese]
  }),
  finding({
    id: "kultur-prothese", title: "Positiver Keimnachweis bei Gelenkprothese", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Probenqualität und Erreger"],
    synonyms: ["Periprothetischer Keimnachweis"],
    tags: ["Prothesenwechsel", "Positive Kultur", "Kontamination"],
    shortDescription: "Ein einzelner Nachweis kann Kontamination oder Infektion bedeuten. Erreger und Qualität der Proben sind entscheidend.",
    redFlags: ["Sepsiszeichen", "Fistel zum Implantat", "Virulenter Erreger auch in einer Einzelprobe"],
    suggestedBasicWorkup: ["Zahl und Übereinstimmung unabhängiger Proben sowie klinische, histologische und mikrobiologische Befunde abgleichen"],
    commonCauseIds: ["kontamination-kultur"],
    importantCauseIds: ["protheseninfekt"],
    rareButImportantCauseIds: [],
    sources: [
      evidence.sepsis,
      evidence.periprosthetic,
      evidence.implant,
      statPearls("NBK448131", "Periprosthetic Joint Infection", "2023-10-14", "2026-12-28"),
      references.idsaProtheseninfektion,
      references.protheseninfekt
    ]
  }),
  finding({
    id: "nierenzysten", title: "Nierenzysten", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Morphologie und Familienanamnese"],
    synonyms: ["Zystennieren", "Zysten der Niere", "Nierenzyste"],
    shortDescription: "Eine einfache Zyste ist nicht gleichbedeutend mit einer erblichen Zystenerkrankung. Begleitende Leberzysten können auf ADPKD hinweisen, verursachen aber keine Nierenzysten.",
    redFlags: ["Komplexe oder solide Anteile", "Fieber und Flankenschmerz", "Rascher Nierenfunktionsverlust"],
    suggestedBasicWorkup: ["Morphologie, Verteilung, Alter, Familienanamnese und Nierenfunktion gemeinsam bewerten"],
    commonCauseIds: ["einfache-nierenzyste"],
    importantCauseIds: ["adpkd", "nierenzellkarzinom"],
    rareButImportantCauseIds: [],
    sources: [
      evidence.renalCysts,
      evidence.adpkd,
      statPearls("NBK499900", "Simple Renal Cyst", "2023-08-28", "2026-12-28"),
      statPearls("NBK532934", "Autosomal Dominant Polycystic Kidney Disease", "2024-03-20", "2026-12-28"),
      references.einfacheNierenzyste,
      references.adpkd
    ]
  }),
  finding({
    id: "fieber-akut", title: "Akutes Fieber", kind: "vitalparameter",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Fieber, Sepsis und Reiserückkehr"],
    synonyms: ["Fieber", "Erhöhte Körpertemperatur", "Fieber ohne Fokus"],
    tags: ["Temperaturanstieg", "Schüttelfrost"],
    shortDescription: "Infekte sind häufig, aber nicht die einzige Ursache. Bei Immunsuppression kann schwerer Infekt auch ohne hohes Fieber vorliegen.",
    redFlags: [
      "Verwirrtheit, Atemnot oder Kreislaufinstabilität",
      "Nackensteife",
      "Neutropenie",
      "Nach Aufenthalt in einem Malariagebiet Malaria unverzüglich abklären, auch bei Prophylaxe."
    ],
    suggestedBasicWorkup: ["Vitalparameter, Immunstatus, Reise- und Medikamentenanamnese", "Gezielte Fokussuche"],
    commonCauseIds: ["atemwegsinfekt-pneumonie", "pyelonephritis-harnwegsinfekt", "gastroenteritis-intraabdominelle-infektion", "haut-weichteilinfektion"],
    importantCauseIds: ["sepsis", "meningitis", "enzephalitis", "erysipel", "septische-arthritis", "akute-cholangitis", "appendizitis", "malaria"],
    rareButImportantCauseIds: ["endokarditis", "medikamentenfieber"],
    sources: [
      evidence.meningitis, evidence.encephalitis, evidence.appendicitis,
      evidence.fever,
      evidence.malaria,
      evidence.sepsis,
      statPearls("NBK562334", "Physiology, Fever", "2023-09-04"),
      references.fieberAkut
    ]
  }),
  finding({
    id: "serositis", title: "Pleuraerguss / Serositis", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Erguss versus Entzündung"],
    synonyms: ["Polyserositis", "Pleuraerguss", "Serositis"],
    tags: ["Perikarderguss", "Pleuritis", "Ergüsse"],
    shortDescription: "Ein Erguss ist keine Diagnose einer Serositis. Auch Stauung kann Flüssigkeitsansammlungen verursachen. Entzündung mehrerer seröser Häute kann auf eine Systemerkrankung hinweisen.",
    redFlags: ["Zunehmende Luftnot", "Hypotonie oder Tamponadezeichen", "Sepsisverdacht"],
    suggestedBasicWorkup: ["Kreislauf und Atmung, Lokalisation und Ausmaß im Ultraschall", "Medikation, Infektionen und Systemzeichen beachten"],
    commonCauseIds: ["herzinsuffizienz", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["bronchialkarzinom", "lungenembolie", "perikarditis-myokarditis", "systemischer-lupus-erythematodes", "tuberkulose"],
    rareButImportantCauseIds: ["arzneimittel-lupus", "paraneoplasie", "familiaeres-mittelmeerfieber"],
    sources: [evidence.pleuralDisease, statPearls("NBK448189", "Pleural Effusion", "2024-08-31", "2026-12-28"), references.serositis, references.perikarditisMyokarditis]
  }),
  finding({
    id: "exanthem", title: "Exanthem / Hautausschlag", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Arzneiexanthem und Schleimhautbefall"],
    synonyms: ["Flecken", "Ausschlag", "Effloreszenzen", "Hautveränderungen"],
    shortDescription: "Verteilung, Morphologie und zeitlicher Verlauf helfen, Arzneireaktionen, Infekte und entzündliche Ursachen zu trennen.",
    redFlags: ["Schleimhautbeteiligung mit Blasen", "Fieber mit Petechien", "Atemwegs- oder Kreislaufbeteiligung"],
    suggestedBasicWorkup: ["Neue Medikamente und Expositionen, Schleimhäute und Gelenke mitbeurteilen"],
    commonCauseIds: ["arzneimittelnebenwirkung", "kontaktdermatitis"],
    importantCauseIds: ["anaphylaxie", "sepsis", "syphilis", "systemischer-lupus-erythematodes", "roeteln"],
    rareButImportantCauseIds: ["dermatomyositis", "systemische-vaskulitis"],
    sources: [evidence.systemicAnaphylaxis, evidence.sepsis, statPearls("NBK533000", "Cutaneous Adverse Drug Reaction", "2023-04-10", "2026-12-28"), references.exanthem]
  }),
  finding({
    id: "beinroetung", title: "Rotes, geschwollenes Bein", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Infektion versus Thrombose"],
    synonyms: ["Unterschenkelrötung", "Beinrötung", "Rötung am Bein"],
    tags: ["Überwärmung", "Beinschwellung"],
    shortDescription: "Einseitige rasche Ausbreitung mit Fieber spricht eher für eine Infektion als ein chronisches Stauungsekzem.",
    redFlags: ["Unverhältnismäßig starker Schmerz oder rasche Ausbreitung: sofort tiefe Infektion abklären, nicht auf Nekrosen warten.", "Blasen oder Nekrosen", "Plötzliche Luftnot oder Brustschmerz: mögliche Lungenembolie"],
    suggestedBasicWorkup: ["Seitenvergleich, Eintrittspforten, Perfusion und Vitalwerte", "Thromboserisiko einschätzen"],
    commonCauseIds: ["erysipel", "stauungsdermatitis", "kontaktdermatitis", "venoeses-oedem"],
    importantCauseIds: ["tiefe-venenthrombose", "thrombophlebitis", "diabetischer-fussinfekt"],
    rareButImportantCauseIds: ["nekrotisierende-fasziitis", "septische-embolie", "praetibiales-myxoedem"],
    sources: [
      evidence.invasiveSoftTissue,
      evidence.veins,
      evidence.pe,
      statPearls("NBK549770", "Cellulitis", "2025-12-13", "2026-12-28"),
      references.erysipel,
      references.stauungsdermatitis,
      references.nekrotisierendeFasziitis
    ]
  }),
  finding({
    id: "chronische-diarrhoe", title: "Chronische Diarrhö", kind: "symptom",
    guide: chronicDiarrhea,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["Dauer und Alarmsymptome nach AAFP 2020; NICE NG20 1.1.3: Zöliakietests unter glutenhaltiger Kost."],
    synonyms: ["Chronischer Durchfall", "Chronische Diarrhoe", "Durchfall"],
    tags: ["Wässriger Stuhl", "Fettstuhl", "Steatorrhö", "Blut im Stuhl"],
    shortDescription: "Bei länger als vier Wochen bestehenden Beschwerden wässrige, entzündliche und fettreiche Stühle unterscheiden.",
    redFlags: [
      "Stärkere Blutung, schwere Austrocknung oder Kreislaufstörung: sofort Notfallversorgung.",
      "Blut im Stuhl, nächtliche Symptome, Gewichtsverlust oder Anämie zeitnah organisch abklären."
    ],
    suggestedBasicWorkup: ["Medikamente, Ernährung, Operationen und Reisen erfassen", "Entzündungszeichen, Zöliakie und Malabsorption gezielt einordnen"],
    commonCauseIds: ["reizdarm", "arzneimittelnebenwirkung", "laktoseintoleranz"],
    importantCauseIds: ["zoeliakie", "morbus-crohn", "mikroskopische-kolitis", "exokrine-pankreasinsuffizienz", "kolorektales-karzinom", "sibo"],
    rareButImportantCauseIds: ["amyloidose", "karzinoidsyndrom", "gastrinom"],
    sources: [evidence.cancer, evidence.celiac, statPearls("NBK544337", "Chronic Diarrhea", "2023-08-07", "2026-12-31"), references.chronischeDiarrhoe]
  }),
  finding({
    id: "stuhl-elastase", title: "Niedrige Stuhlelastase", kind: "labor",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Verdünnungseffekt"],
    synonyms: ["Pankreaselastase", "Elastase im Stuhl", "Fäkale Elastase", "Stuhl-Elastase"],
    shortDescription: "Ein niedriger Messwert kann eine exokrine Insuffizienz anzeigen. Wässriger Stuhl kann den Wert durch Verdünnung erniedrigen.",
    redFlags: ["Gewichtsverlust oder Mangelzeichen", "Neu aufgetretener Ikterus"],
    suggestedBasicWorkup: [
      "Bei wässrigem Stuhl einen niedrigen Wert an einer geformten oder halbfesten Probe kontrollieren.",
      "Verlauf, Pankreasanamnese und Ernährungszustand einbeziehen"
    ],
    commonCauseIds: ["exokrine-pankreasinsuffizienz", "chronische-pankreatitis"],
    importantCauseIds: ["pankreaskarzinom", "zoeliakie"],
    rareButImportantCauseIds: [],
    sources: [evidence.pancreaticElastase, statPearls("NBK555926", "Exocrine Pancreatic Insufficiency", "2025-09-14")]
  }),
  finding({
    id: "ldl-erhoeht", title: "LDL-Cholesterin erhöht", kind: "labor",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Primäre und sekundäre Hypercholesterinämie"],
    synonyms: ["LDL hoch", "LDL erhöht", "Hohes LDL-Cholesterin"],
    tags: ["Dyslipidämie", "Fettstoffwechselstörung", "Hypercholesterinämie", "Blutfette", "Cholesterin"],
    shortDescription: "Primäre und sekundäre Ursachen abgrenzen. Ein Einzelwert legt das individuelle Herz-Kreislauf-Risiko nicht fest.",
    redFlags: ["Sehr hohe Werte mit früher Gefäßerkrankung in der Familie", "Sehnenxanthome"],
    suggestedBasicWorkup: ["Verlauf, Gesamtprofil, Vorerkrankungen und Familienanamnese erfassen", "Schilddrüse, Niere und Medikamente berücksichtigen"],
    commonCauseIds: ["adipositas-metabolisches-syndrom", "hypothyreose"],
    importantCauseIds: ["nephrotisches-syndrom", "familiaere-hypercholesterinaemie"],
    rareButImportantCauseIds: ["pbc"],
    sources: [evidence.familialLipids, statPearls("NBK459188", "Hypercholesterolemia", "2023-04-23"), references.ldlErhoeht]
  }),
  finding({
    id: "kopfschmerzen", title: "Kopfschmerzen", kind: "symptom",
    lastSourceReview: "2026-12-27",
    synonyms: ["Kopfschmerz", "Cephalgie", "Vernichtungskopfschmerz", "Donnerschlagkopfschmerz"],
    shortDescription: "Primäre Kopfschmerzen von neuen oder veränderten sekundären Formen abgrenzen.",
    redFlags: [
      "Plötzlicher starker Kopfschmerz mit Maximum binnen Minuten: sofortige Notfallabklärung",
      "Neurologischer Ausfall",
      "Fieber mit Nackensteife",
      "Neue Sehstörung oder schmerzhaftes rotes Auge",
      "Neue starke Kopfschmerzen in Schwangerschaft oder Wochenbett",
      "Ähnliche Beschwerden bei mehreren Personen mit möglicher CO-Exposition"
    ],
    suggestedBasicWorkup: ["Zeit bis Schmerzmaximum und Begleitsymptome erfassen", "Neurologischen Status und Blutdruck prüfen"],
    commonCauseIds: ["spannungskopfschmerz", "migraene", "arzneimittelnebenwirkung"],
    importantCauseIds: ["subarachnoidalblutung", "meningitis", "enzephalitis", "hypertensiver-notfall", "praeeklampsie"],
    rareButImportantCauseIds: ["riesenzellarteriitis", "zerebrale-venenthrombose", "akuter-winkelblock", "halsarteriendissektion", "kohlenmonoxidvergiftung", "kleinhirnblutung"],
    sources: [evidence.thunderclap, evidence.migraine, evidence.meningitis, evidence.encephalitis, evidence.cerebralVeins, evidence.angleClosure, evidence.preeclampsia, evidence.co, references.kopfschmerzen]
  }),
  finding({
    id: "muskelschwaeche", title: "Muskelschwäche / Kraftverlust", kind: "symptom",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Kraftmuster und akute Paresen"],
    synonyms: ["Kraftlosigkeit", "Muskelschwäche", "Kraftverlust", "Parese", "Proximale Schwäche", "Beinschwäche", "Schwäche in den Beinen", "Armschwäche"],
    shortDescription: "Objektiven Kraftverlust von Erschöpfung und schmerzbedingter Bewegungseinschränkung unterscheiden.",
    redFlags: [
      "Plötzlicher Kraftverlust auch nur einer Hand: sofortige Schlaganfallabklärung.",
      "Rasch zunehmende beidseitige Schwäche: sofort neurologisch beurteilen, Atmung und Schlucken prüfen."
    ],
    suggestedBasicWorkup: ["Muster, Kraft und Reflexe prüfen", "Medikamente, Glukose, Elektrolyte und CK nach Kontext"],
    commonCauseIds: ["arzneimittelnebenwirkung", "elektrolytstoerungen"],
    importantCauseIds: ["schlaganfall-tia", "guillain-barre", "hypokaliaemie", "hyperkaliaemie", "nebenniereninsuffizienz"],
    rareButImportantCauseIds: ["dermatomyositis", "periodische-paralyse", "hypokaliaemische-periodische-paralyse", "myasthenia-gravis", "kaudasyndrom"],
    sources: [evidence.neuro, evidence.gbs, statPearls("NBK562290", "Myopathy", "2023-08-14"), references.muskelschwaeche]
  }),
  finding({
    id: "rueckenschmerzen", title: "Rückenschmerzen", kind: "symptom",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Kaudasyndrom und Rückenmarkkompression"],
    synonyms: ["Kreuzschmerz", "Lumbalgie", "Rückenschmerz"],
    shortDescription: "Oft sind Rückenschmerzen unspezifisch. Degenerative Bildbefunde allein erklären die Beschwerden nicht. Neurologische und systemische Warnzeichen vorrangig prüfen.",
    redFlags: [
      "Neu gestörte Blasen-, Darm- oder Sexualfunktion oder Taubheit im Schritt: sofort auf Kaudasyndrom abklären.",
      "Neue Parese, insbesondere bei Tumoranamnese: mögliche Rückenmarkkompression.",
      "Fieber oder heftiger Schmerz mit Kreislaufstörung"
    ],
    suggestedBasicWorkup: ["Unfall, Osteoporose, Infektions- und Tumoranamnese", "Neurologischer Befund und Lokalisation"],
    commonCauseIds: ["unspezifischer-kreuzschmerz", "sturz-prellung-fraktur", "arthrose"],
    importantCauseIds: ["kaudasyndrom", "l5-radikulopathie", "osteoporose-fraktur", "knochenmetastasen", "osteomyelitis"],
    rareButImportantCauseIds: ["multiples-myelom", "aortendissektion", "rupturiertes-aortenaneurysma"],
    sources: [
      evidence.neuro,
      evidence.cord,
      evidence.lowBack,
      statPearls("NBK538173", "Low Back Pain: Evaluation and Management", "2025-12-13"),
      references.rueckenschmerzen
    ]
  }),
  finding({
    id: "lymphadenopathie", title: "Lymphknotenschwellung", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Lokalisation und Allgemeinsymptome"],
    synonyms: ["Lymphadenopathie", "Vergrößerte Lymphknoten", "Lymphknotenvergrößerung"],
    shortDescription: "Lokale Infekte, systemische Erkrankungen und Neoplasien können Lymphknoten vergrößern.",
    redFlags: ["Supraklavikuläre, harte oder fixierte Knoten", "Progredienz mit Gewichtsverlust oder Nachtschweiß"],
    suggestedBasicWorkup: ["Verteilung, Verlauf, Infektzeichen, Expositionen und Blutbild berücksichtigen"],
    commonCauseIds: ["tonsillopharyngitis", "ebv"],
    importantCauseIds: ["lymphom", "leukaemie", "hiv", "tuberkulose"],
    rareButImportantCauseIds: ["katzenkratzkrankheit", "toxoplasmose", "sarkoidose-granulomatoese-erkrankung", "castleman-erkrankung"],
    sources: [evidence.cancer, statPearls("NBK513250", "Lymphadenopathy", "2026-09-09", "2026-12-28")]
  }),
  finding({
    id: "erythema-nodosum", title: "Erythema nodosum", kind: "befund",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Infektassoziierte Hautreaktion"],
    tags: ["Löfgren-Syndrom"],
    synonyms: ["Knotenrose", "Schmerzhafte Knoten am Schienbein"],
    shortDescription: "Schmerzhafte subkutane Knoten an den Unterschenkeln können eine entzündliche Reaktion auf unterschiedliche Auslöser sein.",
    redFlags: ["Atemnot", "Hohes Fieber mit reduziertem Allgemeinzustand"],
    suggestedBasicWorkup: ["Nach kürzlichem Racheninfekt, Medikamenten, Gelenkbeschwerden, Husten und Darmbeschwerden fragen."],
    commonCauseIds: ["tonsillopharyngitis", "arzneimittelnebenwirkung"],
    importantCauseIds: ["sarkoidose-granulomatoese-erkrankung", "morbus-crohn"],
    rareButImportantCauseIds: ["tuberkulose"],
    sources: [evidence.nodosum, statPearls("NBK470369", "Erythema Nodosum", "2022-11-28")]
  }),
  finding({
    id: "schulterschmerz", title: "Schulter- und Schultergürtelschmerz", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Rotatorenmanschette und Gefäßwarnzeichen"],
    synonyms: ["Schulterschmerzen", "Schultersteife", "Schultergürtelschmerzen"],
    shortDescription: "Beidseitige Morgensteife und lokaler Bewegungsschmerz haben unterschiedliche Ursachen.",
    redFlags: ["Heißes geschwollenes Gelenk, auch ohne Fieber", "Sehstörung oder Kauschmerz bei Polymyalgie", "Thoraxdruck mit Ausstrahlung"],
    suggestedBasicWorkup: ["Aktive und passive Beweglichkeit, Seitenvergleich, Kraft und Allgemeinsymptome prüfen"],
    commonCauseIds: ["subakromiales-syndrom", "arthrose"],
    importantCauseIds: ["vaskulitis-polymyalgia-rheumatica", "akutes-koronarsyndrom", "septische-arthritis"],
    rareButImportantCauseIds: ["riesenzellarteriitis", "knochenmetastasen"],
    sources: [
      evidence.chest,
      evidence.joint,
      evidence.arteritis,
      statPearls("NBK547664", "Rotator Cuff Injury", "2023-06-26", "2026-12-28"),
      references.subakromialesSyndrom,
      references.vaskulitisPolymyalgiaRheumatica
    ]
  }),
  finding({
    id: "thrombozytose", title: "Thrombozytose", kind: "labor",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Reaktive und klonale Ursachen, Pseudohyperkaliämie"],
    synonyms: ["Erhöhte Blutplättchen", "Thrombozyten erhöht"],
    shortDescription: "Reaktive Ursachen von klonaler Blutbildung unterscheiden. Viele Thrombozyten können das Kalium im Serum falsch hoch erscheinen lassen. Eine echte Hyperkaliämie bleibt möglich.",
    redFlags: ["Thrombose oder Blutung", "Akute neurologische Ausfälle"],
    suggestedBasicWorkup: ["Vorwerte und Blutausstrich, Eisenstatus und Entzündungszeichen berücksichtigen", "Bei unerklärter Persistenz hämatologische Abklärung"],
    commonCauseIds: ["eisenmangelanaemie", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["polycythaemia-vera", "essenzielle-thrombozythaemie"],
    rareButImportantCauseIds: [],
    sources: [evidence.thrombocytosis, evidence.plateletPotassium, statPearls("NBK560810", "Secondary Thrombocytosis", "2026-10-25")]
  }),
  finding({
    id: "juckreiz", title: "Juckreiz / Pruritus", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Renaler und schwangerschaftsassoziierter Pruritus"],
    synonyms: ["Hautjucken", "Cholestatischer Juckreiz", "Generalisierter Pruritus"],
    shortDescription: "Juckreiz mit primären Hautveränderungen von Juckreiz ohne sichtbaren Ausgangsbefund trennen. Auch Medikamente und Systemerkrankungen kommen infrage.",
    redFlags: [
      "Schwellung von Zunge oder Atemwegen",
      "Ikterus oder ausgeprägte Allgemeinsymptome",
      "Neuer generalisierter Juckreiz in der Schwangerschaft, insbesondere an Handflächen und Fußsohlen: zeitnahe geburtshilfliche Abklärung."
    ],
    suggestedBasicWorkup: ["Haut einschließlich Zwischenräume inspizieren", "Neue Medikamente und je nach Muster Leber-, Nieren- und Blutbildveränderungen prüfen"],
    commonCauseIds: ["kontaktdermatitis", "arzneimittelnebenwirkung"],
    importantCauseIds: ["pbc", "chronische-niereninsuffizienz", "choledocholithiasis"],
    rareButImportantCauseIds: ["polycythaemia-vera", "lymphom"],
    sources: [
      evidence.itch,
      evidence.obstetricItch,
      statPearls("NBK587340", "Uremic Pruritus Evaluation and Treatment", "2024-08-08", "2026-12-28"),
      statPearls("NBK560820", "Pruritus in Pregnancy", "2026-09-08", "2026-12-28"),
      references.juckreiz
    ]
  }),
  finding({
    id: "flankenschmerz", title: "Flankenschmerz", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Kolik und Harnstau"],
    synonyms: ["Nierenschmerz", "Nierenkolik", "Flankenschmerzen"],
    shortDescription: "Kolikartige Schmerzen können auf ein Abflusshindernis hinweisen. Fieber oder ein plötzlicher ungewöhnlicher Beginn verändern die Dringlichkeit.",
    redFlags: ["Infektzeichen bei Harnstau oder Anurie: urologischer Notfall.", "Schockzeichen", "Plötzlich einsetzender, anhaltender starker Schmerz"],
    suggestedBasicWorkup: ["Urinstatus, Nierenfunktion und Sonografie im Kontext", "Auch vaskuläre Ursachen berücksichtigen"],
    commonCauseIds: ["urolithiasis", "pyelonephritis-harnwegsinfekt"],
    importantCauseIds: ["adpkd", "nierentrauma", "postrenale-obstruktion"],
    rareButImportantCauseIds: ["niereninfarkt", "nierenvenenthrombose"],
    sources: [evidence.stones, statPearls("NBK431091", "Acute Renal Colic", "2024-12-23", "2026-12-28"), references.flankenschmerz, references.urolithiasis]
  }),
  finding({
    id: "verstopfung", title: "Obstipation / Verstopfung", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Obstruktionszeichen"],
    synonyms: ["Harter Stuhl", "Obstipation", "Stuhlverhalt"],
    shortDescription: "Stuhlhäufigkeit, Konsistenz und Entleerungsbeschwerden getrennt erfassen.",
    redFlags: ["Geblähter Bauch mit Erbrechen und fehlendem Windabgang", "Blut im Stuhl", "Ungeklärter Gewichtsverlust"],
    suggestedBasicWorkup: ["Beginn, Ernährung, Medikamente und Warnzeichen", "Bei Verdacht mechanische oder metabolische Ursachen abklären"],
    commonCauseIds: ["arzneimittelnebenwirkung", "reizdarm"],
    importantCauseIds: ["ileus", "kolorektales-karzinom", "hypothyreose"],
    rareButImportantCauseIds: ["hyperkalzaemie", "diabetische-neuropathie"],
    sources: [evidence.cancer, statPearls("NBK513291", "Constipation", "2023-11-12", "2026-12-28"), references.verstopfung]
  }),
  finding({
    id: "diarrhoe-akut", title: "Akute Diarrhö", kind: "symptom",
    guide: acuteDiarrhea,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["DGVS 021-024, Empfehlung 1.2: Erregerdiagnostik bei Blut oder schwerem Verlauf. Exposition ist kein Kausalnachweis."],
    synonyms: ["Akuter Durchfall", "Akute Diarrhoe", "Durchfall", "Brechdurchfall"],
    tags: ["Wässriger Stuhl", "Durchfallerkrankung", "Blut im Stuhl"],
    shortDescription: "Zeitverlauf und Expositionen grenzen Infektionen von medikamentösen und anderen Ursachen ab. Von chronischer Diarrhö unterscheiden.",
    redFlags: [
      "Bei Kreislaufstörung, schwerer Austrocknung oder starken akuten Bauchschmerzen sofort notfallmäßig beurteilen.",
      "Blut im Stuhl dringend abklären. Gewichtsverlust oder anhaltende Beschwerden nicht allein der Ernährung zuschreiben."
    ],
    suggestedBasicWorkup: [
      "Flüssigkeitsbilanz, Fieber, Reisen, Antibiotika und Immunsuppression",
      "Nach Antibiotika oder im Zusammenhang mit einem Klinikaufenthalt auch an Clostridioides difficile denken."
    ],
    commonCauseIds: ["gastroenteritis-intraabdominelle-infektion", "arzneimittelnebenwirkung"],
    importantCauseIds: ["morbus-crohn", "mesenterialischaemie"],
    rareButImportantCauseIds: ["pilzgift"],
    sources: [evidence.mesentericIschemia, evidence.infection, statPearls("NBK551643", "Bacterial Gastroenteritis", "2026-11-08", "2026-12-31"), references.diarrhoeAkut]
  }),
  finding({
    id: "zittern", title: "Zittern / Tremor", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Essenzieller Tremor als Beispiel"],
    synonyms: ["Händezittern", "Ruhetremor", "Aktionstremor"],
    shortDescription: "Ruhe-, Halte- und Bewegungstremor unterscheiden. Akutes Zittern kann auch metabolisch oder substanzbedingt sein.",
    redFlags: ["Plötzlicher Beginn mit Ausfällen", "Verwirrtheit oder vegetative Entgleisung"],
    suggestedBasicWorkup: ["Auslösesituation, Medikamente und Substanzen erfragen", "Neurologischer Befund, Glukose und Schilddrüse nach Kontext"],
    commonCauseIds: ["essenzieller-tremor", "arzneimittelnebenwirkung"],
    importantCauseIds: ["parkinson", "hyperthyreose", "hypoglykaemie", "alkoholentzug"],
    rareButImportantCauseIds: ["morbus-wilson"],
    sources: [evidence.neuro, statPearls("NBK499986", "Essential Tremor", "2026-11-02", "2026-12-28"), references.essenziellerTremor]
  }),
  finding({
    id: "schwitzen", title: "Vermehrtes Schwitzen", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Sekundäre Hyperhidrose"],
    synonyms: ["Schweißausbrüche", "Hyperhidrose", "Kaltschweißigkeit"],
    shortDescription: "Lokalisiertes von generalisiertem Schwitzen unterscheiden. Begleitsymptome entscheiden über die Dringlichkeit.",
    redFlags: ["Brustdruck, Luftnot oder Synkope", "Verwirrtheit oder Fieber mit Instabilität"],
    suggestedBasicWorkup: ["Zeitmuster, Medikamente und Trigger", "Vitalwerte und bei akutem Beginn Glukose und Kreislauf beachten"],
    commonCauseIds: ["arzneimittelnebenwirkung", "angststoerung-panikattacken"],
    importantCauseIds: ["hypoglykaemie", "akutes-koronarsyndrom", "hyperthyreose", "sepsis"],
    rareButImportantCauseIds: ["phaeochromozytom-paragangliom"],
    sources: [evidence.chest, statPearls("NBK459227", "Hyperhidrosis", "2022-10-03", "2026-12-28"), references.schwitzen]
  }),
  finding({
    id: "sehstoerung", title: "Sehstörung / verschwommenes Sehen", kind: "symptom",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Retinale Ischämie, Netzhautablösung und akuter Winkelblock"],
    synonyms: ["Sehstörung", "Sehstörungen", "Unscharfes Sehen", "Sehverlust", "Verschwommensehen", "Amaurosis fugax"],
    tags: ["Retinale Ischämie", "Lichtblitze", "Rußregen", "Gesichtsfeldausfall", "Augenschmerz", "Schatten im Gesichtsfeld", "Rotes Auge"],
    shortDescription: "Plötzlicher Sehverlust ist ein Notfall, auch wenn er sich zurückbildet. Bei schmerzlosem einseitigem Ausfall an retinale Ischämie denken. Glukoseschwankungen nicht vorschnell als Erklärung annehmen.",
    redFlags: ["Plötzlicher Sehverlust oder neue neurologische Ausfälle", "Neue Lichtblitze, plötzlich viele Trübungen oder ein Vorhang im Gesichtsfeld", "Schmerzhaftes rotes Auge mit Sehminderung, auch bei Übelkeit"],
    suggestedBasicWorkup: ["Beginn und Ein- oder Beidseitigkeit, Sehschärfe und Pupillen prüfen", "Bei akuten Ausfällen sofortige Abklärung"],
    commonCauseIds: ["diabetes-hypoglykaemie-hyperglykaemie", "arzneimittelnebenwirkung"],
    importantCauseIds: ["retinaler-arterienverschluss", "netzhautabloesung", "akuter-winkelblock", "schlaganfall-tia", "hypertensiver-notfall", "riesenzellarteriitis", "praeeklampsie"],
    rareButImportantCauseIds: ["hypophysen-hypothalamus-laesion", "intrakranielle-drucksteigerung", "zerebrale-venenthrombose"],
    sources: [
      evidence.retina,
      evidence.detachment,
      evidence.angleClosure,
      evidence.cerebralVeins,
      evidence.arteritis,
      evidence.tia,
      statPearls("NBK470528", "Amaurosis Fugax", "2025-01-21"),
      statPearls("NBK470354", "Central Retinal Artery Occlusion", "2024-05-02"),
      references.sehstoerung,
      references.akuterSehverlust
    ]
  }),
  finding({
    id: "schlafstoerung", title: "Schlafstörungen", kind: "symptom",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Insomnie und Tagesschläfrigkeit"],
    synonyms: ["Ein- und Durchschlafstörung", "Schlaflosigkeit", "Nächtliches Erwachen"],
    shortDescription: "Schlafdauer, Schlafqualität und Auswirkungen am Tag unterscheiden. Nächtliches Erwachen kann Ursache oder Folge von Toilettengängen sein.",
    redFlags: ["Einschlafen am Steuer", "Atempausen mit ausgeprägter Schläfrigkeit", "Akute psychische Krise"],
    suggestedBasicWorkup: ["Schlaftagebuch über ein bis zwei Wochen, Tagesbeeinträchtigung und Schlafgelegenheit erfassen", "Nach Schnarchen, Atempausen, Beinunruhe, Stimmung, Substanzen und Medikamenten fragen"],
    commonCauseIds: ["schlafmangel-schlafstoerung", "arzneimittelnebenwirkung", "depression"],
    importantCauseIds: ["obstruktive-schlafapnoe", "restless-legs", "hyperthyreose"],
    rareButImportantCauseIds: ["parkinson"],
    sources: [evidence.sleepApnoea, evidence.insomnia, evidence.fatigue, statPearls("NBK526136", "Chronic Insomnia", "2025-03-28", "2026-12-28"), references.schlafstoerungen]
  }),
  finding({
    id: "heisser-fuss", title: "Überwärmter Fuß bei Neuropathie", kind: "befund",
    evidenceNotes: ["Charcot-Verdacht auch bei intakter Haut"],
    lastSourceReview: "2026-12-28",
    synonyms: ["Roter Fuß", "Geschwollener Fuß"],
    tags: ["Charcot-Fuß", "Diabetischer Fuß"],
    shortDescription: "Bei gestörter Sensibilität kann trotz geringer Schmerzen eine schwere Schädigung vorliegen. Eine Wunde ist für eine aktive Neuroosteoarthropathie nicht erforderlich.",
    redFlags: ["Schon bei Verdacht auf Charcot-Fuß dringende Abklärung", "Fieber, Nekrose oder rasch fortschreitende Rötung"],
    suggestedBasicWorkup: ["Seitenvergleich, Wunden, Sensibilität und Durchblutung beurteilen", "Bei Charcot-Verdacht unverzüglich entlasten und fachlich abklären"],
    commonCauseIds: ["sturz-prellung-fraktur", "gicht"],
    importantCauseIds: ["charcot-fuss", "diabetischer-fussinfekt", "osteomyelitis"],
    rareButImportantCauseIds: ["nekrotisierende-fasziitis"],
    sources: [statPearls("NBK470164", "Charcot Neuropathic Osteoarthropathy", "2026-01-31", "2026-12-28"), evidence.charcot, evidence.foot, references.niceDiabetischerFuss, references.charcotFuss, references.diabetischerFussinfekt]
  }),
  finding({
    id: "insulinmangel", title: "Insulinmangel bei unklarem Diabetestyp", kind: "befund",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["C-Peptid und akute Komplikationen"],
    tags: ["DKA", "Ketoazidose", "C-Peptid"],
    synonyms: ["C-Peptid niedrig", "Antikörpernegativer Diabetes", "Insulinsekretionsstörung", "Betazellversagen"],
    shortDescription: "Fehlende Inselautoantikörper beweisen keinen Typ-2-Diabetes. Restsekretion, Verlauf und mögliche Pankreaserkrankungen gemeinsam einordnen.",
    redFlags: ["Ketonämie", "Erbrechen mit tiefer Atmung", "Exsikkose oder rascher Gewichtsverlust"],
    suggestedBasicWorkup: [
      "Bei akuter Verschlechterung zuerst Ketone, Glukose und Säure-Basen-Status prüfen. Eine Ketoazidose ist eine mögliche Folge des Insulinmangels, keine Ursache.",
      "Zur Typklärung bei Erwachsenen: C-Peptid mit zeitgleicher Glukose innerhalb von fünf Stunden nach einer Mahlzeit. Bei terminaler Niereninsuffizienz wegen veränderter Ausscheidung nicht zur Typklärung heranziehen.",
      "C-Peptid nicht in den ersten zwei Wochen nach einem hyperglykämischen Notfall oder den ersten zwölf Stunden nach schwerer Hypoglykämie bestimmen."
    ],
    commonCauseIds: ["typ-1-diabetes-lada", "diabetes-hypoglykaemie-hyperglykaemie"],
    importantCauseIds: ["pankreopriver-diabetes", "pankreaskarzinom", "chronische-pankreatitis"],
    rareButImportantCauseIds: ["mitochondrialer-diabetes"],
    sources: [
      evidence.peptide,
      evidence.crises,
      statPearls("NBK507713", "Type 1 Diabetes", "2026-11-02", "2026-12-28"),
      references.niceDiabetesTyp1,
      evidence.diabetesTyp2
    ]
  }),
  finding({
    id: "troponin-erhoeht", title: "Erhöhtes Troponin", kind: "labor",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Myokardschaden versus Infarkt"],
    synonyms: ["Troponinanstieg", "hs-cTn", "Troponin T", "Troponin I"],
    shortDescription: "Troponin oberhalb der testspezifischen 99. Perzentile spricht für einen Myokardschaden. Ein Anstieg oder Abfall weist auf einen akuten Schaden hin. Für einen akuten Infarkt braucht es zusätzlich Hinweise auf Ischämie.",
    redFlags: ["Akuter Brustschmerz oder Luftnot", "Ischämiezeichen im EKG", "Instabiler Kreislauf"],
    suggestedBasicWorkup: ["Bei akutem Verdacht sofortige klinische und elektrokardiografische Beurteilung", "Ein früher unauffälliger Einzelwert schließt einen Infarkt nicht sicher aus. Symptombeginn, Verlauf und validierten testspezifischen Algorithmus beachten."],
    commonCauseIds: ["herzinsuffizienz", "chronische-niereninsuffizienz"],
    importantCauseIds: ["akutes-koronarsyndrom", "myokarditis", "lungenembolie", "sepsis"],
    rareButImportantCauseIds: ["aortendissektion", "spontane-koronararteriendissektion"],
    sources: [
      evidence.chest,
      evidence.troponin,
      statPearls("NBK507805", "Analytical and Clinical Aspects of Troponin Testing", "2026-01-10", "2026-12-28"),
      references.troponinErhoeht
    ]
  }),
  finding({
    id: "hypotonie", title: "Niedriger Blutdruck / Hypotonie", kind: "vitalparameter",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Schock und Hypoperfusion"],
    synonyms: ["Blutdruckabfall", "Orthostatische Beschwerden", "Kreislaufschwäche"],
    shortDescription: "Chronisch niedrige Werte von einem akuten Druckabfall mit Minderperfusion unterscheiden.",
    redFlags: ["Schockzeichen", "Blutung", "Synkope mit Brustschmerz oder Dyspnoe"],
    suggestedBasicWorkup: ["Vitalparameter und Organperfusion, Volumenstatus und Medikamente", "Orthostaseprüfung nur bei stabilem Kreislauf"],
    commonCauseIds: ["orthostatische-hypotonie", "arzneimittelnebenwirkung", "dehydratation-exsikkose", "medikamentoes-induzierte-hypotonie"],
    importantCauseIds: ["sepsis", "gastrointestinale-blutung", "akutes-koronarsyndrom", "ektopische-schwangerschaft"],
    rareButImportantCauseIds: ["nebenniereninsuffizienz", "anaphylaxie", "rupturiertes-aortenaneurysma", "tamponade"],
    sources: [
      evidence.steroid,
      evidence.sepsis,
      statPearls("NBK499961", "Hypotension", "2025-05-03", "2026-12-28"),
      references.orthostase,
      references.dehydratationExsikkose
    ]
  })
];
