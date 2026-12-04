import { useEffect, useState } from 'react'
import { Link, navigate, usePath } from '../router'
import { modules } from '../data/modules'
import '../styles/theme.css'
import './Modules.css'
import Header from '../components/Header.jsx'

// Shows one piece of lesson material: a video, slides, or a downloadable file.
// PDFs and external embed links (e.g. Google Slides) can be shown in the page
function Material({ item }) {
  const src = item.src
  const canEmbed = /\.pdf($|[?#])/i.test(src) || /^https?:\/\//i.test(src)

  return (
    <figure className="material">
      {item.title && <figcaption>{item.title}</figcaption>}

      {item.type === 'video' && (
        <video controls preload="metadata" poster={item.poster} src={src}/>
      )}

      {item.type === 'slides' && canEmbed && (
          <iframe title={item.title || 'Slides'} src={src} />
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
function QuickCheck({ questions }) {
  const [picked, setPicked] = useState({})   // question number → chosen option number
  const [checked, setChecked] = useState({}) // question number → true after "Check answer"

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

// Hides the quick check until the learner says they've finished the lesson material.
// Starts open if the lesson is already marked complete.
function GatedCheck({ questions, startUnlocked }) {
  const [unlocked, setUnlocked] = useState(startUnlocked)

  if (unlocked) return <QuickCheck questions={questions} />

  return (
    <section className="check check-locked">
      <h2>Quick check</h2>
      <p>Before we continue with the short quiz, Have you finish the lesson materials above?.</p>
      <button type="button" className="btn primary" onClick={() => setUnlocked(true)}>
        I’ve finished with the learning materials.
      </button>
    </section>
  )
}

// One page per module, chosen by the address in the browser:
//   /modules/scoping                    → Case Scoping, first lesson
//   /modules/scoping/scoping-roles      → Case Scoping, the "Assigning Roles" lesson
//
// Props (all optional, so the page also works on its own):
//   completed         array of completed lesson ids (kept internally if not given)
//   onToggleComplete  called with a lesson id (use it to save progress to the backend)
//   onBack            if given, a "Home" button is shown that calls it
// Address looks like /modules/<moduleId>/<lessonId>
function Modules({ completed: completedProp, onToggleComplete: onToggleProp, onBack, headerProps }) {
  const [, , moduleId, lessonId] = usePath().split('/')

  const [localCompleted, setLocalCompleted] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)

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
    setMenuOpen(false)
  }, [moduleId, lessonId])

  // Unknown module in the address → go to the first module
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
          <button
            type="button"
            className="btn menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="module-sidebar"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Lessons
          </button>
        </div>

        <div className="lesson-layout">
          <nav id="module-sidebar" className={`card sidebar ${menuOpen ? 'open' : ''}`} aria-label={`${current.title} lessons`}>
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

                {active.check?.length > 0 && (
                  active.gateCheck === false ? (
                    <QuickCheck key={active.id} questions={active.check} />
                  ) : (
                    <GatedCheck key={active.id} questions={active.check} startUnlocked={isDone} />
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

              {active.type !== 'quiz' && (
                <button type="button" className={`btn ${isDone ? '' : 'primary'}`} onClick={() => onToggleComplete(active.id)}>
                  {isDone ? 'Mark as not complete' : 'Mark as complete'}
                </button>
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
