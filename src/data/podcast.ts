import { causeEpisodes, invertLinks, symptomEpisodes } from "./podcastLinks";
import type { CauseCategory, PiavCategory } from "../types/medical";
import { evidence } from "./evidence";
import feed from "./podcastFeed.json";

export const formats = ["TANTE PIAV", "Fall", "Studie", "Methode", "Beobachtung", "Gespräch", "Trailer"] as const;

interface EpisodeNote {
  format: typeof formats[number];
  topic: string;
  summary: string;
  at: string;
  outcome: string;
  followUp?: { number: number; at: string; text: string };
  primarySymptom?: string;
  axes: Partial<Record<CauseCategory, string>>;
}

// Editorial notes keyed by episode number, independent of RSS sort order.
export const notes: Record<number, EpisodeNote> = {
  0: {
    format: "Trailer",
    topic: "Ärztliches Denken",
    summary: "Krenz und Klinge stellen ihren Zugang zur Diagnostik mit Fallgeschichten vor.",
    at: "00:22",
    outcome: "Im Mittelpunkt stehen die Entstehung von Diagnosen und mögliche Denkfehler.",
    axes: {}
  },
  1: {
    format: "Fall",
    topic: "Beidseitige Knöchelödeme",
    summary: "Der kardiale Erklärungsversuch reicht nicht aus. Eiweißverlust und niedriges Serumalbumin lenken zur Niere, die Leichtketten zur Grunderkrankung.",
    at: "19:06",
    outcome: "Nephrotisches Syndrom bei multiplem Myelom vom Typ IgD-Lambda. Die beiden kündigen das Akronym erst am Ende an.",
    axes: {
      neoplastisch: "Multiples Myelom",
      "toxisch-medikamentoes": "Amlodipin",
      "endokrin-metabolisch": "Eiweißverlust über die Niere, Leberzirrhose, Mangelernährung",
      "vaskulaer-kardiovaskulaer": "Herzinsuffizienz, insbesondere rechts; Thrombose bei einseitiger Schwellung"
    }
  },
  2: {
    format: "TANTE PIAV",
    topic: "Oberbauchschmerz und Cholestase",
    summary: "Der anfängliche Infarktverdacht weicht einer biliären Arbeitshypothese. Ab 17:30 erklären die beiden alle neun Buchstaben am Beispiel Bauchschmerz.",
    at: "15:02",
    outcome: "Wahrscheinlich spontan abgegangener Gallengangsstein. Die ERCP zeigt noch Grieß, keinen verbliebenen Stein.",
    axes: {
      trauma: "Leberhämatom nach stumpfem Trauma, Milzverletzung",
      autoimmun: "Autoimmunhepatitis, Leberbeteiligung bei Lupus",
      neoplastisch: "Leber- und Gallengangstumoren, bei schmerzlosem Ikterus Pankreaskopfkarzinom",
      "toxisch-medikamentoes": "Medikamentennebenwirkungen, Blei, Arsen",
      "endokrin-metabolisch": "Hyperparathyreoidismus, Nebennierenkrise",
      "psychosomatisch-psychiatrisch": "Reizmagen und Reizdarm, ohne Festlegung auf eine psychische Ursache",
      infektion: "Virale oder bakterielle Gastroenteritis, Tuberkulose",
      angeboren: "Hereditäre Zystenleber und Zystennieren",
      "vaskulaer-kardiovaskulaer": "Mesenteriale Ischämie, Milz- oder Niereninfarkt"
    }
  },
  3: {
    format: "Fall",
    topic: "Schwäche, Erbrechen und Hyponatriämie nach OP",
    summary: "Durchfall und Erbrechen klingen ab, Schwäche und Schmerzen bleiben. Die Dauermedikation wird im Zusammenhang mit der OP neu bewertet.",
    at: "23:40",
    outcome: "Im Gespräch als Cortisolmangel unter Glukokortikoid-Dauertherapie bei erhöhtem Stressbedarf gedeutet. Weitere Faktoren der Hyponatriämie bleiben möglich.",
    axes: {
      "toxisch-medikamentoes": "Glukokortikoid-Dauertherapie und perioperative Flüssigkeitszufuhr",
      "endokrin-metabolisch": "Nebenniereninsuffizienz, SIADH, Schilddrüsenfunktionsstörung",
      infektion: "Gastroenteritis"
    }
  },
  4: {
    format: "Fall",
    topic: "Leistungsknick und zunehmende Gelenkschmerzen",
    summary: "Aus zunächst unspezifischer Müdigkeit entwickelt sich ein entzündliches Muster. Die ersten Hypothesen erfassen es nicht vollständig.",
    at: "22:10",
    outcome: "Klinische Einordnung als Löfgren-Syndrom, eine akute Form der Sarkoidose.",
    axes: {
      autoimmun: "Lupus, entzündlich-rheumatische Erkrankungen",
      "endokrin-metabolisch": "Hypothyreose, Nebenniereninsuffizienz, Hyperparathyreoidismus",
      "psychosomatisch-psychiatrisch": "Erschöpfung und Belastung",
      infektion: "Tuberkulose, postinfektiöse Beschwerden"
    }
  },
  5: {
    format: "TANTE PIAV",
    topic: "Mikrohämaturie in zwei Konstellationen",
    summary: "Ab 08:55 werden Quellen einer Blutung entlang der Harnwege sortiert. Die Urinmikroskopie und der Verlauf trennen die beiden Fälle.",
    at: "44:48",
    outcome: "Erster Fall: glomeruläre Blutung, IgA-Nephropathie vermutet, ohne Biopsie offen (35:40). Zweiter Fall: Blasentumor.",
    axes: {
      trauma: "Verletzung der Niere oder Harnwege",
      autoimmun: "Immunvermittelte Glomerulonephritis",
      neoplastisch: "Tumoren von Blase, Ureter, Nierenbecken oder Niere",
      "toxisch-medikamentoes": "Hämorrhagische Zystitis unter Cyclophosphamid",
      "endokrin-metabolisch": "Steinbildung bei Hyperparathyreoidismus",
      "psychosomatisch-psychiatrisch": "Keine unmittelbare psychische Erklärung; mögliche Selbstverletzung diskutiert",
      infektion: "Harnwegsinfekt",
      angeboren: "Dünne Basalmembran, Alport-Syndrom, Zystennieren",
      "vaskulaer-kardiovaskulaer": "Niereninfarkt, Nierenvenenthrombose"
    }
  },
  6: {
    format: "TANTE PIAV",
    topic: "Neu entdeckte starke Hyperglykämie",
    summary: "Welche Diabetesformen kommen neben Typ 1 und Typ 2 infrage? Ab 09:57 geht es um Auslöser, Begleiterkrankungen und genetische Formen.",
    at: "31:01",
    outcome: "Als Typ-2-Diabetes eingeordnet. Anschließend diskutieren die beiden, welche zusätzlichen Diagnosen aus der Akutsituation belastbar sind.",
    axes: {
      trauma: "Stressreaktion, Pankreasverletzung",
      autoimmun: "Typ-1-Diabetes, Antikörper gegen Insulin oder seinen Rezeptor",
      neoplastisch: "Pankreaskarzinom, Glukagonom",
      "toxisch-medikamentoes": "Glukokortikoide, Thiazide, Immunsuppressiva, Checkpoint-Inhibitoren",
      "endokrin-metabolisch": "Typ-2-Diabetes, Cushing-Syndrom, Akromegalie, Hyperthyreose",
      infektion: "Pankreasbeteiligung bei Mumps",
      angeboren: "MODY, mitochondrialer Diabetes mit Hörstörung"
    }
  },
  7: {
    format: "TANTE PIAV",
    topic: "Nachtschweiß, Gewichtsverlust und Leistungsknick",
    summary: "Ab 04:32 wird die B-Symptomatik breit aufgeschlüsselt. Für die endgültige Zuordnung ist eine Gewebeprobe entscheidend.",
    at: "37:47",
    outcome: "Diffus großzelliges B-Zell-Lymphom.",
    followUp: {
      number: 10, at: "01:06",
      text: "Nach einem Hinweis aus der Hörerschaft korrigiert der Podcast die anfängliche Skepsis gegenüber der PET/CT zur Stadieneinteilung in diesem Fall."
    },
    axes: {
      autoimmun: "Polymyalgia rheumatica, Granulomatose mit Polyangiitis",
      neoplastisch: "Lymphom",
      "toxisch-medikamentoes": "Zu viel Thyroxin, Alkoholentzug, Stimulanzien",
      "endokrin-metabolisch": "Hyperthyreose, Diabetes",
      "psychosomatisch-psychiatrisch": "Depression",
      infektion: "Tuberkulose, verborgener Abszess, HIV"
    }
  },
  8: {
    format: "TANTE PIAV",
    topic: "Cholestatische Leberwerte und Husten",
    summary: "Ab 06:05 strukturiert das Labormuster die Liste. Metastasen und Hyponatriämie scheinen zunächst zu einem Bronchialkarzinom zu passen.",
    at: "29:01",
    outcome: "Eine Magenbiopsie weist stattdessen auf ein metastasiertes malignes Melanom hin.",
    axes: {
      trauma: "Stumpfes Bauchtrauma",
      autoimmun: "Autoimmunhepatitis, systemische Autoimmunerkrankung",
      neoplastisch: "Leberzellkarzinom, Metastasen etwa von Darm, Lunge, Brust oder Melanom",
      "toxisch-medikamentoes": "Alkohol, Medikamente, Pilzgifte",
      "endokrin-metabolisch": "Fettleber",
      infektion: "Virushepatitis",
      angeboren: "Morbus Wilson, Hämochromatose, Alpha-1-Antitrypsin-Mangel",
      "vaskulaer-kardiovaskulaer": "Lebervenenthrombose, Stauungsleber bei Herzinsuffizienz"
    }
  },
  9: {
    format: "Methode",
    topic: "Mustererkennung und Denkfehler",
    summary: "Am Buch „How Doctors Think“ von Jerome Groopman erzählen die beiden, wie sich ihr gemeinsamer Unterricht und der Podcast entwickelten.",
    at: "24:11",
    outcome: "Die Liste dient als bewusste Pause bei schwierigen Fällen. Sie ersetzt nicht die anschließende Gewichtung.",
    axes: {}
  },
  10: {
    format: "TANTE PIAV",
    topic: "Nykturie und Tagesmüdigkeit",
    summary: "Ab 08:20 geht es um Urinmenge, Blasenfunktion und Schlaf. Ab 37:14 erweitern die beiden das N ausdrücklich um Neurologie, etwa Parkinson.",
    at: "44:49",
    outcome: "Das Screening spricht für eine ausgeprägte Schlafapnoe. Ob sie die Nykturie vollständig erklärt, ist damit noch nicht entschieden.",
    axes: {
      trauma: "Schädel-Hirn-Trauma mit Hypophysenschädigung",
      autoimmun: "Autoimmune Hypophysitis",
      neoplastisch: "Tumorbedingte Hyperkalzämie",
      "toxisch-medikamentoes": "Diuretika, Alkohol, Tolvaptan, Lithium",
      "endokrin-metabolisch": "Diabetes mellitus, Diabetes insipidus, Hyperkalzämie",
      "psychosomatisch-psychiatrisch": "Primäre Polydipsie",
      infektion: "Harnwegsinfekt, zentrale Infektion",
      angeboren: "Angeborener ADH-Mangel, tubuläre Erkrankungen",
      "vaskulaer-kardiovaskulaer": "Herzinsuffizienz mit nächtlicher Flüssigkeitsverschiebung"
    }
  },
  11: {
    format: "TANTE PIAV",
    topic: "Neue diffuse Knochenschmerzen und Diabetes",
    summary: "Ab 09:21 werden lokale und generalisierte Ursachen getrennt. Erst ein zufälliger Hypophysenbefund verknüpft die neuen Beschwerden.",
    at: "40:50",
    outcome: "Die Konstellation mit deutlich erhöhtem IGF-1 führt zur Akromegalie.",
    axes: {
      trauma: "Frakturen, Überlastung",
      neoplastisch: "Knochenmetastasen, Myelom, Lymphom, Hypophysentumor",
      "toxisch-medikamentoes": "Glukokortikoide und Knochenstoffwechsel",
      "endokrin-metabolisch": "Osteomalazie, Vitamin-D-Mangel, Sexualhormonmangel, Cushing-Syndrom, Akromegalie",
      infektion: "Osteomyelitis",
      angeboren: "Osteogenesis imperfecta, erbliche Rachitisformen",
      "vaskulaer-kardiovaskulaer": "Aseptische Knochennekrose"
    }
  },
  12: {
    format: "Fall",
    topic: "Resistente Hypertonie mit Hypokaliämie",
    summary: "Statt alle Buchstaben zu durchlaufen, grenzen die beiden über die Kombination von Blutdruck und Kalium ein.",
    at: "30:50",
    outcome: "Primärer Hyperaldosteronismus. Die Frage nach ein- oder beidseitiger Produktion ist davon zu trennen.",
    axes: {
      "toxisch-medikamentoes": "Lakritzkonsum",
      "endokrin-metabolisch": "Primärer Hyperaldosteronismus, Cushing-Syndrom",
      "vaskulaer-kardiovaskulaer": "Nierenarterienstenose"
    }
  },
  13: {
    format: "Methode",
    topic: "Leitlinien und individuelle Ziele",
    summary: "Was tun, wenn Leitlinien konkurrieren oder zum Einzelfall nicht passen? Die beiden stellen die gemeinsame Entscheidung in den Mittelpunkt.",
    at: "47:24",
    outcome: "Eine Empfehlung gibt einen Rahmen. Entscheidend bleibt, welches Ziel für den einzelnen Menschen zählt.",
    axes: {}
  },
  14: {
    format: "Fall",
    topic: "Erhöhte Glukose unter Budesonid",
    summary: "Die Befunde scheinen zu einem Cushing-Syndrom zu passen. Die Autoren vergleichen die Hypothese mit Medikamenteneffekt und familiärer Belastung.",
    at: "17:15",
    outcome: "Die Cortisolsuppression spricht gegen den favorisierten endogenen Hypercortisolismus. Am plausibelsten erscheint Typ-2-Diabetes.",
    axes: {
      "toxisch-medikamentoes": "Systemischer Effekt von Budesonid",
      "endokrin-metabolisch": "Endogenes Cushing-Syndrom, Typ-2-Diabetes"
    }
  },
  15: {
    format: "Studie",
    topic: "Blutdruckziele bei Typ-2-Diabetes",
    summary: "Besprochen wird, welche Ereignisse den kombinierten Endpunkt einer Blutdruckstudie bestimmen.",
    at: "08:35",
    outcome: "Die Autoren unterscheiden den Gruppenunterschied beim Gesamtendpunkt vom absoluten Nutzen und möglichen Schäden für Einzelne.",
    axes: {}
  },
  16: {
    format: "TANTE PIAV",
    topic: "Zunehmende Halsschmerzen",
    summary: "Ab 05:08 weitet sich der Blick vom Rachen auf den gesamten Hals. Die genaue Schmerzlokalisation verändert die Prioritäten.",
    at: "30:14",
    outcome: "Endokrinologisch bestätigte subakute Thyreoiditis de Quervain.",
    axes: {
      trauma: "Fremdkörper, Intubationsverletzung, Beschleunigungstrauma",
      autoimmun: "Autoimmune Schilddrüsen- und Speicheldrüsenerkrankungen",
      neoplastisch: "Oropharynx- und Schilddrüsenkarzinome, Lymphom",
      "toxisch-medikamentoes": "Agranulozytose unter Metamizol",
      "endokrin-metabolisch": "Schmerzhafte Schilddrüsenentzündung",
      "psychosomatisch-psychiatrisch": "Globusgefühl mit Krankheitsangst",
      infektion: "Virusinfekt, Streptokokkentonsillitis, EBV",
      angeboren: "Mediane oder laterale Halszyste",
      "vaskulaer-kardiovaskulaer": "Dissektion einer Halsarterie"
    }
  },
  17: {
    format: "Studie",
    topic: "Statine und kardiovaskuläres Risiko",
    summary: "Die beiden vergleichen Studiendaten, LDL-Zielwerte und den Unterschied zwischen relativer und absoluter Risikoreduktion.",
    at: "58:23",
    outcome: "Das Ausgangsrisiko ist Teil der Nutzenabwägung. Ein Risikorechner allein beantwortet die individuelle Frage nicht.",
    axes: {}
  },
  18: {
    format: "TANTE PIAV",
    topic: "Unterzuckerungsgefühl nach Essenspausen",
    summary: "Ab 08:39 werden Hypoglykämien mit und ohne Diabetes sortiert. Entscheidend ist, ob Beschwerden und niedrige Glukose zeitlich zusammenfallen.",
    at: "32:36",
    outcome: "Eine verzögerte Insulinantwort wird diskutiert. Keine eindeutige Krankheitsdiagnose für die geschilderten Episoden.",
    axes: {
      trauma: "Schwere Leberverletzung als theoretische Überlegung",
      autoimmun: "Antikörper gegen Insulin oder Insulinrezeptoren",
      neoplastisch: "Insulinom, ausgedehnter Leberbefall, hormonaktive Tumoren",
      "toxisch-medikamentoes": "Insulin, Sulfonylharnstoffe, Alkohol bei Nahrungskarenz",
      "endokrin-metabolisch": "Nebenniereninsuffizienz, Wachstumshormonmangel",
      "psychosomatisch-psychiatrisch": "Artifiziell ausgelöste Hypoglykämie",
      infektion: "Sepsis, schwere Malaria",
      angeboren: "Glykogenspeicherkrankheiten"
    }
  },
  19: {
    format: "Studie",
    topic: "Lipidsenkung über Statine hinaus",
    summary: "Hörerfragen führen von der Abgrenzung zwischen Primär- und Sekundärprävention über Bildgebung und Lipoprotein(a) zu weiteren Wirkstoffen.",
    at: "30:39",
    outcome: "Die beiden diskutieren, welche Zusatzinformation oder Therapie eine Entscheidung tatsächlich verändern würde.",
    axes: {}
  },
  20: {
    format: "Fall",
    topic: "Akut rotes und geschwollenes Handgelenk",
    summary: "Die beiden wählen ausdrücklich ein anderes Raster: Beginn, Zahl und Verteilung der betroffenen Gelenke. Die vorausgegangene Diarrhö verändert die Gewichtung.",
    at: "26:34",
    outcome: "Eine reaktive Arthritis nach Darminfekt erscheint am wahrscheinlichsten. Ein bestimmter Erreger ist damit nicht bewiesen.",
    axes: {
      "endokrin-metabolisch": "Gicht und CPPD-Kristallarthritis",
      infektion: "Septische Arthritis; Darminfekt als Auslöser reaktiver Arthritis"
    }
  },
  21: {
    format: "Fall",
    topic: "Hypertensive Krise während einer Operation",
    summary: "Der histologische Schilddrüsenbefund und beidseitige Nebennierenraumforderungen verbinden zunächst getrennte Hinweise.",
    at: "20:54",
    outcome: "Besprochen wird eine multiple endokrine Neoplasie Typ 2 mit Phäochromozytom und medullärem Schilddrüsenkarzinom.",
    axes: {
      neoplastisch: "Medulläres Schilddrüsenkarzinom, Phäochromozytom",
      "endokrin-metabolisch": "Katecholaminexzess, Hyperparathyreoidismus",
      angeboren: "MEN 2",
      "vaskulaer-kardiovaskulaer": "Nierenarterienstenose bei fibromuskulärer Dysplasie"
    }
  },
  22: {
    format: "Beobachtung",
    topic: "Verschlucken, Schläfrigkeit, Hörgeräte und Steppergang",
    summary: "Beim Verschlucken wird unter anderem Parkinson erwogen, bei Schläfrigkeit eine Schlafapnoe. Weitere Alltagsszenen betreffen Hörminderung und neurologische Gangbilder.",
    at: "49:06",
    outcome: "Ohne Anamnese und Untersuchung bleiben es Hypothesen. Keine der beobachteten Personen erhält hier eine Diagnose.",
    axes: {}
  },
  23: {
    format: "Fall",
    topic: "Insulinmangel trotz negativer Autoantikörper",
    summary: "Klinischer Verlauf, Familienanamnese und Labor sprechen nicht durchgehend für denselben Diabetestyp. Eine vollständige Liste wird rückblickend als Alternative erwähnt.",
    at: "34:20",
    outcome: "Die Autoren gewichten den ausgeprägten Insulinmangel stärker als den negativen Antikörperbefund. Ein antikörpernegativer Typ 1 bleibt plausibel.",
    axes: {
      autoimmun: "Autoimmuner Typ-1-Diabetes",
      neoplastisch: "Pankreaskarzinom als Vergleichsfall",
      "endokrin-metabolisch": "Typ-2-Diabetes, idiopathischer Typ 1; sekundär auch Cushing-Syndrom und Akromegalie"
    }
  },
  24: {
    format: "Studie",
    topic: "Albuminurie bei Diabetes und Nierenkrankheit",
    summary: "Finerenon und Empagliflozin werden einzeln und kombiniert verglichen. Die Diskussion trennt Messgröße und klinisches Ziel.",
    at: "01:19",
    outcome: "Eine Änderung der Albuminurie ist nicht dasselbe wie ein Nachweis weniger klinischer Ereignisse.",
    axes: {}
  },
  25: {
    format: "TANTE PIAV",
    topic: "Akute symmetrische Polyarthritis",
    summary: "Ab 06:26 prüfen die beiden, welche Erklärung zu den vielen betroffenen Gelenken und zur fehlenden Besserung passt.",
    at: "25:05",
    outcome: "Die Abklärung auf sexuell übertragbare Infektionen ergibt eine Syphilis. Eine zuvor nachrangige Möglichkeit wird entscheidend.",
    axes: {
      autoimmun: "Entzündlich-rheumatische Erkrankungen, Polymyalgia rheumatica als wenig passendes Muster",
      neoplastisch: "Tumorassoziierte Beschwerden",
      "toxisch-medikamentoes": "Medikamentenreaktion",
      "endokrin-metabolisch": "Hypothyreose als Vergleich bei Gelenkschmerz",
      infektion: "Syphilis, septische, virale oder postinfektiöse Arthritis"
    }
  },
  26: {
    format: "Methode",
    topic: "Vorzeitige Festlegung und Denkfehler",
    summary: "Im Gespräch mit Matthias Janneck geht es darum, wie die erste Vermutung die weitere Informationssuche steuert.",
    at: "01:06:42",
    outcome: "Die Autoren empfehlen, mehrere Alternativen bewusst zu gewichten und nach widersprechenden Befunden zu suchen.",
    axes: {}
  },
  27: {
    format: "TANTE PIAV",
    topic: "Schmerzloser Ikterus und Gewichtsverlust",
    summary: "Ab 02:18 wird die erste Tumorhypothese mit anderen Erklärungen verglichen. Später geht es um die Entscheidung für eine belastende Operation.",
    at: "23:38",
    outcome: "Eine Pankreasraumforderung mit Gallenstau führt zur Behandlung eines Pankreaskarzinoms. Die Entscheidung über die Operation ist eine eigene Frage.",
    axes: {
      autoimmun: "Autoimmunhepatitis und primär biliäre Cholangitis im Vergleich",
      neoplastisch: "Pankreaskarzinom, hiläres Cholangiokarzinom, Lebertumor, Metastasen",
      "toxisch-medikamentoes": "Medikamentös bedingte Cholestase",
      infektion: "Virushepatitis, CMV und EBV",
      "vaskulaer-kardiovaskulaer": "Lebervenenthrombose"
    }
  },
  28: {
    format: "Methode",
    topic: "Zuhören und ärztliche Beziehung",
    summary: "An Bernard Lowns „Die verlorene Kunst des Heilens“ diskutieren die Autoren, was in einer technisch orientierten Medizin verloren gehen kann.",
    at: "48:17",
    outcome: "Bewusstes Ausredenlassen kann Informationen erschließen, für die eine frühe Unterbrechung keinen Raum lässt.",
    axes: {}
  },
  29: {
    format: "Fall",
    topic: "Einzelner positiver Keimnachweis beim Prothesenwechsel",
    summary: "Wie stark verändert ein positives Resultat das Bild nach mehreren negativen Vorbefunden? Die Autoren rechnen mit Prätestwahrscheinlichkeit und Likelihood Ratios.",
    at: "42:25",
    outcome: "Eine periprothetische Infektion wird als wenig wahrscheinlich eingeschätzt, nicht als unmöglich. Kontamination bleibt eine alternative Erklärung.",
    axes: {
      infektion: "Periprothetische Infektion versus Kontamination der Probe"
    }
  },
  30: {
    format: "Methode",
    topic: "Nierenzysten und Angst vor Dialyse",
    summary: "Eine beiläufige Prognose nach einem Zufallsbefund steht am Beginn der Diskussion über Nocebo-Effekte.",
    at: "01:48",
    outcome: "Eine mögliche Erkrankung ist keine sichere Vorhersage des individuellen Verlaufs. Die Formulierung prägt das Erleben der Betroffenen.",
    axes: {}
  },
  31: {
    format: "TANTE PIAV",
    topic: "Hyperkalzämie bei eingeschränkter Nierenfunktion",
    summary: "Ab 05:25 werden Ursachen sortiert. Der Blick auf das supprimierte Parathormon und die beiden Vitamin-D-Messgrößen korrigiert die erste Gewichtung.",
    at: "20:24",
    outcome: "Als plausibelste Erklärung schildern die Autoren eine Vitamin-D-Überversorgung. Der Einnahmeplan wird erneut geprüft.",
    axes: {
      autoimmun: "Sarkoidose als granulomatöse Erkrankung im erweiterten immunologischen Feld",
      neoplastisch: "Multiples Myelom, PTHrP-bildende Tumoren",
      "toxisch-medikamentoes": "Vitamin-D-Präparate, Calcium, Thiazide, Lithium",
      "endokrin-metabolisch": "Primärer Hyperparathyreoidismus, Hyperthyreose",
      infektion: "Tuberkulose"
    }
  },
  32: {
    format: "Gespräch",
    topic: "Gewichtsverlust trotz Hunger und vermehrtem Trinken",
    summary: "Eine tierärztliche Fallgeschichte eröffnet das Gespräch mit Christiane Reichel-Saar über Diagnostik ohne direkte sprachliche Anamnese.",
    at: "37:05",
    outcome: "Im tiermedizinischen Beispiel rückt die Schilddrüse statt Diabetes in den Vordergrund. Keine Übertragung dieses Falls in die humanmedizinische Liste.",
    axes: {}
  },
  33: {
    format: "TANTE PIAV",
    topic: "Frühe Hypertonie, Proteinurie und Mikrohämaturie",
    summary: "Ab 06:17 besprechen die Autoren unter N ausdrücklich auch nephrologische Ursachen. Das Urinsediment verändert die Richtung der Suche.",
    at: "28:54",
    outcome: "Bioptisch gesicherte IgA-Nephropathie als Erklärung der sekundären Hypertonie.",
    axes: {
      trauma: "Nierenkompression nach Trauma als theoretische Möglichkeit",
      autoimmun: "Immunglobulin-A-Nephropathie, Glomerulonephritis",
      "toxisch-medikamentoes": "Medikamente, Lakritz",
      "endokrin-metabolisch": "Primärer Hyperaldosteronismus, Cushing-Syndrom, Phäochromozytom, Hyperthyreose",
      "psychosomatisch-psychiatrisch": "Stress als Einfluss auf Messwerte",
      angeboren: "Familiäre Zystennieren",
      "vaskulaer-kardiovaskulaer": "Nierenarterienstenose, fibromuskuläre Dysplasie"
    }
  },
  34: {
    format: "Methode",
    topic: "Husten, Fieber und Tachykardie",
    summary: "An der Frage nach einer Pneumonie wird die Wahrscheinlichkeit vor der Untersuchung mit der Aussagekraft eines Tests verknüpft.",
    at: "46:41",
    outcome: "Praxis und Klinik sehen unterschiedliche Fallgruppen. Die Ausgangswahrscheinlichkeit muss zum jeweiligen Umfeld passen.",
    axes: {}
  },
  35: {
    format: "TANTE PIAV",
    topic: "Rasch zunehmende Luftnot",
    summary: "Ab 03:58 grenzt die Zeitachse die Möglichkeiten ein. Die Autoren vergleichen den klinischen Verdacht mit Scores und Bildgebung.",
    at: "19:39",
    outcome: "Das CT zeigt eine große beidseitige Lungenembolie. Ein zusätzlicher Befund am Brustbein ist im Gespräch nicht abschließend geklärt.",
    axes: {
      trauma: "Thoraxtrauma mit Pneumothorax",
      neoplastisch: "Bronchialkarzinom, Tumorkomplikationen",
      "toxisch-medikamentoes": "Diuretikum mit Elektrolytverlust und möglicher Arrhythmie",
      "endokrin-metabolisch": "Hyperthyreose",
      "psychosomatisch-psychiatrisch": "Hyperventilation, Belastungsreaktion",
      infektion: "Pneumonie",
      "vaskulaer-kardiovaskulaer": "Lungenembolie, akutes Koronarsyndrom, Herzinsuffizienz"
    }
  },
  36: {
    format: "Methode",
    topic: "Fehldiagnosen und organisatorische Fehler",
    summary: "Eigene Fehlentscheidungen und Versäumnisse zeigen, wie schwer es sein kann, einen Irrtum einzugestehen.",
    at: "50:35",
    outcome: "Die Autoren plädieren für gemeinsames Lernen und konkrete Änderungen im Ablauf statt bloßer Schuldzuweisung.",
    axes: {}
  },
  37: {
    format: "TANTE PIAV",
    topic: "Wiederholt erhöhtes Kalium bei Wohlbefinden",
    summary: "Ab 03:58 steht die breite Liste neben einer mechanistischen Einteilung. Ein Vergleich mit rasch getrenntem Plasma führt von der Niere zum Blutbild.",
    at: "33:20",
    outcome: "Pseudohyperkaliämie bei Polycythaemia vera. Die hohen Serumwerte spiegelten hier nicht den tatsächlichen Kaliumspiegel im Plasma wider.",
    axes: {
      trauma: "Rhabdomyolyse",
      autoimmun: "Autoimmunhämolyse",
      neoplastisch: "Zellzerfall, myeloproliferative Erkrankungen als Hintergrund eines Messartefakts",
      "toxisch-medikamentoes": "RAAS-Blocker, kaliumsparende Diuretika, Heparin, NSAR",
      "endokrin-metabolisch": "Nebenniereninsuffizienz, Hypoaldosteronismus, Azidose",
      infektion: "Sepsis mit Azidose oder Zellzerfall",
      angeboren: "Erbliche Störungen der Steroidsynthese",
      "vaskulaer-kardiovaskulaer": "Einblutung in die Nebennieren bei Gerinnungsstörung"
    }
  },
  38: {
    format: "Gespräch",
    topic: "Scham und Schuld nach Fehlern",
    summary: "Hans-Ulrich Schmidt unterscheidet mit den Autoren Scham über die eigene Person von der Verantwortung für eine Handlung.",
    at: "54:01",
    outcome: "Die Frage nach dem Umgang mit einem Fehler eröffnet andere Möglichkeiten als die alleinige Suche nach Schuldigen.",
    axes: {}
  },
  39: {
    format: "TANTE PIAV",
    topic: "Brustschmerz, Ergüsse und Gelenkbeschwerden",
    summary: "Nach der Akutabklärung verschiebt sich die Leitfrage zur Polyserositis unter Infliximab. Ab 10:40 wird die Liste neu gewichtet.",
    at: "32:09",
    outcome: "Das Behandlungsteam favorisiert einen medikamenteninduzierten Lupus. Tuberkulose bleibt eine wichtige Gegenhypothese.",
    axes: {
      autoimmun: "Systemischer Lupus, rheumatoide Arthritis, Vaskulitis",
      neoplastisch: "Paraneoplastische Serositis",
      "toxisch-medikamentoes": "Medikamenteninduzierter Lupus unter Infliximab",
      infektion: "Tuberkulose, Endokarditis",
      "vaskulaer-kardiovaskulaer": "Anfangs akutes Koronarsyndrom, Lungenembolie und Aortendissektion"
    }
  },
  40: {
    format: "Studie",
    topic: "LDL-Zielwerte in der Sekundärprävention",
    summary: "Die Autoren vergleichen zwei Zielwerte anhand einer Studie bei bereits bestehender kardiovaskulärer Erkrankung.",
    at: "30:17",
    outcome: "Die Aussage ist an die untersuchte Gruppe gebunden. Aus dieser Studie lässt sich kein Zielwert für die Primärprävention ableiten.",
    axes: {}
  },
  41: {
    format: "TANTE PIAV",
    topic: "Nachtschweiß, Leistungsknick und Gewichtsabnahme nach Infekt",
    summary: "Ab 03:28 entwickelt sich eine breite Liste. Erst der Herzklappenbefund lenkt die Aufmerksamkeit auf einen infektiösen Verlauf.",
    at: "26:43",
    outcome: "Echokardiografie und Blutkulturen führen zur infektiösen Endokarditis an einer Klappenprothese. Ab 28:31 nennen die Autoren Streptococcus sanguinis als Erreger.",
    axes: {
      autoimmun: "Lupus, Vaskulitiden, Sarkoidose als immunologische Überlegung",
      neoplastisch: "Lymphom, Leukämie, Nierenzell- oder Lungenkarzinom",
      "toxisch-medikamentoes": "Alkoholentzug, Antidepressiva",
      "endokrin-metabolisch": "Hyperthyreose, Diabetes",
      "psychosomatisch-psychiatrisch": "Depression, Angst und Panik",
      infektion: "Endokarditis, Myokarditis, Tuberkulose, EBV und CMV",
      "vaskulaer-kardiovaskulaer": "Herzinsuffizienz nach Myokarditis"
    }
  },
  42: {
    format: "Methode",
    topic: "Arthritis, Hautausschlag und Müdigkeit",
    summary: "Wie verändert sich die erste Vermutung bei gleichen Beschwerden, aber anderer Alters- oder Geschlechtsverteilung?",
    at: "45:13",
    outcome: "Gruppenunterschiede können die Ausgangswahrscheinlichkeit verändern, schließen eine Diagnose im Einzelfall aber nicht aus.",
    axes: {}
  },
  43: {
    format: "Fall",
    topic: "Nachtschweiß und Gewichtsverlust ohne Fieber",
    summary: "Die Autoren greifen die frühere Liste auf. Nach ergebnisloser Tumorsuche rücken Schmerzen und Einschränkungen des Schultergürtels in den Vordergrund.",
    at: "24:01",
    outcome: "Eine Polymyalgia rheumatica wird als Erklärung für Schmerzen und Funktionsverlust favorisiert. Der Nachtschweiß bleibt zunächst bestehen.",
    axes: {
      autoimmun: "Polymyalgia rheumatica",
      neoplastisch: "Malignom, Lymphom, bekannte Polycythaemia vera",
      "endokrin-metabolisch": "Hyperthyreose",
      infektion: "Infektionen als Alternative zur Tumorhypothese"
    }
  },
  44: {
    format: "Methode",
    topic: "Informelles Konsil bei Natrium- und Kaliumauffälligkeiten",
    summary: "An Beispielen wie Hyponatriämie unter Thiaziden und erhöhtem Kalium bei eingeschränkter Nierenfunktion wird deutlich, wie viel Kontext bei kurzen Rückfragen fehlt.",
    at: "47:13",
    outcome: "Rückfragen zu Medikamenten, Messbedingungen und Verantwortung gehören zum Austausch. Kein gemeinsamer Abschlussbefund für die Beispiele.",
    axes: {}
  },
  45: {
    format: "Beobachtung",
    topic: "Glukosesensor, auffällige Atmung, Beinverband und Ödeme",
    summary: "Beim Zusammenspiel von Atemarbeit und Ödemen werden unter anderem Rechtsherzinsuffizienz, COPD und Schlafapnoe erwogen. In einer anderen Szene geht es um einen Glukosesensor.",
    at: "41:49",
    outcome: "Ein später sichtbarer Insulinpen lässt die Autoren Typ 1 favorisieren. Weder der Diabetestyp noch die übrigen Diagnosen sind durch den Anblick gesichert.",
    axes: {}
  },
  46: {
    format: "Gespräch",
    topic: "Schluckbeschwerden, Gewichtsverlust und familiäre Belastung",
    summary: "Mit Hans-Ulrich Schmidt besprechen die Autoren, wie die Erkrankung eines Angehörigen den Blick auf eigene Symptome beeinflussen kann.",
    at: "34:54",
    outcome: "Es bleibt eine Abwägung, keine gesicherte psychogene Diagnose. Der biografische Zusammenhang schließt eine organische Ursache nicht aus.",
    axes: {}
  },
  47: {
    format: "Fall",
    topic: "Steigende Glukose nach Nieren-Pankreas-Transplantation",
    summary: "Insulinresistenz und mögliche Sekretionsschwäche erschweren die Einordnung. Für diese Kombination fehlen den Gesprächspartnern direkt übertragbare Studiendaten.",
    at: "37:37",
    outcome: "Die Entscheidung bleibt in dieser Folge offen. Die Autoren kündigen an, nach einem Gespräch mit der Patientin darüber zu berichten.",
    followUp: {
      number: 49, at: "01:33",
      text: "Die Patientin und ihr Arzt entscheiden sich gemeinsam für einen GLP-1-Rezeptoragonisten. Berichtet wird eine Einzelfallentscheidung, kein Wirksamkeitsnachweis und keine allgemeine Empfehlung."
    },
    axes: {
      "endokrin-metabolisch": "Insulinresistenz, eingeschränkte Insulinsekretion"
    }
  },
  48: {
    format: "Studie",
    topic: "Statine ab 70 in der Primärprävention",
    summary: "Die Autoren lesen die STAREE-Ergebnisse getrennt nach kardiovaskulären Ereignissen und einem Leben ohne schwere Einschränkungen.",
    at: "09:04",
    outcome: "Sie unterscheiden den möglichen Vorteil bei einzelnen Ereignissen von einem nachgewiesenen Gewinn an Lebenszeit oder Selbstständigkeit.",
    axes: {}
  },
  49: {
    format: "TANTE PIAV",
    topic: "Fieber und flammende Rötung am Unterschenkel",
    summary: "Ab 06:26 prüfen die Autoren Alternativen zur spontanen Vermutung. Anschließend verändert ein Foto die Sicherheit der Einschätzung.",
    at: "50:55",
    outcome: "Das klinische Bild wird als Erysipel eingeordnet. Die Diskussion zeigt auch die Grenzen einer Blickdiagnose.",
    axes: {
      trauma: "Kleine Hautverletzung als Eintrittspforte",
      autoimmun: "Vaskulitis, Dermatomyositis als wenig passendes Muster",
      neoplastisch: "Tumorassoziierte Thrombose oder Thrombophlebitis",
      "toxisch-medikamentoes": "Kontaktdermatitis",
      "endokrin-metabolisch": "Prätibiales Myxödem als entfernte Alternative",
      infektion: "Erysipel, nekrotisierende Fasziitis, septische Embolisation",
      "vaskulaer-kardiovaskulaer": "Tiefe Beinvenenthrombose, Stauungsdermatitis"
    }
  },
  50: {
    format: "Methode",
    topic: "Anamnese und Gesprächsführung",
    summary: "Was über die reine Faktensammlung hinausgeht: Die Art des Erzählens zeigt Erwartungen, Sorgen und die Bedeutung einer Erkrankung im Alltag.",
    at: "38:18",
    outcome: "Die Anamnese ist zugleich diagnostische Informationsquelle und Grundlage einer tragfähigen Beziehung.",
    axes: {}
  },
  51: {
    format: "TANTE PIAV",
    topic: "Chronische Diarrhö, niedrige Stuhlelastase und Diabetes",
    summary: "Ab 04:54 wird die Diarrhö aufgeschlüsselt. Eine einzige Pankreaserkrankung scheint zunächst beide Probleme zu erklären, trägt aber nicht alle Befunde.",
    at: "30:58",
    outcome: "Die Antikörper sprechen für autoimmunen Typ-1-Diabetes. Für die Diarrhö bleibt die Ursache offen; ab 39:23 wird eine bakterielle Fehlbesiedlung diskutiert.",
    followUp: { number: 53, at: "01:44", text: "Zur Diarrhö sind Hinweise aus der Hörerschaft eingegangen. Die Ursache bleibt offen." },
    axes: {
      trauma: "Folge eines operativen Eingriffs",
      autoimmun: "Morbus Crohn, Zöliakie, mikroskopische Kolitis, Typ-1-Diabetes",
      neoplastisch: "Neuroendokriner Tumor, Kolonkarzinom",
      "toxisch-medikamentoes": "Metformin als Vergleich, Protonenpumpenhemmer",
      "endokrin-metabolisch": "Autonome diabetische Neuropathie, pankreopriver Diabetes als verworfene Gesamterklärung",
      "psychosomatisch-psychiatrisch": "Stressreaktion, artifiziell ausgelöste Beschwerden",
      infektion: "Bakterielle Fehlbesiedlung, Abgrenzung zu akuten Darminfekten",
      angeboren: "Hereditäre Amyloidose als seltene Überlegung",
      "vaskulaer-kardiovaskulaer": "Mesenteriale Ischämie als wenig passende Alternative"
    }
  },
  52: {
    format: "Methode",
    topic: "Checklisten und Patientensicherheit",
    summary: "Anhand von Atul Gawandes „The Checklist Manifesto“ übertragen Krenz und Klinge Erfahrungen aus Luftfahrt und OP auf die Praxis.",
    at: "43:26",
    outcome: "Die Autoren interessieren sich für kurze, situationsbezogene Prüfpunkte, etwa bei der Hochdruckabklärung, und für ein gemeinsames Innehalten.",
    axes: {}
  },
  53: {
    format: "TANTE PIAV",
    topic: "Wiederkehrende Bewusstlosigkeit im höheren Alter",
    primarySymptom: "synkope-kollaps",
    summary: "Viermal verliert eine ältere Frau kurz das Bewusstsein. Sie kommt rasch zu sich, fühlt sich danach aber noch lange unwohl. Ab 06:28 gehen Krenz und Klinge das Schema durch. Ab 40:33 wägen sie vor allem einen epileptischen Anfall, eine orthostatische Synkope und eine Bradyarrhythmie gegeneinander ab.",
    at: "49:34",
    outcome: "Am ehesten vermuten die beiden eine orthostatische Synkope. Dafür sprechen Schwindel beim Aufstehen und wiederholt niedrige Blutdruckwerte zu Hause, bei Hitze und unter einem Thiazid. Eine Bestätigung durch Messung im Liegen und Stehen wird nicht berichtet. Unauffällige Langzeit-EKGs ohne passendes Ereignis schließen eine intermittierende Rhythmusstörung nicht aus.",
    axes: {
      trauma: "Nach einem Sturz an ein chronisches Subduralhämatom denken. War die Verletzung Ursache oder Folge der Bewusstlosigkeit?",
      autoimmun: "Seltene autonome Störungen, etwa beim Guillain-Barré-Syndrom oder einer autoimmunen autonomen Ganglionopathie",
      neoplastisch: "Als zusätzliches kleines „n“: Ein Vorhofmyxom kann den Blutfluss im Herzen zeitweise behindern.",
      "toxisch-medikamentoes": "Blutdrucksenker und Diuretika, sedierende Medikamente, Alkohol sowie Hypoglykämien unter Insulin oder Sulfonylharnstoffen",
      "endokrin-metabolisch": "Hypoglykämie, etwa bei Insulinom oder Nebenniereninsuffizienz, und schwere Hyponatriämie als andere Ursachen einer Bewusstseinsstörung",
      "psychosomatisch-psychiatrisch": "Funktionelle Anfälle mit scheinbarer Bewusstlosigkeit (psychogene Pseudosynkope), Panik und absichtlich herbeigeführte Hypoglykämie als getrennte Überlegungen",
      infektion: "Lyme-Karditis mit AV-Block. Sepsis oder Meningitis passen weniger gut zur raschen Erholung.",
      angeboren: "Long-QT-Syndrom, Brugada-Syndrom, hypertrophe obstruktive Kardiomyopathie und Wolff-Parkinson-White-Syndrom",
      "vaskulaer-kardiovaskulaer": "Orthostatische Hypotonie, Reflexsynkope etwa bei Husten oder Pressen, langsame oder schnelle Herzrhythmusstörungen, Aortenstenose, akutes Koronarsyndrom und Lungenembolie",
      zusatz: "In dieser Folge steht das große „N“ für Neurologie: epileptischer Anfall auch ohne beobachtete Krämpfe, autonome Dysfunktion bei Parkinson oder diabetischer Neuropathie. Ein Anfall ist keine Synkope."
    }
  }
};

