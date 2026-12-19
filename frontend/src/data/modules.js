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

import { legalModule } from '../module1/module1Data.js'
import { scopingModule } from '../module2/module2Data.js'
import { riskModule } from '../module3/module3Data.js'
import { equipmentModule } from '../module4/module4Data.js'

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
  legalModule,
  scopingModule,
  riskModule,
  equipmentModule,
]
