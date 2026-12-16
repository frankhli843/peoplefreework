import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { SHOWCASE_INDUSTRIES, SHOWCASE_SCENARIOS } from '../data/showcaseScenarios'

export default function CapabilityExplorer({ industryKey }) {
  const { t } = useTranslation()
  const id = useId()
  const drawerRef = useRef(null)
  const [chosenIndustry, setChosenIndustry] = useState('legal')
  const [activeFollowupId, setActiveFollowupId] = useState(null)

  const activeKey = industryKey || chosenIndustry
  const scenario = SHOWCASE_SCENARIOS[activeKey] || SHOWCASE_SCENARIOS.legal
  const copy = t('capabilityExplorer', { returnObjects: true })
  const task = copy.tasks[activeKey] || copy.tasks.legal

  const activeFollowupMeta = activeFollowupId
    ? scenario.followups.find(item => item.id === activeFollowupId) || null
    : null
  const activeFollowupCopy = activeFollowupMeta ? task.followups[activeFollowupMeta.id] : null
  const highlightedRows = new Set(activeFollowupMeta ? activeFollowupMeta.highlightRowIds : [])

  const selectIndustry = nextKey => {
    setChosenIndustry(nextKey)
    setActiveFollowupId(null)
  }

  const toggleFollowup = followupId => {
    setActiveFollowupId(current => (current === followupId ? null : followupId))
  }

  const handleToggleDrawer = () => {
    if (activeFollowupId) {
      setActiveFollowupId(null)
    } else if (scenario.followups[0]) {
      setActiveFollowupId(scenario.followups[0].id)
    }
  }

  const scrollToDrawer = () => {
    if (!drawerRef.current) return
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    drawerRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' })
  }

  const handleTabKeyDown = (event, keys, currentIndex, onSelect) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % keys.length
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + keys.length) % keys.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = keys.length - 1
    onSelect(keys[nextIndex])
    const buttons = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')
    buttons?.[nextIndex]?.focus()
  }

  const industryTabs = industryKey
    ? [
        { key: 'overview', label: task.overviewTab },
        ...scenario.followups.map(fu => ({ key: fu.id, label: task.followups[fu.id].chip })),
      ]
    : null

  const activePromptTabKey = activeFollowupId || 'overview'
  const hatchId = `${id}-hatch-${scenario.id}`
  const statusAnnouncement = activeFollowupCopy
    ? `${task.label}: ${activeFollowupCopy.drawerTitle}`
    : `${task.label}: ${task.headline}`

  return (
    <section
      className="section capability-explorer"
      id="capabilities"
      aria-labelledby={`${id}-heading`}
      style={{ '--showcase-accent': scenario.accent, '--showcase-accent-soft': scenario.accentSoft }}
    >
      <div className="capability-intro">
        <p className="industry-kicker">{copy.kicker}</p>
        <h2 id={`${id}-heading`}>{copy.title}</h2>
        <p className="capability-sub">{copy.sub}</p>
        <p className="capability-disclosure" role="note">{copy.disclosure}</p>
      </div>

      <div className="showcase-sheet">
        <div className="showcase-bar">
          {industryKey ? (
            <div className="showcase-tabs" role="tablist" aria-label={copy.promptTabsLabel}>
              {industryTabs.map((tab, index) => {
                const isSelected = activePromptTabKey === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`${id}-ptab-${tab.key}`}
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`${id}-panel`}
                    className={`showcase-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveFollowupId(tab.key === 'overview' ? null : tab.key)}
                    onKeyDown={event =>
                      handleTabKeyDown(
                        event,
                        industryTabs.map(item => item.key),
                        index,
                        key => setActiveFollowupId(key === 'overview' ? null : key),
                      )
                    }
                  >
                    <span className="showcase-tab-dot" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="showcase-tabs" role="tablist" aria-label={copy.industryTabsLabel}>
              {SHOWCASE_INDUSTRIES.map((key, index) => {
                const isSelected = activeKey === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${key}`}
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`${id}-panel`}
                    className={`showcase-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => selectIndustry(key)}
                    onKeyDown={event => handleTabKeyDown(event, SHOWCASE_INDUSTRIES, index, selectIndustry)}
                  >
                    <span className="showcase-tab-dot" aria-hidden="true" />
                    <span>{copy.tasks[key].label}</span>
                  </button>
                )
              })}
            </div>
          )}
          <div className="showcase-effort">{task.effort}</div>
        </div>

        <div className="showcase-split" id={`${id}-panel`} role="tabpanel" key={activeKey}>
          <aside className="showcase-chat" aria-label={copy.chatHeading}>
            <div className="showcase-chat-meta">
              <span className="showcase-channel-dot" aria-hidden="true" />
              <span>{task.channel}</span>
            </div>

            <div className="showcase-thread">
              <div className="showcase-bubble is-owner">
                <span className="showcase-sender">{copy.ownerLabel}</span>
                <p>{task.prompt}</p>
              </div>

              <div className="showcase-bubble is-agent">
                <span className="showcase-sender">{copy.agentLabel}</span>
                <p>{task.reply}</p>
              </div>

              {activeFollowupCopy && (
                <>
                  <div className="showcase-bubble is-owner is-turn-two">
                    <span className="showcase-sender">{copy.ownerLabel}</span>
                    <p>{activeFollowupCopy.userMessage}</p>
                  </div>
                  <div className="showcase-bubble is-agent is-turn-two">
                    <span className="showcase-sender">{copy.agentLabel}</span>
                    <p>{activeFollowupCopy.agentReply}</p>
                  </div>
                </>
              )}
            </div>

            <div className="showcase-followups">
              <p className="showcase-followups-label">{copy.followupsHeading}</p>
              <div className="showcase-followup-list">
                {scenario.followups.map(followup => {
                  const fuCopy = task.followups[followup.id]
                  const isActive = activeFollowupId === followup.id
                  return (
                    <button
                      key={followup.id}
                      type="button"
                      className={`showcase-followup-chip ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => toggleFollowup(followup.id)}
                    >
                      <span className="showcase-chip-glyph" aria-hidden="true">{isActive ? '✓' : '+'}</span>
                      <span>{fuCopy.chip}</span>
                    </button>
                  )
                })}
              </div>
              {activeFollowupCopy && (
                <button type="button" className="showcase-jump-link" onClick={scrollToDrawer}>
                  {copy.jumpToReport} <span aria-hidden="true">↓</span>
                </button>
              )}
            </div>
          </aside>

          <article className="showcase-report">
            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {statusAnnouncement}
            </p>

            <header className="showcase-report-head">
              <h3>{task.headline}</h3>
              <p className="showcase-report-scope">{task.scope}</p>
            </header>

            <div className="showcase-kpis">
              {task.kpis.map((kpi, idx) => (
                <div className={`showcase-kpi ${idx === 2 ? 'is-held-kpi' : ''}`} key={kpi.label}>
                  <strong className="showcase-kpi-value">{kpi.value}</strong>
                  <span className="showcase-kpi-label">{kpi.label}</span>
                </div>
              ))}
            </div>

            <div className="showcase-chart">
              <div className="showcase-chart-head">
                <h4>{task.chartTitle}</h4>
                <span>{task.chartUnit}</span>
              </div>
              <ul className="showcase-bar-list">
                {scenario.bars.map(bar => {
                  const barCopy = task.bars[bar.id]
                  const barHatchId = `${hatchId}-${bar.id}`
                  const fillColor = bar.status === 'held'
                    ? `url(#${barHatchId})`
                    : bar.focal
                      ? 'var(--showcase-accent)'
                      : bar.status === 'flagged'
                        ? '#b45309'
                        : bar.status === 'neutral'
                          ? '#94a3b8'
                          : '#64748b'
                  return (
                    <li className={`showcase-bar-item is-${bar.status}`} key={bar.id}>
                      <div className="showcase-bar-meta">
                        <span className="showcase-bar-label">{barCopy.label}</span>
                        <span className="showcase-bar-right">
                          <strong className="showcase-bar-val">{barCopy.value}</strong>
                          <span className={`showcase-badge is-${bar.status}`}>{copy.status[bar.status]}</span>
                        </span>
                      </div>
                      <svg
                        className="showcase-bar-svg"
                        width="100%"
                        height="10"
                        role="img"
                        aria-label={`${barCopy.label}: ${barCopy.value} (${copy.status[bar.status]})`}
                      >
                        {bar.status === 'held' && (
                          <defs>
                            <pattern id={barHatchId} width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                              <rect width="8" height="8" fill="#fef3c7" />
                              <line x1="0" y1="0" x2="0" y2="8" stroke="#b45309" strokeWidth="2.5" />
                            </pattern>
                          </defs>
                        )}
                        <rect x="0" y="1" width="100%" height="8" rx="4" ry="4" fill="#eef2f6" />
                        <rect
                          x="0"
                          y="1"
                          width={`${bar.ratio}%`}
                          height="8"
                          rx="4"
                          ry="4"
                          fill={fillColor}
                          stroke={bar.status === 'held' ? '#b45309' : 'none'}
                          strokeWidth={bar.status === 'held' ? '1.2' : '0'}
                        />
                      </svg>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="showcase-table-section">
              <table className="showcase-table">
                <thead>
                  <tr>
                    {task.columns.map(column => (
                      <th key={column} scope="col">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {scenario.rows.map(row => {
                    const rowCopy = task.rows[row.id]
                    const isHighlighted = highlightedRows.has(row.id)
                    return (
                      <tr
                        key={row.id}
                        className={`showcase-row is-${row.status} ${isHighlighted ? 'is-highlighted' : ''}`}
                      >
                        <td data-label={task.columns[0]} className="showcase-cell-name">{rowCopy.name}</td>
                        <td data-label={task.columns[1]} className="showcase-cell-metric">{rowCopy.metric}</td>
                        <td data-label={task.columns[2]} className="showcase-cell-detail">{rowCopy.detail}</td>
                        <td data-label={task.columns[3]} className="showcase-cell-status">
                          <span className={`showcase-badge is-${row.status}`}>{copy.status[row.status]}</span>
                          <span className="showcase-status-note">{rowCopy.note}</span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="showcase-boundary">
              <p className="showcase-boundary-label">{copy.boundaryHeading}</p>
              <p className="showcase-boundary-text">{task.boundary}</p>
            </div>

            <div className="showcase-action-bar">
              <div className="showcase-action-primary">
                <button
                  type="button"
                  className={`showcase-draft-btn ${activeFollowupCopy ? 'is-open' : ''}`}
                  aria-expanded={Boolean(activeFollowupCopy)}
                  aria-controls={activeFollowupCopy ? `${id}-drawer` : undefined}
                  onClick={handleToggleDrawer}
                >
                  <span>{activeFollowupCopy ? copy.hideDrafts : copy.previewDrafts}</span>
                  <span aria-hidden="true">{activeFollowupCopy ? '▴' : '▾'}</span>
                </button>
                <span className="showcase-action-summary">{task.nextAction}</span>
              </div>
              <div className="showcase-action-meta">
                <span className="showcase-gate-note">{copy.demoGate}</span>
                {!industryKey && (
                  <Link className="showcase-industry-link" to={scenario.route}>
                    {copy.explore} <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </div>
            </div>

            {activeFollowupCopy && (
              <div className="showcase-drawer" id={`${id}-drawer`} ref={drawerRef}>
                <div className="showcase-drawer-head">
                  <h4>{activeFollowupCopy.drawerTitle}</h4>
                  <span className="showcase-drawer-badge">{copy.demoGate}</span>
                </div>
                <div className="showcase-drawer-items">
                  {activeFollowupCopy.items.map(item => (
                    <div className="showcase-drawer-item" key={item.title}>
                      <div className="showcase-drawer-item-top">
                        <strong>{item.title}</strong>
                        <span>{item.meta}</span>
                      </div>
                      <p className={activeFollowupMeta?.id === 'migrationPatch' ? 'is-code-sample' : ''}>
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="showcase-drawer-exclusion">
                  <strong>{copy.excludedLabel}:</strong> {activeFollowupCopy.exclusion}
                </p>
              </div>
            )}
          </article>
        </div>
      </div>

      <p className="capability-connection">{copy.connection}</p>
    </section>
  )
}
