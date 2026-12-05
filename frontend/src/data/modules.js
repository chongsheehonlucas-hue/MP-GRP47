// Lesson content lives here.
// Each submodule is numbered by its position: module 2 shows 2.0, 2.1, 2.2 ...
// `content` is plain written text. Leave a blank line between paragraphs
// (use \n\n inside the string) to start a new paragraph.
//
// Optional `materials` list on any lesson: videos, slides and files.
// Put the files in the project's  public/media/  folder; "/media/x.mp4" then works as the src.
//
//   materials: [
//     { type: 'video',  title: 'Intro video',   src: '/media/scoping-intro.mp4' },
//     { type: 'slides', title: 'Lesson slides', src: '/media/scoping-slides.pdf' },
//     { type: 'file',   title: 'Case plan template (PowerPoint)', src: '/media/case-plan.pptx' },
//   ],
//
// `slides` shows inside the page for a PDF or an embed link (e.g. Google Slides "Publish to web").
// A .pptx can't be shown in the page, so it becomes a download button; export it to PDF to view it here.
//
// Optional `check` on any lesson: a small knowledge check shown at the bottom of the lesson.
// Each question has the options, the index of the right option (0 = first), and an explanation
// shown after the learner checks their answer (a good place for the real-world consequence).
//
//   check: [
//     {
//       question: 'Who can give valid consent to search a shared computer?',
//       options: ['Anyone in the building', 'A person with control over it', 'The investigator'],
//       answer: 1,
//       explanation: 'Only someone with actual control over the device can consent to its search.',
//     },
//   ],

// Placeholder question used on every lesson for now. Replace `check: sampleCheck`
// on a lesson with its own list of questions (see the example above).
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
      { id: 'understanding-legal-authorization', title: 'Understanding Legal Authorization', content: 'Written content here.', check: sampleCheck },
      { id: 'legal-warrants', title: 'Search Warrants and Court Orders', content: 'Written content here.', check: sampleCheck },
      { id: 'legal-authority', title: 'Scope of Authority', content: 'Written content here.', check: sampleCheck },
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
        check: sampleCheck },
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
      { id: 'risk-volatility', title: 'Identifying Volatile Evidence', content: 'Written content here.', check: sampleCheck },
      { id: 'risk-types', title: 'Types of Digital Evidence and Their Volatility', content: 'Written content here.', check: sampleCheck },
      { id: 'risk-evidence', title: 'Accessing Evidence Collection Risks', content: 'Written content here.', check: sampleCheck },
      { id: 'risk-proritization', title: 'Evidence Collection Proritization', content: 'Written content here.', check: sampleCheck },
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
