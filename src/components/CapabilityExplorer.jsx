import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { SHOWCASE_INDUSTRIES, SHOWCASE_SCENARIOS } from '../data/showcaseScenarios'

function ReportDocIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  )
}

function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export default function CapabilityExplorer({ industryKey, defaultModalOpen = false }) {
  const { t } = useTranslation()
  const id = useId()
  const drawerRef = useRef(null)
  const modalDrawerRef = useRef(null)
  const modalDialogRef = useRef(null)
  const modalCloseBtnRef = useRef(null)
  const lastTriggerRef = useRef(null)
  const [chosenIndustry, setChosenIndustry] = useState('legal')
  const [activeFollowupId, setActiveFollowupId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(Boolean(defaultModalOpen))
  const [modalFocusDrafts, setModalFocusDrafts] = useState(false)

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

  const openModal = (event, { scrollToDrafts = false } = {}) => {
    lastTriggerRef.current = event?.currentTarget || null
    setModalFocusDrafts(scrollToDrafts)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setModalFocusDrafts(false)
  }

  const scrollToDrawer = () => {
    if (!drawerRef.current) return
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    drawerRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' })
  }

  useEffect(() => {
    if (!isModalOpen || typeof document === 'undefined') return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    modalCloseBtnRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsModalOpen(false)
        setModalFocusDrafts(false)
        return
      }
      if (event.key !== 'Tab' || !modalDialogRef.current) return
      const focusables = modalDialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      const trigger = lastTriggerRef.current
      if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
        trigger.focus()
      }
    }
  }, [isModalOpen])

  useEffect(() => {
    if (!isModalOpen || !modalFocusDrafts || !modalDrawerRef.current) return
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    modalDrawerRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }, [isModalOpen, modalFocusDrafts, activeFollowupId])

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
  const statusAnnouncement = activeFollowupCopy
    ? `${task.label}: ${activeFollowupCopy.drawerTitle}`
    : `${task.label}: ${task.headline}`

  const renderReportBody = ({ isModal }) => {
    const scopePrefix = isModal ? `${id}-modal` : id
    const hatchId = `${scopePrefix}-hatch-${scenario.id}`
    const activeDrawerRef = isModal ? modalDrawerRef : drawerRef

    return (
      <>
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
              aria-controls={activeFollowupCopy ? `${scopePrefix}-drawer` : undefined}
              onClick={handleToggleDrawer}
            >
              <span>{activeFollowupCopy ? copy.hideDrafts : copy.previewDrafts}</span>
              <span aria-hidden="true">{activeFollowupCopy ? '▴' : '▾'}</span>
            </button>
            <span className="showcase-action-summary">{task.nextAction}</span>
          </div>

          {isModal && (
            <div className="showcase-modal-followups">
              {scenario.followups.map(followup => {
                const fuCopy = task.followups[followup.id]
                const isActive = activeFollowupId === followup.id
                return (
                  <button
                    key={followup.id}
                    type="button"
                    className={`showcase-modal-chip ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => toggleFollowup(followup.id)}
                  >
                    <span className="showcase-chip-glyph" aria-hidden="true">{isActive ? '✓' : '+'}</span>
                    <span>{fuCopy.chip}</span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="showcase-action-meta">
            <span className="showcase-gate-note">{copy.demoGate}</span>
            {!industryKey && !isModal && (
              <Link className="showcase-industry-link" to={scenario.route}>
                {copy.explore} <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>

        {activeFollowupCopy && (
          <div className="showcase-drawer" id={`${scopePrefix}-drawer`} ref={activeDrawerRef}>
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
      </>
    )
  }

  const modalNode = isModalOpen ? (
    <div
      className="showcase-modal-backdrop"
      style={{ '--showcase-accent': scenario.accent, '--showcase-accent-soft': scenario.accentSoft }}
      onClick={event => {
        if (event.target === event.currentTarget) closeModal()
      }}
    >
      <div
        className="showcase-modal"
        ref={modalDialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-modal-title`}
        aria-describedby={`${id}-modal-scope`}
      >
        <header className="showcase-modal-header">
          <div className="showcase-modal-heading">
            <div className="showcase-modal-badges">
              <span className="showcase-generated-pill">
                <span className="showcase-generated-dot" aria-hidden="true" />
                <span>{copy.modalGeneratedPill}</span>
              </span>
              {activeFollowupCopy && (
                <span className="showcase-updated-pill">{copy.modalUpdatedPill}</span>
              )}
              <span className="showcase-modal-channel">{task.label} · {task.channel}</span>
            </div>
            <h3 id={`${id}-modal-title`}>{task.attachmentTitle}</h3>
          </div>
          <button
            type="button"
            className="showcase-modal-close"
            ref={modalCloseBtnRef}
            aria-label={copy.closeModal}
            onClick={closeModal}
          >
            <CloseIcon />
            <span>{copy.closeModal}</span>
          </button>
        </header>

        <div className="showcase-modal-body">
          <div className="showcase-modal-lead">
            <h4 className="showcase-modal-headline">{task.headline}</h4>
            <p id={`${id}-modal-scope`} className="showcase-report-scope">{task.scope}</p>
            <p className="showcase-modal-effort">{task.effort}</p>
          </div>
          {renderReportBody({ isModal: true })}
        </div>
      </div>
    </div>
  ) : null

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

                <div className="showcase-attachment-card">
                  <div className="showcase-attachment-top">
                    <span className="showcase-attachment-icon">
                      <ReportDocIcon />
                    </span>
                    <div className="showcase-attachment-info">
                      <span className="showcase-attachment-badge">{copy.attachmentBadge}</span>
                      <strong className="showcase-attachment-title">{task.attachmentTitle}</strong>
                      <span className="showcase-attachment-meta">{copy.attachmentMeta}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="showcase-attachment-btn"
                    onClick={event => openModal(event, { scrollToDrafts: false })}
                  >
                    <span className="showcase-pulse-dot" aria-hidden="true" />
                    <span className="showcase-attachment-btn-label">{copy.openAttachmentBtn}</span>
                    <ExpandIcon />
                  </button>
                </div>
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

                    <div className="showcase-attachment-card is-updated">
                      <div className="showcase-attachment-top">
                        <span className="showcase-attachment-icon">
                          <ReportDocIcon />
                        </span>
                        <div className="showcase-attachment-info">
                          <span className="showcase-attachment-badge">{copy.updatedAttachmentBadge}</span>
                          <strong className="showcase-attachment-title">{activeFollowupCopy.drawerTitle}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="showcase-attachment-btn is-updated"
                        onClick={event => openModal(event, { scrollToDrafts: true })}
                      >
                        <span className="showcase-pulse-dot" aria-hidden="true" />
                        <span className="showcase-attachment-btn-label">{copy.openUpdatedAttachmentBtn}</span>
                        <ExpandIcon />
                      </button>
                    </div>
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
              <div className="showcase-report-top">
                <span className="showcase-generated-pill">
                  <span className="showcase-generated-dot" aria-hidden="true" />
                  <span>{copy.modalGeneratedPill}</span>
                </span>
                <button
                  type="button"
                  className="showcase-expand-btn"
                  onClick={event => openModal(event, { scrollToDrafts: false })}
                >
                  <ExpandIcon />
                  <span>{copy.expandReportBtn}</span>
                </button>
              </div>
              <h3>{task.headline}</h3>
              <p className="showcase-report-scope">{task.scope}</p>
            </header>

            {renderReportBody({ isModal: false })}
          </article>
        </div>
      </div>

      <p className="capability-connection">{copy.connection}</p>

      {modalNode && (typeof document !== 'undefined' && document.body ? createPortal(modalNode, document.body) : modalNode)}
    </section>
  )
}
