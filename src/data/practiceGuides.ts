import type { PracticeGuide } from "../types/symptom";

// Queries are explicit routes to examples, never predicates on individual patients.
// Each guide shares the safety advice and references of its symptom card.
export const dyspnea: PracticeGuide = {
  topic: "Atemnot",
  question: "Wann und wie hat sich die Atmung verändert?",
  presentations: [
    {
      id: "akut", label: "Plötzlich / neu",
      queries: ["Welche Ursachen kommen für plötzlich einsetzende Luftnot infrage?", "Plötzlich Luftnot", "Plötzliche Luftnot", "Plötzliche Atemnot", "Plötzlich einsetzende Luftnot", "Akute Atemnot", "Akut Luftnot", "Seit heute Luftnot", "Heute Luftnot", "Luftnot seit heute", "Luftnot seit gestern", "Atemnot seit gestern", "Neue Atemnot"],
      reasoning: "Bei plötzlichem Beginn zuerst Atemweg, Atmung und Kreislauf beurteilen. Einseitig fehlendes Atemgeräusch spricht für einen möglichen Pneumothorax, pleuritischer Schmerz oder eine neue Beinschwellung auch für eine Embolie.",
      next: "Atemfrequenz, SpO₂, Auskultation und EKG helfen, die Dringlichkeit und kardiale Ursachen einzuschätzen. Eine normale Sättigung schließt eine Embolie nicht aus.",
      causeIds: ["lungenembolie", "pneumothorax", "akutes-koronarsyndrom", "anaphylaxie"]
    },
    {
      id: "verschlechtert", label: "Akut schlechter",
      queries: ["Seit heute deutlich schlechter bei chronischer Dyspnoe", "Akut verschlechterte Atemnot", "Chronische Atemnot akut schlechter", "Plötzlich mehr Luftnot"],
      reasoning: "Eine bekannte Herz- oder Lungenerkrankung erklärt eine abrupte Verschlechterung nicht automatisch. Wie groß ist der Unterschied zum üblichen Zustand? Auf Infekt, Stauung und neue Emboliezeichen achten.",
      next: "Vitalwerte und Atemarbeit neu beurteilen. Fieber und fokale Befunde lenken zur Pneumonie, Orthopnoe und rasche Gewichtszunahme zur Dekompensation. Beides kann zusammen auftreten.",
      causeIds: ["atemwegsinfekt-pneumonie", "herzinsuffizienz", "lungenembolie", "copd"]
    },
    {
      id: "chronisch", label: "Seit Monaten",
      queries: ["Chronische Atemnot", "Atemnot seit Monaten", "Zunehmende Atemnot seit Monaten", "Seit Monaten Luftnot", "Chronische Belastungsdyspnoe"],
      reasoning: "Was war früher möglich, was heute? Verlauf, Rauchen, Expositionen, Liegen, Ödeme, Medikamente und psychische Belastung erfragen. Herz, Lunge und Anämie können gleichzeitig beitragen.",
      next: "Bei stabilem Verlauf je nach Verdacht Blutbild, EKG, Lungenfunktion und Thoraxbildgebung einordnen. Ein unauffälliger Einzelbefund beendet die Suche bei Zunahme nicht.",
      causeIds: ["herzinsuffizienz", "copd", "interstitielle-lungenerkrankung", "eisenmangelanaemie"]
    },
    {
      id: "belastung", label: "Bei Belastung",
      queries: ["Luftnot beim Treppensteigen", "Luftnot bei Treppensteigen", "Luftnot unter Belastung", "Atemnot bei Belastung", "Belastungsdyspnoe", "Luftnot beim Sport", "Atemnot beim Gehen"],
      reasoning: "Belastungsabhängigkeit sagt nichts über die Dauer. Seit wann, bei welcher Belastung und jetzt auch in Ruhe? Neue Beschwerden mit Brustdruck oder Synkope sofort abklären.",
      next: "Bei stabilem Verlauf sprechen wechselndes Giemen für eine mögliche Atemwegsobstruktion und ein Herzgeräusch für eine mögliche Klappenerkrankung. Lungenfunktion bzw. Echokardiografie klären unterschiedliche Fragen.",
      causeIds: ["asthma", "aortenstenose-strukturelle-herzerkrankung", "herzinsuffizienz", "eisenmangelanaemie"]
    },
    {
      id: "oedeme", label: "Mit Ödemen",
      queries: ["Luftnot und Ödeme", "Luftnot mit Ödemen", "Luftnot und geschwollene Beine", "Luftnot, Ödeme und neue Medikamente", "Luftnot, Ödeme und neue Medikation", "Ältere Person mit Luftnot, Ödemen und neuer Medikation", "Luftnot mit Ödemen nach Medikamentenwechsel"],
      reasoning: "Einseitige neue Schwellung mit akuter Luftnot ist ein Notfall: Lungenembolie mitdenken. Beidseitige Ödeme mit Orthopnoe können zu Stauung passen. Bei älteren Menschen auch mehrere Ursachen nebeneinander prüfen.",
      next: "Zeitbezug zu neuer Medikation, Gewichtsverlauf, Herz- und Nierenbefund vergleichen. Medikamentenbedingte Beinödeme erklären die Luftnot nicht zwingend.",
      causeIds: ["lungenembolie", "herzinsuffizienz"],
      relatedSymptomId: "gewichtszunahme-oedeme", relatedPresentationId: "luftnot"
    }
  ]
};

