// Lesson 1.3: displayed by the shared QuickCheck in Modules.jsx.
// Correct answer indices start at 0.
export const JURISDICTION_QUICK_CHECK = [
  {
    question: 'An investigator in Singapore finds relevant files on a server overseas. What should they do first?',
    options: [
      'Access the server immediately because the case began in Singapore.',
      'Check the applicable authority and cross-border procedures before collection.',
      'Ask a colleague to access the server so jurisdiction does not matter.',
    ],
    answer: 1,
    explanation: 'A domestic investigation does not automatically establish authority for every cross-border collection. Check the relevant legal basis and procedures.',
  },
  {
    question: 'Which statement best describes organisational authority?',
    options: [
      'All forensic investigators have identical legal powers.',
      'The owner of a laptop can authorise every possible investigative action.',
      'Investigative powers and permissions can differ by role and organisation.',
    ],
    answer: 2,
    explanation: 'The investigator’s legal powers and organisation-specific mandate must be established rather than assumed.',
  },
  {
    question: 'What is mutual legal assistance (MLA)?',
    options: [
      'A formal mechanism for countries to request assistance in criminal matters.',
      'Automatic permission to search all servers in other countries.',
      'A method of encrypting evidence during transfer.',
    ],
    answer: 0,
    explanation: 'MLA provides a formal channel for certain cross-border criminal assistance requests; the correct procedure depends on the case and applicable law.',
  },
]

// Lesson 1.0
export const UNDERSTANDING_QUICK_CHECK = [
  {
    question: 'When should legal authorization be obtained?',
    options: [
      'After the evidence is collected, so the paperwork matches what was found.',
      'Before any evidence is collected or examined.',
      'Only if the case is likely to go to court.',
    ],
    answer: 1,
    explanation: 'Authorization is settled after the preliminary assessment and before any digital evidence is collected or examined.',
  },
  {
    question: 'Which of these is a main source of legal authorization?',
    options: [
      'An instruction from a colleague who knows the suspect.',
      'The fact that the device was left unlocked.',
      'Consent freely given by a person entitled to give it.',
    ],
    answer: 2,
    explanation: 'The three main sources are warrants and court orders, consent, and statutory powers.',
  },
  {
    question: 'A laptop’s owner agrees to an examination of their work email only. You notice a folder of personal photos. What should you do?',
    options: [
      'Leave the folder alone, because the consent covers only the work email.',
      'Open it, because the owner has already agreed to an examination.',
      'Copy it now and ask the owner about it later.',
    ],
    answer: 0,
    explanation: 'Consent can be limited. Going past what the person agreed to means acting beyond your authority.',
  },
]

// Lesson 1.1
export const WARRANTS_QUICK_CHECK = [
  {
    question: 'You need customer records held by a company that is willing to cooperate. Which document usually fits best?',
    options: [
      'A search warrant for the suspect’s home.',
      'No document, because the company is not a suspect.',
      'An order requiring the company to produce the records.',
    ],
    answer: 2,
    explanation: 'A production order requires a person or organisation to hand over specified documents or data.',
  },
  {
    question: 'What does a search warrant set out?',
    options: [
      'The place to be searched and the things that may be seized.',
      'The forensic software that must be used.',
      'A list of everyone who has used the device.',
    ],
    answer: 0,
    explanation: 'The wording sets the limits: who may search, where, what may be seized and how.',
  },
  {
    question: 'A warrant lists one laptop. During the search you find a tablet that looks relevant. What should you do?',
    options: [
      'Seize it, because it was found at the address on the warrant.',
      'Check the wording, and raise it with the case lead before doing anything with it.',
      'Search it quickly to see whether it is worth adding to the warrant.',
    ],
    answer: 1,
    explanation: 'A premises warrant may not cover every device found there. Looking relevant does not bring an item within the authority.',
  },
]

// Lesson 1.2
export const SCOPE_QUICK_CHECK = [
  {
    question: 'Which four things does the scope of an authorization cover?',
    options: [
      'Devices, accounts, data and activities.',
      'Cost, time, staff and equipment.',
      'Suspects, witnesses, lawyers and judges.',
    ],
    answer: 0,
    explanation: 'Scope sets which devices, accounts and data you may examine, and which activities you may carry out.',
  },
  {
    question: 'The authorization covers a laptop’s email from January to March. Which item is within scope?',
    options: [
      'An email on the laptop dated 12 April.',
      'A cloud storage account that is signed in on the laptop.',
      'An email on the laptop dated 20 February.',
    ],
    answer: 2,
    explanation: 'Only the February email matches the device, the data type and the date range.',
  },
  {
    question: 'You are not sure whether an item is covered. What should you do?',
    options: [
      'Examine it, but leave it out of the report.',
      'Stop, record it, and wait for written confirmation.',
      'Treat it as covered unless someone objects.',
    ],
    answer: 1,
    explanation: 'If scope is unclear, treat the item as not covered until the authorizing party or legal counsel confirms it in writing.',
  },
]

// Lesson 1.4
export const PRIVACY_QUICK_CHECK = [
  {
    question: 'Which of these is personal data?',
    options: [
      'The storage capacity of a hard drive.',
      'A contact list with names and phone numbers.',
      'The version number of an operating system.',
    ],
    answer: 1,
    explanation: 'Personal data is data about an individual who can be identified from it, alone or with other information.',
  },
  {
    question: 'A company wants to rely on the PDPA’s investigation exception instead of asking for consent. What should it remember?',
    options: [
      'The exception removes all of its other duties.',
      'The exception lets it keep the data forever.',
      'Its duties under other laws and contracts still apply, so it should seek legal advice.',
    ],
    answer: 2,
    explanation: 'An exception to consent does not cancel other obligations, such as confidentiality, protection and retention.',
  },
  {
    question: 'While looking for leaked design files, you open an unrelated medical letter. What should you do?',
    options: [
      'Stop reading, record what you found and ask the case lead.',
      'Finish reading it, in case it turns out to be useful.',
      'Add a copy to the report so that nothing is left out.',
    ],
    answer: 0,
    explanation: 'View and collect only what the investigation requires. Do not copy or share unrelated personal data.',
  },
]

// Lesson 1.5
export const VERIFYING_QUICK_CHECK = [
  {
    question: 'An approval is valid until 8 June. The team plans to start on 10 June. What should happen?',
    options: [
      'Start on 10 June, because the approval was valid when it was issued.',
      'Start on 10 June, but write 8 June in the log.',
      'Request a new authorization before starting.',
    ],
    answer: 2,
    explanation: 'An authorization must be in force on the day you act. The log must always show the true date.',
  },
  {
    question: 'When should entries in the audit trail be written?',
    options: [
      'At the time each action happens.',
      'At the end of the case, once the results are known.',
      'Only when something goes wrong.',
    ],
    answer: 0,
    explanation: 'Records made at the time are more reliable than memory, and they show what was done, by whom and when.',
  },
  {
    question: 'The address on the authorization does not match the location you are about to search. What should you do?',
    options: [
      'Correct the address on the document yourself.',
      'Pause and get written confirmation from the issuer.',
      'Carry on, because it is probably a typing mistake.',
    ],
    answer: 1,
    explanation: 'Pause, compare, contact and confirm. Only the issuer can correct the document, and the answer should be in writing.',
  },
]
