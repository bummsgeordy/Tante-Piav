import { evidence } from "./evidence";
import type { SymptomEntry } from "../types/symptom";
import { causeById } from "./causes";
import { references } from "./podcastSources";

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
    synonyms: ["Nächtliches Schwitzen", "B-Symptomatik", "Schweißausbrüche"],
    shortDescription: "Verlauf, Medikamente und Begleitsymptome sind wichtiger als Schwitzen allein.",
    redFlags: ["Fieber mit Kreislaufinstabilität", "Gewichtsverlust oder persistierende Lymphknoten"],
    suggestedBasicWorkup: ["Temperatur und Gewichtsverlauf objektivieren", "Infektionsrisiko, Herzgeräusche und Lymphknoten prüfen"],
    commonCauseIds: ["arzneimittelnebenwirkung", "hyperthyreose", "angststoerung-panikattacken", "exogene-thyreotoxikose"],
    importantCauseIds: ["tuberkulose", "lymphom", "endokarditis", "hiv"],
    rareButImportantCauseIds: ["vaskulitis-polymyalgia-rheumatica", "polycythaemia-vera", "riesenzellarteriitis", "chronische-infektion"],
    sources: [references.nachtschweiss]
  }),
  finding({
    id: "ikterus", title: "Ikterus / Gelbsucht", kind: "befund",
    lastSourceReview: "2026-12-20",
    synonyms: ["Gelbe Augen", "Hyperbilirubinämie", "Sklerenikterus", "Schmerzloser Ikterus"],
    shortDescription: "Bilirubinanstieg kann vor, in oder nach der Leber entstehen. Schmerzlosigkeit ist keine Entwarnung.",
    redFlags: ["Fieber mit Oberbauchschmerz", "Verwirrtheit oder Blutung"],
    suggestedBasicWorkup: ["Direktes und indirektes Bilirubin, Leberwerte und Hämolysezeichen unterscheiden", "Bei Abflussverdacht Sonografie erwägen"],
    commonCauseIds: ["choledocholithiasis", "virushepatitis"],
    importantCauseIds: ["pankreaskarzinom", "cholangiokarzinom", "dili", "haemolyse", "akute-cholangitis"],
    rareButImportantCauseIds: ["bilirubin-transport", "budd-chiari"],
    sources: [evidence.tokyo, references.ikterus]
  }),
  finding({
    id: "leberwerte", title: "Erhöhte Leberwerte / Cholestase", kind: "labor",
    lastSourceReview: "2026-12-20",
    synonyms: ["Gallenstau", "Gamma-GT", "GGT", "AP erhöht", "Transaminasen", "Leberwerterhöhung"],
    shortDescription: "Das Verhältnis von Transaminasen und Cholestaseparametern hilft, das Muster einzugrenzen. Eine erhöhte AP kann auch aus dem Knochen stammen.",
    redFlags: ["Ikterus mit Fieber", "Gerinnungsstörung oder Bewusstseinsveränderung"],
    suggestedBasicWorkup: ["Vorwerte, Medikamente, Alkohol und Infektanamnese", "Bilirubin, INR und Bildgebung im Kontext"],
    commonCauseIds: ["masld", "alkohol", "dili", "choledocholithiasis"],
    importantCauseIds: ["virushepatitis", "autoimmunhepatitis", "lebermetastasen", "herzinsuffizienz", "stauungsleber", "akute-cholangitis"],
    rareButImportantCauseIds: ["pbc", "psc", "morbus-wilson", "alpha-1-antitrypsinmangel", "haemochromatose"],
    sources: [evidence.tokyo, references.leberwerte]
  }),
  finding({
    id: "polyarthritis", title: "Gelenkschmerzen / Polyarthritis", kind: "symptom",
    synonyms: ["Polyarthralgie", "Arthralgien", "Gelenkschwellung", "Wandernde Gelenkschmerzen", "Morgensteifigkeit"],
    shortDescription: "Schmerzen ohne Synovitis von einer entzündlichen Mehrgelenkbeteiligung unterscheiden.",
    redFlags: ["Fieber und starke Gelenkschmerzen", "Purpura oder neue Organbeteiligung"],
    suggestedBasicWorkup: ["Verteilung, Morgensteife und Hautbefund", "Infekte, Expositionen und Medikamente einbeziehen"],
    commonCauseIds: ["arthrose", "rheumatoide-arthritis"],
    importantCauseIds: ["systemischer-lupus-erythematodes", "reaktive-arthritis", "spondyloarthritis", "septische-arthritis", "virale-arthritis"],
    rareButImportantCauseIds: ["sarkoidose-granulomatoese-erkrankung", "syphilis", "paraneoplasie", "mischkollagenose"],
    sources: [references.polyarthritis]
  }),
  finding({
    id: "monoarthritis", title: "Akute Monoarthritis", kind: "syndrom",
    synonyms: ["Heißes Gelenk", "Geschwollenes Handgelenk", "Gelenkerguss"],
    shortDescription: "Ein plötzlich geschwollenes, schmerzhaftes Gelenk kann infektiös sein, auch ohne Fieber.",
    redFlags: ["Akute Bewegungsschmerzen mit Überwärmung", "Prothese oder Immunsuppression", "Systemische Krankheitszeichen"],
    suggestedBasicWorkup: ["Bei Infektionsverdacht sofortige Abklärung einschließlich Gelenkpunktat", "Kristalle schließen eine Infektion nicht aus"],
    commonCauseIds: ["gicht", "cppd", "sturz-prellung-fraktur"],
    importantCauseIds: ["septische-arthritis", "reaktive-arthritis", "protheseninfekt"],
    rareButImportantCauseIds: ["borreliose"],
    sources: [references.monoarthritis]
  }),
  finding({
    id: "haematurie", title: "Hämaturie / Mikrohämaturie", kind: "befund",
    synonyms: ["Blut im Urin", "Mikrohämaturie", "Erythrozyturie", "Makrohämaturie"],
    shortDescription: "Ein positiver Teststreifen auf Blut ist nicht mit einer mikroskopisch bestätigten Hämaturie gleichzusetzen.",
    redFlags: ["Koagel mit Harnverhalt", "Fieber und Flankenschmerz", "Kreatininanstieg oder Proteinurie"],
    suggestedBasicWorkup: ["Probengewinnung und Sediment prüfen", "Glomeruläre Hinweise und urologisches Risikoprofil getrennt bewerten"],
    commonCauseIds: ["pyelonephritis-harnwegsinfekt", "urolithiasis"],
    importantCauseIds: ["iga-nephropathie", "glomerulonephritis", "blasenkarzinom", "nierenzellkarzinom", "oberes-urothelkarzinom"],
    rareButImportantCauseIds: ["alport-syndrom", "duenne-basalmembran", "niereninfarkt", "haemorrhagische-zystitis"],
    sources: [references.haematurie]
  }),
  finding({
    id: "hyperglykaemie", title: "Hyperglykämie / erhöhter Blutzucker", kind: "labor",
    lastSourceReview: "2026-12-20",
    tags: ["HHS", "DKA", "Hyperosmolares Koma"],
    synonyms: ["Hohe Glukose", "Zucker hoch", "HbA1c erhöht", "Überzuckerung"],
    shortDescription: "Stress- oder medikamentenbedingte Hyperglykämie von einem persistierenden Diabetes unterscheiden. Negative Antikörper schließen Typ 1 nicht sicher aus.",
    redFlags: ["Erbrechen mit Ketonen oder tiefer Atmung", "Exsikkose oder Vigilanzstörung"],
    suggestedBasicWorkup: ["Messkontext und HbA1c, bei akuter Erkrankung Ketone und Säure-Basen-Status prüfen", "Bei unklarem Typ Insulinsekretion und Antikörper kontextbezogen bewerten"],
    commonCauseIds: ["diabetes-hypoglykaemie-hyperglykaemie", "steroid-hyperglykaemie"],
    importantCauseIds: ["typ-1-diabetes-lada", "diabetes-mellitus-entgleisung", "cushing-syndrom", "pankreaskarzinom", "diabetische-ketoazidose", "pankreopriver-diabetes", "hhs"],
    rareButImportantCauseIds: ["mody", "akromegalie", "glukagonom", "mitochondrialer-diabetes"],
    sources: [evidence.crises, references.diabetesTyp2, references.steroidHyperglykaemie, references.niceDiabetesTyp1]
  }),
  finding({
    id: "unterzuckerung", title: "Unterzuckerungsgefühl / Hypoglykämie", kind: "symptom",
    lastSourceReview: "2026-12-20",
    synonyms: ["Zittern bei Hunger", "Unterzucker", "Niedriger Blutzucker", "Whipple-Trias"],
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
    synonyms: ["Reizhusten", "Auswurf", "Tussis", "Chronischer Husten"],
    shortDescription: "Dauer, Auswurf und Expositionen grenzen akute Infekte von anderen Atemwegs- oder Systemerkrankungen ab.",
    redFlags: ["Bluthusten", "Akute Atemnot", "Fieber mit Instabilität"],
    suggestedBasicWorkup: ["Atemfrequenz und Sauerstoffsättigung", "Medikamente, Rauch- und Infektionsanamnese"],
    commonCauseIds: ["atemwegsinfekt-pneumonie", "asthma", "copd"],
    importantCauseIds: ["bronchialkarzinom", "herzinsuffizienz", "tuberkulose", "lungenembolie"],
    rareButImportantCauseIds: ["anca-vaskulitis", "interstitielle-lungenerkrankung"],
    sources: [references.husten]
  }),
  finding({
    id: "nykturie", title: "Nykturie / nächtliches Wasserlassen", kind: "symptom",
    synonyms: ["Nächtlicher Harndrang", "Nächtliche Polyurie", "Nachts zur Toilette"],
    shortDescription: "Nächtliche Toilettengänge bedeuten nicht automatisch vermehrte Tagesurinmenge. Auch Schlafstörungen und Flüssigkeitsverschiebung sind möglich.",
    redFlags: ["Luftnot mit zunehmenden Ödemen", "Fieber mit Flankenschmerz", "Austrocknung oder Verwirrtheit"],
    suggestedBasicWorkup: ["Trink- und Miktionsprotokoll mit Mengen", "Schlaf, Ödeme, Medikamente und Glukose berücksichtigen"],
    commonCauseIds: ["prostatahyperplasie", "diuretika", "obstruktive-schlafapnoe", "diabetes-hypoglykaemie-hyperglykaemie"],
    importantCauseIds: ["herzinsuffizienz", "pyelonephritis-harnwegsinfekt", "hyperkalzaemie"],
    rareButImportantCauseIds: ["avp-defizienz-zentraler-diabetes-insipidus", "nephrogener-diabetes-insipidus"],
    sources: [references.nykturie, references.haeufigeMiktion]
  }),
  finding({
    id: "tagesschlaefrigkeit", title: "Tagesschläfrigkeit", kind: "symptom",
    synonyms: ["Tagesmüdigkeit", "Einschlafneigung", "Sekundenschlaf", "Atempausen", "Schnarchen"],
    shortDescription: "Ungewolltes Einschlafen von unspezifischer Erschöpfung unterscheiden.",
    redFlags: ["Einschlafen am Steuer", "Akut eingeschränkte Weckbarkeit oder Atemstörung"],
    suggestedBasicWorkup: ["Schlafdauer, beobachtete Atempausen, Schichtdienst und sedierende Substanzen erfragen", "Bei Einschlafneigung Verkehrssicherheit beachten"],
    commonCauseIds: ["obstruktive-schlafapnoe", "arzneimittelnebenwirkung", "alkohol"],
    importantCauseIds: ["hypothyreose", "depression"],
    rareButImportantCauseIds: ["parkinson"],
    sources: [references.schlafstoerungen]
  }),
  finding({
    id: "knochenschmerz", title: "Knochenschmerzen", kind: "symptom",
    synonyms: ["Diffuse Knochenschmerzen", "Skelettschmerz", "Knochenschmerz"],
    shortDescription: "Fokaler Belastungsschmerz und diffuse Beschwerden haben unterschiedliche Ursachen. Gelenk- und Muskelschmerz abgrenzen.",
    redFlags: ["Spontanfraktur", "Neurologischer Ausfall", "Fieber oder progredienter Ruheschmerz"],
    suggestedBasicWorkup: ["Lokalisation, Verletzung, Tumoranamnese und Medikamente", "Bildgebung sowie Calcium, Phosphat und AP je nach Befund"],
    commonCauseIds: ["sturz-prellung-fraktur", "osteoporose-fraktur"],
    importantCauseIds: ["multiples-myelom", "knochenmetastasen", "osteomyelitis", "osteomalazie", "osteonekrose"],
    rareButImportantCauseIds: ["osteogenesis-imperfecta", "hypophosphataemische-rachitis", "akromegalie", "langerhanszell-histiozytose"],
    sources: [references.knochenmetastasen, references.osteomyelitis, references.osteomalazie]
  }),
  finding({
    id: "kalium-niedrig", title: "Hypokaliämie", kind: "labor",
    lastSourceReview: "2026-12-20",
    synonyms: ["Kalium niedrig", "Kaliummangel", "Kaliumverlust"],
    shortDescription: "Gastrointestinale Verluste, renale Ausscheidung und Umverteilung unterscheiden. Hypertonie kann auf Mineralokortikoidwirkung hinweisen.",
    redFlags: ["Ausgeprägter Kaliummangel, Arrhythmie, deutliche EKG-Veränderung oder Lähmung: sofortige Notfallbeurteilung."],
    suggestedBasicWorkup: ["Verlauf, EKG, Magnesium und Säure-Basen-Status", "Medikamente, Blutdruck und Urinkalium im Kontext"],
    commonCauseIds: ["diuretika", "gastroenteritis-intraabdominelle-infektion"],
    importantCauseIds: ["primaerer-hyperaldosteronismus", "cushing-syndrom", "renovaskulaere-hypertonie"],
    rareButImportantCauseIds: ["liddle", "salzverlust-tubulopathien", "lakritz"],
    sources: [evidence.hypokalemia, references.hypokaliaemie]
  }),
  finding({
    id: "halsschmerzen", title: "Halsschmerzen / Schluckschmerz", kind: "symptom",
    synonyms: ["Odynophagie", "Halsweh", "Schmerzhafte Schilddrüse"],
    shortDescription: "Rachen, Halsweichteile und Schilddrüse können ähnliche Schmerzen verursachen.",
    redFlags: ["Stridor oder Speichelfluss bei Schluckunfähigkeit", "Fieber unter Metamizol", "Einseitiger Schmerz mit neurologischem Ausfall"],
    suggestedBasicWorkup: ["Atemweg, Rachen und Hals untersuchen", "Bei Verdacht auf Agranulozytose sofortige ärztliche Abklärung mit Differenzialblutbild"],
    commonCauseIds: ["tonsillopharyngitis", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["ebv", "thyreoiditis-de-quervain", "abszess", "oropharynxkarzinom"],
    rareButImportantCauseIds: ["agranulozytose", "halsarteriendissektion", "fremdkoerper-oesophagus"],
    sources: [references.halsschmerzen]
  }),
  finding({
    id: "halsschwellung", title: "Halsschwellung / Halsknoten", kind: "befund",
    synonyms: ["Halsraumforderung", "Knoten am Hals", "Halszyste"],
    shortDescription: "Lymphknoten, Schilddrüse, Speicheldrüsen und angeborene Zysten unterscheiden.",
    redFlags: ["Rasche Größenzunahme mit Atemnot", "Anhaltender harter Knoten oder Heiserkeit"],
    suggestedBasicWorkup: ["Verlauf und Lokalisation, Mund- und Rachenbefund", "Sonografie und gezielte HNO-Abklärung je nach Befund"],
    commonCauseIds: ["tonsillopharyngitis", "ebv", "sialadenitis"],
    importantCauseIds: ["schilddruesenkarzinom", "lymphom", "oropharynxkarzinom", "abszess"],
    rareButImportantCauseIds: ["halszyste"],
    sources: [references.halszyste]
  }),
  finding({
    id: "globusgefuehl", title: "Globusgefühl", kind: "symptom",
    synonyms: ["Kloß im Hals", "Fremdkörpergefühl im Hals"],
    shortDescription: "Ein Kloßgefühl zwischen Mahlzeiten ist von einer echten Passagebehinderung zu unterscheiden.",
    redFlags: ["Neue Dysphagie, Gewichtsverlust oder Schmerzen", "Atemnot oder Speichelstau"],
    suggestedBasicWorkup: ["Bezug zum Schlucken und Untersuchungsbefund klären", "Psychische Belastung und organische Ursachen parallel beachten"],
    commonCauseIds: ["gastrooesophagealer-reflux", "angststoerung-panikattacken"],
    importantCauseIds: ["fremdkoerper-oesophagus", "thyreoiditis-de-quervain"],
    rareButImportantCauseIds: ["oropharynxkarzinom", "oesophaguskarzinom"],
    sources: [references.globusgefuehl]
  }),
  finding({
    id: "dysphagie", title: "Dysphagie / Verschlucken", kind: "symptom",
    synonyms: ["Schluckstörung", "Schluckbeschwerden", "Steckenbleiben", "Presbyphagie"],
    shortDescription: "Probleme beim Einleiten des Schluckens von einem Steckenbleiben nach dem Schlucken abgrenzen.",
    redFlags: ["Speichelstau, Atemnot oder akute neurologische Zeichen", "Fortschreitende Dysphagie mit Gewichtsverlust"],
    suggestedBasicWorkup: ["Aspirationsrisiko und neurologischen Status prüfen", "Feste und flüssige Nahrung unterscheiden"],
    commonCauseIds: ["parkinson", "gastrooesophagealer-reflux"],
    importantCauseIds: ["schlaganfall-tia", "oesophaguskarzinom", "oropharynxkarzinom", "fremdkoerper-oesophagus", "myasthenia-gravis"],
    rareButImportantCauseIds: ["dermatomyositis", "systemische-sklerose"],
    sources: [references.dysphagie]
  }),
  finding({
    id: "hoerminderung", title: "Hörminderung", kind: "symptom",
    lastSourceReview: "2026-12-20",
    synonyms: ["Schwerhörigkeit", "Hörverlust", "Hörstörung"],
    shortDescription: "Schallleitung und Innenohrfunktion unterscheiden. Eine Hörhilfe lässt keinen Schluss auf die Ursache zu.",
    redFlags: ["Plötzlicher ein- oder beidseitiger Hörverlust ohne erklärenden Außen- oder Mittelohrbefund: sofort fachärztlich abklären.", "Bei neuen neurologischen Ausfällen sofortige Schlaganfallabklärung."],
    suggestedBasicWorkup: [
      "Beginn, Seitenvergleich, Lärm und Medikamente erfassen. Otoskopie und Hörprüfung.",
      "NICE NG98: Bei Erwachsenen mit nicht durch Außen- oder Mittelohrbefunde erklärtem Hörverlust, der innerhalb von höchstens drei Tagen in den letzten 30 Tagen entstand, sofortige Zuweisung zur Beurteilung binnen 24 Stunden."
    ],
    commonCauseIds: ["altersschwerhoerigkeit", "arzneimittelnebenwirkung"],
    importantCauseIds: ["schaedel-hirn-trauma", "meningitis", "hoersturz", "schlaganfall-tia"],
    rareButImportantCauseIds: ["alport-syndrom", "mitochondrialer-diabetes"],
    sources: [evidence.hearing, evidence.vertigo, references.hoerminderung]
  }),
  finding({
    id: "steppergang", title: "Steppergang / Fußheberschwäche", kind: "befund",
    synonyms: ["Fallfuß", "Fußheberparese", "Peroneusparese"],
    shortDescription: "Eine Läsion am Fibulaköpfchen ist nur eine mögliche Lokalisation. Auch Wurzel- und zentrale Läsionen abgrenzen.",
    redFlags: ["Plötzliche Lähmung", "Blasenstörung oder Reithosenanästhesie"],
    suggestedBasicWorkup: ["Gangbild, Kraftverteilung, Sensibilität und Reflexe prüfen", "Druckbelastung und Rückenbeschwerden erfragen"],
    commonCauseIds: ["peronaeusparese"],
    importantCauseIds: ["diabetische-neuropathie", "schlaganfall-tia"],
    rareButImportantCauseIds: ["anca-vaskulitis"],
    sources: [references.peronaeusparese]
  }),
  finding({
    id: "kultur-prothese", title: "Positiver Keimnachweis bei Gelenkprothese", kind: "befund",
    synonyms: ["Prothesenwechsel", "Positive Kultur", "Kontamination", "Periprothetischer Keimnachweis"],
    shortDescription: "Ein einzelner Nachweis kann Kontamination oder Infektion bedeuten. Erreger und Qualität der Proben sind entscheidend.",
    redFlags: ["Sepsiszeichen", "Fistel zum Implantat", "Virulenter Erreger auch in einer Einzelprobe"],
    suggestedBasicWorkup: ["Zahl und Übereinstimmung unabhängiger Proben sowie klinische, histologische und mikrobiologische Befunde abgleichen"],
    commonCauseIds: ["kontamination-kultur"],
    importantCauseIds: ["protheseninfekt"],
    rareButImportantCauseIds: [],
    sources: [references.idsaProtheseninfektion, references.protheseninfekt]
  }),
  finding({
    id: "nierenzysten", title: "Nierenzysten", kind: "befund",
    synonyms: ["Zystennieren", "Zysten der Niere", "Nierenzyste"],
    shortDescription: "Eine einfache Zyste ist nicht gleichbedeutend mit einer erblichen Zystenerkrankung.",
    redFlags: ["Komplexe oder solide Anteile", "Fieber und Flankenschmerz", "Rascher Nierenfunktionsverlust"],
    suggestedBasicWorkup: ["Morphologie, Verteilung, Alter, Familienanamnese und Nierenfunktion gemeinsam bewerten"],
    commonCauseIds: ["einfache-nierenzyste"],
    importantCauseIds: ["adpkd", "nierenzellkarzinom"],
    rareButImportantCauseIds: ["zystenleber"],
    sources: [references.einfacheNierenzyste, references.adpkd]
  }),
  finding({
    id: "fieber-akut", title: "Akutes Fieber", kind: "vitalparameter",
    synonyms: ["Temperaturanstieg", "Schüttelfrost", "Erhöhte Körpertemperatur"],
    shortDescription: "Infekte sind häufig, aber nicht die einzige Ursache. Bei Immunsuppression kann schwerer Infekt auch ohne hohes Fieber vorliegen.",
    redFlags: ["Verwirrtheit, Atemnot oder Kreislaufinstabilität", "Nackensteife", "Neutropenie"],
    suggestedBasicWorkup: ["Vitalparameter, Immunstatus, Reise- und Medikamentenanamnese", "Gezielte Fokussuche"],
    commonCauseIds: ["atemwegsinfekt-pneumonie", "pyelonephritis-harnwegsinfekt", "gastroenteritis-intraabdominelle-infektion", "haut-weichteilinfektion"],
    importantCauseIds: ["sepsis", "meningitis", "erysipel", "septische-arthritis", "akute-cholangitis"],
    rareButImportantCauseIds: ["endokarditis", "malaria", "medikamentenfieber"],
    sources: [references.fieberAkut]
  }),
  finding({
    id: "serositis", title: "Pleuraerguss / Serositis", kind: "befund",
    synonyms: ["Polyserositis", "Perikarderguss", "Pleuritis", "Ergüsse"],
    shortDescription: "Ergüsse sind nicht automatisch entzündlich. Gleichzeitige Beteiligung mehrerer seröser Häute kann auf eine Systemerkrankung hinweisen.",
    redFlags: ["Zunehmende Luftnot", "Hypotonie oder Tamponadezeichen", "Sepsisverdacht"],
    suggestedBasicWorkup: ["Kreislauf und Atmung, Lokalisation und Ausmaß im Ultraschall", "Medikation, Infektionen und Systemzeichen beachten"],
    commonCauseIds: ["herzinsuffizienz", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["bronchialkarzinom", "lungenembolie", "perikarditis-myokarditis", "systemischer-lupus-erythematodes", "tuberkulose"],
    rareButImportantCauseIds: ["arzneimittel-lupus", "paraneoplasie"],
    sources: [references.serositis, references.perikarditisMyokarditis]
  }),
  finding({
    id: "exanthem", title: "Exanthem / Hautausschlag", kind: "befund",
    synonyms: ["Flecken", "Ausschlag", "Effloreszenzen", "Hautveränderungen"],
    shortDescription: "Verteilung, Morphologie und zeitlicher Verlauf helfen, Arzneireaktionen, Infekte und entzündliche Ursachen zu trennen.",
    redFlags: ["Schleimhautbeteiligung mit Blasen", "Fieber mit Petechien", "Atemwegs- oder Kreislaufbeteiligung"],
    suggestedBasicWorkup: ["Neue Medikamente und Expositionen, Schleimhäute und Gelenke mitbeurteilen"],
    commonCauseIds: ["arzneimittelnebenwirkung", "kontaktdermatitis"],
    importantCauseIds: ["anaphylaxie", "sepsis", "syphilis", "systemischer-lupus-erythematodes"],
    rareButImportantCauseIds: ["dermatomyositis", "systemische-vaskulitis"],
    sources: [references.exanthem]
  }),
  finding({
    id: "beinroetung", title: "Rotes, geschwollenes Bein", kind: "befund",
    synonyms: ["Unterschenkelrötung", "Überwärmung", "Beinrötung", "Rötung am Bein", "Beinschwellung"],
    shortDescription: "Einseitige rasche Ausbreitung mit Fieber spricht eher für eine Infektion als ein chronisches Stauungsekzem.",
    redFlags: ["Unverhältnismäßig starker Schmerz", "Blasen, Nekrosen oder rasche Ausbreitung", "Plötzliche Luftnot"],
    suggestedBasicWorkup: ["Seitenvergleich, Eintrittspforten, Perfusion und Vitalwerte", "Thromboserisiko einschätzen"],
    commonCauseIds: ["erysipel", "stauungsdermatitis", "kontaktdermatitis", "venoeses-oedem"],
    importantCauseIds: ["tiefe-venenthrombose", "thrombophlebitis", "diabetischer-fussinfekt"],
    rareButImportantCauseIds: ["nekrotisierende-fasziitis", "septische-embolie", "praetibiales-myxoedem"],
    sources: [references.erysipel, references.stauungsdermatitis, references.nekrotisierendeFasziitis]
  }),
  finding({
    id: "chronische-diarrhoe", title: "Chronische Diarrhö", kind: "symptom",
    synonyms: ["Durchfall", "Diarrhoe", "Diarrhöe", "Wässriger Stuhl", "Fettstuhl", "Steatorrhö"],
    shortDescription: "Bei länger als vier Wochen bestehenden Beschwerden wässrige, entzündliche und fettreiche Stühle unterscheiden.",
    redFlags: ["Blutung, Exsikkose oder Kreislaufstörung", "Nächtliche Symptome, Gewichtsverlust oder Anämie"],
    suggestedBasicWorkup: ["Medikamente, Ernährung, Operationen und Reisen erfassen", "Entzündungszeichen, Zöliakie und Malabsorption gezielt einordnen"],
    commonCauseIds: ["reizdarm", "arzneimittelnebenwirkung", "laktoseintoleranz"],
    importantCauseIds: ["zoeliakie", "morbus-crohn", "mikroskopische-kolitis", "exokrine-pankreasinsuffizienz", "kolorektales-karzinom", "sibo"],
    rareButImportantCauseIds: ["amyloidose", "karzinoidsyndrom", "gastrinom"],
    sources: [references.chronischeDiarrhoe]
  }),
  finding({
    id: "stuhl-elastase", title: "Niedrige Stuhlelastase", kind: "labor",
    synonyms: ["Pankreaselastase", "Elastase im Stuhl", "Fäkale Elastase", "Stuhl-Elastase"],
    shortDescription: "Ein niedriger Messwert kann eine exokrine Insuffizienz anzeigen. Wässriger Stuhl kann den Wert durch Verdünnung erniedrigen.",
    redFlags: ["Gewichtsverlust oder Mangelzeichen", "Neu aufgetretener Ikterus"],
    suggestedBasicWorkup: ["Stuhlkonsistenz und Probenqualität prüfen", "Verlauf, Pankreasanamnese und Ernährungszustand einbeziehen"],
    commonCauseIds: ["exokrine-pankreasinsuffizienz", "chronische-pankreatitis"],
    importantCauseIds: ["pankreaskarzinom", "zoeliakie"],
    rareButImportantCauseIds: [],
    sources: [references.exokrinePankreasinsuffizienz]
  }),
  finding({
    id: "ldl-erhoeht", title: "LDL-Cholesterin erhöht", kind: "labor",
    synonyms: ["Dyslipidämie", "Fettstoffwechselstörung", "LDL hoch", "Hypercholesterinämie", "Blutfette", "Cholesterin"],
    shortDescription: "Primäre und sekundäre Ursachen abgrenzen. Ein Einzelwert legt das individuelle Herz-Kreislauf-Risiko nicht fest.",
    redFlags: ["Sehr hohe Werte mit früher Gefäßerkrankung in der Familie", "Sehnenxanthome"],
    suggestedBasicWorkup: ["Verlauf, Gesamtprofil, Vorerkrankungen und Familienanamnese erfassen", "Schilddrüse, Niere und Medikamente berücksichtigen"],
    commonCauseIds: ["adipositas-metabolisches-syndrom", "hypothyreose"],
    importantCauseIds: ["nephrotisches-syndrom", "familiaere-hypercholesterinaemie"],
    rareButImportantCauseIds: ["pbc"],
    sources: [references.ldlErhoeht]
  }),
  finding({
    id: "kopfschmerzen", title: "Kopfschmerzen", kind: "symptom",
    lastSourceReview: "2026-12-20",
    synonyms: ["Kopfschmerz", "Cephalgie", "Vernichtungskopfschmerz"],
    shortDescription: "Primäre Kopfschmerzen von neuen oder veränderten sekundären Formen abgrenzen.",
    redFlags: [
      "Schlagartiger Maximalschmerz",
      "Neurologischer Ausfall",
      "Fieber mit Nackensteife",
      "Neue Sehstörung",
      "Neue starke Kopfschmerzen in Schwangerschaft oder Wochenbett",
      "Ähnliche Beschwerden bei mehreren Personen mit möglicher CO-Exposition"
    ],
    suggestedBasicWorkup: ["Zeit bis Schmerzmaximum und Begleitsymptome erfassen", "Neurologischen Status und Blutdruck prüfen"],
    commonCauseIds: ["spannungskopfschmerz", "migraene", "arzneimittelnebenwirkung"],
    importantCauseIds: ["subarachnoidalblutung", "meningitis", "hypertensiver-notfall", "praeeklampsie"],
    rareButImportantCauseIds: ["riesenzellarteriitis", "halsarteriendissektion", "kohlenmonoxidvergiftung", "kleinhirnblutung"],
    sources: [evidence.migraine, evidence.preeclampsia, evidence.co, references.kopfschmerzen]
  }),
  finding({
    id: "muskelschwaeche", title: "Schwäche / Kraftverlust", kind: "symptom",
    synonyms: ["Kraftlosigkeit", "Muskelschwäche", "Parese", "Proximale Schwäche"],
    shortDescription: "Objektiven Kraftverlust von Erschöpfung und schmerzbedingter Bewegungseinschränkung unterscheiden.",
    redFlags: ["Plötzliche einseitige Schwäche", "Rasch aufsteigende Lähmung", "Atem- oder Schluckstörung"],
    suggestedBasicWorkup: ["Muster, Kraft und Reflexe prüfen", "Medikamente, Glukose, Elektrolyte und CK nach Kontext"],
    commonCauseIds: ["arzneimittelnebenwirkung", "elektrolytstoerungen"],
    importantCauseIds: ["schlaganfall-tia", "hypokaliaemie", "hyperkaliaemie", "nebenniereninsuffizienz"],
    rareButImportantCauseIds: ["dermatomyositis", "periodische-paralyse"],
    sources: [references.muskelschwaeche]
  }),
  finding({
    id: "rueckenschmerzen", title: "Rückenschmerzen", kind: "symptom",
    synonyms: ["Kreuzschmerz", "Lumbalgie", "Rückenschmerz"],
    shortDescription: "Belastungsabhängige Beschwerden von neurologischen und systemischen Warnkonstellationen trennen.",
    redFlags: ["Blasenfunktionsstörung oder Reithosenanästhesie", "Neue Parese", "Fieber oder heftiger Schmerz mit Kreislaufstörung"],
    suggestedBasicWorkup: ["Unfall, Osteoporose, Infektions- und Tumoranamnese", "Neurologischer Befund und Lokalisation"],
    commonCauseIds: ["sturz-prellung-fraktur", "arthrose"],
    importantCauseIds: ["osteoporose-fraktur", "knochenmetastasen", "osteomyelitis"],
    rareButImportantCauseIds: ["multiples-myelom", "aortendissektion", "rupturiertes-aortenaneurysma"],
    sources: [references.rueckenschmerzen]
  }),
  finding({
    id: "lymphadenopathie", title: "Lymphknotenschwellung", kind: "befund",
    synonyms: ["Lymphadenopathie", "Vergrößerte Lymphknoten", "Lymphknotenvergrößerung"],
    shortDescription: "Lokale Infekte, systemische Erkrankungen und Neoplasien können Lymphknoten vergrößern.",
    redFlags: ["Supraklavikuläre, harte oder fixierte Knoten", "Progredienz mit Gewichtsverlust oder Nachtschweiß"],
    suggestedBasicWorkup: ["Verteilung, Verlauf, Infektzeichen, Expositionen und Blutbild berücksichtigen"],
    commonCauseIds: ["tonsillopharyngitis", "ebv"],
    importantCauseIds: ["lymphom", "leukaemie", "hiv", "tuberkulose"],
    rareButImportantCauseIds: ["katzenkratzkrankheit", "toxoplasmose", "sarkoidose-granulomatoese-erkrankung", "castleman-erkrankung"],
    sources: [references.lymphadenopathie]
  }),
  finding({
    id: "erythema-nodosum", title: "Erythema nodosum", kind: "befund",
    tags: ["Löfgren-Syndrom"],
    synonyms: ["Knotenrose", "Schmerzhafte Knoten am Schienbein"],
    shortDescription: "Schmerzhafte subkutane Knoten an den Unterschenkeln können eine entzündliche Reaktion auf unterschiedliche Auslöser sein.",
    redFlags: ["Atemnot", "Hohes Fieber mit reduziertem Allgemeinzustand"],
    suggestedBasicWorkup: ["Infekt- und Medikamentenanamnese, Gelenkbeteiligung und pulmonale Hinweise prüfen"],
    commonCauseIds: ["tonsillopharyngitis", "arzneimittelnebenwirkung"],
    importantCauseIds: ["sarkoidose-granulomatoese-erkrankung", "morbus-crohn"],
    rareButImportantCauseIds: ["tuberkulose"],
    sources: [references.erythemaNodosum]
  }),
  finding({
    id: "schulterschmerz", title: "Schulter- und Schultergürtelschmerz", kind: "symptom",
    synonyms: ["Schulterschmerzen", "Schultersteife", "Schultergürtelschmerzen"],
    shortDescription: "Beidseitige Morgensteife und lokaler Bewegungsschmerz haben unterschiedliche Ursachen.",
    redFlags: ["Fieber mit heißem Gelenk", "Sehstörung oder Kauschmerz bei Polymyalgie", "Thoraxdruck mit Ausstrahlung"],
    suggestedBasicWorkup: ["Aktive und passive Beweglichkeit, Seitenvergleich, Kraft und Allgemeinsymptome prüfen"],
    commonCauseIds: ["subakromiales-syndrom", "arthrose"],
    importantCauseIds: ["vaskulitis-polymyalgia-rheumatica", "akutes-koronarsyndrom", "septische-arthritis"],
    rareButImportantCauseIds: ["riesenzellarteriitis", "knochenmetastasen"],
    sources: [references.subakromialesSyndrom, references.vaskulitisPolymyalgiaRheumatica]
  }),
  finding({
    id: "thrombozytose", title: "Thrombozytose", kind: "labor",
    synonyms: ["Erhöhte Blutplättchen", "Thrombozyten erhöht"],
    shortDescription: "Reaktive Ursachen von klonaler Blutbildung unterscheiden. Sehr hohe Thrombozytenzahlen können die Kaliumbestimmung im Serum beeinflussen.",
    redFlags: ["Thrombose oder Blutung", "Akute neurologische Ausfälle"],
    suggestedBasicWorkup: ["Vorwerte und Blutausstrich, Eisenstatus und Entzündungszeichen berücksichtigen", "Bei unerklärter Persistenz hämatologische Abklärung"],
    commonCauseIds: ["eisenmangelanaemie", "atemwegsinfekt-pneumonie"],
    importantCauseIds: ["polycythaemia-vera", "essenzielle-thrombozythaemie"],
    rareButImportantCauseIds: [],
    sources: [references.thrombozytose]
  }),
  finding({
    id: "juckreiz", title: "Juckreiz / Pruritus", kind: "symptom",
    synonyms: ["Hautjucken", "Cholestatischer Juckreiz", "Generalisierter Pruritus"],
    shortDescription: "Juckreiz mit primären Hautveränderungen von Juckreiz ohne sichtbaren Ausgangsbefund trennen. Auch Medikamente und Systemerkrankungen kommen infrage.",
    redFlags: ["Schwellung von Zunge oder Atemwegen", "Ikterus oder ausgeprägte Allgemeinsymptome"],
    suggestedBasicWorkup: ["Haut einschließlich Zwischenräume inspizieren", "Neue Medikamente und je nach Muster Leber-, Nieren- und Blutbildveränderungen prüfen"],
    commonCauseIds: ["kontaktdermatitis", "arzneimittelnebenwirkung"],
    importantCauseIds: ["pbc", "chronische-niereninsuffizienz", "choledocholithiasis"],
    rareButImportantCauseIds: ["polycythaemia-vera", "lymphom"],
    sources: [references.juckreiz]
  }),
  finding({
    id: "flankenschmerz", title: "Flankenschmerz", kind: "symptom",
    synonyms: ["Nierenschmerz", "Nierenkolik", "Flankenschmerzen"],
    shortDescription: "Kolikartige Schmerzen können auf ein Abflusshindernis hinweisen. Fieber oder ein plötzlicher ungewöhnlicher Beginn verändern die Dringlichkeit.",
    redFlags: ["Fieber mit Harnstau", "Anurie", "Schock", "Plötzlicher anhaltender starker Schmerz"],
    suggestedBasicWorkup: ["Urinstatus, Nierenfunktion und Sonografie im Kontext", "Auch vaskuläre Ursachen berücksichtigen"],
    commonCauseIds: ["urolithiasis", "pyelonephritis-harnwegsinfekt"],
    importantCauseIds: ["adpkd", "nierentrauma", "postrenale-obstruktion"],
    rareButImportantCauseIds: ["niereninfarkt", "nierenvenenthrombose"],
    sources: [references.flankenschmerz, references.urolithiasis]
  }),
  finding({
    id: "verstopfung", title: "Obstipation / Verstopfung", kind: "symptom",
    synonyms: ["Harter Stuhl", "Obstipation", "Stuhlverhalt"],
    shortDescription: "Stuhlhäufigkeit, Konsistenz und Entleerungsbeschwerden getrennt erfassen.",
    redFlags: ["Geblähter Bauch mit Erbrechen und fehlendem Windabgang", "Blut im Stuhl", "Ungeklärter Gewichtsverlust"],
    suggestedBasicWorkup: ["Beginn, Ernährung, Medikamente und Warnzeichen", "Bei Verdacht mechanische oder metabolische Ursachen abklären"],
    commonCauseIds: ["arzneimittelnebenwirkung", "reizdarm"],
    importantCauseIds: ["ileus", "kolorektales-karzinom", "hypothyreose"],
    rareButImportantCauseIds: ["hyperkalzaemie", "diabetische-neuropathie"],
    sources: [references.verstopfung]
  }),
  finding({
    id: "diarrhoe-akut", title: "Akute Diarrhö", kind: "symptom",
    synonyms: ["Akuter Durchfall", "Brechdurchfall", "Durchfallerkrankung"],
    shortDescription: "Zeitverlauf und Expositionen grenzen Infektionen von medikamentösen und anderen Ursachen ab. Von chronischer Diarrhö unterscheiden.",
    redFlags: ["Blut im Stuhl", "Schwere Austrocknung", "Kreislaufstörung oder starke Bauchschmerzen"],
    suggestedBasicWorkup: ["Flüssigkeitsbilanz, Fieber, Reisen, Antibiotika und Immunsuppression", "Gezielte Erregerdiagnostik je nach Verlauf"],
    commonCauseIds: ["gastroenteritis-intraabdominelle-infektion", "arzneimittelnebenwirkung"],
    importantCauseIds: ["morbus-crohn", "mesenterialischaemie"],
    rareButImportantCauseIds: ["pilzgift"],
    sources: [references.diarrhoeAkut]
  }),
  finding({
    id: "zittern", title: "Zittern / Tremor", kind: "befund",
    synonyms: ["Händezittern", "Ruhetremor", "Aktionstremor"],
    shortDescription: "Ruhe-, Halte- und Bewegungstremor unterscheiden. Akutes Zittern kann auch metabolisch oder substanzbedingt sein.",
    redFlags: ["Plötzlicher Beginn mit Ausfällen", "Verwirrtheit oder vegetative Entgleisung"],
    suggestedBasicWorkup: ["Auslösesituation, Medikamente und Substanzen erfragen", "Neurologischer Befund, Glukose und Schilddrüse nach Kontext"],
    commonCauseIds: ["essenzieller-tremor", "arzneimittelnebenwirkung"],
    importantCauseIds: ["parkinson", "hyperthyreose", "hypoglykaemie", "alkoholentzug"],
    rareButImportantCauseIds: ["morbus-wilson"],
    sources: [references.essenziellerTremor]
  }),
  finding({
    id: "schwitzen", title: "Vermehrtes Schwitzen", kind: "symptom",
    synonyms: ["Schweißausbrüche", "Hyperhidrose", "Kaltschweißigkeit"],
    shortDescription: "Lokalisiertes von generalisiertem Schwitzen unterscheiden. Begleitsymptome entscheiden über die Dringlichkeit.",
    redFlags: ["Brustdruck, Luftnot oder Synkope", "Verwirrtheit oder Fieber mit Instabilität"],
    suggestedBasicWorkup: ["Zeitmuster, Medikamente und Trigger", "Vitalwerte und bei akutem Beginn Glukose und Kreislauf beachten"],
    commonCauseIds: ["arzneimittelnebenwirkung", "angststoerung-panikattacken"],
    importantCauseIds: ["hypoglykaemie", "akutes-koronarsyndrom", "hyperthyreose", "sepsis"],
    rareButImportantCauseIds: ["phaeochromozytom-paragangliom"],
    sources: [references.schwitzen]
  }),
  finding({
    id: "sehstoerung", title: "Sehstörung / verschwommenes Sehen", kind: "symptom",
    synonyms: ["Unscharfes Sehen", "Sehverlust", "Verschwommensehen"],
    shortDescription: "Schwankende Glukose kann die Sehschärfe verändern, erklärt aber nicht pauschal einen Sehverlust.",
    redFlags: ["Plötzlicher Sehverlust", "Augenschmerz", "Gesichtsfeldausfall oder neue neurologische Symptome"],
    suggestedBasicWorkup: ["Beginn und Ein- oder Beidseitigkeit, Sehschärfe und Pupillen prüfen", "Bei akuten Ausfällen sofortige Abklärung"],
    commonCauseIds: ["diabetes-hypoglykaemie-hyperglykaemie", "arzneimittelnebenwirkung"],
    importantCauseIds: ["schlaganfall-tia", "hypertensiver-notfall", "riesenzellarteriitis", "praeeklampsie"],
    rareButImportantCauseIds: ["hypophysen-hypothalamus-laesion", "intrakranielle-drucksteigerung"],
    sources: [references.sehstoerung, references.akuterSehverlust]
  }),
  finding({
    id: "schlafstoerung", title: "Schlafstörungen", kind: "symptom",
    synonyms: ["Ein- und Durchschlafstörung", "Schlaflosigkeit", "Nächtliches Erwachen"],
    shortDescription: "Schlafdauer, Schlafqualität und Auswirkungen am Tag unterscheiden. Nächtliches Erwachen kann Ursache oder Folge von Toilettengängen sein.",
    redFlags: ["Einschlafen am Steuer", "Atempausen mit ausgeprägter Schläfrigkeit", "Akute psychische Krise"],
    suggestedBasicWorkup: ["Schlafprotokoll, Substanzen und Medikation", "Nach Schnarchen, Beinunruhe und Stimmung fragen"],
    commonCauseIds: ["schlafmangel-schlafstoerung", "arzneimittelnebenwirkung", "depression"],
    importantCauseIds: ["obstruktive-schlafapnoe", "restless-legs", "hyperthyreose"],
    rareButImportantCauseIds: ["parkinson"],
    sources: [references.schlafstoerungen]
  }),
  finding({
    id: "heisser-fuss", title: "Überwärmter Fuß bei Neuropathie", kind: "befund",
    lastSourceReview: "2026-12-20",
    tags: ["Charcot-Fuß"],
    synonyms: ["Roter Fuß", "Geschwollener Fuß", "Diabetischer Fuß"],
    shortDescription: "Bei gestörter Sensibilität kann trotz geringer Schmerzen eine schwere Schädigung vorliegen. Eine Wunde ist für eine aktive Neuroosteoarthropathie nicht erforderlich.",
    redFlags: ["Schon bei Verdacht auf Charcot-Fuß dringende Abklärung", "Fieber, Nekrose oder rasch fortschreitende Rötung"],
    suggestedBasicWorkup: ["Seitenvergleich, Wunden, Sensibilität und Durchblutung beurteilen", "Bei Charcot-Verdacht unverzüglich entlasten und fachlich abklären"],
    commonCauseIds: ["sturz-prellung-fraktur", "gicht"],
    importantCauseIds: ["charcot-fuss", "diabetischer-fussinfekt", "osteomyelitis"],
    rareButImportantCauseIds: ["nekrotisierende-fasziitis"],
    sources: [evidence.charcot, evidence.foot, references.niceDiabetischerFuss, references.charcotFuss, references.diabetischerFussinfekt]
  }),
  finding({
    id: "insulinmangel", title: "Insulinmangel bei unklarem Diabetestyp", kind: "befund",
    synonyms: ["C-Peptid niedrig", "Antikörpernegativer Diabetes", "Insulinsekretionsstörung", "Betazellversagen"],
    shortDescription: "Fehlende Inselautoantikörper beweisen keinen Typ-2-Diabetes. Restsekretion, Verlauf und mögliche Pankreaserkrankungen gemeinsam einordnen.",
    redFlags: ["Ketonämie", "Erbrechen mit tiefer Atmung", "Exsikkose oder rascher Gewichtsverlust"],
    suggestedBasicWorkup: ["C-Peptid mit zeitgleicher Glukose und Nierenfunktion interpretieren", "Bei akuter Verschlechterung Entgleisung und Ketone priorisieren"],
    commonCauseIds: ["typ-1-diabetes-lada", "diabetes-hypoglykaemie-hyperglykaemie"],
    importantCauseIds: ["diabetische-ketoazidose", "pankreopriver-diabetes", "pankreaskarzinom"],
    rareButImportantCauseIds: ["mitochondrialer-diabetes"],
    sources: [references.niceDiabetesTyp1, references.diabetesTyp2]
  }),
  finding({
    id: "troponin-erhoeht", title: "Erhöhtes Troponin", kind: "labor",
    synonyms: ["Troponinanstieg", "hs-cTn", "Troponin T", "Troponin I"],
    shortDescription: "Ein erhöhter Wert weist auf Myokardschädigung hin. Die Infarktdiagnose erfordert zusätzlich den passenden Verlauf und Ischämiehinweise.",
    redFlags: ["Akuter Brustschmerz oder Luftnot", "Ischämiezeichen im EKG", "Instabiler Kreislauf"],
    suggestedBasicWorkup: ["Bei akutem Verdacht sofortige klinische und elektrokardiografische Beurteilung", "Verlauf mit testspezifischen Grenzwerten berücksichtigen"],
    commonCauseIds: ["herzinsuffizienz", "chronische-niereninsuffizienz"],
    importantCauseIds: ["akutes-koronarsyndrom", "myokarditis", "lungenembolie", "sepsis"],
    rareButImportantCauseIds: ["aortendissektion", "spontane-koronararteriendissektion"],
    sources: [references.troponinErhoeht]
  }),
  finding({
    id: "hypotonie", title: "Niedriger Blutdruck / Hypotonie", kind: "vitalparameter",
    synonyms: ["Blutdruckabfall", "Orthostatische Beschwerden", "Kreislaufschwäche"],
    shortDescription: "Chronisch niedrige Werte von einem akuten Druckabfall mit Minderperfusion unterscheiden.",
    redFlags: ["Schockzeichen", "Blutung", "Synkope mit Brustschmerz oder Dyspnoe"],
    suggestedBasicWorkup: ["Vitalparameter und Organperfusion, Volumenstatus und Medikamente", "Orthostaseprüfung nur bei stabilem Kreislauf"],
    commonCauseIds: ["orthostatische-hypotonie", "arzneimittelnebenwirkung", "dehydratation-exsikkose", "medikamentoes-induzierte-hypotonie"],
    importantCauseIds: ["sepsis", "gastrointestinale-blutung", "akutes-koronarsyndrom", "ektopische-schwangerschaft"],
    rareButImportantCauseIds: ["nebenniereninsuffizienz", "anaphylaxie", "rupturiertes-aortenaneurysma", "tamponade"],
    sources: [references.orthostase, references.dehydratationExsikkose]
  })
];
