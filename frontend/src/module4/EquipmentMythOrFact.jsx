import { useRef, useState } from 'react'
import '../styles/tokens.css'
import './EquipmentMythOrFact.css'

// The five questions. `fact` says which card (A or B) is the fact.
const questions = [
  {
    a: 'Switching on a seized computer that was found off is fine, as long as you don’t open any files.',
    b: 'Switching on a seized computer that was found off changes the state of the original evidence, even if you open nothing.',
    fact: 'B',
    answer: 'Card B is the fact. Card A is the myth.',
    whyTitle: 'Start-up itself changes the original',
    whyText: 'You don’t have to open a file to cause change. During start-up, the operating system may automatically update logs, timestamps and other system data.',
  },
  {
    a: 'Beyond the recommended equipment to bring as suggested by INTERPOL, the equipment you bring depends on the case, such as where the data are stored.',
    b: 'The standard equipment suggested by INTERPOL is enough. There’s no need to plan the equipment used for each crime case.',
    fact: 'A',
    answer: 'Card A is the fact. Card B is the myth.',
    whyTitle: 'Planning decides the equipment to bring',
    whyText: 'INTERPOL suggests equipment to prepare and bring, but case planning decides the rest: the nature of the crime, the suspect’s technical knowledge and where the data are stored.',
  },
  {
    a: 'A widely used & popular forensic tool should still be tested & validated before it’s used for acquisition.',
    b: 'A widely used forensic tool doesn’t need to be validated, because so many others already trust and use it.',
    fact: 'A',
    answer: 'Card A is the fact. Card B is the myth.',
    whyTitle: 'A Popular Tool isn’t the same as a validated tool',
    whyText: 'Validation means testing a tool beforehand to prove it’s accurate and fit for purpose. An untested or unfamiliar tool can behave unexpectedly, and its limitations can’t be explained.',
  },
  {
    a: 'A seized phone can safely stay connected to Wi-Fi or cellular data, and putting it in a normal evidence bag is sufficient.',
    b: 'A seized phone that stays on Wi-Fi or cellular data can be remotely wiped. Investigators should isolate it from networks, for example in a tested Faraday bag.',
    fact: 'B',
    answer: 'Card B is the fact. Card A is the myth.',
    whyTitle: 'Connected means at risk',
    whyText: 'While a phone stays connected, it can sync with the cloud and alter files, the user can trigger a remote wipe, or new data can overwrite existing data.',
  },
  {
    a: 'An anti-static bag is unnecessary if the evidence device is already switched off. Any evidence bag is sufficient.',
    b: 'Investigators should place all digital storage media and exposed electronic hardware acquired into an anti-static bag.',
    fact: 'B',
    answer: 'Card B is the fact. Card A is the myth.',
    whyTitle: 'Risk of damaging hardware and devices',
    whyText: 'Electrostatic discharge can damage sensitive electronic components even when a device is powered off. Appropriate anti-static packaging helps reduce this risk.',
  },
]

// Small Lucide-style icons. aria-hidden: decoration only, screen readers skip them.
function ArrowRightIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function RestartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}