export const cough: PracticeGuide = {
  topic: "Husten",
  question: "Was begleitet den Husten?",
  neutralQueries: ["Husten mit Fieber"],
  presentations: [
    {
      id: "akut", label: "Neu aufgetreten",
      queries: ["Akuter Husten", "Husten seit gestern", "Husten nach Verschlucken"],
      reasoning: "Fieber, beschleunigte Atmung oder auffällige Auskultation erhöhen den Verdacht auf Pneumonie. Bei plötzlichem Beginn nach Verschlucken auch an Aspiration denken.",
      next: "Bei ambulantem Atemwegsinfekt machen normale Vitalzeichen zusammen mit unauffälligem Lungenbefund eine Pneumonie weniger wahrscheinlich. Bei Immunsuppression nicht darauf verlassen. Bei Verschlechterung neu beurteilen.",
      causeIds: ["atemwegsinfekt-pneumonie", "fremdkoerper-atemwege", "asthma"]
    },
    {
      id: "atemweg", label: "Atemweg / Vitalzeichen",
      queries: ["Husten mit Stridor", "Husten und Stridor", "Husten mit Atemnot", "Husten und Atemnot", "Husten mit akuter Atemnot", "Husten mit Zyanose", "Husten mit Tachypnoe", "Husten mit Tachykardie", "Husten mit erhöhtem Puls", "Husten und schnelle Atmung", "Husten mit Fieber und Kreislaufproblemen", "Husten mit Fieber und Instabilität"],
      reasoning: "Neuer Stridor kann eine Verlegung der oberen Atemwege anzeigen. Akute Atemnot mit Zyanose, Erschöpfung oder instabilem Kreislauf erfordert sofortige Notfallversorgung.",
      next: "Atemweg und Atemarbeit zuerst beurteilen, nicht auf Routinediagnostik warten. Tachypnoe und Tachykardie können auch zu schwerem Infekt oder Embolie passen.",
      causeIds: ["fremdkoerper-atemwege", "atemwegsinfekt-pneumonie", "lungenembolie"],
      relatedSymptomId: "dyspnoe-luftnot"
    },
    {
      id: "schmerz", label: "Brustschmerz",
      queries: ["Husten mit Thoraxschmerz", "Husten und Brustschmerzen", "Brustschmerz beim Husten", "Husten mit akutem Thoraxschmerz", "Husten mit akuten Thoraxschmerzen", "Husten und akuter Thoraxschmerz"],
      reasoning: "Akuten Thoraxschmerz nicht vorschnell als Hustenfolge werten. Bei Luftnot oder Tachykardie auch Embolie und Pneumothorax bedenken.",
      next: "Atmung und Kreislauf sofort beurteilen. Bei Druck oder Enge auch eine akute kardiale Ursache prüfen, selbst wenn ein Atemwegsinfekt bekannt ist.",
      causeIds: ["lungenembolie", "pneumothorax", "atemwegsinfekt-pneumonie"],
      relatedSymptomId: "brustschmerz"
    },
    {
      id: "blut", label: "Bluthusten",
      queries: ["Bluthusten", "Husten mit Blut", "Hämoptysen", "Blut beim Husten"],
      reasoning: "Ist die Blutung tatsächlich aus den Atemwegen? Blutungsquelle und Ausmaß sofort klären. Bei starker Blutung, Atemnot oder Kreislaufstörung Notfallversorgung.",
      next: "Auch geringe Blutbeimengungen abklären. Je nach Verlauf an Infektion, Embolie oder Tumor denken. Medikamente mit Einfluss auf die Blutgerinnung erfragen.",
      causeIds: ["lungenembolie", "atemwegsinfekt-pneumonie", "bronchialkarzinom"]
    },
    {
      id: "stimme", label: "Heiserkeit",
      queries: ["Husten mit Heiserkeit", "Husten mit anhaltender Heiserkeit", "Anhaltende Heiserkeit bei Husten", "Husten und Heiserkeit", "Heiserkeit und Husten"],
      reasoning: "Vorübergehende Heiserkeit bei Infekt von anhaltender oder zunehmender Stimmveränderung unterscheiden. Bei längerem Husten ist Heiserkeit ein Warnzeichen, besonders mit Gewichtsverlust oder Tabakexposition.",
      next: "Heiserkeit über vier Wochen endoskopisch abklären (S2k 049-008, Empfehlung 3). Bei ernstem Verdacht früher zur HNO-Abklärung, bei Stridor oder akuter Atemnot sofort Notfallversorgung. Keine Wartefrist bei Warnzeichen.",
      causeIds: ["larynxkarzinom", "atemwegsinfekt-pneumonie", "bronchialkarzinom"]
    },
    {
      id: "anhaltend", label: "Anhaltend",
      queries: ["Chronischer Husten", "Husten seit Wochen", "Husten seit Monaten", "Anhaltender Husten"],
      reasoning: "Nach ACE-Hemmern, Rauch, Infektverlauf und Auslösern fragen. Bei Gewichtsverlust, Hämoptysen oder veränderter Stimme nicht bei der Annahme eines postinfektiösen Hustens stehen bleiben.",
      next: "Bei chronischem Husten gehören Thoraxröntgen und Lungenfunktion zur Basisabklärung. Sie beantworten unterschiedliche Fragen; fortbestehende Warnzeichen gezielt weiterverfolgen.",
      causeIds: ["arzneimittelnebenwirkung", "asthma", "copd", "bronchialkarzinom"]
    }
  ]
};

