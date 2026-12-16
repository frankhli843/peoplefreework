import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const capabilityIndustries = ['legal', 'manufacturing', 'realEstate', 'content', 'software', 'accounting']
const routes = { realEstate: 'real-estate' }

export default function CapabilityExplorer({ industryKey }) {
  const { t } = useTranslation()
  const id = useId()
  const [chosen, setChosen] = useState('legal')
  const [missing, setMissing] = useState(false)
  const active = industryKey || chosen
  const copy = t('capabilityExplorer', { returnObjects: true })
  const task = copy.tasks[active]

  return (
    <section className="section capability-explorer" id="capabilities" aria-labelledby={`${id}-heading`}>
      <div className="capability-intro">
        <p className="industry-kicker">{copy.kicker}</p>
        <h2 id={`${id}-heading`}>{copy.title}</h2>
        <p>{copy.sub}</p>
      </div>
      <div className="capability-workbench">
        <div className="capability-toolbar">
          {industryKey ? <p className="capability-context">{task.label}</p> : (
            <label className="capability-select" htmlFor={`${id}-industry`}>
              {copy.select}
              <select id={`${id}-industry`} value={chosen} onChange={event => { setChosen(event.target.value); setMissing(false) }}>
                {capabilityIndustries.map(key => <option key={key} value={key}>{copy.tasks[key].label}</option>)}
              </select>
            </label>
          )}
          <span className="capability-specimen">{copy.illustration}</span>
        </div>
        <div className="capability-question">
          <span aria-hidden="true">Q.</span>
          <h3>{task.question}</h3>
        </div>
        <div className="capability-flow">
          <div className="capability-input">
            <span className="capability-step">01 / {copy.input}</span>
            <p>{task.input}</p>
            <label className="capability-toggle">
              <input type="checkbox" checked={missing} onChange={event => setMissing(event.target.checked)} />
              <span>{task.toggle}</span>
            </label>
          </div>
          <div className={`capability-output ${missing ? 'is-held' : ''}`}>
            <span className="capability-step">02 / {copy.output}</span>
            <p role="status" aria-atomic="true">{missing ? task.held : task.output}</p>
            <span className="capability-stamp">{missing ? copy.incomplete : copy.draft}</span>
          </div>
          <div className="capability-review">
            <span className="capability-step">03 / {copy.review}</span>
            <p>{task.review}</p>
          </div>
        </div>
        <div className="capability-footnote">
          <p>{task.scope}</p>
          {!industryKey && <Link to={`/industries/${routes[active] || active}`}>{copy.explore} <span aria-hidden="true">↗</span></Link>}
        </div>
      </div>
      <p className="capability-connection">{copy.connection}</p>
    </section>
  )
}
