import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { categories, exercises, integrator, locationExample, locationExercises } from './exercises.js'
import { dataTypes, errorTypes, lessons, traceExample } from './lessons.js'
import { CodeBlock, Hint } from './exercise-controls.jsx'
import { Integrator, readIntegratorProgress } from './integrator.jsx'
import './styles.css'

function Exercise({ exercise, onSolve, onAdvance, onHome, onNextModule, isLast, nextModuleTitle }) {
  const [selection, setSelection] = useState('')
  const [feedback, setFeedback] = useState('')
  const [line, setLine] = useState(null)
  const locating = exercise.line !== undefined
  const advanceButton = useRef(null)
  const correct = feedback === 'correct'

  useEffect(() => {
    if (correct) advanceButton.current.focus()
  }, [correct])

  function checkAnswer(event) {
    event.preventDefault()
    if (!selection || (locating && line === null)) return
    const categoryCorrect = selection === exercise.category
    const lineCorrect = !locating || line === exercise.line
    if (categoryCorrect && lineCorrect) {
      setFeedback('correct')
      onSolve()
    } else if (locating && lineCorrect) {
      setFeedback('line')
    } else if (locating && categoryCorrect) {
      setFeedback('category')
    } else {
      setFeedback('incorrect')
    }
  }

  return (
    <div className="exercise-layout">
      <section className="card problem" aria-labelledby="exercise-title">
        <h2 id="exercise-title">{exercise.title}</h2>
        <p>{exercise.prompt}</p>
        {locating && <p>Selecciona la línea responsable del error.</p>}
        <CodeBlock code={exercise.code} line={line} locked={correct}
          onSelectLine={locating ? value => {
            setLine(value)
            setFeedback('')
          } : undefined} />
      </section>

      <section className="card answer" aria-label="Respuesta">
        <form onSubmit={checkAnswer}>
          <fieldset disabled={correct}>
            <legend>¿Qué tipo de error hay?</legend>
            {categories.map(({ id, name }) => (
              <label className="option" key={id}>
                <input type="radio" name="category" value={id} required
                  checked={selection === id} onChange={() => {
                    setSelection(id)
                    setFeedback('')
                  }} />
                {name}
              </label>
            ))}
          </fieldset>
          {locating && !correct && (
            <p className="line-selection">{line === null ? 'Falta seleccionar una línea.' : `Línea seleccionada ${line}.`}</p>
          )}
          {!correct && (
            <div className="actions">
              <button className="primary" type="submit" disabled={locating && (line === null || !selection)}>Comprobar</button>
            </div>
          )}
        </form>
        {!correct && (
          <div className="exercise-hints">
            {locating ? exercise.hints.map((hint, index) => (
              <Hint key={hint} number={index + 1}>{hint}</Hint>
            )) : <Hint>{exercise.hint}</Hint>}
          </div>
        )}

        <div role="status">
          {feedback === 'line' && <p className="feedback partial">La línea es correcta. Revisa la categoría.</p>}
          {feedback === 'category' && <p className="feedback partial">La categoría es correcta. Revisa la línea.</p>}
          {feedback === 'incorrect' && (
            <p className="feedback error">Respuesta incorrecta. {locating ? 'Revisa la línea y la categoría.' : 'Elige otra categoría y vuelve a comprobar.'}</p>
          )}
          {correct && (
            <div className="feedback success">
              <h3>Respuesta correcta</h3>
              <p><strong>Causa.</strong> {exercise.cause}</p>
              <p><strong>Efecto.</strong> {exercise.effect}</p>
              {exercise.output && (
                <dl className="outputs">
                  <div><dt>Resultado obtenido</dt><dd><code>{exercise.output.actual}</code></dd></div>
                  <div><dt>Resultado esperado</dt><dd><code>{exercise.output.expected}</code></dd></div>
                </dl>
              )}
            </div>
          )}
        </div>
        {correct && isLast && (
          <section className="completion module-completion">
            <h3 role="status">{locating ? 'Has completado Localizar el error' : 'Has completado el Reto de clasificación'}</h3>
            <p>Siguiente módulo <strong>{nextModuleTitle}</strong></p>
            <div className="actions">
              <button className="primary" ref={advanceButton} onClick={onNextModule}>Abrir {nextModuleTitle}</button>
              <button onClick={onHome}>Volver a la ruta</button>
            </div>
          </section>
        )}
        {correct && !isLast && <button className="primary advance" ref={advanceButton} onClick={onAdvance}>Siguiente ejercicio</button>}
      </section>
    </div>
  )
}