export const palpitations: PracticeGuide = {
  topic: "Palpitationen",
  question: "Stolpern in Ruhe, bei Belastung oder mit Bewusstseinsverlust?",
  presentations: [
    {
      id: "ruhe", label: "In Ruhe",
      queries: ["Herzstolpern in Ruhe", "Herzrasen in Ruhe", "Herzstolpern abends"],
      reasoning: "Einzelne Aussetzer oder anhaltend schneller Puls? Wahrgenommene Schläge sind noch kein Rhythmusnachweis. Medikamente, Stimulanzien, Stress, Anämie und Schilddrüse mitbedenken.",
      next: "EKG möglichst während der Episode. Ein normales Ruhe-EKG schließt eine anfallsweise Arrhythmie nicht aus. Aufzeichnungsdauer an der Häufigkeit der Beschwerden ausrichten.",
      causeIds: ["extrasystolie", "vorhofflimmern", "stimulanzien-koffein-medikamente", "hyperthyreose"]
    },
    {
      id: "belastung", label: "Bei Belastung",
      queries: ["Herzrasen bei Belastung", "Herzstolpern beim Sport", "Herzrasen unter Belastung", "Herzrasen mit Belastungsbeschwerden"],
      reasoning: "Passt der Puls zur Anstrengung oder setzt das Herzrasen abrupt ein? Belastungsabhängige Beschwerden mit Druckgefühl, Luftnot oder Beinahe-Ohnmacht erhöhen die Dringlichkeit.",
      next: "Stabilität und EKG zuerst. Nach Herzkrankheit und plötzlichem Herztod in der Familie fragen. Bei entsprechenden Hinweisen auch eine strukturelle Ursache abklären.",
      causeIds: ["supraventrikulaere-tachykardie", "ventrikulaere-tachykardie", "akutes-koronarsyndrom"]
    },
    {
      id: "synkope", label: "Mit Synkope",
      queries: ["Herzrasen mit Synkope", "Herzrasen mit Ohnmacht", "Herzstolpern und Ohnmacht", "Herzrasen und Bewusstlosigkeit"],
      reasoning: "Herzrasen unmittelbar vor einer Synkope kann auf eine bedrohliche Rhythmusstörung hinweisen. Auch nach Erholung dringend beurteilen, besonders bei Synkope unter Belastung.",
      next: "Bei anhaltender Bewusstseinsstörung oder Instabilität sofort Notfallversorgung. Sonst Ablauf, Fremdbeobachtung und EKG zusammenführen. Ein später normaler Puls reicht nicht zur Entwarnung.",
      causeIds: ["ventrikulaere-tachykardie", "tachyarrhythmie-bradyarrhythmie", "long-qt-syndrom"],
      relatedSymptomId: "synkope-kollaps"
    }
  ]
};

