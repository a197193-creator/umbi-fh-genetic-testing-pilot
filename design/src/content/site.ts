/**
 * UMBI FH Genetic Testing Pilot — single source of all editable website content.
 * The UMBI team can update wording, values and contact details here without touching components.
 */

export type AudienceGroup = { id: string; title: string; body?: string; criteria?: string[]; note?: string };
export type Step = { number: number; title: string; body: string };
export type Faq = { id: string; question: string; answer: string[] };

export const site = {
  meta: {
    institute: 'UKM Medical Molecular Biology Institute',
    instituteShort: 'UMBI',
    university: 'Universiti Kebangsaan Malaysia',
    programmeName: 'FH Genetic Testing Pilot',
  },

  /** Approval status — shown in the hero, near the fee and in the status banner. */
  approvalStatus: 'Proposed UMBI FH Genetic Testing Pilot – Subject to Management Approval.',

  contact: {
    /** Enquiry address printed on the draft pilot flyer. */
    email: 'muhiddin@hctm.ukm.edu.my' as string | null,
    emailPlaceholder: '[CONTACT EMAIL TO BE CONFIRMED]',
    emailSubject: 'Enquiry: Proposed UMBI FH Genetic Testing Pilot',
    emailPendingNote:
      'The enquiry email address is still being confirmed by UMBI. In the meantime, please contact UMBI by telephone or through the official website.',
    phoneDisplay: '+60 3-9145 6321',
    phoneHref: 'tel:+60391456321',
    websiteUrl: 'https://www.ukm.my/umbi',
    websiteLabel: 'Visit the official UMBI website',
    addressLines: [
      'UKM Medical Molecular Biology Institute (UMBI)',
      'Jalan Yaacob Latiff,',
      'Bandar Tun Razak,',
      '56000 Cheras,',
      'Kuala Lumpur, Malaysia.',
    ],
  },

  references: {
    malaysia: { label: 'Chua et al., Journal of Atherosclerosis and Thrombosis', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8560842/' },
    paediatric: { label: 'KKH Children’s Lipid Centre', href: 'https://www.kkh.com.sg/news/patient-care/familial-hypercholesterolaemia-the-gp-key-role' },
    genetics: { label: 'JACC scientific expert panel', href: 'https://doi.org/10.1016/j.jacc.2018.05.044' },
  },

  nav: [
    { id: 'who', label: 'Who should consider' },
    { id: 'test', label: 'What the test includes' },
    { id: 'expect', label: 'What to expect' },
    { id: 'enquire', label: 'How to enquire' },
  ],

  hero: {
    eyebrow: 'Familial Hypercholesterolaemia · Whole Exome Sequencing',
    title: 'Could high cholesterol run in your family?',
    lead:
      'If you have been told your cholesterol is high, you may wonder whether it is inherited. This page explains Familial Hypercholesterolaemia (FH), and how UMBI proposes to offer genetic testing for it as a pilot — in plain language, step by step.',
    primaryCta: 'Read who it is for',
    secondaryCta: 'How to enquire',
  },

  fhIntro: {
    heading: 'First, what is FH?',
    points: [
      {
        title: 'What it is',
        body: 'Familial Hypercholesterolaemia is an inherited condition in which the body has difficulty clearing LDL cholesterol from the blood. It is present from birth, even when a person feels completely well.',
      },
      {
        title: 'How it is inherited',
        body: 'In the most common form of FH, a parent who carries one FH-causing variant has a 50% chance of passing that variant to each child.',
        reference: { label: 'SingHealth’s overview of FH', href: 'https://www.singhealth.com.sg/news/defining-med/familial-hypercholesterolaemia-gp-role' },
      },
      {
        title: 'The link with LDL cholesterol',
        body: 'LDL is often called “bad” cholesterol. In FH, LDL levels tend to stay high over many years, sometimes despite a healthy lifestyle, because of how the body processes it.',
      },
      {
        title: 'Why it matters for the heart',
        body: 'Long-term high LDL cholesterol can contribute to narrowing of the arteries, which may increase the risk of heart disease, sometimes at a younger age than expected.',
      },
      {
        title: 'Why finding it early helps',
        body: 'Recognising FH early gives individuals, families and their doctors more time to plan appropriate monitoring and management, and to consider whether relatives should be checked.',
      },
    ],
    prevalence: 'A Malaysian community study found that about 1 in 100 participants met the clinical criteria for probable or definite FH. The study estimated that fewer than 1% of potential cases in Malaysia had been detected.',
    alongside:
      'Genetic testing is not a stand-alone answer. It is considered alongside cholesterol measurements, your personal medical history and your family history, together with a healthcare professional.',
  },

  audiences: {
    heading: 'Who should consider the test?',
    lead: 'The draft flyer lists the following reasons to discuss FH testing with your doctor. LDL-C means LDL cholesterol.',
    groups: [
      {
        id: 'adults',
        title: 'Adults',
        criteria: [
          'Untreated LDL-C above 4.9 mmol/L.',
          'Probable or definite FH based on a Dutch Lipid Clinic Network (DLCN) score of 6 or higher or the Simon Broome criteria.',
          'A heart attack, stent or bypass before age 55 in men or before age 60 in women.',
          'Tendon xanthomas (cholesterol deposits) or a pale ring around the cornea before age 45.',
          'A relative with genetically confirmed FH.',
        ],
      },
      {
        id: 'children',
        title: 'Children and teens (ages 2–18)',
        criteria: [
          'Untreated LDL-C of 3.5 mmol/L or higher on repeat testing.',
          'A parent or sibling with FH or a known FH-causing variant.',
          'Early heart disease in the family before age 55 in men or before age 65 in women.',
        ],
        note: 'The flyer recommends urgent specialist referral for skin or tendon xanthomas, or very high LDL-C in early childhood.',
      },
      {
        id: 'families',
        title: 'Families',
        body: 'When a relative has a confirmed FH-causing variant, family members can discuss genetic counselling and testing for that same variant.',
      },
    ] as AudienceGroup[],
    criteriaNote: {
      title: 'Discuss testing with your doctor',
      body: 'A clinician considers cholesterol results, age, and personal and family history together. UMBI will confirm the proposed pilot’s eligibility criteria before it opens.',
    },
  },

  test: {
    heading: 'What does the test include?',
    lead: 'The proposed pilot uses a technology called Whole Exome Sequencing, or WES. Here is what that means, without the jargon.',
    wesExplainers: [
      {
        title: 'Exons: the instruction pages',
        body: 'Your DNA carries instructions for building the proteins your body needs. The parts of genes that hold these protein-building instructions are called exons. Together, all exons are known as the exome.',
      },
      {
        title: 'Reading many genes at once',
        body: 'Whole Exome Sequencing reads the protein-coding regions (exons) of a person’s DNA. Rather than checking one gene at a time, it allows many genes to be examined in a single test. It focuses on these coding regions — it does not read every part of the genome.',
      },
      {
        title: 'When a spelling change matters',
        body: 'Everyone has small differences in their DNA, called variants. Most are harmless. Some variants can change how a protein works, and certain variants in particular genes are associated with conditions such as FH.',
      },
    ],
    approachHeading: 'The proposed UMBI approach',
    approach: [
      'UMBI uses a targeted virtual panel, which means it reviews a selected group of genes in the exome data.',
      'The three main FH genes are LDLR, APOB and PCSK9. The panel also includes LDLRAP1, APOE, ABCG5, ABCG8 and LIPA for FH and related lipid disorders.',
      'The draft pilot specifies sequencing in a laboratory accredited by the College of American Pathologists (CAP).',
      'The findings are interpreted with a clinician and explained during results counselling.',
    ],
    pipeline: [
      { label: 'DNA Sample', caption: 'From a blood sample' },
      { label: 'Whole Exome Sequencing', caption: 'Protein-coding regions read' },
      { label: 'Bioinformatics Analysis', caption: 'Focus on FH-related genes' },
      { label: 'FH-Related Findings', caption: 'Variants interpreted' },
      { label: 'Genetic Report', caption: 'Discussed with you' },
    ],
    yield: 'A JACC expert panel reported that a disease-causing variant in one of the three main FH genes is found in about 60–80% of people who meet clinical criteria for definite FH.',
    limitation:
      'A negative or uncertain genetic result does not rule out FH. Your clinician interprets the result alongside your cholesterol levels and personal and family history.',
  },

  journey: {
    heading: 'What can I expect?',
    lead: 'The proposed pilot journey, from your first question to talking through your results.',
    steps: [
      { number: 1, title: 'Request the test', body: 'You or your doctor can contact the UMBI Precision Diagnostics Laboratory to ask about the proposed pilot.' },
      { number: 2, title: 'Genetic counselling and consent', body: 'Review your family history with a genetic counsellor, discuss the test and give informed consent if you decide to proceed.' },
      { number: 3, title: 'Lipid profile and Lp(a) blood tests', body: 'A lipid profile measures cholesterol and other blood fats. A separate measurement checks lipoprotein(a), also called Lp(a).' },
      { number: 4, title: 'Blood sample for DNA testing', body: 'A blood sample is collected in an EDTA tube for DNA testing. The laboratory sequences the exome and UMBI analyses the selected genes.' },
      { number: 5, title: 'Results and counselling', body: 'Your genetic counsellor explains the findings, what they mean for you and your family, and whether relatives may benefit from testing.' },
    ] as Step[],
  },

  fee: {
    heading: 'Proposed pilot fee',
    currency: 'RM',
    amount: '1,990',
    inclusionsHeading: 'The proposed fee includes',
    inclusions: [
      'Genetic counselling before testing.',
      'Lipid profile and lipoprotein(a) blood tests.',
      'Blood sample collection for DNA testing.',
      'Whole exome sequencing and targeted gene analysis.',
      'Genetic report and results counselling.',
    ],
    approvalNote:
      'The proposed fee, service scope, turnaround time and pilot period are subject to final approval by UMBI management.',
  },

  keyFacts: {
    turnaround: { label: 'Expected turnaround', value: '3 weeks', caveat: 'The estimated turnaround is subject to the final laboratory workflow.' },
    pilotEnd: { label: 'Proposed end date', value: '31 March 2027', caveat: 'The proposed pilot fee is valid through this date, subject to UMBI management approval.' },
  },

  enquire: {
    heading: 'How can I enquire?',
    lead: 'You or your doctor can email the UMBI Precision Diagnostics Laboratory with questions about the proposed pilot. Please do not send personal medical details by email.',
    buttonLabel: 'Send an Enquiry',
  },

  faq: {
    heading: 'Frequently asked questions',
    items: [
      { id: 'what-is-fh', question: 'What is Familial Hypercholesterolaemia?', answer: ['Familial Hypercholesterolaemia (FH) is an inherited condition that makes it harder for the body to remove LDL cholesterol from the blood. As a result, LDL levels can remain high from birth onwards. It runs in families and can be passed from parents to children.'] },
      { id: 'heart-disease', question: 'Does having FH mean I will definitely develop heart disease?', answer: ['No. FH can increase the risk of heart disease because LDL cholesterol stays high over a long time, but it does not mean heart disease is certain. Identifying FH allows you and your healthcare professional to consider appropriate monitoring and management.'] },
      { id: 'what-is-wes', question: 'What is Whole Exome Sequencing?', answer: ['Whole Exome Sequencing (WES) is a genetic testing technology that reads the protein-coding regions of your DNA, called exons. It allows many genes to be examined at once. It does not read every part of your genome. In the proposed pilot, UMBI’s analysis focuses on genes associated with FH and related lipid disorders.'] },
      { id: 'blood-sample', question: 'Do I need to provide a blood sample?', answer: ['Yes. The proposed pilot includes a lipid profile, a lipoprotein(a) test and a blood sample for DNA testing. These are covered by the proposed fee.'] },
      { id: 'how-long', question: 'How long will it take to receive my results?', answer: ['The proposed turnaround is 3 weeks, subject to the final laboratory workflow and UMBI management approval. Your genetic counsellor would explain your results.'] },
      { id: 'family', question: 'Can my family members benefit from testing?', answer: ['Yes. If an FH-causing variant is found, relatives can discuss counselling and testing for that same variant.'] },
      { id: 'negative', question: 'Does a negative genetic result rule out FH?', answer: ['A negative or uncertain genetic result cannot rule out FH. Your clinician will consider your cholesterol results and personal and family history when interpreting the test.'] },
      { id: 'confidential', question: 'Will my genetic information remain confidential?', answer: ['Genetic information is personal and requires appropriate protection. UMBI will clarify the consent and data-handling arrangements for the proposed pilot before any testing takes place, so you can make an informed decision.'] },
      { id: 'suitable', question: 'Is the test suitable for everyone?', answer: ['Not necessarily. Whether genetic testing is appropriate depends on your cholesterol results, personal medical history and family history. Specific eligibility criteria for the proposed pilot will be confirmed by UMBI. Please speak to a healthcare professional about whether testing is right for you.'] },
    ] as Faq[],
  },

  status: {
    heading: 'About this proposal',
    body: [
      'This website describes a proposed pilot. The UMBI FH Genetic Testing Pilot is not yet operational and has not been officially approved. It is not currently available.',
      'The proposed fee, service scope, turnaround time and pilot period are subject to final approval by UMBI management and may change.',
    ],
    disclaimerHeading: 'Medical disclaimer',
    disclaimer:
      'The information on this website is for general information only and is not medical advice. It does not replace a consultation with a doctor or other qualified healthcare professional. If you have concerns about your cholesterol or your family’s health, please speak to a healthcare professional.',
  },

  footer: {
    note: 'Information prototype for the proposed pilot. No personal or medical information is collected on this website.',
  },
};

export function getEnquiryHref(): string | null {
  const { email, emailSubject } = site.contact;
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`;
}
