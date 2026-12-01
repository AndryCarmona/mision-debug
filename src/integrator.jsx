import React, { useEffect, useRef, useState } from 'react'
import { categories, integrator } from './exercises.js'
import { CodeBlock, Hint } from './exercise-controls.jsx'

const validCategories = new Set(categories.map(({ id }) => id))
const answers = new Map(integrator.errors.map(({ line, category }) => [line, category]))
const lineCount = integrator.code.split('\n').length

export function readIntegratorProgress(saved) {
  const marks = []
  const seen = new Set()
  if (Array.isArray(saved?.marks)) {
    for (const mark of saved.marks) {
      if (!Number.isInteger(mark?.line) || mark.line < 1 || mark.line > lineCount ||
          !validCategories.has(mark.category) || seen.has(mark.line)) continue
      seen.add(mark.line)
      const status = mark.status === 'confirmed' && answers.get(mark.line) === mark.category
        ? 'confirmed'
        : mark.status === 'review' ? 'review' : 'pending'
      marks.push({ line: mark.line, category: mark.category, status })
    }
  }
  return { marks, completed: saved?.completed === true && allConfirmed(marks) }
}

function allConfirmed(marks) {
  return marks.length === answers.size && marks.every(mark => mark.status === 'confirmed')
}

const categoryName = id => categories.find(category => category.id === id).name

export function Integrator({ challenge, initialProgress, onProgress, onHome }) {
  const [marks, setMarks] = useState(() => initialProgress.completed ? [] : initialProgress.marks)
  const [line, setLine] = useState(null)
  const [category, setCategory] = useState('')
  const [editing, setEditing] = useState(null)
  const [complete, setComplete] = useState(false)
  const [message, setMessage] = useState('')
  const selector = useRef(null)
  const completion = useRef(null)
  const check = useRef(null)
  const draftConflict = line !== null && line !== editing && marks.some(mark => mark.line === line)
  const confirmed = marks.filter(mark => mark.status === 'confirmed').length
  const review = marks.filter(mark => mark.status === 'review').length

  useEffect(() => {
    if (complete) completion.current.focus()
  }, [complete])

  function save(next) {
    const completed = allConfirmed(next)
    setMarks(next)
    setComplete(completed)
    if (!initialProgress.completed) onProgress({ marks: next, completed })
  }

  function resetEditor() {
    setLine(null)
    setCategory('')
    setEditing(null)
  }

  function saveMark(event) {
    event.preventDefault()
    if (line === null || !category || draftConflict) return
    const next = marks.filter(mark => mark.line !== editing)
    next.push({ line, category, status: 'pending' })
    next.sort((a, b) => a.line - b.line)
    save(next)
    resetEditor()
    setMessage(editing === null ? `Marca agregada en la línea ${line}.` : `Marca actualizada en la línea ${line}.`)
    selector.current.focus()
  }

  function editMark(mark) {
    setEditing(mark.line)
    setLine(mark.line)
    setCategory(mark.category)
    selector.current.focus()
  }

  function removeMark(mark) {
    const next = marks.filter(item => item.line !== mark.line)
    save(next)
    if (editing === mark.line) resetEditor()
    setMessage(`Marca retirada de la línea ${mark.line}.`)
    if (!allConfirmed(next)) {
      if (next.length) check.current.focus()
      else selector.current.focus()
    }
  }

  function checkMarks() {
    save(marks.map(mark => ({
      ...mark,
      status: answers.get(mark.line) === mark.category ? 'confirmed' : 'review',
    })))
    setMessage('Intento comprobado.')
  }

  return (
    <div className="exercise-layout">
      <section className="card" aria-labelledby="program-title">
        <h2 id="program-title">{challenge.title}</h2>
        <p>{challenge.prompt}</p>
        <dl className="outputs">
          <div><dt>Entrada</dt><dd><code>{challenge.input}</code> cuadernos</dd></div>
          <div><dt>Salida esperada</dt><dd><code>{challenge.expected}</code></dd></div>
        </dl>
        <CodeBlock code={challenge.code} line={line} onSelectLine={setLine} locked={complete} />
      </section>

      <section className="card" aria-labelledby="marks-title">
        <h2 id="marks-title" ref={selector} tabIndex={-1}>Tus marcas</h2>
        {!complete && (
          <form className="mark-editor" onSubmit={saveMark}>
            <p>{editing === null ? 'Elige una línea del código y una categoría.' : `Editando la marca de la línea ${editing}. Puedes cambiar su línea o categoría.`}</p>
            <p>{line === null ? 'Falta seleccionar una línea.' : `Línea seleccionada ${line}.`}</p>
            <label htmlFor="mark-category">Categoría</label>
            <select id="mark-category" value={category} onChange={event => setCategory(event.target.value)} required>
              <option value="">Elige una categoría</option>
              {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
            {draftConflict && <p className="feedback partial">Esa línea ya tiene una marca. Elige otra línea o edita la marca existente.</p>}
            <div className="actions">
              <button type="submit" disabled={line === null || !category || draftConflict}>
                {editing === null ? 'Agregar marca' : 'Guardar cambios'}
              </button>
              {editing !== null && <button type="button" onClick={() => {
                resetEditor()
                selector.current.focus()
              }}>Cancelar edición</button>}
            </div>
          </form>
        )}

        <div className="mark-summary" role="status">
          <p className="sr-only">{message}</p>
          <p><strong>{confirmed}</strong> de {challenge.errors.length} errores encontrados · <strong>{review}</strong> por revisar · <strong>{challenge.errors.length - confirmed}</strong> por detectar</p>
          {confirmed === challenge.errors.length && review > 0 && <p>Retira las marcas por revisar para completar el reto.</p>}
        </div>
        <ul className="mark-list">
          {marks.map(mark => (
            <li key={mark.line} className={`mark mark-${mark.status}`}>
              <p><strong>Línea {mark.line} · {categoryName(mark.category)}</strong></p>
              <p>{mark.status === 'confirmed' ? 'Confirmada' : mark.status === 'review' ? 'Por revisar' : 'Sin comprobar'}</p>
              {mark.status !== 'confirmed' && (
                <div className="actions">
                  <button type="button" aria-label={`Editar marca de la línea ${mark.line}`} onClick={() => editMark(mark)}>Editar</button>
                  <button type="button" aria-label={`Quitar marca de la línea ${mark.line}`} onClick={() => removeMark(mark)}>Quitar</button>
                </div>
              )}
            </li>
          ))}
        </ul>

        {complete ? (
          <section className="completion module-completion">
            <h3 ref={completion} tabIndex={-1}>Has completado el Reto integrador</h3>
            <ol className="integrator-explanations">
              {challenge.errors.map(error => (
                <li key={error.line}>
                  <h4>{error.stage} · Línea {error.line} · {categoryName(error.category)}</h4>
                  <p><strong>Causa.</strong> {error.cause}</p>
                  <p><strong>Efecto.</strong> {error.effect}</p>
                </li>
              ))}
            </ol>
            <button className="primary" onClick={onHome}>Volver a la ruta</button>
          </section>
        ) : (
          <>
            <button className="primary" ref={check} disabled={marks.length === 0} onClick={checkMarks}>Comprobar</button>
            <div className="exercise-hints">
              {challenge.hints.map((hint, index) => <Hint key={hint} number={index + 1}>{hint}</Hint>)}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
