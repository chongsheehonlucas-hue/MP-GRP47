// 4.0 Explaining Why Equipment Readiness Matters
export const QUICK_CHECK_4_0 = [
  {
    question: "What does equipment readiness mean?",
    options: [
      "Buying the most advanced forensic tools available",
      "Collecting every device at the scene and deciding what's needed later",
      "Having the right tools, in working order, and a plan for using them, before any digital evidence is handled",
      "Preparing the equipment once you arrive at the scene",
    ],
    answer: 2,
    explanation: `Readiness happens before evidence is handled: the right tools, in working order, with a plan. ("What is equipment readiness?")`,
  },
  {
    question: "INTERPOL says to plan carefully before an investigation. Which of these is NOT one of the three things to consider?",
    options: [
      "Where the data are stored",
      "The nature of the crime",
      "The suspect's technical knowledge",
      "The brand of the suspect's computer",
    ],
    answer: 3,
    explanation: `Those three decide which equipment to prepare. ("Choosing & Preparing appropriate forensic equipment")`,
  },
  {
    question: "Why can a change to digital evidence be more dangerous than a change to a paper document?",
    options: [
      "Changes to digital evidence aren't always visible to the human eye",
      "Digital evidence can't be changed once it's seized",
      "Digital files only change when they're deleted",
      "Digital evidence is always protected by a password",
    ],
    answer: 0,
    explanation: `Paper shows crossings-out, but digital changes can be silent. For example, plugging in a USB drive without a write-blocker can update "Last Accessed" timestamps. ("Digital change can be invisible to eye")`,
  },
  {
    question: "After copying evidence, an investigator compares the copy's hash with the source's hash. What is this called?",
    options: [
      "Validation of the tool",
      "Verification of the acquisition result",
      "Write-blocking",
      "Reliability testing",
    ],
    answer: 1,
    explanation: `Validation tests the tool before it's used. Verification checks the copy afterwards by comparing hashes. ("Differentiating Four terms that may sound alike")`,
  },
  {
    question: "An investigator connects a suspect's drive to their own computer without a write-blocker. What can happen?",
    options: [
      "Nothing, as long as no files are opened",
      "The drive is automatically protected by the operating system",
      "The examiner's own computer can write to the evidence",
      "The drive will be wiped remotely",
    ],
    answer: 2,
    explanation: `Without a write-blocker, nothing stops writes to the evidence. ("Using wrong or inadequate forensic equipment")`,
  },
]

// 4.1 Arriving at the scene, identify target and storage devices; Equipment needed for each task
export const QUICK_CHECK_4_1 = [
  {
    question: "A computer's screen is dark when you arrive. It may only be asleep. How should you wake it?",
    options: [
      "Press the power button",
      "Press the Enter key",
      "Unplug it and plug it back in",
      "Move the mouse, and note the time",
    ],
    answer: 3,
    explanation: "Move the mouse, not the power, reset or Enter key, and note the time. (Task 3)",
  },
  {
    question: "Power must be removed from a computer. Where should you pull the cable?",
    options: [
      "From the wall socket",
      "From the computer itself",
      "Either one, as long as it's quick",
      "Switch off the backup power unit first",
    ],
    answer: 1,
    explanation: "A UPS (backup power unit) may sit between the wall and the computer, so pull from the computer, never the wall. (Task 3)",
  },
  {
    question: "Which statement about Faraday bags is correct?",
    options: [
      "They're not 100% effective, so they should be tested regularly",
      "They block all signals, 100% of the time",
      "They're the same as anti-static bags",
      "They're only needed for phones found switched off",
    ],
    answer: 0,
    explanation: "A Faraday bag blocks signals so a phone can't be wiped remotely, but it isn't perfect. Anti-static bags protect against static and aren't Faraday bags. (Tasks 8 and 9)",
  },
  {
    question: "You're unsure of the right procedure for a device you've found. What does the best practice say?",
    options: [
      "Try different methods until one works",
      "Don't touch it. Isolate it, keep it in an evidence bag and bring it back to investigate",
      "Switch it on to see what's on it",
      "Leave it at the scene",
    ],
    answer: 1,
    explanation: `This is the best practice on "From Arrival to Equipment".`,
  },
  {
    question: "You open a desktop and find several disks working together as a RAID array. If you're unsure, what should you do?",
    options: [
      "Take out one disk and leave the rest",
      "Switch the computer on to check the disks",
      "Consider seizing the whole unit, without removing the disks",
      "Leave the computer at the scene",
    ],
    answer: 2,
    explanation: `RAID or TPM can tie the data to that computer, and the original hardware is useful in the lab. (Task 5 and "Mapping Equipment to Devices Found on Scene")`,
  },
]
