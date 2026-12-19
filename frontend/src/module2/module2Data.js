const sampleCheck = [
  {
    question: 'Question text here.',
    options: ['Option A', 'Option B', 'Option C'],
    answer: 0,
    explanation: 'Explanation here.',
  },
]

export const scopingModule = {
  id: 'scoping',
    title: 'Case Scoping',
    area: 'case_scoping',
    summary: 'placeholder.',
    submodules: [
      { id: 'scoping-objectives', title: 'Defining Objectives of the Investigation', content: 'Written content here.', 
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/scoping/2.0 Defining Objective-Teaching Material.pdf' },
          { type: 'slides', title: '2.0 Defining Objectives of Investigation', src: '/media/scoping/2.0 Defining Objective-Teaching Material.pdf' },
        ],
        check: [{
            question: 'this is for testing',
            options: [
              'this is correct',
              'this is wrong',
              'this is wrong',
            ],
            answer: 0,
            explanation: 'this is a test',
          },
          {
            question: 'this is for testing 2',
            options: [
              'this is wrong',
              'this is correct',
              'this is wrong',
            ],
            answer: 1,
            explanation: 'this is a test',
          },
        ], 
      },
      { id: 'scoping-policies', title: 'Alignment of Legal and Policies', content: 'Written content here.', 
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/scoping/2.1 Alignment of Legal and Policies.pdf' },
          { type: 'slides', title: '2.1 Alignment of Legal and Policies', src: '/media/scoping/2.1 Alignment of Legal and Policies.pdf' },
        ],
        check: [{
            question: 'this is for testing 3',
            options: [
              'this is wrong',
              'this is wrong',
              'this is correct',
            ],
            answer: 2,
            explanation: 'this is a test3',
          },
        ], 
      },
      { id: 'scoping-sources', title: 'Identifying Different Sources of Evidence', content: 'Written content here.',
        materials:[
          { type: 'file', title: 'Download the slides', src: '/media/scoping/2.1 Alignment of Legal and Policies.pdf' },
          { type: 'slides', title: '2.1 Alignment of Legal and Policies', src: 'https://view.genially.com/6b1cd55d614e62d9f12e054d' },
        ],
        check: sampleCheck },
      { id: 'scoping-roles', title: 'Assignment of Roles and its Importance', content: 'Written content here.', check: sampleCheck },
      { id: 'scoping-creep', title: 'Scope Creep', content: 'Written content here.', check: sampleCheck },
      { id: 'scoping-quiz', title: 'Knowledge check', type: 'quiz' },
    ],
}