export const bloodPressure: PracticeGuide = {
  topic: "Blutdruck",
  question: "Erstmals erhöht oder trotz Behandlung?",
  presentations: [
    {
      id: "neu", label: "Neu gemessen",
      queries: ["Neu hoher Blutdruck", "Erstmals hoher Blutdruck", "Blutdruck neu erhöht", "Neu aufgetretener Bluthochdruck"],
      reasoning: "Bei Warnzeichen zuerst nach akuter Organschädigung fragen. Sonst Messbedingungen, Ruhe und passende Manschette prüfen. Einzelwerte und dauerhaft erhöhte Werte unterscheiden.",
      next: "Wiederholt standardisiert messen, möglichst mit 24-Stunden-Messung, alternativ geeigneten Heimmessungen bestätigen. Nach Medikamenten und Hinweisen auf eine Nierenerkrankung fragen.",
      causeIds: ["essenzielle-hypertonie", "medikamentoes-induzierte-hypertonie", "chronische-niereninsuffizienz"]
    },
    {
      id: "therapie", label: "Trotz Medikation",
      queries: ["Blutdruck trotz Tabletten hoch", "Hoher Blutdruck trotz Medikation", "Blutdruck hoch trotz Medikamente", "Blutdruck hoch trotz Medikamenten", "Blutdruck trotz Medikation erhöht", "Therapieresistente Hypertonie", "Schwer einstellbarer Blutdruck"],
      reasoning: "Anhaltend hohe Praxiswerte allein beweisen keine Therapieresistenz. Messung außerhalb der Praxis, Einnahme, Verträglichkeit und blutdrucksteigernde Substanzen klären.",
      next: "Nierenfunktion, Kalium und Hinweise auf Schlafapnoe prüfen. Auch bei normalem Kalium bleibt primärer Hyperaldosteronismus möglich.",
      causeIds: ["medikamentoes-induzierte-hypertonie", "chronische-niereninsuffizienz", "obstruktive-schlafapnoe", "primaerer-hyperaldosteronismus"]
    },
    {
      id: "kalium", label: "Kalium niedrig",
      queries: ["Hypertonie und Hypokaliämie", "Blutdruck hoch Kalium niedrig", "Blutdruck trotz Medikation erhöht Kalium niedrig", "Blutdruck trotz Tabletten hoch und Kalium niedrig", "Hoher Blutdruck und niedriges Kalium", "Hoher Blutdruck bei niedrigem Kalium", "Hypertonie mit Hypokaliämie"],
      reasoning: "Hypokaliämie kann unter Diuretika auftreten, erhöht aber auch den Verdacht auf primären Hyperaldosteronismus. Bei schwerer Hypokaliämie oder Rhythmusstörungen akut beurteilen.",
      next: "Aldosteron und Renin gemeinsam einordnen. Niedriges Kalium kann Aldosteron senken, Medikamente können den Test verzerren. Bei fortbestehendem Verdacht die Messbedingungen und eine Wiederholung prüfen.",
      causeIds: ["primaerer-hyperaldosteronismus", "medikamentoes-induzierte-hypertonie", "renovaskulaere-hypertonie"]
    }
  ]
};

export const kidneyFunction: PracticeGuide = {
  topic: "Nierenfunktion",
  question: "Einzelwert oder rasche Veränderung?",
  neutralQueries: ["Kreatininanstieg ohne Vorwerte", "Kreatininanstieg bei fehlenden Vorwerten", "Kreatinin steigt", "Kreatinin steigt ohne Vorwerte", "Kreatininanstieg", "GFR niedrig", "GFR"],
  presentations: [
    {
      id: "zufall", label: "Einzelwert",
      queries: ["Zufällig niedrige eGFR", "eGFR zufällig niedrig", "eGFR niedrig ohne Vorwerte", "Kreatinin erhöht ohne Vorwerte"],
      reasoning: "Eine einzelne niedrige eGFR belegt keine chronische Nierenkrankheit. Vorwerte beschaffen, nach akutem Anlass und Urinmenge fragen. Bei unklarer Dynamik nicht monatelang auf eine Kontrolle warten.",
      next: "Kreatinin verlaufsabhängig erneut bestimmen, Urin und Albumin-Kreatinin-Quotient prüfen. Chronizität erfordert Hinweise über mindestens drei Monate; eine akute Verschlechterung bleibt auch bei bekannter CKD möglich.",
      causeIds: ["akutes-nierenversagen", "chronische-niereninsuffizienz", "medikamentoes-nephrotoxisch"]
    },
    {
      id: "anstieg", label: "Rascher Anstieg",
      queries: ["Rascher Kreatininanstieg", "Rascher Kreatininanstieg bei fehlenden Vorwerten", "Kreatinin steigt schnell", "Kreatinin akut gestiegen", "Kreatinin rasch gestiegen ohne Vorwerte"],
      reasoning: "Bei raschem Anstieg sofort an akute Nierenschädigung denken. Fehlen ältere Werte, sind Verlaufskontrollen und Urinausscheidung entscheidend. Auch eine vorbestehende Einschränkung ist möglich.",
      next: "Kreislauf, Flüssigkeitsverluste, Medikamente, Kalium und Säure-Basen-Status prüfen. Bei unklarer Ursache oder Abflusshindernis dringende Sonografie. Blut und Eiweiß im Urin lenken auch zu glomerulären Ursachen.",
      causeIds: ["akutes-nierenversagen", "praerenales-aki-exsikkose", "postrenale-obstruktion", "glomerulonephritis"]
    }
  ]
};