function EquipmentMythOrFact() {
  const [questionIndex, setQuestionIndex] = useState(0) // 0 = question 1
  const [picked, setPicked] = useState(null) // null, 'A' or 'B'
  const [score, setScore] = useState(0)

  // useRef gives us a direct handle on the question title on the page.
  // We use it to move keyboard focus back to the title after
  // "Next question" or "Start again", because those buttons disappear.
  const titleRef = useRef(null)

  const question = questions[questionIndex]
  const isLastQuestion = questionIndex === questions.length - 1

  const cards = [
    { letter: 'A', statement: question.a },
    { letter: 'B', statement: question.b },
  ]

  function handlePick(letter) {
    // Only one pick per question
    if (picked) {
      return
    }
    setPicked(letter)
    if (letter === question.fact) {
      setScore(score + 1)
    }
  }

  function handleNext() {
    setQuestionIndex(questionIndex + 1)
    setPicked(null)
    titleRef.current.focus()
  }

  function handleStartAgain() {
    setQuestionIndex(0)
    setPicked(null)
    setScore(0)
    titleRef.current.focus()
  }

  return (
    <div className="Module_4-mof">
      <div className="Module_4-mof-header">
        <div className="Module_4-mof-header-row">
          <p className="Module_4-mof-label">
            QUESTION {questionIndex + 1} OF {questions.length}
            {picked && ' · ANSWER'}
          </p>

          {/* Progress bars: filled up to and including the current question */}
          <div className="Module_4-mof-progress" aria-hidden="true">
            {questions.map((q, index) => (
              <span
                key={index}
                className={
                  index <= questionIndex
                    ? 'Module_4-mof-progress-bar Module_4-mof-progress-bar-done'
                    : 'Module_4-mof-progress-bar'
                }
              />
            ))}
          </div>
        </div>

        {/* tabIndex={-1}: the title can't be reached with Tab,
            but our code can still move focus to it (see titleRef above). */}
        <h2 className="Module_4-mof-title" ref={titleRef} tabIndex={-1}>
          Which one is the fact?
        </h2>

        {/* One paragraph that stays on the page: it shows the instruction,
            then the answer line. aria-live makes screen readers read out the change. */}
        <p
          className={picked ? 'Module_4-mof-prompt Module_4-mof-prompt-answer' : 'Module_4-mof-prompt'}
          aria-live="polite"
        >
          {picked
            ? question.answer
            : 'One card is a myth and one is a fact. Click the card you think is the fact.'}
        </p>
      </div>

      <div className="Module_4-mof-cards">
        {cards.map((card) => {
          const isFact = card.letter === question.fact

          let cardClass = 'Module_4-mof-card'
          if (!picked) {
            cardClass += ' Module_4-mof-card-choosable'
          } else if (isFact) {
            cardClass += ' Module_4-mof-card-fact'
          } else {
            cardClass += ' Module_4-mof-card-myth'
          }

          return (
            <button
              key={card.letter}
              type="button"
              className={cardClass}
              onClick={() => handlePick(card.letter)}
              aria-disabled={picked !== null}
            >
              <span className="Module_4-mof-card-top">
                <span className="Module_4-mof-letter">{card.letter}</span>
                {picked && (
                  <span
                    className={
                      isFact
                        ? 'Module_4-mof-tag Module_4-mof-tag-fact'
                        : 'Module_4-mof-tag Module_4-mof-tag-myth'
                    }
                  >
                    {isFact ? 'FACT' : 'MYTH'}
                  </span>
                )}
              </span>

              <span className="Module_4-mof-statement">{card.statement}</span>

              {!picked && <span className="Module_4-mof-hint">CLICK TO CHOOSE</span>}
            </button>
          )
        })}
      </div>

      {picked && (
        <div className="Module_4-mof-why">
          <h3 className="Module_4-mof-why-title">Why: {question.whyTitle}</h3>
          <p className="Module_4-mof-why-text">{question.whyText}</p>
        </div>
      )}

      {picked && (
        <div className="Module_4-mof-footer">
          <p className="Module_4-mof-score" aria-live="polite">
            {isLastQuestion
              ? `You got ${score} out of ${questions.length} correct.`
              : `Correct so far: ${score} of ${questionIndex + 1}`}
          </p>

          {isLastQuestion ? (
            <button
              type="button"
              className="Module_4-mof-button Module_4-mof-button-restart"
              onClick={handleStartAgain}
            >
              <RestartIcon />
              Start again
            </button>
          ) : (
            <button
              type="button"
              className="Module_4-mof-button Module_4-mof-button-next"
              onClick={handleNext}
            >
              Next question
              <ArrowRightIcon />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default EquipmentMythOrFact
