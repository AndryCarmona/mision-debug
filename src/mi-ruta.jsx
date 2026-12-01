import React from 'react'

export function MiRuta({ steps, completed, heading, onOpen }) {
  const next = steps[completed]
  const last = steps[completed - 1]

  return (
    <>
      <header className="route-header">
        <div className="route-overview">
          <div>
            <h1 ref={heading} tabIndex={-1}>Mi ruta</h1>
            <div className="route-progress">
              <progress value={completed} max={steps.length} aria-label="Avance de la unidad" />
              <span>{completed} de {steps.length} actividades completadas</span>
            </div>
            <p className="route-context">
              {last ? <>Lo último que completaste fue <strong>{last.title}</strong>. </> : null}
              {next ? next.summary : 'Puedes volver a practicar cualquier actividad.'}
            </p>
          </div>
          <section className="next-mission" aria-labelledby="mission-heading">
            <h2 id="mission-heading">{next ? 'Tu próxima misión' : '¡Misión cumplida!'}</h2>
            <p className="mission-activity">{next ? next.title : '¡Felicidades! Completaste todas las actividades.'}</p>
            {next && (
              <button className="primary" onClick={() => onOpen(completed)}>
                {completed === 0 ? 'Empezar' : 'Continuar'}: {next.title}
              </button>
            )}
          </section>
        </div>
      </header>
      <section className="route-list" aria-labelledby="route-list-heading">
        <h2 id="route-list-heading">Actividades de la unidad</h2>
        <ol className="route-steps">
          {steps.map((step, index) => {
            const done = index < completed
            const current = index === completed
            return (
              <li className="route-step" key={step.title} aria-current={current ? 'step' : undefined}>
                <span className="step-number" aria-hidden="true">{done ? '✓' : index + 1}</span>
                <div className="step-content">
                  <p className="step-status">{done ? 'Completada' : current ? 'Tu próxima actividad' : 'Más adelante'}</p>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                </div>
                {(done || current) && <button aria-label={`${done ? 'Repasar' : 'Abrir'} ${step.title}`}
                  onClick={() => onOpen(index)}>{done ? 'Repasar' : 'Abrir'}</button>}
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