const symptomsByEpisode = invertLinks(symptomEpisodes);
const causesByEpisode = invertLinks(causeEpisodes);

export const episodes = feed.map(item => {
  const note = notes[item.number];
  const symptoms = symptomsByEpisode.get(item.number) ?? [];
  if (note.primarySymptom) {
    symptoms.sort((a, b) => Number(b === note.primarySymptom) - Number(a === note.primarySymptom));
  }
  return { ...item, ...note, symptoms, causeIds: causesByEpisode.get(item.number) ?? [] };
});
export const latestEpisode = episodes[episodes.length - 1];
export type Episode = typeof episodes[number];

export const prompts: Record<PiavCategory, string> = {
  trauma: "Gab es eine Verletzung oder einen Eingriff? Passt der zeitliche Abstand?",
  autoimmun: "Welche Organe sind zusammen betroffen? Gibt es Hinweise auf systemische Entzündung?",
  neoplastisch: "Erklärt ein lokaler Prozess die Symptome, oder kommen Fernwirkungen und Blutbildveränderungen hinzu?",
  "toxisch-medikamentoes": "Was wurde begonnen, verändert oder abgesetzt? Auch frei verkäufliche Mittel und Genussmittel erfragen.",
  "endokrin-metabolisch": "Passen Glukose, Elektrolyte, Organfunktion und hormonelle Regelkreise zusammen?",
  "psychosomatisch-psychiatrisch": "Welche positiven Hinweise sprechen für psychische Belastung? Welche körperlichen Befunde bleiben erklärungsbedürftig?",
  infektion: "Wie passen Verlauf, Exposition, Abwehrlage und möglicher Infektionsherd zusammen?",
  angeboren: "Gibt es Hinweise in der Familiengeschichte oder ein ungewöhnliches Alter bei Beginn?",
  "vaskulaer-kardiovaskulaer": "Passen Beginn und Verteilung zu Ischämie, Embolie, Blutung oder Stauung?"
};