export const acuteDiarrhea: PracticeGuide = {
  topic: "Akuter Durchfall",
  question: "Was hat sich vor dem Durchfall verändert?",
  presentations: [
    {
      id: "umstellung", label: "Ernährung / Medikamente",
      queries: ["Durchfall nach Ernährungswechsel", "Durchfall nach Ernährungsumstellung", "Durchfall nach neuem Essen", "Durchfall nach Antibiotika", "Akuter Durchfall nach Antibiotika"],
      reasoning: "Seit wann, nach welchem Lebensmittel oder neuen Medikament? Ein zeitlicher Zusammenhang beweist keine Unverträglichkeit. Auch nach weiteren Erkrankten, Reisen, Antibiotika und Fieber fragen.",
      next: "Flüssigkeitsverlust und Kreislauf einschätzen. Bei Blut, schwerem Verlauf oder Immunsuppression gezielt Erregerdiagnostik prüfen. Bleiben die Beschwerden bestehen, die Einordnung neu bewerten.",
      causeIds: ["arzneimittelnebenwirkung", "gastroenteritis-intraabdominelle-infektion"],
      relatedSymptomId: "chronische-diarrhoe"
    },
    {
      id: "blut", label: "Blut / Gewichtsverlust",
      queries: ["Blutiger Durchfall", "Blut im Stuhl und Durchfall", "Durchfall mit Blut im Stuhl", "Akuter Durchfall mit Blut", "Durchfall mit Blut und Gewichtsverlust", "Durchfall mit Blutbeimengung und Gewichtsverlust", "Durchfall mit Blut", "Durchfall mit Gewichtsverlust", "Durchfall und Gewichtsverlust"],
      reasoning: "Bei akutem blutigem Durchfall an invasive Infektion, bei sehr starken Schmerzen auch an Ischämie denken. Gewichtsverlust oder wiederholte Blutung erfordern eine breitere Abklärung, auch bei verändertem Essen.",
      next: "Blutverlust, Fieber, Hydratation und Abdomen zeitnah beurteilen. Bei Instabilität oder Verdacht auf Ischämie sofort Notfallversorgung. Auch entzündliche Darmerkrankungen sind möglich.",
      causeIds: ["gastroenteritis-intraabdominelle-infektion", "mesenterialischaemie", "morbus-crohn"],
      relatedSymptomId: "chronische-diarrhoe"
    }
  ]
};

export const chronicDiarrhea: PracticeGuide = {
  topic: "Chronischer Durchfall",
  question: "Länger anhaltend: Nahrungsbezug oder Warnzeichen?",
  neutralQueries: ["Seit Monaten Durchfall"],
  presentations: [
    {
      id: "umstellung", label: "Ernährung / Medikamente",
      queries: ["Durchfall nach Ernährungswechsel", "Durchfall nach Ernährungsumstellung", "Chronischer Durchfall nach dem Essen", "Durchfall nach neuem Essen", "Durchfall nach Antibiotika"],
      reasoning: "Stuhlform, nächtliche Beschwerden, Medikamente und zeitlichen Bezug zum Essen erfragen. Eine vermutete Unverträglichkeit kann neben einer organischen Erkrankung bestehen.",
      next: "Bei Verdacht auf Zöliakie klären, ob noch Gluten verzehrt wird. Glutenverzicht vor der Diagnostik kann die Aussagekraft der Tests mindern.",
      causeIds: ["laktoseintoleranz", "arzneimittelnebenwirkung", "zoeliakie"],
      relatedSymptomId: "diarrhoe-akut"
    },
    {
      id: "blut", label: "Blut / Gewichtsverlust",
      queries: ["Durchfall mit Blut und Gewichtsverlust", "Durchfall mit Blutbeimengung und Gewichtsverlust", "Chronischer Durchfall mit Blut", "Blut im Stuhl und Durchfall", "Durchfall mit Blut im Stuhl", "Durchfall mit Blut", "Durchfall mit Gewichtsverlust", "Durchfall und Gewichtsverlust", "Blutiger Durchfall"],
      reasoning: "Gewichtsverlust, Anämie oder wiederholte Blutbeimengung sprechen gegen eine vorschnelle Einordnung als Reizdarm. Entzündung, Malabsorption und Tumorerkrankung gezielt prüfen.",
      next: "Verlauf, Blutbild und Entzündungsbefunde einordnen, weiterführende gastroenterologische Abklärung einschließlich Endoskopie prüfen. Bei Warnzeichen reicht ein einzelner unauffälliger Entzündungswert nicht.",
      causeIds: ["morbus-crohn", "kolorektales-karzinom", "zoeliakie"],
      relatedSymptomId: "gewichtsabnahme"
    }
  ]
};

