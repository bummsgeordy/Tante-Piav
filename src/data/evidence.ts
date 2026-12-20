import type { SourceLink } from "../types/medical";

// Dates refer to the material consulted, not clinical approval.
export function statPearls(id: string, title: string, edition: string): SourceLink {
  return {
    title: `StatPearls: ${title} (Stand ${edition})`,
    url: `https://www.ncbi.nlm.nih.gov/books/${id}/`,
    type: "review", usage: "link-only", accessedAt: "2026-12-20"
  };
}

export const evidence = {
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
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "AUA/SUFU: Mikrohämaturie (2025)",
    url: "https://www.auanet.org/documents/Guidelines/PDF/2025%20Guidelines/MH%20Unabridged%2002.2025FINAL.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "NICE CG109: Warnzeichen bei Bewusstseinsverlust",
    url: "https://www.nice.org.uk/guidance/cg109/resources/transient-loss-of-consciousness-blackouts-in-over-16s-pdf-35109337368517",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "DEGAM 053-002: Müdigkeit und Basisdiagnostik",
    url: "https://register.awmf.org/assets/guidelines/053-002l_S3_Muedigkeit_2023-01_01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  itch: {
    title: "AWMF 013-048: Chronischer Pruritus",
    url: "https://register.awmf.org/assets/guidelines/013-048l_S2k_Diagnostik-Therapie-chronischer-Pruritus_2026-09_01.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  cough: {
    title: "DEGAM 053-013: Husten und Warnzeichen",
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
    title: "ADA 2026: Nierenerkrankung bei Diabetes",
    url: "https://diabetesjournals.org/care/article-pdf/49/Supplement_1/S246/848818/dc26s011.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    url: "https://professional.heart.org/en/science-news/management-of-central-retinal-artery-occlusion/top-things-to-know",
    type: "sonstiges", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "ADA/EASD et al.: DKA und HHS bei Erwachsenen, Diagnostik (2024)",
    url: "https://diabetesjournals.org/care/article-pdf/47/8/1257/780938/dci240032.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  hypo: {
    title: "ADA: Hypoglykämie, Klassifikation (2026, Kapitel 6)",
    url: "https://diabetesjournals.org/care/article-pdf/49/Supplement_1/S132/848848/dc26s006.pdf#page=8",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "NICE NG98: Plötzlicher Hörverlust bei Erwachsenen, Empfehlung 1",
    url: "https://www.nice.org.uk/guidance/ng98/evidence/full-guideline-pdf-4852693117#page=12",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "NICE NG148: Akute Nierenschädigung, Abschnitte 1.3–1.4",
    url: "https://www.nice.org.uk/guidance/ng148/resources/acute-kidney-injury-preventiondetection-and-management-pdf-66141786535621",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  gfr: {
    title: "KDIGO: Kreatinindynamik bei AKI, Anhang zur Messmethodik",
    url: "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-AKI-Suppl-Appendices-A-F_March2012.pdf#page=11",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
  },
  bp: {
    title: "NVL Hypertonie, Abschnitt 7.5",
    url: "https://register.awmf.org/assets/guidelines/nvl-009l_S3_Hypertonie_2023-06.pdf",
    type: "leitlinie", usage: "link-only", accessedAt: "2026-12-20"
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
    title: "MSD: Hämolytische Anämien, Ursachen",
    url: "https://www.msdmanuals.com/professional/hematology/anemias-caused-by-hemolysis/overview-of-hemolytic-anemia",
    type: "manual", usage: "link-only", accessedAt: "2026-12-20"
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
