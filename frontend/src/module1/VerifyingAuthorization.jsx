import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
const CONCEPTS = [
  {
    id: 'verification',
    term: 'Verification',
    shortMeaning: 'Checking the authority is genuine and valid',
    definition: 'Confirming that an authorization is genuine, in force and right for this case before any work starts.',
    example: 'The examiner checks the issuer, dates, case details, scope and conditions.',
    category: 'Verify',
  },
  {
    id: 'issuer',
    term: 'Issuing authority',
    shortMeaning: 'The person or body entitled to give permission',
    definition: 'The court, person or organisation that is entitled to give the authorization.',
    example: 'A company’s head of legal approves a review of a work laptop.',
    category: 'Verify',
  },
  {
    id: 'validity',
    term: 'Validity period',
    shortMeaning: 'The time during which the authority is in force',
    definition: 'The dates between which the authorization can be used. Outside them, new authority is needed.',
    example: 'An approval that expires on 8 June cannot be used on 10 June.',
    category: 'Verify',
  },
  {
    id: 'record',
    term: 'Authorization record',
    shortMeaning: 'Written details of what was allowed and by whom',
    definition: 'A written record of the authority: its reference, who gave it, its scope, its limits and who checked it.',
    example: '“INV-014, one work laptop, serial no. LT-2291, expires 31 March.”',
    category: 'Document',
  },
  {
    id: 'audit',
    term: 'Audit trail',
    shortMeaning: 'A running log of each action taken',
    definition: 'A running record of what was done, by whom, when and under which authority, written at the time.',
    example: '“4 March, 09:40. Began imaging laptop LT-2291 under INV-014.”',
    category: 'Document',
  },
  {
    id: 'additional',
    term: 'Additional authorization',
    shortMeaning: 'New permission for items outside the original scope',
    definition: 'Further written permission obtained before examining anything the original authorization does not cover.',
    example: 'A phone is found that is not listed, so the team requests authority before examining it.',
    category: 'When things change',
  },
]

function VerifyingAuthorizationLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'Can you prove you had permission?',
        text: 'An authorization only helps if it is valid and you can show it later. Investigators check the document before they start, record its details, and keep a log of what they do under it.',
        principle: 'Verify before you start, and write it down at the time. Do not rely on memory or a verbal go-ahead.',
      }}
      slides={{
        title: '1.5 Verifying and Documenting Authorization',
        src: '/media/legal/1.5 Verifying and Documenting Authorization.pdf',
      }}
      concepts={CONCEPTS}
    >
      <strong>Real-world context:</strong> INTERPOL’s guidelines for first responders advise reviewing the legal authority before handling evidence, noting any restrictions, and obtaining additional authorization for evidence outside the original scope.
      <a href="https://www.interpol.int/content/download/16243/file/Guidelines%20to%20Digital%20Forensics%20First%20Responders_V7.pdf" target="_blank" rel="noopener noreferrer">Read the INTERPOL guidelines</a>
    </LessonActivities>
  )
}

export default VerifyingAuthorizationLesson
