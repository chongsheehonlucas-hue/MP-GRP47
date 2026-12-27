import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
const CONCEPTS = [
  {
    id: 'scope',
    term: 'Scope',
    shortMeaning: 'The boundary of an authorization',
    definition: 'The boundary of an authorization. It sets what may be examined, and anything outside it needs separate authority.',
    example: 'One named laptop and its email from January to March.',
    category: 'Foundation',
  },
  {
    id: 'devices',
    term: 'Devices in scope',
    shortMeaning: 'Which hardware may be examined',
    definition: 'The hardware the authorization covers, with identifiers such as serial numbers where given.',
    example: 'The named laptop is covered. A second phone in the same drawer is not.',
    category: 'What scope covers',
  },
  {
    id: 'accounts',
    term: 'Accounts in scope',
    shortMeaning: 'Which email, cloud or social accounts may be accessed',
    definition: 'The online accounts and services the authorization covers.',
    example: 'A cloud account signed in on the laptop is not covered just because the laptop is.',
    category: 'What scope covers',
  },
  {
    id: 'data',
    term: 'Data in scope',
    shortMeaning: 'Which files, dates or information types are covered',
    definition: 'The files, date ranges, keywords or types of information that may be examined.',
    example: 'February emails fall inside a January to March limit. April emails do not.',
    category: 'What scope covers',
  },
  {
    id: 'activities',
    term: 'Activities in scope',
    shortMeaning: 'What you may do, such as imaging or copying',
    definition: 'The actions the authorization permits, along with any conditions on them.',
    example: 'Permission to copy a drive may come with a condition on who can view the copy.',
    category: 'What scope covers',
  },
  {
    id: 'unclear',
    term: 'Unclear scope',
    shortMeaning: 'Stop, record, ask, and wait for written confirmation',
    definition: 'When it is uncertain whether an item is covered, treat it as not covered until this is confirmed in writing.',
    example: 'The examiner stops work on the item and asks the authorizing party or legal counsel.',
    category: 'When unsure',
  },
]

function ScopeOfAuthorityLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'What are you allowed to examine?',
        text: 'Scope is the boundary of an authorization. It covers devices, accounts, data and activities, and anything outside it needs separate authority.',
        principle: 'If an item is not listed, do not assume it is covered. Confirm it in writing first.',
      }}
      slides={{
        title: '1.2 Scope of Authorization',
        src: '/media/legal/1.2 Scope of Authorization.pdf',
      }}
      concepts={CONCEPTS}
    />
  )
}

export default ScopeOfAuthorityLesson
