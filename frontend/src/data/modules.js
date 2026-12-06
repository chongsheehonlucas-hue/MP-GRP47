// Optional `materials` list on any lesson: videos, slides and files.
// Put the teaching materials in the following files \public\media\(legal, scoping, risk and equipment)
//
//   materials: [
//     { type: 'video',  title: 'Intro video',   src: '/media/test.mp4' },
//     { type: 'slides', title: 'Lesson slides', src: '/media/test.pdf' },
//     { type: 'file',   title: 'Case plan template (PowerPoint)', src: '/media/test.pptx' },
//   ],
//
// Optional `check` on any lesson: a small mini quizz present at the bottom of each sub-module
// example:
//    check: [
//      {
//        question: 'example question?',
//        options: ['wrong', 'correct', 'wrong'],
//        answer: 1,
//        explanation: 'explanation here
//      },
//    ],

// Placeholder question used on every lesson for now. Replace `check: sampleCheck`
const sampleCheck = [
  {
    question: 'Question text here.',
    options: ['Option A', 'Option B', 'Option C'],
    answer: 0,
    explanation: 'Explanation here.',
  },
]

export const modules = [
  {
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
  },
  {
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
      { id: 'scoping-sources', title: 'Identifying Different Sources of Evidence', content: 'Written content here.', check: sampleCheck },
      { id: 'scoping-roles', title: 'Assignment of Roles and its Importance', content: 'Written content here.', check: sampleCheck },
      { id: 'scoping-creep', title: 'Scope Creep', content: 'Written content here.', check: sampleCheck },
      { id: 'scoping-quiz', title: 'Knowledge check', type: 'quiz' },
    ],
  },
  {
    id: 'risk',
    title: 'Risk & Volatility Assessment',
    area: 'risk_volatility',
    summary: 'placeholder.',
    submodules: [
      // 3.0 Introduction to Evidence Volatility
      { id: 'risk-volatility', title: 'Identifying Volatile Evidence', content: 'Evidence volatility describes how quickly digital evidence can change or disappear. Volatile evidence, such as RAM contents, may be lost when power is removed. Stored files generally remain but can still be altered or deleted. Understanding volatility helps investigators identify evidence that needs urgent attention.', 
        materials: [
          { type: 'file', title: 'Download the slides', src: '/media/risk/Submodule [3.0 Introduction to Evidence Volatility].pdf' },
          { type: 'slides', title: 'Introduction to Evidence Volatility', src: '/media/risk/Submodule [3.0 Introduction to Evidence Volatility].pdf' },
        ],
        check: [{
          question: 'What does evidence volatility refer to?',
          options: [
            'How quickly digital evidence can change or disappear.',
            'The amount of storage space evidence occupies.',
            'How difficult evidence is to understand.',
          ],
          answer: 0,
          explanation: 'Volatility describes how easily evidence can change or disappear. Highly volatile evidence may be lost quickly, such as RAM contents when power is removed.',
        },
      ],
    },

      // 3.1 Types of Digital Evidence and Their Volatility
      { id: 'risk-types', title: 'Types of Digital Evidence and Their Volatility', content: 'Digital evidence includes CPU registers and cache, RAM, network information, temporary files, system logs and stored files. Each source has different risks of change or loss. Investigators use volatility, relevance and system conditions to guide collection priorities.', 
        materials: [
          { type: 'file', title: 'Download the slides', src: '/media/risk/pdf-Submodule 3.1 [Types of Digital Evidence and Their Volatility].pdf' },
          { type: 'slides', title: 'Types of Digital Evidence and Their Volatility' , src: 'https://view.genially.com/6b101a68ce353d4dbb988631' },
        ],
        check: [{
          question: 'Which evidence is normally lost when a computer loses power?',
          options: [
            'A document saved on a hard drive.',
            'The contents of RAM.',
            'Files stored on an unplugged USB drive.',
          ],
          answer: 1,
          explanation: 'RAM requires power to retain its contents. Saved files on persistent storage generally remain after power loss, although they can still be altered or deleted.',
        },
      ],
    },

      // 3.2 Accessing Evidence Collection Risks
      { id: 'risk-evidence', title: 'Accessing Evidence Collection Risks', content: 'Collecting digital evidence can introduce risks such as alteration, loss, contamination or incomplete acquisition. Investigators assess these risks by considering the evidence’s importance, device conditions and collection methods. Appropriate tools, documentation and integrity checks help reduce these risks.', 
        materials: [
          { type: 'file', title: 'Download the slides', src: '/media/risk/Submodule [3.2 Accessing Evidence Collection Risks].pdf' },
          { type: 'slides', title: 'Accessing Evidence Collection Risks', src: '/media/risk/Submodule [3.2 Accessing Evidence Collection Risks].pdf' },
        ],
        check: [{
          question: 'Why should an investigator assess the risks before shutting down a running computer?' ,
          options: [
            'Shutting down always deletes every file on the computer.',
            'Leaving the computer running guarantees that evidence stays unchanged.',
            'Shutting down may destroy volatile evidence, while leaving it running can also allow evidence to change.',
          ],
          answer: 2,
          explanation: 'Both actions can affect evidence. Power loss normally removes RAM contents, while a running system may continue modifying files and logs. The investigator must consider the circumstances and follow authorised procedures.',
        },
      ],
    },

      // 3.3 Evidence Collection Proritization
      { id: 'risk-proritization', title: 'Evidence Collection Proritization', content: 'Written content here.', check: sampleCheck },

      // 3.4 Knowledge Check
      { id: 'risk-quiz', title: 'Knowledge check', type: 'quiz' },
    ],
  },
  {
    id: 'equipment',
    title: 'Equipment Readiness',
    area: 'equipment_readiness',
    summary: 'placeholder.',
    submodules: [
      { id: 'equip-equipment', title: 'Explaining Why Equipment Readiness Matters', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-identify', title: 'Learning to Identify Target Devices and Storage Types', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-writeblockers', title: 'Learning Write-Blockers and Forensics Imaging Tools', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-hashing', title: 'Learning Hashing and Destination Drive Protection', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-mobile', title: 'Learning Mobile Phone Isolation and Power', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-documentation', title: 'Learning Documentation, Packaging and Transport', content: 'Written content here.', check: sampleCheck },
      { id: 'equip-quiz', title: 'Knowledge check', type: 'quiz' },
    ],
  },
]
