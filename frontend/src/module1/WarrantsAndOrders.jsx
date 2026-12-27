import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
const CONCEPTS = [
  {
    id: 'warrant',
    term: 'Search warrant',
    shortMeaning: 'Court authority to search a named place',
    definition: 'Written authority issued by a court. It names the place to be searched and the things that may be seized.',
    example: 'CPC section 24 covers search warrants in Singapore.',
    category: 'Instrument',
  },
  {
    id: 'production',
    term: 'Production order',
    shortMeaning: 'Requires someone to hand over specified items',
    definition: 'A written direction requiring a person or organisation to hand over specified documents or data.',
    example: 'CPC section 20 can be used to obtain records held by a company.',
    category: 'Instrument',
  },
  {
    id: 'computer',
    term: 'Power to access computers',
    shortMeaning: 'Statutory power over computer data in certain cases',
    definition: 'A power in the law to access computer data when investigating an arrestable offence.',
    example: 'CPC section 39 sets out this power and who may use it.',
    category: 'Statutory power',
  },
  {
    id: 'limits',
    term: 'Limits of the document',
    shortMeaning: 'Who, where, what and how',
    definition: 'The wording that defines who may search, which place, which items, and how the search must be carried out.',
    example: 'A warrant for an office does not automatically cover the suspect’s home.',
    category: 'Legal boundary',
  },
  {
    id: 'unlisted',
    term: 'Unlisted item',
    shortMeaning: 'Something found that the document does not name',
    definition: 'A device, account or file found during a search that the document does not cover. Raise it with the case lead.',
    example: 'A second phone is found, but the warrant lists only one laptop.',
    category: 'Common mistake',
  },
  {
    id: 'validity',
    term: 'Validity check',
    shortMeaning: 'Confirming the document is right for this case',
    definition: 'Confirming that the document is valid and matches the case before any work starts.',
    example: 'The investigator compares the case number, address and device details with the warrant.',
    category: 'Before you act',
  },
]

function WarrantsAndOrdersLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'Which document do you need?',
        text: 'Warrants and orders are the written record of an investigator’s authority. Each one suits a different situation, and its wording sets who may search, where, what may be taken and how.',
        principle: 'Read the document before acting, and check that it is valid and matches this case.',
      }}
      slides={{
        title: '1.1 Search Warrants and Court Orders',
        src: '/media/legal/1.1 Search Warrants and Court Orders.pdf',
      }}
      concepts={CONCEPTS}
    />
  )
}

export default WarrantsAndOrdersLesson
