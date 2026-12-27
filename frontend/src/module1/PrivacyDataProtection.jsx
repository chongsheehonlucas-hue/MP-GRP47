import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
const CONCEPTS = [
  {
    id: 'personal',
    term: 'Personal data',
    shortMeaning: 'Data that can identify an individual',
    definition: 'Data about an individual who can be identified from it, alone or together with other information the organisation can access.',
    example: 'A contact list on a phone holds personal data about many people outside the case.',
    category: 'Foundation',
  },
  {
    id: 'consent',
    term: 'Consent under the PDPA',
    shortMeaning: 'Agreement to collect, use or disclose personal data',
    definition: 'Organisations generally need consent to collect, use or disclose personal data, unless an exception applies. Consent can be withdrawn.',
    example: 'An employee agrees to the company reviewing a personal phone used for work.',
    category: 'Obligation',
  },
  {
    id: 'exception',
    term: 'Investigation exception',
    shortMeaning: 'Consent may not be needed for an investigation',
    definition: 'The PDPA has an exception to consent for investigations or proceedings. Duties under other laws and contracts still apply.',
    example: 'A company looking into suspected data theft asks legal counsel whether the exception covers its review.',
    category: 'Exception',
  },
  {
    id: 'purpose',
    term: 'Purpose limitation',
    shortMeaning: 'Use data only for appropriate purposes',
    definition: 'Personal data may be used only for purposes a reasonable person would consider appropriate in the circumstances.',
    example: 'Messages collected for a fraud case are not reused to check staff attendance.',
    category: 'Obligation',
  },
  {
    id: 'protection',
    term: 'Protection obligation',
    shortMeaning: 'Reasonable security for the data you hold',
    definition: 'Organisations must make reasonable security arrangements to protect the personal data they hold.',
    example: 'Forensic images are encrypted, and only the case team can open them.',
    category: 'Obligation',
  },
  {
    id: 'retention',
    term: 'Retention limitation',
    shortMeaning: 'Stop keeping data that is no longer needed',
    definition: 'Organisations must stop keeping personal data once its purpose is over and no legal or business need remains.',
    example: 'After a case closes, the team checks its retention rules before deleting working copies.',
    category: 'Obligation',
  },
]

function PrivacyDataProtectionLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'How do you protect people’s data in a case?',
        text: 'Devices hold personal data about suspects, victims and people with no link to the case. Investigators need to know when the Personal Data Protection Act (PDPA) applies and how to limit what they collect, view and keep.',
        principle: 'Being able to see personal data does not mean you need it. Use only what the investigation requires.',
      }}
      slides={{
        title: '1.4 Privacy and Data Protection',
        src: '/media/legal/1.4 Privacy and Data Protection.pdf',
      }}
      concepts={CONCEPTS}
    >
      <strong>Real-world context:</strong> In Singapore, the Personal Data Protection Commission (PDPC) publishes guidelines on how organisations should apply the PDPA. Check the current version, and ask legal counsel when a case is unclear.
      <a href="https://www.pdpc.gov.sg/" target="_blank" rel="noopener noreferrer">Visit the PDPC website</a>
    </LessonActivities>
  )
}

export default PrivacyDataProtectionLesson
