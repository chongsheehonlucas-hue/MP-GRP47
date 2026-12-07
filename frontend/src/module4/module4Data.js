// Module 4 (Equipment Readiness): website backbone from module.js

import SubModule4_0 from './SubModule4_0.jsx'
import SubModule4_1 from './SubModule4_1.jsx'
import { QUICK_CHECK_4_0, QUICK_CHECK_4_1 } from './module4QuickChecks.js'

const sampleCheck = [
  {
    question: 'Question text here.',
    options: ['Option A', 'Option B', 'Option C'],
    answer: 0,
    explanation: 'Explanation here.',
  },
]

export const equipmentModule = {
  id: 'equipment',
  title: 'Equipment Readiness',
  area: 'equipment_readiness',
  summary: 'placeholder.',
  submodules: [
    { id: 'equip-equipment', title: 'Explaining Why Equipment Readiness Matters', page: SubModule4_0,
      materials: [
        { type: 'file', title: 'Download the slides', src: '/media/equipment/SubModule4.0-Why Equipment Readiness Matter.pdf' },
        { type: 'slides', title: '4.0 Explaining Why Equipment Readiness Matters', src: '/media/equipment/SubModule4.0-Why Equipment Readiness Matter.pdf' },
      ],
      check: QUICK_CHECK_4_0 },
    { id: 'equip-identify', title: 'Arriving at the scene, identify target and storage devices; Equipment needed for each task', page: SubModule4_1,
      materials: [
        { type: 'video', title: '4.1 Arriving at the scene, identify target and storage devices; Equipment needed for each task', src: '/media/equipment/SubModule4.1-Arriving at the scene.mp4' },
      ],
      check: QUICK_CHECK_4_1 },
    { id: 'equip-writeblockers', title: 'Learning Write-Blockers and Forensics Imaging Tools', content: 'Written content here.', check: sampleCheck },
    { id: 'equip-hashing', title: 'Learning Hashing and Destination Drive Protection', content: 'Written content here.', check: sampleCheck },
    { id: 'equip-mobile', title: 'Learning Mobile Phone Isolation and Power', content: 'Written content here.', check: sampleCheck },
    { id: 'equip-documentation', title: 'Learning Documentation, Packaging and Transport', content: 'Written content here.', check: sampleCheck },
    { id: 'equip-quiz', title: 'Knowledge check', type: 'quiz' },
  ],
}
