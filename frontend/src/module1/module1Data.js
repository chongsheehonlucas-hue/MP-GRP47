const sampleCheck = [
  {
    question: 'Question text here.',
    options: ['Option A', 'Option B', 'Option C'],
    answer: 0,
    explanation: 'Explanation here.',
  },
]

export const legalModule = {
  id: 'legal',
    title: 'Legal Authorization',
    area: 'legal_authorization',
    summary: 'placeholder.',
    submodules: [
      { id: 'understanding-legal-authorization', title: 'Understanding Legal Authorization', content: 'Written content here.',
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/legal/1.0 Understanding Legal Authorization.pdf' },
          { type: 'slides', title: '2.0 Defining Objectives of Investigation', src: '/media/legal/1.0 Understanding Legal Authorization.pdf' },
        ], 
        check: sampleCheck },
      { id: 'legal-warrants', title: 'Search Warrants and Court Orders', content: 'Written content here.',
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/legal/1.1 Search Warrants and Court Orders.pdf' },
          { type: 'slides', title: '2.0 Defining Objectives of Investigation', src: '/media/legal/1.1 Search Warrants and Court Orders.pdf' },
        ], 
        check: sampleCheck },
      { id: 'legal-authority', title: 'Scope of Authority', content: 'Written content here.', 
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/legal/1.2 Scope of Authorization.pdf' },
          { type: 'slides', title: '2.0 Defining Objectives of Investigation', src: '/media/legal/1.2 Scope of Authorization.pdf' },
        ], 
        check: sampleCheck },
      { id: 'legal-jurisdiction', title: 'Jurisdiction and Legal Boundaries', content: 'Written content here.', check: sampleCheck },
      { id: 'legal-pdpa', title: 'Privacy and Data Protection', content: 'Written content here.', check: sampleCheck },
      { id: 'legal-authorization', title: 'Verifying and Documenting Authorization', content: 'Written content here.', check: sampleCheck },
      { id: 'legal-quiz', title: 'Knowledge check', type: 'quiz' },
    ],
}