const steps = [...lessons, {
  title: 'Reto de clasificación',
  summary: 'Clasifica tres errores en fragmentos de Python.',
}, {
  title: 'Localizar el error',
  summary: 'Encuentra la línea responsable y clasifica el error.',
}, {
  title: 'Reto integrador',
  summary: 'Diagnostica tres errores en un mismo programa.',
}]
const challengeStep = lessons.length
const locationStep = challengeStep + 1
const integratorStep = locationStep + 1
const progressKey = 'mision-debug:unidad-1'

function readCount(value, limit) {
  return Number.isInteger(value) && value >= 0 && value <= limit ? value : 0
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey))
    const lessonCount = readCount(saved?.lessonCount, lessons.length)
    const solved = lessonCount === challengeStep
      ? readCount(saved?.solved, exercises.length)
      : 0
    const located = solved === exercises.length ? readCount(saved?.located, locationExercises.length) : 0
    const integrated = readIntegratorProgress(located === locationExercises.length ? saved?.integrated : undefined)
    return { lessonCount, solved, located, integrated }
  } catch {
    return { lessonCount: 0, solved: 0, located: 0, integrated: readIntegratorProgress() }
  }
}

function DataTypeTheory() {
  return (
    <section className="theory" aria-labelledby="types-heading">
      <h2 id="types-heading">Cinco tipos de datos en Python</h2>
      <div className="theory-grid type-grid">
        {dataTypes.map(({ name, type, definition, examples, prediction }) => (
          <article className="card theory-card" key={type}>
            <h3><strong>{name}</strong> <code>{type}</code></h3>
            <p>{definition}</p>
            <ul className="value-examples" aria-label="Ejemplos">
              {examples.map(example => <li key={example}><code>{example}</code></li>)}
            </ul>
            <details className="theory-prediction">
              <summary>¿Qué resultado da <code>{prediction.expression}</code>?</summary>
              <p><code>{prediction.result}</code> · {prediction.explanation}</p>
            </details>
          </article>
        ))}
      </div>
      <p className="type-comparison">
        <code>3</code> es un <strong>entero</strong>, <code>"3"</code> es una
        {' '}<strong>cadena de texto</strong> de un carácter y <code>[3]</code> es una
        {' '}<strong>lista</strong> que contiene un entero.
      </p>
    </section>
  )
}

