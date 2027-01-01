import { evidence, statPearls } from "./evidence";
import { symptomCauses } from "../utils/causeSelection";
import { podcastFindings } from "./podcastSymptoms";
import type { SymptomEntry } from "../types/symptom";
import { prepareContent } from "./contentReview";
import { anemia, bloodPressure, dyspnea, edema, fatigue, kidneyFunction, palpitations, thirst, weightLoss } from "./practiceGuides";

const symptomEntrySeeds: Omit<SymptomEntry, "piavCategories">[] = [
  {
    id: "hoher-blutdruck",
    guide: bloodPressure,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NVL Kapitel 3 und 7.5: Bestätigung und Notfall trennen. Endocrine Society 2025, Empfehlungen 1 und 3: Testbedingungen und Störgrößen."],
    title: "Hoher Blutdruck / Hypertonie",
    kind: "vitalparameter",
    synonyms: [
      "Hypertonie",
      "arterielle Hypertonie",
      "Bluthochdruck",
      "hoher Blutdruck",
      "schwer einstellbarer Blutdruck",
      "therapieresistente Hypertonie"
    ],
    shortDescription:
      "Häufig essenziell, aber sekundäre Ursachen aktiv mitdenken bei jungem Beginn, schwerer oder therapieresistenter Hypertonie, Hypokaliämie, CKD, Schlafapnoe-Hinweisen oder paroxysmalen Symptomen.",
    redFlags: [
      "Akuter Blutdruckanstieg mit neurologischem Defizit, Sehstörung, Thoraxschmerz, Ruhedyspnoe oder akuter Nierenschädigung: sofortige Notfallabklärung",
      "Hypertonie in der Schwangerschaft oder im Wochenbett mit Kopfschmerz, Sehstörung oder Oberbauchschmerz: sofort abklären, auch ohne Proteinurie"
    ],
    commonCauseIds: [
      "essenzielle-hypertonie",
      "chronische-niereninsuffizienz",
      "obstruktive-schlafapnoe",
      "medikamentoes-induzierte-hypertonie",
      "adipositas-metabolisches-syndrom"
    ],
    importantCauseIds: [
      "primaerer-hyperaldosteronismus",
      "renovaskulaere-hypertonie",
      "phaeochromozytom-paragangliom",
      "cushing-syndrom",
      "schilddruesenfunktionsstoerungen",
      "hypertensiver-notfall",
      "praeeklampsie"
    ],
    rareButImportantCauseIds: [
      "akromegalie",
      "aortenisthmusstenose",
      "primaerer-hyperparathyreoidismus"
    ],
    specialties: [
      "allgemeinmedizin",
      "innere-medizin",
      "kardiologie",
      "nephrologie",
      "endokrinologie"
    ],
    suggestedBasicWorkup: [
      "korrekte Blutdruckmessung / Heim- oder 24h-Blutdruck prüfen",
      "Medikamenten- und Substanzanamnese: NSAR, Steroide, Sympathomimetika, orale Kontrazeptiva, Lakritz, Stimulanzien",
      "Kreatinin/eGFR, Kalium, Natrium, Urinstatus, Albumin-Kreatinin-Ratio",
      "HbA1c/Glukose, Lipide, TSH",
      "Aldosteron und Renin besonders bei Hypokaliämie oder resistenter Hypertonie prüfen. Normales Kalium schließt Hyperaldosteronismus nicht aus. Die Endocrine Society schlägt 2025 ein breiteres Screening aller Menschen mit Hypertonie abhängig von Ressourcen vor.",
      "bei typischer Klinik: Schlafapnoe-Screening, renovaskuläre Abklärung, Katecholamin-/Metanephrin-Diagnostik"
    ],
    tags: [
      "Blutdruck",
      "Hypertonie",
      "sekundäre Hypertonie",
      "Hypokaliämie",
      "CKD",
      "Schlafapnoe",
      "Hyperaldosteronismus",
      "Phäochromozytom"
    ],
    sources: [
      evidence.bpMeasure,
      evidence.bp, evidence.aldosterone, evidence.preeclampsia,
      statPearls("NBK544305", "Secondary Hypertension", "2026-09-14", "2026-12-31"),
      {
        title: "AHA/ACC 2025 High Blood Pressure Guideline",
        url: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "proteinurie",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Persistenz, ACR und Begleitbefunde"],
    title: "Proteinurie / Albuminurie",
    kind: "labor",
    synonyms: [
      "Proteinurie",
      "Albuminurie",
      "Mikroalbuminurie",
      "Makroalbuminurie",
      "Eiweiß im Urin",
      "erhöhter ACR",
      "erhöhte Albumin-Kreatinin-Ratio"
    ],
    shortDescription:
      "Proteinurie ist ein zentraler Marker für Nierenschädigung, Progressionsrisiko und kardiovaskuläres Risiko. Persistenz, Ausmaß und Begleitbefunde bestimmen die Dringlichkeit.",
    redFlags: [
      "nephrotischer Bereich oder Ödeme",
      "Proteinurie plus Hämaturie",
      "rasch fallende eGFR",
      "Hypertonie plus Proteinurie",
      "systemische Symptome wie Purpura, Fieber, Arthralgien",
      "Schwangerschaft mit Proteinurie"
    ],
    commonCauseIds: [
      "diabetische-nephropathie",
      "hypertensive-nephropathie",
      "chronische-niereninsuffizienz",
      "orthostatische-proteinurie",
      "pyelonephritis-harnwegsinfekt"
    ],
    importantCauseIds: [
      "glomerulonephritis",
      "nephrotisches-syndrom",
      "lupusnephritis",
      "amyloidose",
      "monoklonale-gammopathie-renale-beteiligung",
      "praeeklampsie"
    ],
    rareButImportantCauseIds: [
      "anti-gbm-erkrankung",
      "anca-vaskulitis",
      "alport-syndrom"
    ],
    specialties: [
      "nephrologie",
      "diabetologie",
      "endokrinologie",
      "allgemeinmedizin",
      "innere-medizin",
      "rheumatologie"
    ],
    suggestedBasicWorkup: [
      "Albuminurie über den Albumin-Kreatinin-Quotienten (ACR) erfassen. Mäßig erhöhte Werte bei Erwachsenen außerhalb der Schwangerschaft im ersten Morgenurin kontrollieren.",
      "Bei Diabetes eine anhaltende Albuminurie durch wiederholte Messungen belegen. Bei Warnzeichen wie raschem Funktionsverlust die Abklärung nicht aufschieben.",
      "Bei Verdacht auf nicht albuminäre Proteinurie ergänzend Gesamtprotein bzw. gezielte Proteindiagnostik erwägen.",
      "eGFR/Kreatinin, Elektrolyte, Albumin, Lipide",
      "Blutdruck und Diabetesstatus prüfen",
      "Sediment/Hämaturie beachten",
      "bei aktiven Sedimentbefunden, nephrotischem Syndrom oder eGFR-Abfall nephrologisch abklären"
    ],
    tags: [
      "Albuminurie",
      "ACR",
      "CKD",
      "diabetische Nephropathie",
      "Glomerulonephritis",
      "nephrotisches Syndrom"
    ],
    sources: [
      evidence.ckd,
      evidence.diabeticKidney,
      statPearls("NBK564390", "Proteinuria", "2023-09-04"),
      evidence.preeclampsia,
      evidence.ckdNice
    ]
  },
  {
    id: "gewichtsabnahme",
    guide: weightLoss,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NICE CG32 und NG12: Nahrungsaufnahme und Warnzeichen trennen. DGEM 073-019 und AAFP 2021 speziell für ältere Erwachsene. Beabsichtigte Abnahme als Vergleich, keine Diätberatung."],
    title: "Gewichtsabnahme",
    kind: "symptom",
    synonyms: ["Gewichtsverlust", "ungewollter Gewichtsverlust", "ungewollte Gewichtsabnahme"],
    shortDescription:
      "Ungewollte Gewichtsabnahme ist nicht automatisch Kachexie. Neben Tumoren auch gastrointestinale, endokrine, infektiöse, psychische, medikamentöse und soziale Ursachen berücksichtigen.",
    redFlags: [
      "Rasch fortschreitender oder neuer ungewollter Gewichtsverlust im Alter, Dysphagie, Blut im Stuhl oder Hämoptysen: dringlich abklären. Bei starker Blutung oder Atemnot sofort Notfallversorgung.",
      "Fieber, Nachtschweiß, neue Anämie, anhaltende Lymphknotenschwellung oder Hyperkalzämie gezielt einordnen."
    ],
    commonCauseIds: [
      "depression",
      "nichtmaligne-gastrointestinale-erkrankung",
      "arzneimittelnebenwirkung",
      "alkohol",
      "hyperthyreose"
    ],
    importantCauseIds: [
      "mangelernaehrung",
      "oesophaguskarzinom",
      "malignom-unklarer-primaertumor",
      "kolorektales-karzinom",
      "bronchialkarzinom",
      "haematologische-neoplasien",
      "diabetes-mellitus-entgleisung",
      "chronische-infektion"
    ],
    rareButImportantCauseIds: [
      "nebenniereninsuffizienz",
      "phaeochromozytom-paragangliom",
      "zoeliakie",
      "hiv",
      "tuberkulose"
    ],
    specialties: [
      "allgemeinmedizin",
      "innere-medizin",
      "endokrinologie",
      "gastroenterologie",
      "onkologie",
      "psychiatrie",
      "infektiologie"
    ],
    suggestedBasicWorkup: [
      "Zeitverlauf und prozentualen Gewichtsverlust erfassen",
      "Ernährungs-, Medikamenten-, Alkohol-, Sozial- und Depressionsanamnese",
      "körperliche Untersuchung inkl. Lymphknoten, Abdomen, Schilddrüse",
      "Bei ungeklärtem Verlust je nach Befund z. B. Blutbild, CRP/BSG, Elektrolyte, Leber- und Nierenwerte, Calcium, Glukose/HbA1c oder TSH",
      "Urinstatus, Stuhlblut je nach Kontext",
      "weitere Diagnostik fokussiert nach Anamnese und Befund"
    ],
    tags: ["Gewichtsverlust", "B-Symptomatik", "Malignom", "Hyperthyreose", "Depression", "Malabsorption", "Infektion", "Kachexie", "Sarkopenie", "Appetitverlust"],
    sources: [
      evidence.geriatricNutrition,
      evidence.nutrition,
      evidence.cancer,
      statPearls("NBK430977", "Anorexia and Cachexia", "2025-01-19", "2026-12-31"),
      {
        title: "PMC: Approach to weight loss in adults",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11182459/",
        type: "review", accessedAt: "2026-12-27"
      },
      {
        title: "AAFP: Unintentional Weight Loss in Older Adults",
        url: "https://www.aafp.org/afp/2021/0700/p34",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "gewichtszunahme-oedeme",
    guide: edema,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NICE NG158 1.1 und AWMF 065-002: Thrombose und Embolie je nach Vortestwahrscheinlichkeit abklären; NICE-Pfad nicht für Schwangere. AAFP 2022: Verlauf und Medikamente."],
    title: "Gewichtszunahme / Ödeme / Wassereinlagerung",
    kind: "symptom",
    synonyms: [
      "Gewichtszunahme",
      "Ödeme",
      "Oedeme",
      "Wassereinlagerung",
      "Beinödeme",
      "Beinschwellung",
      "geschwollene Beine",
      "Anasarka",
      "Flüssigkeitsretention"
    ],
    shortDescription:
      "Ein neu einseitig geschwollenes Bein lässt unter anderem an eine tiefe Venenthrombose denken. Bei beidseitigen Ödemen auch Herz, Nieren, Leber, Venen und Medikamente prüfen. Rasche Gewichtszunahme kann auf Flüssigkeitseinlagerung hinweisen.",
    redFlags: [
      "Akute Luftnot, neue schwere Orthopnoe oder Thoraxschmerz: sofort Notfallversorgung. Neue einseitige Beinschwellung auch ohne Schmerz noch am selben Tag abklären.",
      "Rasche Gewichtszunahme bei Herzinsuffizienz, Anasarka, Aszites, Proteinurie oder Hypoalbuminämie gezielt beurteilen. In der Schwangerschaft bei Hypertonie oder Proteinurie dringend geburtshilflich abklären."
    ],
    commonCauseIds: [
      "herzinsuffizienz",
      "chronische-niereninsuffizienz",
      "venoeses-oedem",
      "medikamentoes-induzierte-oedeme",
      "adipositas-metabolisches-syndrom"
    ],
    importantCauseIds: [
      "nephrotisches-syndrom",
      "leberzirrhose-portalhypertension",
      "hypothyreose",
      "cushing-syndrom",
      "tiefe-venenthrombose",
      "haut-weichteilinfektion",
      "thrombophlebitis",
      "mangelernaehrung",
      "praeeklampsie"
    ],
    rareButImportantCauseIds: [
      "konstriktive-perikarditis",
      "pulmonale-hypertonie",
      "lymphoedem"
    ],
    specialties: [
      "innere-medizin",
      "kardiologie",
      "nephrologie",
      "endokrinologie",
      "gastroenterologie",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "Zeitverlauf: Tage/Wochen vs. Monate/Jahre",
      "Verteilung: einseitig, beidseitig, generalisiert",
      "Gewicht, Blutdruck, Herz-/Lungenbefund, Halsvenen, Aszites",
      "Kreatinin/eGFR, Elektrolyte, Albumin, Leberwerte, TSH",
      "Urinstatus/ACR, BNP/NT-proBNP je nach Kontext",
      "Bei neu aufgetretener einseitiger Schwellung Thromboseverdacht noch am selben Tag abklären. Bei akuter Luftnot sofortige Notfallbeurteilung."
    ],
    tags: [
      "Ödeme",
      "Gewichtszunahme",
      "Herzinsuffizienz",
      "CKD",
      "nephrotisches Syndrom",
      "Hypothyreose",
      "Cushing",
      "Amlodipin"
    ],
    sources: [
      evidence.pe,
      evidence.veins,
      statPearls("NBK554452", "Peripheral Edema", "2025-04-05", "2026-12-31"),
      evidence.preeclampsia,
      {
        title: "AAFP: Beinödeme nach Beginn und Verteilung einordnen (2022)",
        url: "https://www.aafp.org/afp/2022/1100/peripheral-edema",
        type: "review", accessedAt: "2026-12-31"
      },
      evidence.cushingNiddk
    ]
  },
  {
    id: "dyspnoe-luftnot",
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["Beginn, Belastung und Verschlechterung getrennt; Embolieverdacht nach AWMF 065-002, Abschnitt 3. NHS nur für chronische Beschwerden."],
    guide: dyspnea,
    title: "Dyspnoe / Luftnot / Atemnot",
    kind: "symptom",
    synonyms: [
      "Dyspnoe",
      "Luftnot",
      "Atemnot",
      "Kurzatmigkeit",
      "Belastungsdyspnoe",
      "Orthopnoe",
      "nächtliche Luftnot"
    ],
    shortDescription:
      "Beginn und Veränderung zuerst klären, dann Ruhe und Belastung unterscheiden. Auch bei bekannter Herz- oder Lungenerkrankung sind weitere Ursachen möglich.",
    redFlags: [
      "Bei akuter schwerer Atemnot, Stridor, Zyanose, Hypoxie, Erschöpfung oder instabilem Kreislauf sofortige Notfallversorgung.",
      "Thoraxschmerz, Synkope, Hämoptysen, einseitig fehlendes Atemgeräusch, Sepsiszeichen oder neue neurologische Ausfälle sofort abklären."
    ],
    commonCauseIds: [
      "herzinsuffizienz",
      "asthma",
      "copd",
      "atemwegsinfekt-pneumonie",
      "eisenmangelanaemie",
      "anaemie-chronische-entzuendung-ckd",
      "angststoerung-panikattacken"
    ],
    importantCauseIds: [
      "akutes-koronarsyndrom",
      "lungenembolie",
      "pneumothorax",
      "tachyarrhythmie-bradyarrhythmie",
      "aortenstenose-strukturelle-herzerkrankung",
      "metabolische-azidose",
      "anaemie",
      "post-covid"
    ],
    rareButImportantCauseIds: [
      "aortendissektion",
      "myasthenia-gravis",
      "guillain-barre",
      "interstitielle-lungenerkrankung",
      "pulmonale-hypertonie",
      "fremdkoerper-atemwege",
      "anaphylaxie",
      "tamponade"
    ],
    specialties: [
      "innere-medizin",
      "kardiologie",
      "pneumologie",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "Zuerst Atemweg, Atmung, Kreislauf, Bewusstsein, Atemarbeit und SpO₂ prüfen. Bei Instabilität sofortige Notfallversorgung.",
      "Auskultation und EKG, Labor und Bildgebung nach Befund.",
      "Bei Verdacht auf Lungenembolie die klinische Wahrscheinlichkeit einschätzen. Bei hoher Wahrscheinlichkeit nicht auf einen D-Dimer-Ausschluss setzen."
    ],
    tags: [
      "Dyspnoe",
      "Luftnot",
      "Herzinsuffizienz",
      "COPD",
      "Asthma",
      "Lungenembolie",
      "Pneumonie",
      "Anämie"
    ],
    sources: [
      evidence.asthma,
      evidence.valves,
      evidence.postCovid,
      evidence.pe,
      evidence.gbs,
      evidence.dyspneaPractice, evidence.chronicBreathlessness, evidence.adultAspiration, evidence.peOxygen, evidence.peSetting,
      statPearls("NBK499965", "Dyspnea", "2025-12-13", "2026-12-31"),
      {
        title: "PMC: The Differential Diagnosis of Dyspnea",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5247680/",
        type: "review", accessedAt: "2026-12-27"
      },
      {
        title: "AAFP: Chronic Dyspnea Diagnosis and Evaluation",
        url: "https://www.aafp.org/afp/2020/0501/p542",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "uebelkeit-erbrechen",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Gastroenteritis als Beispiel; Entgleisung"],
    title: "Übelkeit / Erbrechen",
    kind: "symptom",
    synonyms: [
      "Übelkeit",
      "Uebelkeit",
      "Nausea",
      "Erbrechen",
      "Vomitus",
      "Brechreiz",
      "chronische Übelkeit"
    ],
    shortDescription:
      "Häufig gastrointestinal oder medikamentös, aber auch metabolisch-endokrin, renal, kardial, neurologisch, vestibulär, infektiös und psychiatrisch möglich.",
    redFlags: [
      "Exsikkose oder Kreislaufinstabilität",
      "Bluterbrechen",
      "Peritonismus",
      "starke Kopfschmerzen oder neurologische Ausfälle",
      "Schwangerschaft mit Dehydratation, Blutung oder Bauchschmerz",
      "Thoraxschmerz oder ACS-Verdacht",
      "DKA-/HHS-Verdacht",
      "schwere Elektrolytstörung"
    ],
    commonCauseIds: [
      "gastroenteritis-intraabdominelle-infektion",
      "arzneimittelnebenwirkung",
      "gastritis",
      "vestibulaere-migraene",
      "schwangerschaft",
      "migraene"
    ],
    importantCauseIds: [
      "diabetes-mellitus-entgleisung",
      "diabetische-ketoazidose",
      "akutes-koronarsyndrom",
      "akutes-abdomen",
      "appendizitis",
      "niereninsuffizienz-uraemie",
      "hyperkalzaemie",
      "reflux-gastritis-ulcus",
      "ektopische-schwangerschaft",
      "akute-cholezystitis",
      "hhs",
      "pankreatitis"
    ],
    rareButImportantCauseIds: [
      "nebenniereninsuffizienz",
      "hyponatriaemie",
      "intrakranielle-drucksteigerung",
      "akuter-winkelblock",
      "akute-intermittierende-porphyrie",
      "zyklisches-erbrechen",
      "kohlenmonoxidvergiftung"
    ],
    specialties: [
      "allgemeinmedizin",
      "innere-medizin",
      "gastroenterologie",
      "endokrinologie",
      "nephrologie",
      "kardiologie",
      "neurologie"
    ],
    suggestedBasicWorkup: [
      "Akut vs. chronisch, Erbrechen vs. Regurgitation klären",
      "Medikamente, Alkohol, Cannabis, Schwangerschaft, Diabetes, CKD erfassen",
      "Vitalparameter, Hydratation, Abdomen, neurologischer Status",
      "Elektrolyte, Kreatinin/eGFR, Glukose/Ketone, Calcium, Leberwerte/Lipase je nach Kontext",
      "Unter SGLT2-Hemmern bei Verdacht auf Ketoazidose auch bei nahezu normaler Glukose sofort Ketone und Säure-Basen-Status prüfen.",
      "EKG bei Risikoprofil, Alter, Thoraxbeschwerden oder atypischem ACS-Verdacht"
    ],
    tags: [
      "Übelkeit",
      "Erbrechen",
      "DKA",
      "Urämie",
      "Hyperkalzämie",
      "Hyponatriämie",
      "ACS",
      "Medikamente"
    ],
    sources: [
      evidence.crises,
      evidence.appendicitis,
      evidence.sglt2,
      evidence.pregnancy,
      evidence.angleClosure,
      statPearls("NBK518995", "Viral Gastroenteritis", "2025-05-04"),
      {
        title: "RACGP: Nausea and vomiting in adults",
        url: "https://www.racgp.org.au/getattachment/4476e8a7-5254-4205-a118-a009f5b52bf2/attachment.aspx",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "palpitationen-tachykardie",
    guide: palpitations,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["NICE CG109, Warnzeichen nach Synkope; EKG zwischen Episoden nur begrenzt aussagekräftig (AAFP, Diagnostik)."],
    title: "Palpitationen / Tachykardie",
    kind: "symptom",
    synonyms: ["Palpitationen", "Herzrasen", "Tachykardie", "Herzstolpern", "Pulsrasen", "unregelmäßiger Puls"],
    shortDescription:
      "Palpitationen beschreiben wahrgenommenen Herzschlag, auch bei normaler Frequenz. Eine Tachykardie ist ein Messbefund. Rhythmus, Medikamente und systemische Auslöser prüfen.",
    redFlags: [
      "Bei Kreislaufinstabilität, akutem Thoraxschmerz oder schwerer Atemnot sofort Notfallversorgung.",
      "Synkope oder Präsynkope, Belastungsbeschwerden, Dyspnoe oder anhaltende Tachykardie dringend beurteilen. Auf strukturelle Herzerkrankung und familiären plötzlichen Herztod achten."
    ],
    commonCauseIds: [
      "vorhofflimmern",
      "extrasystolie",
      "angststoerung-panikattacken",
      "hyperthyreose",
      "stimulanzien-koffein-medikamente"
    ],
    importantCauseIds: [
      "supraventrikulaere-tachykardie",
      "ventrikulaere-tachykardie",
      "akutes-koronarsyndrom",
      "eisenmangelanaemie",
      "anaemie-chronische-entzuendung-ckd",
      "lungenembolie",
      "vorhofflattern",
      "tachyarrhythmie-bradyarrhythmie"
    ],
    rareButImportantCauseIds: [
      "phaeochromozytom-paragangliom",
      "long-qt-syndrom",
      "brugada-syndrom",
      "myokarditis"
    ],
    specialties: [
      "kardiologie",
      "endokrinologie",
      "allgemeinmedizin",
      "innere-medizin",
      "psychiatrie"
    ],
    suggestedBasicWorkup: [
      "12-Kanal-EKG, möglichst auch während der Beschwerden",
      "Pulscharakter, Beginn/Ende, Trigger, Synkope, Familienanamnese",
      "Medikamente/Substanzen: Koffein, Stimulanzien, Schilddrüsenhormon, Sympathomimetika",
      "TSH, Blutbild, Elektrolyte, Kreatinin",
      "Langzeit-EKG/Event-Recorder je nach Häufigkeit"
    ],
    tags: ["Palpitationen", "Herzrasen", "Vorhofflimmern", "Hyperthyreose", "Panikattacke", "Phäochromozytom", "Arrhythmie", "Herzrhythmusstörungen"],
    sources: [
      evidence.palpitationsEcg,
      evidence.syncope,
      statPearls("NBK585054", "Evaluation of Suspected Cardiac Arrhythmia", "2023-08-17", "2026-12-31"),
      {
        title: "PMC: Approach to palpitations in primary care",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11321539/",
        type: "review", accessedAt: "2026-12-27"
      },
      {
        title: "MSD Manual Professional: Palpitations",
        url: "https://www.msdmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/palpitations",
        type: "manual", accessedAt: "2026-12-27"
      },
      evidence.palpitationsAafp
    ]
  },
  {
    id: "polyurie-polydipsie",
    guide: thirst,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["JCEM 2025, Bestätigung einer Polyurie getrennt von Miktionsfrequenz. ADA/EASD 2024, Abschnitt 3: Krisenzeichen und euglykämische Ketoazidose."],
    title: "Polyurie / Polydipsie",
    kind: "symptom",
    synonyms: ["Polyurie", "Polydipsie", "viel Durst", "viel Wasserlassen"],
    shortDescription:
      "Klassisch bei Diabetes mellitus, aber auch AVP-Mangel/Diabetes insipidus, nephrogene Formen, primäre Polydipsie, Hyperkalzämie, Hypokaliämie, CKD und Medikamente beachten.",
    redFlags: [
      "Erbrechen mit tiefer oder schneller Atmung, Bewusstseinsstörung, schwere Exsikkose oder Verdacht auf Ketoazidose: sofort Notfallversorgung. Auch unter SGLT2-Hemmern möglich.",
      "Hyperglykämie mit Ketonen, Hypernatriämie, schwere Hyponatriämie oder rascher Beginn nach neurochirurgischem Eingriff oder Schädel-Hirn-Trauma: dringend abklären."
    ],
    commonCauseIds: [
      "diabetes-mellitus-entgleisung",
      "diuretika",
      "primaere-polydipsie",
      "chronische-niereninsuffizienz",
      "hyperkalzaemie"
    ],
    importantCauseIds: [
      "avp-defizienz-zentraler-diabetes-insipidus",
      "nephrogener-diabetes-insipidus",
      "lithium-induzierter-diabetes-insipidus",
      "hypokaliaemie",
      "diabetische-ketoazidose",
      "hhs"
    ],
    rareButImportantCauseIds: [
      "hypophysen-hypothalamus-laesion",
      "sarkoidose-hypophyse",
      "langerhanszell-histiozytose",
      "familiaerer-diabetes-insipidus"
    ],
    specialties: [
      "endokrinologie",
      "diabetologie",
      "nephrologie",
      "innere-medizin",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "24-Stunden-Urinmenge erfassen: Häufiges Wasserlassen allein ist keine Polyurie.",
      "Aktuelle Glukose, Urinstatus und bei Krisenverdacht Blutketone sowie Säure-Basen-Status; HbA1c zur längerfristigen Einordnung.",
      "Serum-Natrium, Kalium, Calcium, Kreatinin/eGFR",
      "Urin-Osmolalität und Serum-Osmolalität",
      "Medikamente: Diuretika, Lithium, SGLT2-Hemmer",
      "bei Verdacht auf AVP-Störung endokrinologische/nephrologische Spezialdiagnostik"
    ],
    tags: ["Polyurie", "Polydipsie", "Diabetes mellitus", "Diabetes insipidus", "AVP-D", "Lithium", "Hyperkalzämie", "Hypokaliämie", "Nykturie", "AVP-R", "primäre Polydipsie"],
    sources: [
      evidence.sglt2, statPearls("NBK560723", "Adult Diabetic Ketoacidosis", "2025-11-30", "2026-12-31"),
      evidence.crises,
      evidence.hypotonicPolyuria,
      statPearls("NBK562251", "Primary Polydipsia", "2023-07-24", "2026-12-31"),
      evidence.diabetesTyp2
    ]
  },
  {
    id: "hyponatriaemie",
    lastSourceReview: "2026-12-27",
    title: "Hyponatriämie",
    kind: "labor",
    synonyms: ["Hyponatriämie", "Hyponatriaemie", "niedriges Natrium", "Natrium niedrig", "Na niedrig"],
    shortDescription:
      "Häufige Elektrolytstörung. Entscheidend sind Schweregrad, Symptomatik, Akuität, Osmolalität und Volumenstatus.",
    redFlags: [
      "Krampfanfall oder schwere Bewusstseinsstörung: sofortige Notfallbeurteilung, andere Ursachen parallel prüfen",
      "schwere akute Hyponatriämie",
      "Erbrechen, Kopfschmerz, Somnolenz",
      "Sturz/Delir bei älteren Patienten",
      "Nebennierenkrise"
    ],
    commonCauseIds: [
      "thiazid-induzierte-hyponatriaemie",
      "siadh",
      "herzinsuffizienz",
      "leberzirrhose-portalhypertension",
      "primaere-polydipsie",
      "diuretika"
    ],
    importantCauseIds: [
      "nebenniereninsuffizienz",
      "steroid-nebenniereninsuffizienz",
      "diabetes-mellitus-entgleisung",
      "hypothyreose",
      "niereninsuffizienz-uraemie",
      "atemwegsinfekt-pneumonie",
      "malignom-siadh"
    ],
    rareButImportantCauseIds: [
      "zns-erkrankung-siadh",
      "cerebral-salt-wasting",
      "mdma-intoxikation",
      "hypophyseninsuffizienz"
    ],
    specialties: [
      "innere-medizin",
      "endokrinologie",
      "nephrologie",
      "kardiologie",
      "onkologie",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "Symptome und Akuität klären",
      "Glukose und Serumosmolalität prüfen. Bei Hyperglykämie das dafür korrigierte Natrium berücksichtigen.",
      "Bei hypotoner Hyponatriämie: Urinosmolalität, bei nicht maximal verdünntem Urin auch Urinnatrium. Blut und Urin zeitgleich gewinnen, Volumenstatus mitbeurteilen.",
      "Medikamente: Thiazide, SSRI, Antiepileptika, Desmopressin",
      "Vor der Diagnose eines SIADH insbesondere eine Nebenniereninsuffizienz ausschließen. Bei Krisenverdacht sofort handeln, nicht auf das Morgencortisol warten.",
      "Infekt-, pulmonale, ZNS- und Tumorhinweise prüfen"
    ],
    tags: ["Hyponatriämie", "SIADH", "Thiazid", "Nebenniereninsuffizienz", "Hypothyreose", "Herzinsuffizienz", "Polydipsie"],
    sources: [evidence.sodium, evidence.sodiumDiagnosis, evidence.adrenalCrisis,
      statPearls("NBK507777", "Syndrome of Inappropriate Antidiuretic Hormone Secretion", "2023-03-06", "2026-12-27"),
      {
        title: "Endocrine Reviews: Syndrome of Inappropriate Antidiuresis",
        url: "https://academic.oup.com/edrv/article/44/5/819/7090475",
        type: "review"
      },
      {
        title: "RACGP: The suspect - SIADH",
        url: "https://www.racgp.org.au/afp/2017/september/the-suspect-siadh",
        type: "review"
      }
    ]
  },
  {
    id: "hyperkalzaemie",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["PTH und Calcium"],
    title: "Hyperkalzämie",
    kind: "labor",
    synonyms: [
      "Hyperkalzämie",
      "Hyperkalzaemie",
      "Calcium hoch",
      "Kalzium hoch",
      "Ca hoch",
      "erhöhtes Calcium",
      "erhöhtes Kalzium"
    ],
    shortDescription:
      "Häufig primärer Hyperparathyreoidismus oder Malignität. Medikamentöse, granulomatöse, endokrine und immobilisationsbedingte Ursachen mitdenken.",
    redFlags: [
      "Bewusstseinsstörung",
      "Exsikkose",
      "akutes Nierenversagen",
      "Herzrhythmusstörung",
      "stark erhöhtes Calcium",
      "Hyperkalzämie plus Gewichtsverlust oder B-Symptomatik"
    ],
    commonCauseIds: ["primaerer-hyperparathyreoidismus", "malignomassoziierte-hyperkalzaemie", "thiazid-lithium-hyperkalzaemie"],
    importantCauseIds: [
      "multiples-myelom",
      "sarkoidose-granulomatoese-erkrankung",
      "immobilisation",
      "hyperthyreose",
      "nebenniereninsuffizienz"
    ],
    rareButImportantCauseIds: ["familiaere-hypokalziurische-hyperkalzaemie", "tertiaerer-hyperparathyreoidismus", "milch-alkali-syndrom", "vitamin-d-intoxikation"],
    specialties: [
      "endokrinologie",
      "nephrologie",
      "onkologie",
      "innere-medizin",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "Calciumerhöhung bestätigen und Albumin berücksichtigen. Bei unklarer Bindung oder gestörtem Säure-Basen-Haushalt ionisiertes Calcium bestimmen.",
      "PTH zur PTH-abhängigen vs. PTH-unabhängigen Einordnung",
      "Kreatinin/eGFR, Phosphat, Vitamin D",
      "Medikamente: Thiazide, Lithium, Calcium/Vitamin-D-Präparate",
      "bei supprimiertem PTH: Malignität, Myelom, granulomatöse Erkrankungen prüfen"
    ],
    tags: [
      "Hyperkalzämie",
      "Hyperparathyreoidismus",
      "Malignom",
      "Myelom",
      "Lithium",
      "Thiazid",
      "Vitamin D",
      "Sarkoidose"
    ],
    sources: [
      statPearls("NBK430714", "Hypercalcemia", "2024-05-07"),
      statPearls("NBK441895", "Primary Hyperparathyroidism", "2026-01-31", "2026-12-27"),
      evidence.paratFhh
    ]
  },
  {
    id: "muedigkeit-leistungsknick",
    guide: fatigue,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["DEGAM 053-002, Empfehlung 5.3.1: begrenzte Basisdiagnostik bei primär ungeklärter Müdigkeit. Warnzeichen und Belastungsintoleranz gezielt erfragen."],
    title: "Müdigkeit / Leistungsknick",
    kind: "symptom",
    synonyms: [
      "Müdigkeit",
      "Muedigkeit",
      "Fatigue",
      "Leistungsknick",
      "Erschöpfung",
      "Antriebslosigkeit"
    ],
    shortDescription:
      "Erschöpfung, Einschlafneigung und tatsächlichen Kraftverlust unterscheiden. Schlaf, Stimmung, Infekte und Medikamente mitbedenken. Was hat sich im Alltag verändert und wie lange dauert die Erholung nach Belastung?",
    redFlags: [
      "Akute schwere Dyspnoe, akuter Thoraxschmerz, neue neurologische Ausfälle oder akute Selbstgefährdung: sofort Notfallversorgung.",
      "Synkope, B-Symptomatik, neue Anämie, Hypotonie mit Hyperpigmentierung oder schwere Depression zeitnah gezielt abklären. Suizidalität direkt erfragen und sofort beurteilen."
    ],
    commonCauseIds: [
      "schlafmangel-schlafstoerung",
      "obstruktive-schlafapnoe",
      "depression",
      "eisenmangelanaemie",
      "hypothyreose",
      "arzneimittelnebenwirkung"
    ],
    importantCauseIds: [
      "herzinsuffizienz",
      "chronische-niereninsuffizienz",
      "diabetes-mellitus-entgleisung",
      "malignom-unklarer-primaertumor",
      "chronische-infektion",
      "post-covid",
      "me-cfs",
      "anaemie"
    ],
    rareButImportantCauseIds: [
      "nebenniereninsuffizienz",
      "hypophyseninsuffizienz",
      "myasthenia-gravis",
      "haemochromatose",
      "zoeliakie"
    ],
    specialties: [
      "allgemeinmedizin",
      "innere-medizin",
      "endokrinologie",
      "kardiologie",
      "nephrologie",
      "psychiatrie",
      "onkologie"
    ],
    suggestedBasicWorkup: [
      "Verlauf, Schlaf, Stimmung, Medikamente und Substanzen erfragen und körperlich untersuchen.",
      "Nach Atempausen im Schlaf und einer eventuell verzögerten Verschlechterung nach körperlicher oder geistiger Anstrengung fragen.",
      "Bei primär ungeklärter Müdigkeit: großes Blutbild, Glukose, BSG oder CRP, Transaminasen oder γ-GT und TSH.",
      "Weitere Werte wie Ferritin, Elektrolyte oder Kreatinin abhängig von Anamnese und Befund.",
      "Bei Warnzeichen gezielt weiter abklären. Depression, Angst und Suizidalität aktiv ansprechen."
    ],
    tags: [
      "Müdigkeit",
      "Fatigue",
      "Schwäche",
      "Hypothyreose",
      "Anämie",
      "Depression",
      "CKD",
      "Herzinsuffizienz",
      "Nebenniereninsuffizienz"
    ],
    sources: [
      evidence.cancer,
      evidence.fatigue,
      evidence.sleepApnoea, evidence.meCfs, evidence.postCovid,
      evidence.depression,
      statPearls("NBK499994", "Anemia", "2026-07-05", "2026-12-31"),
      {
        title: "PMC: Fatigue as the Chief Complaint",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8579431/",
        type: "review", accessedAt: "2026-12-27"
      },
      {
        title: "AAFP: Müdigkeit bei Erwachsenen und Belastungsintoleranz (2023)",
        url: "https://www.aafp.org/afp/2023/0700/fatigue-adults",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "brustschmerz",
    lastSourceReview: "2026-12-27",
    title: "Thoraxschmerz / Brustschmerz",
    kind: "symptom",
    synonyms: ["Thoraxschmerz", "Brustschmerz", "Brustdruck", "retrosternaler Schmerz", "pektanginöse Beschwerden", "Schmerzen im Brustkorb"],
    shortDescription:
      "Zunächst gefährliche Ursachen priorisieren: ACS, Lungenembolie, Aortendissektion, Pneumothorax, Perikarditis/Myokarditis, Ösophagusruptur.",
    redFlags: [
      "Druck/Enge mit Ausstrahlung, Dyspnoe, Kaltschweißigkeit",
      "Synkope",
      "Hypotonie oder Schock",
      "neurologisches Defizit",
      "reißender Schmerz mit Ausstrahlung in den Rücken",
      "akute Dyspnoe oder Hypoxie",
      "Fieber plus Thoraxschmerz"
    ],
    commonCauseIds: [
      "muskuloskelettaler-thoraxschmerz",
      "gastrooesophagealer-reflux",
      "angina-pectoris-khk",
      "angststoerung-panikattacken",
      "atemwegsinfekt-pneumonie"
    ],
    importantCauseIds: [
      "akutes-koronarsyndrom",
      "lungenembolie",
      "aortendissektion",
      "pneumothorax",
      "aortenstenose-strukturelle-herzerkrankung",
      "perikarditis-myokarditis"
    ],
    rareButImportantCauseIds: [
      "oesophagusruptur",
      "tamponade",
      "spontane-koronararteriendissektion"
    ],
    specialties: [
      "kardiologie",
      "pneumologie",
      "gastroenterologie",
      "innere-medizin",
      "allgemeinmedizin"
    ],
    suggestedBasicWorkup: [
      "Bei anhaltendem Brustschmerz mit ACS-Verdacht oder Kreislaufinstabilität sofortige Notfallversorgung. Nicht auf Laborwerte warten.",
      "Frühes 12-Kanal-EKG und hochsensitives Troponin im Verlauf nach lokalem Protokoll. Ein normales Ruhe-EKG schließt ein ACS nicht aus.",
      "D-Dimer/CTPA nur nach klinischer Wahrscheinlichkeit",
      "Röntgen/POCUS je nach Verdacht",
      "nicht vorschnell auf muskuloskelettal oder psychosomatisch festlegen"
    ],
    tags: ["Thoraxschmerz", "Brustschmerz", "ACS", "Lungenembolie", "Aortendissektion", "Pneumothorax", "Panik", "Angina pectoris", "Lungenschmerzen"],
    sources: [evidence.chest, evidence.acuteChest, evidence.pe, evidence.valves]
  },
  {
    id: "nierenschwaeche-egfr-abfall",
    guide: kidneyFunction,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["DEGAM 053-048, Abschnitt 6.2 und KDIGO 2024, 1.1.3: kein CKD-Nachweis durch Einzelwert. NICE NG148: Obstruktion und Komplikationen."],
    title: "eGFR-Abfall / erhöhte Kreatininwerte",
    kind: "labor",
    synonyms: ["eGFR niedrig", "Kreatinin erhöht", "Niereninsuffizienz", "Nierenschwäche"],
    shortDescription:
      "Bei rascher Kreatininänderung ist die berechnete eGFR unzuverlässig. Akute und chronische Verläufe anhand von Vorwerten, Kreatininverlauf und Urinausscheidung abgrenzen.",
    redFlags: [
      "Rascher Kreatininanstieg, Oligurie/Anurie, rasch fallende eGFR oder Abflusshindernis: dringlich abklären. Bei schwerer Hyperkaliämie, schwerer Azidose oder Überwässerung mit Lungenödem sofort Notfallversorgung.",
      "Proteinurie plus Hämaturie bei akuter Nierenschädigung: auch an Nephritis denken und dringlich nephrologisch abklären."
    ],
    commonCauseIds: [
      "chronische-niereninsuffizienz",
      "diabetische-nephropathie",
      "hypertensive-nephropathie",
      "praerenales-aki-exsikkose",
      "medikamentoes-nephrotoxisch",
      "dehydratation-exsikkose"
    ],
    importantCauseIds: [
      "akutes-nierenversagen",
      "postrenale-obstruktion",
      "glomerulonephritis",
      "kardiorenales-syndrom",
      "rhabdomyolyse"
    ],
    rareButImportantCauseIds: [
      "anca-vaskulitis",
      "anti-gbm-erkrankung",
      "thrombotische-mikroangiopathie",
      "myelomniere"
    ],
    specialties: [
      "nephrologie",
      "diabetologie",
      "kardiologie",
      "innere-medizin",
      "allgemeinmedizin",
      "rheumatologie"
    ],
    suggestedBasicWorkup: [
      "Kreatininverlauf und Urinausscheidung beurteilen",
      "Medikamente und zeitlichen Zusammenhang prüfen. Ein Kreatininanstieg unter Therapie beweist keine direkte Nephrotoxizität.",
      "Volumenstatus",
      "Urinstatus/Sediment, ACR/PCR",
      "Elektrolyte, Säure-Basen-Status bei schwerem Verlauf",
      "Bei unklarer akuter Nierenschädigung oder Verdacht auf Obstruktion Harnwege dringend sonografisch abklären."
    ],
    tags: ["eGFR", "Kreatinin", "AKI", "CKD", "Proteinurie", "Hämaturie", "Hyperkaliämie", "postrenal", "akutes Nierenversagen", "chronische Nierenkrankheit"],
    sources: [
      evidence.ckdPrimary,
      evidence.gfr, evidence.aki,
      evidence.ckdNice,
      statPearls("NBK535404", "Chronic Kidney Disease", "2024-07-31", "2026-12-31"),
      evidence.ckd
    ]
  },
  {
    id: "synkope-kollaps",
    lastSourceReview: "2027-01-01",
    evidenceNotes: ["Fremdanamnese, kardiale Warnzeichen und Rhythmusdiagnostik nach NICE CG109. In einer geriatrischen Spezialambulanz waren mehrere Ursachen gleichzeitig möglich."],
    title: "Synkope / Kollaps / Präsynkope",
    kind: "symptom",
    synonyms: [
      "Synkope",
      "Synkopen",
      "kurz bewusstlos",
      "kurz weg",
      "Kollaps",
      "Ohnmacht",
      "Bewusstlosigkeit",
      "Präsynkope",
      "Praesynkope",
      "Wegtreten",
      "Blackout",
      "plötzlicher Bewusstseinsverlust"
    ],
    shortDescription:
      "Bei einer Synkope führt eine vorübergehende Minderdurchblutung des Gehirns zu kurzem Bewusstseinsverlust mit spontaner Erholung. Bei Präsynkope bleibt das Bewusstsein erhalten. Anhaltende Bewusstseinsstörungen sind ein Notfall.",
    redFlags: [
      "Synkope unter Belastung oder im Liegen",
      "Thoraxschmerz, Dyspnoe oder Palpitationen vor Synkope",
      "auffälliges EKG, Herzgeräusch oder bekannte strukturelle Herzerkrankung",
      "Bewusstseinsverlust ohne Vorzeichen bei Menschen über 65 Jahren",
      "Familienanamnese plötzlicher Herztod",
      "persistierende Hypotonie oder Brady-/Tachyarrhythmie",
      "neurologisches Defizit oder stärkster Kopfschmerz",
      "Hinweise auf Blutung"
    ],
    commonCauseIds: [
      "vasovagale-synkope",
      "orthostatische-hypotonie",
      "medikamentoes-induzierte-hypotonie",
      "dehydratation-exsikkose"
    ],
    importantCauseIds: [
      "tachyarrhythmie-bradyarrhythmie",
      "akutes-koronarsyndrom",
      "aortenstenose-strukturelle-herzerkrankung",
      "lungenembolie",
      "gastrointestinale-blutung"
    ],
    rareButImportantCauseIds: [
      "aortendissektion",
      "subarachnoidalblutung",
      "ektopische-schwangerschaft",
      "rupturiertes-aortenaneurysma",
      "tamponade",
      "ventrikulaere-tachykardie",
      "long-qt-syndrom",
      "brugada-syndrom",
      "vorhofmyxom"
    ],
    mimicCauseIds: ["epileptischer-anfall", "hypoglykaemie", "angststoerung-panikattacken"],
    specialties: ["allgemeinmedizin", "innere-medizin", "kardiologie", "neurologie"],
    suggestedBasicWorkup: [
      "Ereignis möglichst mit Augenzeugen rekonstruieren: Position, Belastung, Vorzeichen, Dauer, Bewegungen, Erholung und Verletzungen",
      "Vitalfunktionen und vollständige Erholung prüfen. Bei stabilem Kreislauf und passender Anamnese Blutdruck im Liegen und Stehen messen.",
      "12-Kanal-EKG. Bei Verdacht auf eine Rhythmusstörung die Dauer der Rhythmusüberwachung an die Häufigkeit der Ereignisse anpassen.",
      "Medikamente, Volumenstatus, Blutungszeichen und Schwangerschaftsmöglichkeit prüfen",
      "Blutbild, Elektrolyte, Glukose, Kreatinin je nach Kontext",
      "Bei Instabilität oder Verdacht auf kardiale Synkope sofort notfallmedizinisch beurteilen."
    ],
    tags: ["Synkope", "Kollaps", "Ohnmacht", "Eileiterschwangerschaft", "Arrhythmie", "Orthostase", "Reflexsynkope", "Herz"],
    sources: [evidence.syncope, evidence.valves, evidence.pregnancy, evidence.aneurysm,
      statPearls("NBK442006", "Syncope", "2025-06-22", "2027-01-01"),
      evidence.syncopeCohort, evidence.brugada, evidence.longQT,
      evidence.syncopeAafp,
      evidence.syncopeManual,
      {
        title: "ESC Syncope Guidelines",
        url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Syncope-Guidelines-on-Diagnosis-and-Management-of",
        type: "leitlinie"
      }
    ]
  },
  {
    id: "akuter-bauchschmerz",
    lastSourceReview: "2026-12-27",
    title: "Akuter Bauchschmerz / akutes Abdomen",
    kind: "symptom",
    synonyms: ["Bauchschmerz", "Bauchschmerzen", "Abdominalschmerz", "Unterbauchschmerz", "Oberbauchschmerz", "Kolik"],
    shortDescription:
      "Akuter Bauchschmerz ist breit und zeitkritisch: häufig gastroenterologisch, biliär, urologisch oder gynäkologisch, aber vaskuläre und chirurgische Ursachen müssen früh erkannt werden.",
    redFlags: [
      "Peritonismus oder Abwehrspannung",
      "Kreislaufinstabilität",
      "starker progredienter Schmerz",
      "Schmerz plus Synkope",
      "Blut im Stuhl oder Hämatemesis",
      "positiver Schwangerschaftstest und Schmerzen: ektope Schwangerschaft, etwa Eileiterschwangerschaft, bedenken",
      "Immunsuppression oder hohes Alter mit diskreter Symptomatik",
      "Bauch- oder Rückenschmerz mit Kollaps: Blutung, insbesondere Aneurysmaruptur oder bei möglicher Schwangerschaft ektope Schwangerschaft, sofort abklären."
    ],
    commonCauseIds: [
      "gastroenteritis-intraabdominelle-infektion",
      "gastritis",
      "gallensteine-cholezystitis",
      "appendizitis",
      "pyelonephritis-harnwegsinfekt"
    ],
    importantCauseIds: [
      "pankreatitis",
      "divertikulitis",
      "ileus",
      "gastrointestinale-blutung",
      "ektopische-schwangerschaft",
      "akute-cholezystitis",
      "akute-cholangitis",
      "reflux-gastritis-ulcus"
    ],
    rareButImportantCauseIds: [
      "mesenterialischaemie",
      "aortendissektion",
      "rupturiertes-aortenaneurysma",
      "nebenniereninsuffizienz"
    ],
    specialties: ["allgemeinmedizin", "innere-medizin", "gastroenterologie", "urologie", "gynaekologie"],
    suggestedBasicWorkup: [
      "Vitalparameter und Peritonismus priorisieren",
      "Schmerzlokalisation, Zeitverlauf, Erbrechen, Stuhl/Urin, Medikamente und Voroperationen erfassen",
      "Schwangerschaftstest bei möglicher Schwangerschaft",
      "BB, CRP, Elektrolyte, Kreatinin, Leberwerte, Lipase, Urinstatus je nach Kontext",
      "Sonographie/CT abhängig von Lokalisation, Alter, Red Flags und Setting"
    ],
    tags: ["Bauchschmerz", "akutes Abdomen", "Appendizitis", "Cholezystitis", "Pankreatitis", "Mesenterialischämie", "Flankenschmerz"],
    sources: [evidence.diverticulitis, evidence.pregnancy, evidence.aneurysm,
      evidence.acuteAbdomen,
      {
        title: "NEJM: Acute Abdomen in the Modern Era",
        url: "https://www.nejm.org/doi/abs/10.1056/NEJMra2304821",
        type: "review"
      },
      statPearls("NBK459328", "Acute Abdomen", "2025-02-15", "2026-12-27")
    ]
  },
  {
    id: "fieber-unklarer-genese",
    lastSourceReview: "2026-12-28",
    evidenceNotes: ["Klassische FUO versus akutes Fieber"],
    title: "Fieber unklarer Genese (FUO)",
    kind: "syndrom",
    synonyms: ["Fieber unklarer Genese", "FUO", "prolongiertes Fieber", "unklares Fieber"],
    shortDescription:
      "Klassische FUO bei immunkompetenten Erwachsenen: wiederholt mindestens 38,3 °C über mehr als drei Wochen ohne Erklärung trotz strukturierter Basisdiagnostik. Akutes Fieber ohne Fokus ist davon zu unterscheiden.",
    redFlags: [
      "Sepsiszeichen oder Kreislaufinstabilität",
      "Immunsuppression",
      "neurologische Symptome oder Meningismus",
      "neue Herzgeräusche oder Emboliezeichen",
      "B-Symptomatik mit Lymphadenopathie",
      "Fieber nach Aufenthalt in einem Malariagebiet: Malaria sofort ausschließen, nicht den FUO-Zeitraum abwarten."
    ],
    commonCauseIds: ["chronische-infektion", "abszess", "medikamentenfieber"],
    importantCauseIds: [
      "endokarditis",
      "tuberkulose",
      "haematologische-neoplasien",
      "systemischer-lupus-erythematodes",
      "systemische-vaskulitis",
      "vaskulitis-polymyalgia-rheumatica",
      "riesenzellarteriitis",
      "hiv",
      "osteomyelitis",
      "lymphom"
    ],
    rareButImportantCauseIds: ["adult-onset-still-disease", "castleman-erkrankung", "familiaeres-mittelmeerfieber"],
    specialties: ["allgemeinmedizin", "innere-medizin", "infektiologie", "rheumatologie", "onkologie"],
    suggestedBasicWorkup: [
      "Fieber objektivieren und Verlauf dokumentieren",
      "Reise-, Tier-, Berufs-, Medikamenten-, Sexual- und Expositionsanamnese",
      "wiederholte körperliche Untersuchung inkl. Haut, Lymphknoten, Herz, Abdomen",
      "BB mit Differenzial, CRP/BSG, Leber-/Nierenwerte, Urinstatus, Blutkulturen je nach Setting",
      "Bildgebung und Spezialdiagnostik fokussiert nach Befunden"
    ],
    tags: ["FUO", "Fieber", "Infektion", "Malignom", "Rheumatologie", "Medikamentenfieber", "Nachtschweiß", "B-Symptomatik"],
    sources: [
      evidence.sepsis,
      evidence.malariaDiagnosis,
      evidence.fever,
      evidence.malaria,
      statPearls("NBK532265", "Fever of Unknown Origin", "2023-08-14", "2026-12-28"),
      {
        title: "NEJM: Fever of Unknown Origin",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMra2111003",
        type: "review"
      },
      {
        title: "AAFP: Fever of Unknown Origin in Adults",
        url: "https://www.aafp.org/afp/2022/0200/p137",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "anaemie",
    guide: anemia,
    lastSourceReview: "2026-12-31",
    evidenceNotes: ["DGVS 2025: Kreislauf und Blutungsdynamik vor Laborwert. Onkopedia 2025: Ferritin als Akutphaseprotein; CKD-Kontext nach KDIGO 2026."],
    title: "Anämie / niedriges Hämoglobin",
    kind: "labor",
    synonyms: ["Anämie", "Anaemie", "Blutarmut", "Hämoglobin niedrig", "Hb niedrig", "mikrozytär", "makrozytär", "normozytär"],
    shortDescription:
      "Anämie ist ein Befund mit breiter Ätiologie. MCV, Retikulozyten, Eisenstatus, Entzündung, Nierenfunktion, Blutungshinweise und B-Symptomatik strukturieren die Abklärung.",
    redFlags: [
      "Kreislaufinstabilität, relevante aktive Blutung, Thoraxschmerz, Synkope oder Ruhedyspnoe: sofort Notfallversorgung.",
      "Rascher Hb-Abfall, Meläna, Hämatochezie, Hämatemesis, Panzytopenie oder Blastenverdacht dringend abklären. B-Symptomatik und Lymphadenopathie beachten."
    ],
    commonCauseIds: [
      "eisenmangelanaemie",
      "gastrointestinale-blutung",
      "anaemie-chronische-entzuendung-ckd",
      "vitamin-b12-folatmangel",
      "menstruationsassoziierter-eisenmangel"
    ],
    importantCauseIds: [
      "haematologische-neoplasien",
      "haemolyse",
      "chronische-niereninsuffizienz",
      "kolorektales-karzinom",
      "zoeliakie"
    ],
    rareButImportantCauseIds: [
      "myelodysplastisches-syndrom",
      "aplastische-anaemie",
      "thrombotische-mikroangiopathie",
      "paroxysmale-naechtliche-haemoglobinurie"
    ],
    specialties: ["allgemeinmedizin", "innere-medizin", "gastroenterologie", "nephrologie", "onkologie"],
    suggestedBasicWorkup: [
      "BB mit MCV/RDW und Retikulozyten",
      "Ferritin, Transferrinsättigung und CRP; B12- und Folatmangel nach Klinik prüfen, nicht allein anhand des MCV.",
      "Kreatinin/eGFR, Leberwerte, Hämolyseparameter bei Verdacht",
      "Blutungsanamnese, Menstruation, GI-Symptome, Ernährung und Medikamente",
      "bei Eisenmangel ohne plausible Ursache GI-/gynäkologische Blutungsquelle prüfen"
    ],
    tags: ["Anämie", "Hb", "Eisenmangel", "B12", "Folat", "GI-Blutung", "CKD", "Myelodysplasie"],
    sources: [
      evidence.ironAssessment, evidence.bleedingRisk,
      evidence.renalAnemia,
      evidence.b12,
      statPearls("NBK499994", "Anemia", "2026-07-05", "2026-12-31"),
      evidence.anemiaClinical,
      {
        title: "NEJM: Iron-Deficiency Anemia",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMra1401038",
        type: "review"
      },
      evidence.anemiaAafp
    ]
  },
  {
    id: "hyperkaliaemie",
    lastSourceReview: "2026-12-27",
    evidenceNotes: ["Echte Hyperkaliämie und Messartefakte unterscheiden"],
    title: "Hyperkaliämie",
    kind: "labor",
    synonyms: ["Hyperkaliämie", "Hyperkaliaemie", "Kalium hoch", "K hoch", "erhöhtes Kalium", "zu viel Kalium"],
    shortDescription:
      "Ein erhöhter Messwert kann auf verminderte renale Ausscheidung, Medikamente, Zellzerfall oder Azidose zurückgehen. Eine Pseudohyperkaliämie ist ein Messartefakt, keine echte Kaliumerhöhung.",
    redFlags: [
      "EKG-Veränderungen",
      "Kalium stark erhöht oder rascher Anstieg",
      "Muskelschwäche, Lähmung oder Palpitationen",
      "AKI/CKD oder Oligurie",
      "Azidose, DKA oder Rhabdomyolyse",
      "RAAS-Blockade plus MRA/Trimethoprim/NSAID"
    ],
    commonCauseIds: [
      "chronische-niereninsuffizienz",
      "akutes-nierenversagen",
      "raas-mra-hyperkaliaemie",
      "metabolische-azidose"
    ],
    mimicCauseIds: ["pseudohyperkaliaemie"],
    importantCauseIds: [
      "rhabdomyolyse",
      "diabetes-mellitus-entgleisung",
      "nebenniereninsuffizienz",
      "tumorlyse-syndrom",
      "medikamentoes-nephrotoxisch"
    ],
    rareButImportantCauseIds: [
      "hypoaldosteronismus-typ-4-rta",
      "periodische-paralyse",
      "verbrennung-gewebszerfall"
    ],
    specialties: ["innere-medizin", "nephrologie", "kardiologie", "endokrinologie", "allgemeinmedizin"],
    suggestedBasicWorkup: [
      "Bei stark erhöhtem oder rasch steigendem Kalium, Symptomen oder EKG-Veränderungen sofortige Notfallbeurteilung. Ein normales EKG entwarnt nicht.",
      "EKG und erforderliche Kontrollmessung parallel veranlassen. Die Prüfung auf Pseudohyperkaliämie darf die Notfallversorgung nicht verzögern.",
      "Kreatinin/eGFR, Bikarbonat/BGA, Glukose/Ketone je nach Kontext",
      "Medikamente prüfen: ACE-Hemmer/ARB, MRA, NSAID, Trimethoprim, Kaliumpräparate",
      "Zellzerfall, Hämolyse, Rhabdomyolyse, Tumorlyse und Nebenniereninsuffizienz mitdenken"
    ],
    tags: ["Hyperkaliämie", "Kalium", "EKG", "CKD", "AKI", "RAAS", "Spironolacton", "Rhabdomyolyse", "spitze T-Wellen"],
    sources: [evidence.potassium, evidence.hypokalemia, evidence.plateletPotassium,
      {
        title: "NEJM: Managing Hyperkalemia Caused by RAAS Inhibitors",
        url: "https://www.nejm.org/doi/full/10.1056/NEJMra035279",
        type: "review"
      },
      {
        title: "Nature Reviews Nephrology (2026): Potassium and the kidney (PubMed)",
        url: "https://pubmed.ncbi.nlm.nih.gov/41611896/",
        type: "review"
      }
    ]
  },
  {
    id: "schwindel-vertigo",
    evidenceNotes: ["Verlauf und Trigger; HINTS nur geschult bei passendem AVS mit Nystagmus"],
    lastSourceReview: "2026-12-28",
    title: "Schwindel / Vertigo / Benommenheit",
    kind: "symptom",
    synonyms: [
      "Schwindel",
      "Vertigo",
      "Dizziness",
      "Benommenheit",
      "Drehschwindel",
      "Schwankschwindel",
      "Gangunsicherheit",
      "vestibuläres Syndrom"
    ],
    shortDescription:
      "Schwindel wird besser nach Zeitverlauf und Triggern als nach Wortwahl strukturiert. Häufig vestibulär oder orthostatisch, aber Schlaganfall, Arrhythmie, Anämie, Medikamente und Intoxikation müssen erfasst werden.",
    redFlags: [
      "neue fokale neurologische Defizite",
      "Dysarthrie, Doppelbilder, Dysphagie, Ataxie",
      "neuer starker Kopf- oder Nackenschmerz",
      "anhaltender akuter vestibulärer Schwindel mit Gangunfähigkeit oder neuer Hörminderung",
      "Synkope, Thoraxschmerz oder Palpitationen",
      "Antikoagulation oder relevantes Trauma"
    ],
    commonCauseIds: [
      "benigner-paroxysmaler-lagerungsschwindel",
      "vestibulaere-migraene",
      "orthostatische-hypotonie",
      "arzneimittelnebenwirkung",
      "angststoerung-panikattacken"
    ],
    importantCauseIds: [
      "schlaganfall-tia",
      "vestibularisneuritis",
      "tachyarrhythmie-bradyarrhythmie",
      "eisenmangelanaemie",
      "anaemie-chronische-entzuendung-ckd",
      "hypoglykaemie"
    ],
    rareButImportantCauseIds: [
      "kleinhirnblutung",
      "wernicke-enzephalopathie",
      "kohlenmonoxidvergiftung",
      "halsarteriendissektion"
    ],
    specialties: ["allgemeinmedizin", "innere-medizin", "neurologie", "kardiologie"],
    suggestedBasicWorkup: [
      "Dauer, Auslöser, neurologischen Status, Stand, Gang und Hörveränderungen erfassen.",
      "HINTS nur beim passenden akuten vestibulären Syndrom mit Nystagmus und entsprechender Schulung. Ohne Nystagmus besonders die Gangunsicherheit beurteilen.",
      "Bei zentralem oder unklarem Befund im akuten vestibulären Syndrom sofortige Schlaganfallabklärung.",
      "Orthostase, Puls, Blutdruck, EKG bei Präsynkope/Palpitationen",
      "Glukose, BB, Elektrolyte je nach Kontext",
      "Medikamente, Alkohol/Substanzen und Trauma erfassen"
    ],
    tags: ["Schwindel", "Vertigo", "Vertebralisdissektion", "BPPV", "HINTS", "Schlaganfall", "Orthostase", "Medikamente", "Akutes vestibuläres Syndrom", "AVS"],
    sources: [statPearls("NBK482356", "Vertigo in Clinical Practice: Evidence-Based Diagnosis and Treatment", "2025-09-12", "2026-12-28"), evidence.grace, evidence.vertigo, evidence.co,
      evidence.dizzyAafp,
      {
        title: "MSD Manual Professional: Dizziness and Vertigo",
        url: "https://www.msdmanuals.com/en-gb/professional/ear%2C-nose%2C-and-throat-disorders/approach-to-the-patient-with-ear-problems/dizziness-and-vertigo",
        type: "manual", accessedAt: "2026-12-27"
      },
      {
        title: "PMC: TiTrATE approach to acute dizziness and vertigo",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4522574/",
        type: "review", accessedAt: "2026-12-27"
      }
    ]
  },
  {
    id: "akutes-vestibulaeres-syndrom",
    title: "Akutes vestibuläres Syndrom (AVS)",
    kind: "syndrom",
    synonyms: ["AVS", "Akutes vestibuläres Syndrom", "Akuter Dauerschwindel"],
    shortDescription: "Akut einsetzender anhaltender Schwindel, oft mit Übelkeit und Gangunsicherheit. Das Syndrom beschreibt den Verlauf, nicht die Ursache. Einen Schlaganfall frühzeitig abgrenzen.",
    redFlags: ["Neue neurologische Ausfälle, Hörminderung oder schwere Stand- und Gangunsicherheit", "Zentraler oder unklarer Befund: sofortige Schlaganfallabklärung"],
    commonCauseIds: ["vestibularisneuritis"],
    importantCauseIds: ["schlaganfall-tia"],
    rareButImportantCauseIds: ["kleinhirnblutung"],
    specialties: ["neurologie", "hno", "innere-medizin"],
    suggestedBasicWorkup: [
      "Zeitverlauf und Auslöser klären. Kurze, lageabhängige Attacken sind ein anderes Muster.",
      "HINTS nur bei passendem AVS mit Nystagmus und entsprechender Schulung. Ohne Nystagmus besonders Stand und Gang beurteilen.",
      "Augenbewegungen, Gehör und neurologischen Status beurteilen. Bei akutem Verdacht nicht auf eine Mindestdauer der Beschwerden warten."
    ],
    tags: ["Schwindel", "HINTS", "Nystagmus", "Gangunsicherheit"],
    sources: [evidence.acuteStroke, statPearls("NBK482356", "Vertigo in Clinical Practice: Evidence-Based Diagnosis and Treatment", "2025-09-12", "2026-12-28"), evidence.grace, evidence.vertigo, statPearls("NBK541076", "Cerebellar Hemorrhage", "2026-03-22", "2026-12-28")],
    evidenceNotes: ["AVS als Syndrom, Gangprüfung und zentrale Warnzeichen"],
    lastSourceReview: "2026-12-28"
  },
  {
    id: "bewusstseinsstoerung",
    title: "Akute Bewusstseinsstörung",
    kind: "befund",
    shortDescription: "Neu aufgetretene Bewusstseinsstörungen erfordern sofortige Notfallbeurteilung. Metabolische, toxische, neurologische und infektiöse Ursachen parallel bedenken.",
    synonyms: ["Bewusstseinstrübung", "Vigilanzminderung", "Bewusstlosigkeit", "Koma", "Somnolenz"],
    redFlags: ["Gefährdeter Atemweg oder abnorme Atmung", "Neue Lähmung oder Krampfanfall", "Schockzeichen oder Fieber mit Bewusstseinsstörung"],
    suggestedBasicWorkup: ["Sofort Vitalfunktionen und Glukose beurteilen.", "Beginn, neurologischen Status, Trauma, Medikamente und mögliche gemeinsame Exposition erfragen."],
    commonCauseIds: ["hypoglykaemie", "drogen-intoxikation"],
    importantCauseIds: ["schlaganfall-tia", "epileptischer-anfall", "sepsis", "meningitis", "enzephalitis", "hhs", "diabetische-ketoazidose", "hyponatriaemie", "schaedel-hirn-trauma"],
    rareButImportantCauseIds: ["kohlenmonoxidvergiftung", "wernicke-enzephalopathie", "kleinhirnblutung"],
    specialties: ["allgemeinmedizin", "innere-medizin", "neurologie"],
    tags: ["Glukose", "HHS", "CO"],
    sources: [statPearls("NBK538529", "Unconscious Patient", "2023-10-29"), evidence.crises, evidence.co, evidence.sepsis, evidence.meningitis, evidence.encephalitis],
    lastSourceReview: "2026-12-27"
  }
];

export const symptomEntries: SymptomEntry[] = [...symptomEntrySeeds, ...podcastFindings]
  .filter(entry => entry.reviewStatus !== "draft")
  .map(entry => {
    const linked = symptomCauses(entry);
    return prepareContent({
      ...entry,
      piavCategories: [...new Set(linked.map(cause => cause.category).filter(id => id !== "zusatz"))],
      specialties: [...new Set([...entry.specialties, ...linked.flatMap(cause => cause.specialties)])]
    });
  });

export const symptomById = new Map(symptomEntries.map(entry => [entry.id, entry]));
