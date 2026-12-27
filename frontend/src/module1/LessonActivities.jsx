import { useEffect, useState } from 'react'
import './LessonActivities.css'

// Shared layout for the Module 1 lessons: an introduction, then three buttons that
// switch between the slides, the flashcards and the memory-match game.
//
// Props:
//   intro     { title, text, principle }
//   slides    { title, src }   src is a PDF in public/media/legal
//   concepts  [{ id, term, shortMeaning, definition, example, category }]
//             used by both the flashcards and the memory game
//   children  optional note shown under the activities

// Fisher–Yates shuffle: a new arrangement each time the game is restarted.
function shuffle(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function createMemoryDeck(concepts) {
  return shuffle(
    concepts.flatMap((concept) => [
      { id: `${concept.id}-term`, pairId: concept.id, text: concept.term, kind: 'TERM' },
      { id: `${concept.id}-meaning`, pairId: concept.id, text: concept.shortMeaning, kind: 'MEANING' },
    ]),
  )
}

function FlashcardStudy({ concepts }) {
  const [position, setPosition] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [reviewed, setReviewed] = useState([])
  const concept = concepts[position]

  function flipCard() {
    if (!revealed) {
      setReviewed((current) =>
        current.includes(concept.id) ? current : [...current, concept.id],
      )
    }
    setRevealed((current) => !current)
  }

  function moveTo(nextPosition) {
    setPosition(nextPosition)
    setRevealed(false)
  }

  function restart() {
    setPosition(0)
    setRevealed(false)
    setReviewed([])
  }

  return (
    <section className="jl-panel" aria-labelledby="jl-study-title">
      <div className="jl-panel-heading">
        <div>
          <p className="jl-eyebrow">ACTIVITY 02 · REVIEW</p>
          <h3 id="jl-study-title">Study the flashcards</h3>
          <p className="jl-muted">Read the concept, reveal the explanation, and work through all {concepts.length} cards.</p>
        </div>
        <span className="jl-stat">{reviewed.length} / {concepts.length} reviewed</span>
      </div>

      <div className="jl-progress" role="progressbar" aria-label="Flashcards reviewed" aria-valuemin={0} aria-valuemax={concepts.length} aria-valuenow={reviewed.length}>
        <span style={{ width: `${(reviewed.length / concepts.length) * 100}%` }} />
      </div>

      <button
        type="button"
        className={`jl-flashcard ${revealed ? 'jl-flashcard--revealed' : ''}`}
        onClick={flipCard}
        aria-label={`${revealed ? 'Hide answer' : 'Reveal answer'} for ${concept.term}`}
      >
        <span className="jl-card-top">
          <span className="jl-card-tag">{concept.category}</span>
          <span className="jl-card-count">{position + 1} / {concepts.length}</span>
        </span>
        {revealed ? (
          <span className="jl-card-content">
            <span className="jl-card-label">EXPLANATION</span>
            <span className="jl-card-main jl-card-main--back">{concept.definition}</span>
            <span className="jl-card-example"><strong>Example:</strong> {concept.example}</span>
          </span>
        ) : (
          <span className="jl-card-content">
            <span className="jl-card-label">WHAT DOES THIS MEAN?</span>
            <span className="jl-card-main">{concept.term}</span>
            <span className="jl-card-hint">Think of an explanation before flipping the card.</span>
          </span>
        )}
        <span className="jl-flip-hint">{revealed ? 'Click to see the term again' : 'Click anywhere on the card to reveal'}</span>
      </button>

      <div className="jl-actions">
        <button className="jl-button jl-button--outline" type="button" disabled={position === 0} onClick={() => moveTo(position - 1)}>
          Previous
        </button>
        <button className="jl-button jl-button--primary" type="button" onClick={flipCard}>
          {revealed ? 'Show term' : 'Reveal answer'}
        </button>
        <button className="jl-button jl-button--outline" type="button" disabled={position === concepts.length - 1} onClick={() => moveTo(position + 1)}>
          Next
        </button>
      </div>
      {reviewed.length === concepts.length && (
        <div className="jl-notice" role="status">
          All {concepts.length} flashcards reviewed. Switch to Memory Match to practise recalling the definitions.
          <button type="button" className="jl-text-button" onClick={restart}>Review again</button>
        </div>
      )}
    </section>
  )
}

function MemoryMatch({ concepts }) {
  const [deck, setDeck] = useState(() => createMemoryDeck(concepts))
  const [selectedIds, setSelectedIds] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [attempts, setAttempts] = useState(0)

  useEffect(() => {
    if (selectedIds.length !== 2) return undefined

    const [first, second] = selectedIds.map((id) => deck.find((card) => card.id === id))
    const correct = first.pairId === second.pairId

    const timer = window.setTimeout(() => {
      if (correct) {
        setMatchedPairs((current) =>
          current.includes(first.pairId) ? current : [...current, first.pairId],
        )
      }
      setSelectedIds([])
    }, correct ? 500 : 1250)

    return () => window.clearTimeout(timer)
  }, [selectedIds, deck])

  function chooseCard(card) {
    if (
      selectedIds.length === 2 ||
      selectedIds.includes(card.id) ||
      matchedPairs.includes(card.pairId)
    ) return

    setSelectedIds((current) => [...current, card.id])
    if (selectedIds.length === 1) setAttempts((current) => current + 1)
  }

  function newGame() {
    setSelectedIds([])
    setMatchedPairs([])
    setAttempts(0)
    setDeck(createMemoryDeck(concepts))
  }

  const completed = matchedPairs.length === concepts.length

  return (
    <section className="jl-panel" aria-labelledby="jl-match-title">
      <div className="jl-panel-heading">
        <div>
          <p className="jl-eyebrow">ACTIVITY 03 · PRACTISE</p>
          <h3 id="jl-match-title">Memory match</h3>
          <p className="jl-muted">Flip two tiles to match a legal concept with its meaning.</p>
        </div>
        <span className="jl-stat">{matchedPairs.length} / {concepts.length} pairs</span>
      </div>

      <div className="jl-progress" role="progressbar" aria-label="Memory pairs matched" aria-valuemin={0} aria-valuemax={concepts.length} aria-valuenow={matchedPairs.length}>
        <span style={{ width: `${(matchedPairs.length / concepts.length) * 100}%` }} />
      </div>

      <div className="jl-game-topline">
        <span>{attempts} attempts</span>
        <button type="button" className="jl-text-button" onClick={newGame}>Restart and shuffle</button>
      </div>

      <div className="jl-memory-grid" aria-label="Memory matching cards">
        {deck.map((card) => {
          const isMatched = matchedPairs.includes(card.pairId)
          const isSelected = selectedIds.includes(card.id)
          const visible = isSelected || isMatched

          return (
            <button
              key={card.id}
              type="button"
              className={`jl-memory-tile ${visible ? 'jl-memory-tile--open' : ''} ${isMatched ? 'jl-memory-tile--matched' : ''}`}
              onClick={() => chooseCard(card)}
              disabled={isMatched || selectedIds.length === 2}
              aria-label={visible ? `${card.kind}: ${card.text}${isMatched ? ', matched' : ''}` : 'Hidden memory card, flip to reveal'}
              aria-pressed={isSelected || isMatched}
            >
              {visible ? (
                <>
                  <span className="jl-memory-kind">{card.kind}</span>
                  <span className="jl-memory-text">{card.text}</span>
                  {isMatched && <span className="jl-matched-label">MATCHED ✓</span>}
                </>
              ) : (
                <>
                  <span className="jl-memory-mark" aria-hidden="true">?</span>
                  <span className="jl-memory-closed">REVEAL</span>
                </>
              )}
            </button>
          )
        })}
      </div>

      <p className="jl-match-status" role="status" aria-live="polite">
        {completed
          ? `Great work! You matched all ${concepts.length} pairs in ${attempts} attempts. Complete the Quick Check below to finish this lesson.`
          : selectedIds.length === 2
            ? 'Checking the two cards…'
            : `${matchedPairs.length} of ${concepts.length} pairs matched. Select two cards to continue.`}
      </p>
      {completed && (
        <button type="button" className="jl-button jl-button--primary jl-play-again" onClick={newGame}>
          Play again
        </button>
      )}
    </section>
  )
}

function SlideStudy({ slides }) {
  const [enlarged, setEnlarged] = useState(false) // is the full-size pop-up open?

  return (
    <div className="jl-panel">
      <div className="jl-panel-heading">
        <div>
          <p className="jl-eyebrow">ACTIVITY 01 · LEARN</p>
          <h3>Learn from the slides</h3>
          <p className="jl-muted">Read through the slides first, then test yourself with the other two activities.</p>
        </div>
      </div>

      {/* The material and slide-popup styles come from Modules.css, so slides look the same in every module. */}
      <figure className="material">
        <figcaption>{slides.title}</figcaption>
        <iframe title={slides.title} src={slides.src} />
      </figure>
      <div className="jl-slide-actions">
        <button type="button" className="btn" onClick={() => setEnlarged(true)}>Enlarge slides</button>
        <a className="btn" href={slides.src} download>Download slides</a>
      </div>

      {enlarged && (
        <div className="slide-popup" onClick={() => setEnlarged(false)}>
          <div
            className="slide-popup__box"
            role="dialog"
            aria-modal="true"
            aria-label={slides.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="btn slide-popup__close" onClick={() => setEnlarged(false)}>Close</button>
            <iframe title={slides.title} src={slides.src} />
          </div>
        </div>
      )}
    </div>
  )
}

const MODES = [
  { id: 'slides', label: 'Slides' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'memory', label: 'Memory match' },
]

function LessonActivities({ intro, slides, concepts, children }) {
  const [mode, setMode] = useState('slides')
  const [showPrinciple, setShowPrinciple] = useState(true) // shown again next time the lesson is opened

  return (
    <div className="jl">
      <section className="jl-intro" aria-labelledby="jl-intro-title">
        <p className="jl-eyebrow">MODULE 1 · INTERACTIVE LEARNING</p>
        <h2 id="jl-intro-title">{intro.title}</h2>
        <p>{intro.text}</p>
        {showPrinciple && (
          <div className="jl-takeaway">
            <span className="jl-takeaway-icon" aria-hidden="true">!</span>
            <span><strong>Key principle:</strong> {intro.principle}</span>
            <button
              type="button"
              className="jl-takeaway-close"
              aria-label="Close key principle"
              onClick={() => setShowPrinciple(false)}
            >
              ×
            </button>
          </div>
        )}
      </section>

      <div className="jl-mode-select" role="group" aria-label="Choose learning activity">
        {MODES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`jl-mode-button ${mode === item.id ? 'jl-mode-button--active' : ''}`}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            <span className="jl-mode-index">0{i + 1}</span> {item.label}
          </button>
        ))}
      </div>

      {/* Keep every activity mounted so switching modes does not erase progress. */}
      <div hidden={mode !== 'slides'}><SlideStudy slides={slides} /></div>
      <div hidden={mode !== 'flashcards'}><FlashcardStudy concepts={concepts} /></div>
      <div hidden={mode !== 'memory'}><MemoryMatch concepts={concepts} /></div>

      {children && <div className="jl-footer-note">{children}</div>}
    </div>
  )
}

export default LessonActivities