export const edema: PracticeGuide = {
  topic: "Ödeme",
  question: "Ein Bein oder beide? Seit wann?",
  neutralQueries: ["Ein Bein dick", "Ein Bein geschwollen", "Einseitige Beinschwellung", "Einseitiges Beinödem", "Beidseitige Beinödeme"],
  presentations: [
    {
      id: "einseitig", label: "Einseitig neu",
      queries: ["Seit heute ein Bein geschwollen", "Ein Bein plötzlich dick", "Einseitige Beinschwellung seit heute", "Akute einseitige Beinschwellung", "Ein Bein seit heute geschwollen"],
      reasoning: "Bei neuer einseitiger Schwellung eine tiefe Venenthrombose noch am selben Tag abklären. Nach Immobilität, Operation, früherer Thrombose sowie Zeichen einer Infektion oder Verletzung fragen.",
      next: "Klinische Wahrscheinlichkeit bestimmt die Untersuchung: Bei hohem Verdacht direkt Kompressionsultraschall, nicht allein auf D-Dimere vertrauen. Bei akuter Luftnot Embolie als Notfall mitdenken.",
      causeIds: ["tiefe-venenthrombose", "haut-weichteilinfektion", "thrombophlebitis"]
    },
    {
      id: "beidseitig", label: "Beidseits seit Monaten",
      queries: ["Seit Monaten beide Beine geschwollen", "Beide Beine seit Monaten geschwollen", "Chronische beidseitige Beinödeme", "Seit Monaten beide Beine dick"],
      reasoning: "Verstärkung im Stehen lenkt zu venöser Stauung. Orthopnoe, rasche Gewichtszunahme oder Proteinurie sprechen für eine zusätzliche systemische Ursache. Auch Lebererkrankung und Medikamente berücksichtigen.",
      next: "Verlauf mit Gewicht, Herz- und Lungenbefund, Nierenfunktion, Urin und Albumin abgleichen. Eine neue einseitige Zunahme trotz bekannter Ödeme gesondert beurteilen.",
      causeIds: ["venoeses-oedem", "herzinsuffizienz", "nephrotisches-syndrom", "leberzirrhose-portalhypertension"]
    },
    {
      id: "luftnot", label: "Mit Luftnot",
      queries: ["Ödeme und Luftnot", "Beinschwellung und Atemnot", "Ein Bein geschwollen und Luftnot", "Ödeme mit Dyspnoe", "Ödeme nach neuer Medikation und Luftnot"],
      reasoning: "Akute Luftnot mit Beinschwellung sofort beurteilen: Embolie oder kardiale Dekompensation sind möglich. Eine bestehende Nierenkrankheit kann eine Überwässerung verstärken.",
      next: "Gerade im höheren Alter Medikamentenwechsel und zeitlichen Verlauf vergleichen. Zum Beispiel können Calciumantagonisten Beinödeme verursachen. Die Luftnot trotzdem eigenständig abklären.",
      causeIds: ["tiefe-venenthrombose", "herzinsuffizienz", "chronische-niereninsuffizienz", "medikamentoes-induzierte-oedeme"],
      relatedSymptomId: "dyspnoe-luftnot", relatedPresentationId: "oedeme"
    }
  ]
};

export const anemia: PracticeGuide = {
  topic: "Anämie",
  question: "Stabiler Zufallsbefund oder Hinweise auf Blutverlust?",
  presentations: [
    {
      id: "zufall", label: "Zufallsbefund",
      queries: ["Zufallsbefund Anämie", "Anämie als Zufallsbefund", "Zufällig niedriges Hb", "Anämie im Routineblutbild"],
      reasoning: "Hb mit Vorwerten vergleichen. Zellgröße und Retikulozyten helfen, verminderte Bildung von Blutverlust oder Abbau abzugrenzen. Ein niedriges Hb beweist keinen Eisenmangel.",
      next: "Ferritin zusammen mit Entzündungszeichen und Transferrinsättigung beurteilen. Entzündung oder Lebererkrankung können einen Eisenmangel verdecken. Bei CKD auch andere Ursachen prüfen.",
      causeIds: ["eisenmangelanaemie", "anaemie-chronische-entzuendung-ckd", "vitamin-b12-folatmangel"]
    },
    {
      id: "blutverlust", label: "Zunahme / Blutverlust",
      queries: ["Anämie mit Blutverlust", "Anämie und Blutung", "Hb fällt", "Rascher Hb Abfall", "Zunehmende Schwäche und Blutverlust", "Anämie mit schwarzem Stuhl"],
      reasoning: "Kreislauf, Dynamik und Blutungszeichen vor die Mangelabklärung stellen. Bei akuter Blutung kann das Hb anfangs noch unauffällig sein. Auch Medikamente und Vorerkrankungen verändern das Risiko.",
      next: "Nach Teerstuhl, Bluterbrechen und verstärkter Menstruation fragen. Bei ungeklärtem Eisenmangel auch nach verborgener Blutungsquelle suchen. Ohne Blutungsnachweis bleibt Hämolyse möglich.",
      causeIds: ["gastrointestinale-blutung", "menstruationsassoziierter-eisenmangel", "haemolyse"]
    }
  ]
};

export const singleJoint: PracticeGuide = {
  topic: "Ein Gelenk",
  question: "Plötzlich heiß und geschwollen oder wiederholt Beschwerden?",
  neutralQueries: ["Ein Gelenk plötzlich geschwollen", "Akut geschwollenes Gelenk"],
  presentations: [
    {
      id: "heiss", label: "Plötzlich heiß",
      queries: ["Plötzlich heißes geschwollenes Gelenk", "Plötzlich heißes und geschwollenes Gelenk", "Heißes geschwollenes Gelenk", "Plötzlich heißes Knie", "Akut geschwollenes heißes Gelenk"],
      reasoning: "Bei akut schmerzhaftem, heißem Gelenk eine Infektion zuerst bedenken. Fehlendes Fieber und bekannte Gicht schließen sie nicht aus. Nach Prothese, kürzlichem Eingriff und Immunsuppression fragen.",
      next: "Bei Verdacht sofort abklären. Am natürlichen Gelenk möglichst rasch Gelenkflüssigkeit auf Erreger, Zellzahl und Kristalle untersuchen lassen. Kristalle schließen eine gleichzeitige Infektion nicht aus.",
      causeIds: ["septische-arthritis", "protheseninfekt", "gicht", "cppd"]
    },
    {
      id: "wiederkehrend", label: "Wiederkehrend",
      queries: ["Wiederholt geschwollenes Knie", "Immer wieder ein Gelenk geschwollen", "Wiederkehrende Monoarthritis"],
      reasoning: "Gibt es beschwerdefreie Intervalle? Anfälle können zu Kristallarthritis passen. Bei neuer starker Überwärmung oder anderem Verlauf die Infektionsfrage erneut stellen.",
      next: "Weitere Gelenke, Morgensteifigkeit und vorausgegangene Infekte erfragen. Bei anhaltender unklarer Schwellung rheumatologisch weiter abklären.",
      causeIds: ["gicht", "cppd", "reaktive-arthritis", "septische-arthritis"],
      relatedSymptomId: "polyarthritis"
    }
  ]
};

