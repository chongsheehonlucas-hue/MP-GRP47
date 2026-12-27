import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
const CONCEPTS = [
  {
    id: 'authorization',
    term: 'Legal authorization',
    shortMeaning: 'Formal permission to search, seize, access or examine',
    definition: 'Formal permission that allows an investigator to search, seize, access or examine devices and data lawfully.',
    example: 'The team confirms its authority before anyone switches on or copies a suspect’s laptop.',
    category: 'Foundation',
  },
  {
    id: 'court',
    term: 'Warrants and court orders',
    shortMeaning: 'Issued by a court to authorize a specific act',
    definition: 'Authority issued by a court for a specific act, such as a search or a seizure.',
    example: 'A search warrant names an office and the devices that may be seized there.',
    category: 'Source of authority',
  },
  {
    id: 'consent',
    term: 'Consent',
    shortMeaning: 'Permission freely given by a person entitled to give it',
    definition: 'Permission freely given by the individual, or by a legally acceptable representative if they cannot legally consent.',
    example: 'A laptop’s owner agrees in writing to an examination, but only of their email.',
    category: 'Source of authority',
  },
  {
    id: 'statute',
    term: 'Statutory powers',
    shortMeaning: 'Powers written directly into the law',
    definition: 'Powers and exceptions that are set out in legislation rather than granted case by case.',
    example: 'In Singapore, the Criminal Procedure Code (CPC) sets out investigative powers.',
    category: 'Source of authority',
  },
  {
    id: 'admissibility',
    term: 'Admissibility',
    shortMeaning: 'Whether a court will accept the evidence',
    definition: 'Whether evidence can be accepted and considered by a court. How it was obtained can be challenged.',
    example: 'Sound technical work may still be questioned if nobody can show the authority behind it.',
    category: 'Why it matters',
  },
  {
    id: 'beyond',
    term: 'Acting beyond authority',
    shortMeaning: 'Doing more than the permission allows',
    definition: 'Taking actions outside the boundaries of the authorization, which puts the evidence and the investigator at risk.',
    example: 'Opening a personal cloud account when only the laptop itself was authorized.',
    category: 'Risk',
  },
]

function UnderstandingAuthorizationLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'Why does permission come first?',
        text: 'Legal authorization is the formal permission that lets an investigator search, seize, access or examine devices and data lawfully. It is settled after the preliminary assessment and before any evidence is collected.',
        principle: 'Obtain and confirm legal permission before collecting or examining any evidence.',
      }}
      slides={{
        title: '1.0 Understanding Legal Authorization',
        src: '/media/legal/1.0 Understanding Legal Authorization.pdf',
      }}
      concepts={CONCEPTS}
    />
  )
}

export default UnderstandingAuthorizationLesson
