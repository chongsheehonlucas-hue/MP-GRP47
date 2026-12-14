import { useEffect, useState } from 'react'
import { Link, navigate, usePath } from '../router'
import { modules } from '../data/modules'
import '../styles/theme.css'
import './Modules.css'
import Header from '../components/Header.jsx'

// Shows one piece of lesson material: a video, slides, or a downloadable file.
// PDFs and external embed links (e.g. Google Slides) can be shown in the page
function Material({ item }) {
  const [enlarged, setEnlarged] = useState(false) // checks if the pop-up is open
  const src = item.src
  const canEmbed = /\.pdf($|[?#])/i.test(src) || /^https?:\/\//i.test(src)

  return (
    <figure className="material">
      {item.title && <figcaption>{item.title}</figcaption>}

      {item.type === 'video' && (
        <video controls preload="metadata" poster={item.poster} src={src}/>
      )}

      {item.type === 'slides' && canEmbed && (
        <>
          <iframe title={item.title || 'Slides'} src={src} />
          <button type="button" className="btn" onClick={() => setEnlarged(true)}>
            Enlarge slides
          </button>

          {enlarged && (
            <div className="slide-popup" onClick={() => setEnlarged(false)}>
              <div
                className="slide-popup__box"
                role="dialog"
                aria-modal="true"
                aria-label={item.title || 'Slides'}
                onClick={(e) => e.stopPropagation()}
              >
                <button type="button" className="btn slide-popup__close" onClick={() => setEnlarged(false)}>
                  Close
                </button>
                <iframe title={item.title || 'Slides'} src={src} />
              </div>
            </div>
          )}
        </>
      )}

      {item.type === 'file' && (
          <a className="btn" href={src} download>
            Download {'file'}
          </a>
      )}
    </figure>
  )
}

// Small multiple-choice check shown at the bottom of a lesson.
// Answers are checked in the browser for now; move this to the backend later so the
// right answers aren't visible in the page code.
function QuickCheck({ questions, onPass }) {
  const [picked, setPicked] = useState({})   // question number → chosen option number
  const [checked, setChecked] = useState({}) // question number → true after "Check answer"

  // True once every question has been checked and answered correctly
  const allRight = questions.every((q, qi) => checked[qi] && picked[qi] === q.answer)

  // Tell the page the lesson is passed (it marks the lesson complete)
  useEffect(() => {
    if (allRight) onPass?.()
  }, [allRight]) // eslint-disable-line react-hooks/exhaustive-deps

  function choose(qi, oi) {
    setPicked({ ...picked, [qi]: oi })
    setChecked({ ...checked, [qi]: false }) // picking again after a wrong answer clears the result
  }

  return (
    <section className="check">
      <h2>Quick check</h2>

      {questions.map((q, qi) => {
        const isChecked = checked[qi]
        const isRight = picked[qi] === q.answer

        return (
          <fieldset key={qi} className="check-q">
            <legend>{q.question}</legend>

            {q.options.map((opt, oi) => {
              const chosen = picked[qi] === oi
              const state = isChecked && chosen ? (isRight ? 'right' : 'wrong') : ''
              return (
                <label key={oi} className={`check-option ${state}`}>
                  <input
                    type="radio"
                    name={`check-${qi}`}
                    checked={chosen}
                    disabled={isChecked && isRight}
                    onChange={() => choose(qi, oi)}
                  />
                  <span>{opt}</span>
                </label>
              )
            })}

            {!isChecked && (
              <button
                type="button"
                className="btn"
                disabled={picked[qi] === undefined}
                onClick={() => setChecked({ ...checked, [qi]: true })}
              >
                Check answer
              </button>
            )}

            {isChecked && (
              <p className={`check-result ${isRight ? 'right' : 'wrong'}`} role="status">
                <strong>{isRight ? 'Correct.' : 'Not quite. Try another answer.'}</strong>{' '}
                {q.explanation}
              </p>
            )}
          </fieldset>
        )
      })}
    </section>
  )
}

// How long a learner must spend on a lesson before its quick check unlocks
const LOCK_SECONDS = 5
const lessonStartTimes = {}

// Hides the quick check until LOCK_SECONDS have passed since the lesson was opened.
// Starts open if the lesson is already complete.
function GatedCheck({ lessonId, questions, startUnlocked, onPass }) {
  const [startedAt] = useState(() => Date.now())
  const [now, setNow] = useState(Date.now())

  const secondsLeft = Math.max(0, LOCK_SECONDS - Math.floor((now - startedAt) / 1000))
  const unlocked = startUnlocked || secondsLeft === 0

  // Tick once a second while locked
  useEffect(() => {
    if (unlocked) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [unlocked])

  if (unlocked) return <QuickCheck questions={questions} onPass={onPass} />

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <section className="check check-locked">
      <h2>Quick check</h2>
      <p>
        The quick check unlocks in{' '}
        <strong role="timer">{minutes}:{seconds}</strong>.
      </p>
    </section>
  )
}

// Props (all optional, so the page also works on its own):
//   completed         array of completed lesson ids (kept internally if not given)
//   onToggleComplete  called with a lesson id (use it to save progress to the backend)
//   onBack            if given, a "Home" button is shown that calls it
// Address looks like /modules/<moduleId>/<lessonId>
function Modules({ completed: completedProp, onToggleComplete: onToggleProp, onBack, headerProps }) {
  const [, , moduleId, lessonId] = usePath().split('/')

  const [localCompleted, setLocalCompleted] = useState([])

  const completed = completedProp ?? localCompleted
  const onToggleComplete =
    onToggleProp ??
    ((id) =>
      setLocalCompleted((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      ))

  const moduleIndex = modules.findIndex((m) => m.id === moduleId)

  // Scroll to the top and close the mobile menu whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [moduleId, lessonId])

  // Unknown module in the address goes to the first module
  useEffect(() => {
    if (moduleIndex === -1) navigate(`/modules/${modules[0].id}`)
  }, [moduleIndex])
  if (moduleIndex === -1) return null

  const moduleNo = moduleIndex + 1
  const current = modules[moduleIndex]
  const items = current.submodules

  // Which lesson: from the address, or the first one if it has none / a wrong one
  const index = Math.max(0, items.findIndex((i) => i.id === lessonId))
  const active = items[index]
  const isLast = index === items.length - 1
  const isDone = completed.includes(active.id)

  // Called when the quick check is passed. Only ever marks complete, never un-marks.
  const markDone = () => {
    if (!isDone) onToggleComplete(active.id)
  }

  const lessons = items.filter((i) => i.type !== 'quiz')
  const lessonsDone = lessons.filter((i) => completed.includes(i.id)).length

  const lessonPath = (item) => `/modules/${current.id}/${item.id}`

  return (
    <div className="app">
      {headerProps && <Header {...headerProps} />}
      <main className="page lesson-page">
        <div className="lesson-bar">
          {onBack ? (
            <button type="button" className="btn" onClick={onBack}>
              Home
            </button>
          ) : (
            <span />
          )}
        </div>

        <div className="lesson-layout">
          <nav id="module-sidebar" className="card sidebar" aria-label={`${current.title} lessons`}>
            <p className="label">Module {moduleNo}</p>
            <h2 className="sidebar-title">{current.title}</h2>

            <div className="sidebar-progress">
              <div className="row">
                <span>Lessons complete</span>
                <span>{lessonsDone} / {lessons.length}</span>
              </div>
              <div className="bar yellow">
                <span style={{ width: `${(lessonsDone / lessons.length) * 100}%` }} />
              </div>
            </div>

            <ul>
              {items.map((s, i) => {
                const done = completed.includes(s.id)
                return (
                  <li key={s.id}>
                    <Link
                      to={lessonPath(s)}
                      className={`sub-button ${s.id === active.id ? 'active' : ''}`}
                      aria-current={s.id === active.id ? 'page' : undefined}
                    >
                      <span className={`status ${done ? 'done' : ''}`} aria-hidden="true" />
                      <span>
                        <span className="lesson-no">{moduleNo}.{i}</span>
                        {s.title}
                      </span>
                      {done && <span className="sr-only"> (completed)</span>}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <article className="card lesson">
            <p className="label">
              {active.type === 'quiz'
                ? `Module ${moduleNo} · ${moduleNo}.${index} Knowledge check`
                : `Module ${moduleNo} · Lesson ${moduleNo}.${index}`}
            </p>
            <h1>{active.title}</h1>

            {active.type === 'quiz' ? (
              <section>
                <h2>Check your understanding</h2>
                <p>The questions for this module will appear here (In progress).</p>
              </section>
            ) : (
              <>
                {active.content && (
                  <section className="lesson-text">
                    {active.content.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </section>
                )}

                {active.materials?.length > 0 && (
                  <section className="materials">
                    {active.materials.map((m, i) => (
                      <Material key={i} item={m} />
                    ))}
                  </section>
                )}

                {active.page && <active.page />}

                {active.check?.length > 0 && (
                  active.gateCheck === false ? (
                    <QuickCheck key={active.id} questions={active.check} onPass={markDone} />
                  ) : (
                    <GatedCheck
                      key={active.id}
                      lessonId={active.id}
                      questions={active.check}
                      startUnlocked={isDone}
                      onPass={markDone}
                    />
                  )
                )}
              </>
            )}

            <div className="pager">
              {index === 0 ? (
                <button type="button" className="btn" disabled>Previous</button>
              ) : (
                <Link className="btn" to={lessonPath(items[index - 1])}>Previous</Link>
              )}

              {isLast ? (
                onBack ? (
                  <button type="button" className="btn" onClick={onBack}>Finish module</button>
                ) : (
                  <span />
                )
              ) : (
                <Link className="btn" to={lessonPath(items[index + 1])}>Next</Link>
              )}
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}

export default Modules