export const multipleJoints: PracticeGuide = {
  topic: "Gelenke",
  question: "Wie verteilen sich Steifigkeit, Schmerz und Schwellung?",
  presentations: [
    {
      id: "morgen", label: "Morgensteifigkeit",
      queries: ["Wiederkehrende Morgensteifigkeit", "Morgensteifigkeit", "Morgensteife", "Morgens steife Finger", "Morgens steife Gelenke"],
      reasoning: "Wie lange dauert die Steifigkeit, was ändert Bewegung? Anhaltende Gelenkschwellungen, besonders kleiner Hand- oder Fußgelenke, lenken eher zu einer entzündlichen Erkrankung als Schmerzen allein.",
      next: "Verteilung und Synovitis untersuchen. Bei anhaltender ungeklärter Synovitis mehrerer oder kleiner Hand- oder Fußgelenke dringend rheumatologisch abklären. Normale Entzündungswerte oder negative Antikörper entkräften den Verdacht nicht sicher.",
      causeIds: ["rheumatoide-arthritis", "spondyloarthritis", "arthrose"]
    },
    {
      id: "heiss", label: "Ein Gelenk neu heiß",
      queries: ["Gelenkschmerzen und ein heißes Gelenk", "Rheuma und plötzlich heißes Knie"],
      reasoning: "Auch bei bekannter entzündlicher Erkrankung kann ein neues heißes Gelenk infiziert sein. Unter Immunsuppression kann die Allgemeinreaktion wenig auffallen.",
      next: "Nicht allein von einem Schub ausgehen. Bei Infektionsverdacht sofortige Abklärung einschließlich Gelenkpunktat veranlassen.",
      causeIds: ["septische-arthritis"],
      relatedSymptomId: "monoarthritis"
    }
  ]
};

export const fatigue: PracticeGuide = {
  topic: "Müdigkeit",
  question: "Was hat sich im Alltag verändert?",
  presentations: [
    {
      id: "dauernd", label: "Dauernd müde",
      queries: ["Ich bin dauernd müde", "Dauernd müde", "Ständig müde", "Immer erschöpft", "Ich bin immer müde"],
      reasoning: "Einschlafneigung, Erschöpfung und echten Kraftverlust unterscheiden. Nach Schlaf, Stimmung, Belastungen, Medikamenten und verzögerter Verschlechterung nach Anstrengung fragen.",
      next: "Anamnese und Untersuchung zuerst. Bleibt die Müdigkeit ungeklärt, begrenzte Basisdiagnostik und Verlaufskontrolle vereinbaren. Zusätzliche Tests an konkreten Hinweisen ausrichten.",
      causeIds: ["schlafmangel-schlafstoerung", "obstruktive-schlafapnoe", "depression", "arzneimittelnebenwirkung"],
      relatedSymptomId: "muskelschwaeche"
    },
    {
      id: "abnahme", label: "Mit Gewichtsverlust",
      queries: ["Müdigkeit mit Gewichtsverlust", "Müdigkeit und Gewichtsverlust", "Müdigkeit mit Gewichtsverlust und Leistungseinbruch", "Müdigkeit und Gewichtsabnahme", "Müde und Gewicht verloren", "Neu müde mit Gewichtsverlust und Leistungseinbruch", "Leistungsknick und Gewichtsverlust"],
      reasoning: "Einen neuen Leistungseinbruch mit ungewolltem Gewichtsverlust zeitnah abklären. Gewicht und Verlauf objektivieren. Nach Nachtschweiß, Fieber, Blutverlust, Durst und Stimmung fragen.",
      next: "Je nach Befund z. B. mit Blutbild nach Anämie oder bei Durst mit Glukose nach Stoffwechselstörung suchen. Bei fortschreitenden Beschwerden trotz unauffälliger Erstbefunde neu beurteilen.",
      causeIds: ["anaemie", "diabetes-mellitus-entgleisung", "chronische-infektion", "malignom-unklarer-primaertumor"],
      relatedSymptomId: "gewichtsabnahme"
    }
  ]
};