function TraceTheory() {
  return (
    <section className="theory" aria-labelledby="trace-heading">
      <h2 id="trace-heading">Sigue las variables línea por línea</h2>
      <article className="card theory-card">
        <p><strong>Asignación.</strong> Con <code>=</code>, Python calcula primero lo que está a
          la derecha y guarda el resultado en la variable de la izquierda.</p>
        <p><strong>Salida.</strong> <code>print()</code> muestra el valor que recibe en ese momento.</p>
        <CodeBlock code={traceExample.code} />
        <ol className="trace-steps">
          {traceExample.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </article>
    </section>
  )
}

function ErrorTheory() {
  return (
    <section className="theory" aria-labelledby="errors-heading">
      <h2 id="errors-heading">Cuándo se detecta cada error</h2>
      <div className="theory-grid error-grid">
        {errorTypes.map(({ name, when, code, effect, clue, output }) => (
          <article className="card theory-card" key={name}>
            <h3>{name}</h3>
            <p><strong>Cuándo ocurre.</strong> {when}</p>
            <CodeBlock code={code} />
            <p className="code-effect"><strong>Qué pasa.</strong> {effect}</p>
            {output && (
              <dl className="outputs">
                <div><dt>Esperado</dt><dd><code>{output.expected}</code></dd></div>
                <div><dt>Obtenido</dt><dd><code>{output.actual}</code></dd></div>
              </dl>
            )}
            <p><strong>Qué revisar.</strong> {clue}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Lesson({ lesson, nextTitle, onSolve, onAdvance }) {
  const [selection, setSelection] = useState(null)
  const [feedback, setFeedback] = useState('')
  const next = useRef(null)
  const correct = feedback === 'correct'

  useEffect(() => {
    if (correct) next.current.focus()
  }, [correct])

  function checkAnswer(event) {
    event.preventDefault()
    const matches = selection === lesson.answer
    setFeedback(matches ? 'correct' : 'incorrect')
    if (matches) onSolve()
  }

  return (
    <>
      {lesson.theory === 'types' && <DataTypeTheory />}
      {lesson.theory === 'trace' && <TraceTheory />}
      {lesson.theory === 'errors' && <ErrorTheory />}
      <div className="exercise-layout">
        <section className="card" aria-labelledby="example-title">
          <h2 id="example-title">Fragmento de la práctica</h2>
          <CodeBlock code={lesson.code} />
        </section>
        <section className="card" aria-label="Práctica">
          <form onSubmit={checkAnswer}>
            <fieldset disabled={correct}>
              <legend>{lesson.question}</legend>
              {lesson.options.map((option, index) => (
                <label className="option" key={option}>
                  <input type="radio" name="lesson-answer" required checked={selection === index}
                    onChange={() => {
                      setSelection(index)
                      setFeedback('')
                    }} />
                  {option}
                </label>
              ))}
            </fieldset>
            {!correct && <button className="primary" type="submit">Comprobar</button>}
          </form>
          <div role="status">
            {feedback === 'incorrect' && <p className="feedback error"><strong>Respuesta incorrecta.</strong> {lesson.retry}</p>}
            {correct && <p className="feedback success"><strong>Respuesta correcta.</strong> {lesson.feedback}</p>}
          </div>
          {correct && (
            <section className="completion module-completion">
              <h3 role="status">Has completado {lesson.title}</h3>
              <p>Siguiente módulo <strong>{nextTitle}</strong></p>
              <button className="primary" ref={next} onClick={onAdvance}>Abrir {nextTitle}</button>
            </section>
          )}
        </section>
      </div>
    </>
  )
}

function GuidedLocation({ onStart }) {
  const [line, setLine] = useState(null)
  const [checked, setChecked] = useState(false)
  const start = useRef(null)
  const correct = checked && line === locationExample.line

  useEffect(() => {
    if (correct) start.current.focus()
  }, [correct])

  return (
    <div className="exercise-layout">
      <section className="card" aria-labelledby="guided-title">
        <h2 id="guided-title">Ejemplo guiado · Tres boletos</h2>
        <p>Tres boletos de $50 deben costar <strong>$150</strong>, pero el programa muestra <strong>$53</strong>.</p>
        <CodeBlock code={locationExample.code} line={line} locked={correct} onSelectLine={value => {
          setLine(value)
          setChecked(false)
        }} />
      </section>
      <section className="card" aria-labelledby="guided-question">
        <h2 id="guided-question">¿En qué línea se calcula el total?</h2>
        <p>Selecciona una línea y comprueba tu elección.</p>
        {!correct && <button className="primary advance" disabled={line === null} onClick={() => setChecked(true)}>Comprobar</button>}
        <div role="status">
          {checked && !correct && <p className="feedback error">Busca la instrucción que obtiene un valor nuevo a partir del precio y la cantidad.</p>}
          {correct && (
            <p className="feedback success">La línea 3 calcula el total. Sigue los valores: suma <code>50 + 3</code> y por eso obtiene <code>53</code>. Para comprobar si la operación representa el problema, compárala con lo que esperas: tres boletos de $50 equivalen a <code>50 × 3</code>, es decir, <code>150</code>.</p>
          )}
        </div>
        {correct && <button className="primary advance" ref={start} onClick={onStart}>Empezar los ejercicios</button>}
      </section>
    </div>
  )
}

function Challenge({ catalog, initialIndex, onSolve, onHome, onNextModule, nextModuleTitle, heading, guided = false }) {
  const [index, setIndex] = useState(initialIndex)
  const [showGuide, setShowGuide] = useState(guided && initialIndex === 0)

  if (showGuide) return <GuidedLocation onStart={() => {
    setShowGuide(false)
    heading.current.focus()
  }} />

  function advance() {
    setIndex(index + 1)
    heading.current.focus()
  }

  return (
    <>
      <p className="progress" role="status">{`Ejercicio ${index + 1} de ${catalog.length}`}</p>
      <Exercise key={catalog[index].id} exercise={catalog[index]}
        onSolve={() => onSolve(index + 1)} onAdvance={advance} onHome={onHome} onNextModule={onNextModule}
        isLast={index === catalog.length - 1} nextModuleTitle={nextModuleTitle} />
    </>
  )
}

function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [active, setActive] = useState(null)
  const [storageFailed, setStorageFailed] = useState(false)
  const heading = useRef(null)
  const classificationDone = progress.solved === exercises.length
  const locationDone = progress.located === locationExercises.length
  const completed = progress.lessonCount + Number(classificationDone) + Number(locationDone) + Number(progress.integrated.completed)
  const unitDone = completed === steps.length
  const lesson = lessons[active]

  function navigate(step) {
    setActive(step)
    heading.current.focus()
  }

  function saveProgress(update) {
    const saved = loadProgress()
    const next = {
      lessonCount: Math.max(progress.lessonCount, saved.lessonCount, update.lessonCount ?? 0),
      solved: Math.max(progress.solved, saved.solved, update.solved ?? 0),
      located: Math.max(progress.located, saved.located, update.located ?? 0),
      integrated: saved.integrated.completed ? saved.integrated : update.integrated ??
        (progress.integrated.completed ? progress.integrated : saved.integrated),
    }
    setProgress(next)
    try {
      localStorage.setItem(progressKey, JSON.stringify(next))
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="shell brand"><img src="./icon-192.png" alt="" width="40" height="40" /> Misión Debug</div>
      </header>
      <main className="shell">
        {active !== null && <button className="back" onClick={() => navigate(null)}>← Volver a la ruta</button>}
        <header className={active === null ? 'route-header' : 'activity-header'}>
          <p className="unit-label">{active === null ? 'Unidad 1' : `Unidad 1 · Actividad ${active + 1} de ${steps.length}`}</p>
          <h1 ref={heading} tabIndex={-1}>{active === null ? 'Ruta de aprendizaje' : steps[active].title}</h1>
          {active === null && (
            <>
              <p className="route-intro">Aprende a leer código Python y a reconocer por qué falla.</p>
              <div className="route-progress">
                <progress value={completed} max={steps.length} aria-label="Avance de la unidad" />
                <span>{unitDone ? 'Unidad completada' : `${completed} de ${steps.length} actividades completadas`}</span>
              </div>
              {!unitDone && <button className="primary" onClick={() => navigate(completed)}>Continuar</button>}
            </>
          )}
        </header>
        {storageFailed && <p className="feedback error" role="status">El navegador no pudo guardar el avance en este dispositivo.</p>}
        {active === null && (
          <ol className="route-steps">
            {steps.map((step, index) => {
              const done = index < completed
              const available = index <= completed
              return (
                <li className="route-step" key={step.title} data-current={index === completed}>
                  <span className="step-number" aria-hidden="true">{done ? '✓' : index + 1}</span>
                  <div className="step-content">
                    <p className="step-status">{done ? 'Completada' : available ? 'Disponible' : 'Bloqueada'}</p>
                    <h2>{step.title}</h2>
                    <p>{step.summary}</p>
                  </div>
                  {available && <button aria-label={`${done ? 'Repasar' : 'Abrir'} ${step.title}`}
                    onClick={() => navigate(index)}>{done ? 'Repasar' : 'Abrir'}</button>}
                </li>
              )
            })}
          </ol>
        )}
        {lesson && <Lesson key={active} lesson={lesson} nextTitle={steps[active + 1].title}
          onSolve={() => saveProgress({ lessonCount: active + 1 })}
          onAdvance={() => navigate(active + 1)} />}
        {active === challengeStep && <Challenge key="classification" catalog={exercises}
          initialIndex={classificationDone ? 0 : progress.solved}
          onSolve={solved => saveProgress({ solved })} onHome={() => navigate(null)}
          onNextModule={() => navigate(locationStep)} nextModuleTitle={steps[locationStep].title} heading={heading} />}
        {active === locationStep && <Challenge key="location" catalog={locationExercises} guided
          initialIndex={locationDone ? 0 : progress.located}
          onSolve={located => saveProgress({ located })} onHome={() => navigate(null)}
          onNextModule={() => navigate(integratorStep)} nextModuleTitle={steps[integratorStep].title} heading={heading} />}
        {active === integratorStep && <Integrator challenge={integrator} initialProgress={progress.integrated}
          onProgress={integrated => saveProgress({ integrated })} onHome={() => navigate(null)} />}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch((error) => {
    console.error('No se pudo activar la práctica sin conexión.', error)
  })
}
