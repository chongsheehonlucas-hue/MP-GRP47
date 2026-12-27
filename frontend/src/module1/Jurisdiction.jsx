import LessonActivities from './LessonActivities.jsx'

// Edit these objects to change both the flashcards and the memory-match activity.
// The memory game uses the shortMeaning field so that tiles remain easy to read.
const CONCEPTS = [
  {
    id: 'jurisdiction',
    term: 'Jurisdiction',
    shortMeaning: 'Legal authority to investigate a place or matter',
    definition: 'The legal authority to investigate, request evidence, or take action in a particular place or matter.',
    example: 'An investigator must check which laws and powers apply before collecting data.',
    category: 'Foundation',
  },
  {
    id: 'territory',
    term: 'Territorial jurisdiction',
    shortMeaning: 'Authority connected to a geographic territory',
    definition: 'The way a country or authority’s legal powers can depend on where people, devices, conduct, or data are located.',
    example: 'A computer found in Singapore and an overseas cloud server may raise different legal questions.',
    category: 'Location',
  },
  {
    id: 'organisation',
    term: 'Organisational authority',
    shortMeaning: 'Investigative powers depend on role and mandate',
    definition: 'Different organisations and investigators have different lawful powers, responsibilities, and internal approval requirements.',
    example: 'A company investigator cannot assume they have the same powers as law enforcement.',
    category: 'Authority',
  },
  {
    id: 'crossborder',
    term: 'Cross-border evidence',
    shortMeaning: 'Relevant digital data is connected to another country',
    definition: 'Digital evidence that is stored, controlled, or otherwise legally connected to another country.',
    example: 'A local account may hold messages on infrastructure outside the investigating country.',
    category: 'Digital evidence',
  },
  {
    id: 'mla',
    term: 'Mutual legal assistance (MLA)',
    shortMeaning: 'Formal cooperation between countries in criminal matters',
    definition: 'A formal process through which countries may request legal or investigative assistance in criminal matters.',
    example: 'Singapore’s Attorney-General’s Chambers is the central authority for formal criminal MLA requests.',
    category: 'Cooperation',
  },
  {
    id: 'scope',
    term: 'Scope of authorization',
    shortMeaning: 'Limits on what the investigator may lawfully do',
    definition: 'The specific people, places, devices, accounts, information, and actions covered by an authorization.',
    example: 'Authority to examine one device does not automatically grant access to every linked cloud account.',
    category: 'Legal boundary',
  },
]

function JurisdictionLesson() {
  return (
    <LessonActivities
      intro={{
        title: 'Who has authority to investigate?',
        text: 'A digital investigation may involve multiple organisations or countries. The investigator must identify the applicable legal powers, their limits, and the appropriate process for evidence held overseas.',
        principle: 'Finding digital evidence does not automatically give an investigator authority to access or collect it.',
      }}
      slides={{
        title: '1.3 Jurisdiction and Legal Boundaries',
        src: '/media/legal/1.3 Jurisdiction and Legal Boundaries.pdf',
      }}
      concepts={CONCEPTS}
    >
      <strong>Real-world context:</strong> In Singapore, the Attorney-General’s Chambers handles formal mutual legal assistance requests in criminal matters. Procedures vary by country, the investigator’s powers, and the evidence requested.
        <a href="https://www.agc.gov.sg/our-roles/public-prosecutor/mutual-legal-assistance/" target="_blank" rel="noopener noreferrer">Read the AGC overview</a>
    </LessonActivities>
  )
}

export default JurisdictionLesson
