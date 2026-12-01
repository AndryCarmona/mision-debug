import React, { useId, useState } from 'react'

export function CodeBlock({ code, line, onSelectLine, locked = false }) {
  const lines = code.split('\n')
  const selectable = Boolean(onSelectLine)
  return (
    <figure className="code">
      <figcaption>Python 3</figcaption>
      <div className="code-scroll" tabIndex={0} role="region" aria-label="Código Python con líneas numeradas">
        {selectable ? (
          <fieldset className="code-choices" disabled={locked}>
            <legend className="sr-only">Selecciona una línea del código</legend>
            {lines.map((text, index) => (
              <label className="code-choice" key={index}>
                <input type="radio" name="code-line" value={index + 1}
                  checked={line === index + 1} onChange={() => onSelectLine(index + 1)} />
                <span className="line-number"><span className="sr-only">Línea </span>{index + 1}</span>
                <code>{text}</code>
              </label>
            ))}
          </fieldset>
        ) : (
          <pre><code>{lines.map((text, index) => (
            <span className="code-line" key={index}><span className="line-number" aria-hidden="true">{index + 1}</span>{text}{'\n'}</span>
          ))}</code></pre>
        )}
      </div>
    </figure>
  )
}

export function Hint({ children, number }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const title = number ? `pista ${number}` : 'pista'

  return (
    <div>
      <button type="button" aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(!open)}>{open ? 'Ocultar' : 'Ver'} {title}</button>
      <p className="hint" id={id} hidden={!open}>{children}</p>
    </div>
  )
}