export const weightLoss: PracticeGuide = {
  topic: "Gewichtsabnahme",
  question: "War die Abnahme beabsichtigt und entspricht sie dem Ziel?",
  presentations: [
    {
      id: "geplant", label: "Beabsichtigt",
      queries: ["Gewichtsabnahme beabsichtigt", "Gewollte Gewichtsabnahme", "Beabsichtigter Gewichtsverlust", "Geplante Gewichtsabnahme"],
      reasoning: "Gewicht vor und nach der Umstellung, Zeitraum und Ziel vergleichen. Eine geplante, erwartbare Abnahme ist für sich genommen keine Krankheit.",
      next: "Stärkere Abnahme als geplant, Kraftverlust oder neue Beschwerden gesondert beurteilen. Bei unerwartetem Verlauf auch Medikamente, Schilddrüse und Glukosestoffwechsel einbeziehen.",
      causeIds: ["arzneimittelnebenwirkung", "hyperthyreose", "diabetes-mellitus-entgleisung"]
    },
    {
      id: "wenig", label: "Wenig gegessen",
      queries: ["Ungewollte Gewichtsabnahme bei geringer Nahrungsaufnahme", "Ungewollter Gewichtsverlust bei geringer Nahrungsaufnahme", "Gewichtsverlust bei wenig Essen", "Gewichtsverlust und Appetitlosigkeit", "Isst wenig und nimmt ab"],
      reasoning: "Weniger Appetit, kein Zugang zu Mahlzeiten oder Schwierigkeiten beim Kauen und Schlucken? Besonders im Alter nach Einkauf, Zubereitung, Unterstützung, Stimmung und Medikamenten fragen.",
      next: "Aufnahme und Ernährungszustand erfassen. Schluckbeschwerden mit Gewichtsverlust gezielt und dringlich abklären. Eine geringe Zufuhr kann selbst Folge einer organischen Erkrankung sein.",
      causeIds: ["mangelernaehrung", "arzneimittelnebenwirkung", "depression", "oesophaguskarzinom"],
      relatedSymptomId: "dysphagie"
    },
    {
      id: "ungewollt", label: "Ungewollt",
      queries: ["Ungewollte Gewichtsabnahme", "Ungewollter Gewichtsverlust", "Unbeabsichtigt abgenommen", "Nehme ab obwohl ich normal esse"],
      reasoning: "Verlauf mit Messwerten belegen. Neben Ernährung und Medikamenten auch Darmbeschwerden, Durst, Infektzeichen, Stimmung und Funktion erfragen. Gewichtsverlust ist nicht gleich Kachexie.",
      next: "Bei Durchfall eine Malabsorption, bei Durst und Polyurie eine Hyperglykämie prüfen. Bei anhaltender Abnahme ohne Erklärung auch chronische Infektion und Tumorerkrankung weiter abklären.",
      causeIds: ["zoeliakie", "diabetes-mellitus-entgleisung", "chronische-infektion", "kolorektales-karzinom"]
    }
  ]
};

export const thirst: PracticeGuide = {
  topic: "Durst / Urinmenge",
  question: "Häufiger zur Toilette oder insgesamt mehr Urin?",
  presentations: [
    {
      id: "menge", label: "Durst / häufige Miktion",
      queries: ["Viel Durst und häufiges Wasserlassen", "Viel Durst und oft zur Toilette", "Ständig Durst und häufig Wasser lassen", "Durst und viel Urin", "Häufiges Wasserlassen"],
      reasoning: "Viele kleine Portionen sind nicht dasselbe wie Polyurie. Bei stabilem Zustand Trink- und Urinmenge über 24 Stunden erfassen. Bei kleinen Mengen auch an Blase und Harnwege denken.",
      next: "Glukose und Urinstatus prüfen. Bei großer Urinmenge auch Diuretika, Lithium, Elektrolyte und die Konzentrationsfähigkeit der Niere einordnen. Bei Krisenzeichen nicht auf die Sammlung warten.",
      causeIds: ["diabetes-mellitus-entgleisung", "diuretika", "primaere-polydipsie", "avp-defizienz-zentraler-diabetes-insipidus"]
    },
    {
      id: "krise", label: "Erbrechen / tiefe Atmung",
      queries: ["Viel Durst und Erbrechen", "Durst und auffällige Atmung", "Polyurie mit Erbrechen", "Durst Erbrechen und tiefe Atmung", "Viel Durst Erbrechen und auffällige Atmung", "Viel Durst und häufiges Wasserlassen mit Erbrechen und auffälliger Atmung", "Diabetes Erbrechen und schnelle Atmung"],
      reasoning: "Erbrechen und tiefe oder schnelle Atmung bei Durst und Polyurie können eine Ketoazidose anzeigen. Sofortige Notfallabklärung, auch bei bisher unbekanntem Diabetes.",
      next: "Aktuelle Glukose, Blutketone, Elektrolyte und Säure-Basen-Status prüfen. Besonders unter SGLT2-Hemmern oder in der Schwangerschaft schließt eine nur gering erhöhte Glukose eine Ketoazidose nicht aus.",
      causeIds: ["diabetische-ketoazidose", "hhs", "diabetes-mellitus-entgleisung"]
    }
  ]
};
