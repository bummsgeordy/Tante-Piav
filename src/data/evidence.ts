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
