/**
 * UMBI FH Genetic Testing Pilot — single source of all editable website content.
 * The UMBI team can update wording, values and contact details here without touching components.
 */

export type AudienceGroup = { id: string; label: string; title: string; body: string; note?: string };
export type Step = { number: number; title: string; body: string };
export type Faq = { id: string; question: string; answer: string[] };
export type KeyFact = { label: string; value: string; caveat: string };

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
    /** Set to the confirmed address, e.g. "fh-pilot@example.my". Leave null until confirmed. */
    email: null as string | null,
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
        body: 'FH is passed down through families. A parent with an FH-related genetic variant can pass it to their children, which is why it often appears in several relatives across generations.',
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
    alongside:
      'Genetic testing is not a stand-alone answer. It is considered alongside cholesterol measurements, your personal medical history and your family history, together with a healthcare professional.',
  },

  audiences: {
    heading: 'Who should consider the test?',
    lead: 'The proposed pilot is designed around three groups of people. If any of these sound familiar, it may be worth a conversation with a healthcare professional.',
    groups: [
      {
        id: 'adults',
        label: 'Adults',
        title: 'Adults',
        body: 'Adults with persistently elevated LDL cholesterol, suspected inherited high cholesterol, or a personal or family history of premature cardiovascular disease may benefit from discussing genetic testing with a healthcare professional.',
      },
      {
        id: 'children',
        label: 'Children & young people',
        title: 'Children and young people',
        body: 'FH can be inherited from birth. Early identification may help families and healthcare professionals consider appropriate monitoring and management.',
        note: 'Age recommendations for children and young people will be confirmed by UMBI.',
      },
      {
        id: 'families',
        label: 'Families',
        title: 'Families',
        body: 'When a person is identified with a disease-causing genetic variant associated with FH, other family members may benefit from genetic counselling and appropriate testing.',
      },
    ] as AudienceGroup[],
    criteriaNote: {
      title: 'Eligibility to be confirmed by UMBI',
      body: 'Specific eligibility criteria and age recommendations for the proposed pilot have not yet been finalised. UMBI will confirm them before the pilot begins. Until then, please treat the groups above as general guidance only.',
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
      'WES examines many protein-coding regions across the genome.',
      'UMBI’s bioinformatics analysis focuses on genes associated with Familial Hypercholesterolaemia and related lipid disorders.',
      'Bioinformatics analysis helps identify potentially relevant genetic variants.',
      'Findings are interpreted and included in a genetic report.',
      'Results are discussed with the individual through the proposed counselling and reporting process.',
    ],
    pipeline: [
      { label: 'DNA Sample', caption: 'From a blood sample' },
      { label: 'Whole Exome Sequencing', caption: 'Protein-coding regions read' },
      { label: 'Bioinformatics Analysis', caption: 'Focus on FH-related genes' },
      { label: 'FH-Related Findings', caption: 'Variants interpreted' },
      { label: 'Genetic Report', caption: 'Discussed with you' },
    ],
    limitation:
      'No genetic test can find every possible cause of FH. WES does not examine the entire genome, and a test that does not find a relevant variant does not necessarily rule out FH. Clinical assessment remains important.',
  },

  journey: {
    heading: 'What can I expect?',
    lead: 'The proposed pilot journey, from your first question to talking through your results.',
    steps: [
      { number: 1, title: 'Initial Enquiry', body: 'Individuals contact the UMBI team to express interest in the FH genetic testing pilot and receive information about the service.' },
      { number: 2, title: 'Genetic Counselling and Consent', body: 'Discuss personal and family medical history, the purpose and limitations of genetic testing, possible outcomes, and informed consent.' },
      { number: 3, title: 'Blood Tests and Sample Collection', body: 'Complete the required blood tests and provide a blood sample for genetic analysis.' },
      { number: 4, title: 'Laboratory and Bioinformatics Analysis', body: 'The laboratory performs Whole Exome Sequencing. UMBI’s bioinformatics team analyses genes associated with FH and related lipid disorders.' },
      { number: 5, title: 'Results and Discussion', body: 'A genetic report is prepared, and the findings are discussed with the individual through a follow-up consultation with the UMBI team.' },
    ] as Step[],
  },

  fee: {
    heading: 'Proposed pilot fee',
    currency: 'RM',
    amount: '1,990',
    label: 'Proposed pilot fee',
    inclusionsHeading: 'The proposed fee includes',
    inclusions: [
      'Genetic counselling.',
      'Relevant blood tests.',
      'Blood sample collection.',
      'Whole Exome Sequencing (WES).',
      'Bioinformatics analysis focused on FH-associated and related lipid disorder genes.',
      'Genetic report preparation.',
      'Discussion of genetic test results.',
    ],
    approvalNote:
      'The proposed fee, service scope, turnaround time and pilot period are subject to final approval by UMBI management.',
  },

  keyFacts: [
    { label: 'Expected turnaround', value: 'About 3 weeks', caveat: 'Proposed expected turnaround, subject to the final laboratory workflow.' },
    { label: 'Proposed launch', value: 'January 2027', caveat: 'Subject to approval and operational preparations.' },
    { label: 'Proposed pilot end date', value: '31 March 2027', caveat: 'Pilot period subject to final UMBI management approval.' },
  ] as KeyFact[],

  enquire: {
    heading: 'How can I enquire?',
    lead: 'Interested in the proposed pilot, or have a question first? You are welcome to get in touch with the UMBI team. Please do not send personal medical details by email.',
    buttonLabel: 'Send an Enquiry',
  },

  faq: {
    heading: 'Frequently asked questions',
    items: [
      { id: 'what-is-fh', question: 'What is Familial Hypercholesterolaemia?', answer: ['Familial Hypercholesterolaemia (FH) is an inherited condition that makes it harder for the body to remove LDL cholesterol from the blood. As a result, LDL levels can remain high from birth onwards. It runs in families and can be passed from parents to children.'] },
      { id: 'heart-disease', question: 'Does having FH mean I will definitely develop heart disease?', answer: ['No. FH can increase the risk of heart disease because LDL cholesterol stays high over a long time, but it does not mean heart disease is certain. Identifying FH allows you and your healthcare professional to consider appropriate monitoring and management.'] },
      { id: 'what-is-wes', question: 'What is Whole Exome Sequencing?', answer: ['Whole Exome Sequencing (WES) is a genetic testing technology that reads the protein-coding regions of your DNA, called exons. It allows many genes to be examined at once. It does not read every part of your genome. In the proposed pilot, UMBI’s analysis focuses on genes associated with FH and related lipid disorders.'] },
      { id: 'blood-sample', question: 'Do I need to provide a blood sample?', answer: ['Yes. In the proposed pilot, you would complete the required blood tests and provide a blood sample, from which DNA is obtained for genetic analysis. Blood tests and sample collection are included in the proposed fee.'] },
      { id: 'how-long', question: 'How long will it take to receive my results?', answer: ['The proposed expected turnaround is approximately 3 weeks. This is subject to the final laboratory workflow and to UMBI management approval. Results would be discussed with you through a follow-up consultation with the UMBI team.'] },
      { id: 'family', question: 'Can my family members benefit from testing?', answer: ['Possibly. If a person is found to have a disease-causing genetic variant associated with FH, their relatives may benefit from genetic counselling and appropriate testing. This would be discussed with you during counselling.'] },
      { id: 'negative', question: 'Does a negative genetic result rule out FH?', answer: ['Not necessarily. A negative result means no relevant variant was identified in the genes analysed. It does not necessarily exclude FH, because not every genetic cause can be detected by current testing. Clinical assessment, including your cholesterol measurements and personal and family history, remains important.'] },
      { id: 'confidential', question: 'Will my genetic information remain confidential?', answer: ['Genetic information is personal and requires appropriate protection. UMBI will clarify the consent and data-handling arrangements for the proposed pilot before any testing takes place, so you can make an informed decision.'] },
      { id: 'suitable', question: 'Is the test suitable for everyone?', answer: ['Not necessarily. Whether genetic testing is appropriate depends on your cholesterol results, personal medical history and family history. Specific eligibility criteria for the proposed pilot will be confirmed by UMBI. Please speak to a healthcare professional about whether testing is right for you.'] },
    ] as Faq[],
  },

  status: {
    heading: 'About this proposal',
    body: [
      'This website describes a proposed pilot. The UMBI FH Genetic Testing Pilot is not yet operational and has not been officially approved. It is not currently available.',
      'The proposed fee, service scope, turnaround time, launch timing and pilot period are subject to final approval by UMBI management and may change.',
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