export const reasoningSteps = [
  { title: "Problem präzisieren", text: "Zeitverlauf und Ort klären: Hals ist nicht gleich Rachen. Nykturie bedeutet nicht automatisch Polyurie.", refs: [10, 16, 50] },
  { title: "Gefahr und Messfehler unterscheiden", text: "Welche zeitkritische Alternative fehlt? Passt der Messwert zum Befund? Ein möglicher Messfehler ist keine Entwarnung.", refs: [2, 35, 37, 49] },
  { title: "Alternativen gewichten", text: "Drei plausible Erklärungen und ihre Gegenargumente sammeln. Vorwissen, Versorgungssituation und Aussagekraft des nächsten Tests einbeziehen.", refs: [5, 26, 29, 34, 42, 53] },
  { title: "Den Rahmen erweitern", text: "Bei Bedarf Anatomie, Neurologie oder Nephrologie ergänzen. Nicht jedes Problem lässt sich unter einen Buchstaben oder eine einzige Diagnose zwingen.", refs: [10, 20, 33, 51, 53] },
  { title: "Die Ausgangslage ändern", text: "Welche Ursachen einer kurzen Bewusstlosigkeit würdest du mit 20 anders gewichten als mit 80 Jahren? Welche Rückfrage könnte mehr klären als eine weitere Untersuchung?", refs: [53] },
  { title: "Ergebnis hinterfragen", text: "Was widerspricht der Lieblingshypothese? Was bleibt offen? Dasselbe Leitsymptom kann je nach Begleitbefund zu unterschiedlichen Ergebnissen führen.", refs: [7, 8, 14, 31, 41, 43] },
  { title: "Entscheidung besprechen", text: "Die Ziele der Betroffenen, absolute Effekte, Unsicherheit und Grenzen der Übertragbarkeit gehören neben die Diagnose.", refs: [13, 15, 17, 19, 24, 30, 40, 47, 48] },
  { title: "Rückmeldung einholen", text: "Beobachtungen von gesicherten Befunden trennen, nachfragen und Irrtümer gemeinsam auswerten. Kurze Checklisten können eine Denkpause auslösen.", refs: [9, 22, 28, 32, 36, 38, 44, 45, 46, 52] }
];

// Editorial safety context, not attributed to the hosts.
export const contextNotes: Record<number, {text: string; label: string; url: string}> = {
  3: {
    text: "Verdacht auf eine Nebennierenkrise ist ein Notfall. Die geschilderte Einzelfallbehandlung ist kein Behandlungsschema.",
    label: "ESE / Endocrine Society",
    url: "https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency"
  },
  6: {
    text: "Fehlende Ketone im Urin allein schließen Typ-1-Diabetes nicht aus. Die Klassifikation stützt sich auf mehrere Befunde.",
    label: "NICE NG17",
    url: "https://www.nice.org.uk/guidance/ng17/chapter/recommendations"
  },
  35: {
    text: "Ein klinischer Score schätzt die Wahrscheinlichkeit. Er ersetzt bei Verdacht auf Lungenembolie nicht die dringliche Diagnostik.",
    label: "NICE NG158",
    url: "https://www.nice.org.uk/guidance/ng158/chapter/Recommendations"
  },
  37: {
    text: "Auch bei Wohlbefinden kann eine echte Hyperkaliämie gefährlich sein. Einen hohen Wert nicht ungeprüft als Messfehler deuten.",
    label: "UK Kidney Association",
    url: "https://guidelines.ukkidney.org/hyperkalaemia/"
  },
  46: {
    text: "Dysphagie ist ein Warnzeichen und erfordert zeitnahe medizinische Abklärung, auch bei psychosozialer Belastung.",
    label: "NICE NG12",
    url: "https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer"
  },
  53: {
    text: "Bei 117 älteren Menschen einer niederländischen Spezialambulanz wurden 212 mögliche Beiträge zur Synkope erfasst. Mehrere Ursachen konnten gleichzeitig vorliegen. Die Anteile sind keine Wahrscheinlichkeiten für diesen Einzelfall.",
    label: "Originalstudie: de Ruiter et al. (2018)",
    url: evidence.syncopeCohort.url
  }
};
