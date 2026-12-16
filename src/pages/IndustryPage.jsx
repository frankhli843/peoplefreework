import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { RealEstateIcon } from '../components/RealEstateIcons'
import CapabilityExplorer from '../components/CapabilityExplorer'

const industryColors = {
  legal: { accent: '#4f46e5', gradient: 'linear-gradient(135deg, #4f46e5, #6d28d9)' },
  manufacturing: { accent: '#92400e', gradient: 'linear-gradient(135deg, #92400e, #b91c1c)' },
  realEstate: { accent: '#047857', gradient: 'linear-gradient(135deg, #047857, #0e7490)' },
  content: { accent: '#be185d', gradient: 'linear-gradient(135deg, #be185d, #9d174d)' },
  software: { accent: '#0369a1', gradient: 'linear-gradient(135deg, #0369a1, #4338ca)' },
  accounting: { accent: '#92400e', gradient: 'linear-gradient(135deg, #92400e, #047857)' },
}

export default function IndustryPage({ industryKey }) {
  const { t } = useTranslation()
  const colors = industryColors[industryKey] || industryColors.legal
  const isRealEstate = industryKey === 'realEstate'
  const workflow = t('industries.common.workflow', { returnObjects: true })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [industryKey])

  const icon = t(`industries.${industryKey}.icon`)
  const heroTitle = t(`industries.${industryKey}.heroTitle`)
  const heroSub = t(`industries.${industryKey}.heroSub`)
  const overview = t(`industries.${industryKey}.overview`, { returnObjects: true, defaultValue: null })

  const problemsTitle = t(`industries.${industryKey}.problems.title`)
  const problemItems = t(`industries.${industryKey}.problems.items`, { returnObjects: true })

  const solutionsTitle = t(`industries.${industryKey}.solutions.title`)
  const solutionItems = t(`industries.${industryKey}.solutions.items`, { returnObjects: true })

  const examplesTitle = t(`industries.${industryKey}.examples.title`)
  const exampleItems = t(`industries.${industryKey}.examples.items`, { returnObjects: true })

  const reportGallery = t(`industries.${industryKey}.reportGallery`, { returnObjects: true, defaultValue: null })
  const operatingSystem = t(`industries.${industryKey}.operatingSystem`, { returnObjects: true, defaultValue: null })
  const deliverables = t(`industries.${industryKey}.deliverables`, { returnObjects: true, defaultValue: null })
  const directAccess = t(`industries.${industryKey}.directAccess`, { returnObjects: true, defaultValue: null })
  const controls = t(`industries.${industryKey}.controls`, { returnObjects: true, defaultValue: null })
  const pilot = t(`industries.${industryKey}.pilot`, { returnObjects: true, defaultValue: null })
  const howTitle = t(`industries.${industryKey}.howItWorks.title`)
  const howSteps = t(`industries.${industryKey}.howItWorks.steps`, { returnObjects: true })

  const ctaTitle = t(`industries.${industryKey}.cta.title`)
  const ctaSub = t(`industries.${industryKey}.cta.sub`)
  const ctaButton = t(`industries.${industryKey}.cta.button`)

  const baseUrl = import.meta.env.BASE_URL || '/'

  return (
    <div
      className={`industry-page ${isRealEstate ? 're-industry-page' : ''}`}
      style={{ '--industry-accent': colors.accent, '--industry-gradient': colors.gradient }}
    >
      <section className="industry-hero">
        <div className="industry-hero-inner">
          <div className="industry-hero-icon" aria-hidden="true">{icon}</div>
          <h1 className="industry-hero-title">{heroTitle}</h1>
          <p className="industry-hero-sub">{heroSub}</p>
          <div className="hero-actions">
            <a href="#capabilities" className="btn btn-primary industry-btn" onClick={event => { event.preventDefault(); document.getElementById('capabilities')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }}>{t('industries.common.seeSolutions')}</a>
            <a href="mailto:hello@peoplefree.work" className="btn btn-secondary">{t('hero.getInTouch')}</a>
          </div>
          {isRealEstate && <img className="capability-editorial" src={`${baseUrl}images/real-estate/hero-editorial.webp`} alt="" width="1344" height="756" />}
        </div>
      </section>
      <CapabilityExplorer key={industryKey} industryKey={industryKey} />

      {overview && Array.isArray(overview.items) && (
        <section className={`section industry-overview-section ${isRealEstate ? 're-overview-section' : ''}`}>
          <div className="industry-overview-copy">
            <p className="industry-kicker">{overview.kicker}</p>
            <h2 className="section-title">{overview.title}</h2>
            <p className="section-sub">{overview.body}</p>
          </div>
          <div className="industry-overview-grid">
            {overview.items.map((item, i) => (
              <div className="industry-overview-card" key={i}>
                {isRealEstate ? (
                  <span className="re-icon-pill">
                    <RealEstateIcon name={item.iconKey || ['smsGroup', 'alertBell', 'context', 'digest'][i] || 'smsGroup'} size={20} />
                  </span>
                ) : (
                  <span>{item.icon}</span>
                )}
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* The Problem */}
      {(industryKey === 'manufacturing' || industryKey === 'realEstate') && <section className="section section-gray" id="problems">
        <div className="section-header">
          <h2 className="section-title">{problemsTitle}</h2>
        </div>
        <div className={`industry-problems ${isRealEstate ? 're-problems-grid' : ''}`}>
          {Array.isArray(problemItems) && problemItems.map((item, i) => (
            <div className="problem-card" key={i}>
              <div className="problem-number">{String(i + 1).padStart(2, '0')}</div>
              <p className="problem-text">{item}</p>
            </div>
          ))}
        </div>
      </section>}

      {/* The Solution */}
      <section className="section" id="solutions">
        <div className="section-header">
          <h2 className="section-title">{solutionsTitle}</h2>
        </div>
        <div className={`industry-solutions ${isRealEstate ? 're-solutions-grid' : ''}`}>
          {Array.isArray(solutionItems) && solutionItems.map((item, i) => (
            <div className={`solution-card ${isRealEstate ? 're-solution-card' : ''}`} key={i}>
              {isRealEstate ? (
                <div className="re-solution-icon-wrap">
                  <RealEstateIcon name={item.iconKey || ['smsGroup', 'inbox', 'calendar', 'closing'][i] || 'smsGroup'} size={24} />
                </div>
              ) : (
                <div className="solution-icon">{item.icon}</div>
              )}
              <h3 className="solution-title">{item.title}</h3>
              <p className="solution-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {operatingSystem && Array.isArray(operatingSystem.items) && (
        <section className="section section-gray industry-os-section">
          <div className="section-header">
            <h2 className="section-title">{operatingSystem.title}</h2>
            <p className="section-sub">{operatingSystem.sub}</p>
          </div>
          <div className="industry-os-grid">
            {operatingSystem.items.map((item, i) => (
              <div className="industry-os-card" key={i}>
                <div className="industry-os-label">{item.label}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Specific workflows, with outcomes presented only where evidence exists */}
      {Array.isArray(exampleItems) && exampleItems.length > 0 && <section className="section examples-section" id="examples">
        <div className="section-header">
          <h2 className="section-title">{examplesTitle}</h2>
        </div>
        <div className="industry-examples">
          {exampleItems.map((item, i) => (
            <div className="industry-example-card" key={i}>
              <h3 className="industry-example-title">{item.title}</h3>
              <p className="industry-example-desc">{item.desc}</p>
              <p className="industry-example-real">{item.real}</p>
            </div>
          ))}
        </div>
      </section>}

      <section className="section section-gray industry-workflow-section">
        <div className="section-header">
          <p className="industry-kicker">{workflow.kicker}</p>
          <h2 className="section-title">{workflow.title}</h2>
          <p className="section-sub">{workflow.sub}</p>
        </div>
        <div className="industry-workflow-grid">
          {workflow.items.map((item, i) => (
            <div className="industry-workflow-card" key={item.title}>
              <span className="industry-workflow-number">0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {reportGallery && Array.isArray(reportGallery.items) && (
        <section className="section industry-report-section">
          <div className="section-header">
            <h2 className="section-title">{reportGallery.title}</h2>
            <p className="section-sub">{reportGallery.sub}</p>
          </div>
          <div className="industry-report-grid">
            {reportGallery.items.map((report, i) => (
              <div className="industry-report-card" key={i}>
                <div className="industry-report-browser">
                  <div className="industry-report-bar">
                    <span></span>
                    <span></span>
                    <span></span>
                    <strong>{report.badge}</strong>
                  </div>
                  <div className="industry-report-body">
                    <h3>{report.title}</h3>
                    <p>{report.desc}</p>
                    <div className="industry-report-metrics">
                      {report.metrics.map((metric, metricIndex) => (
                        <div key={metricIndex}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="industry-report-rows">
                      {report.rows.map((row, rowIndex) => (
                        <div className="industry-report-row" key={rowIndex}>
                          <span>{row.label}</span>
                          <div>
                            <i style={{ width: row.width }}></i>
                          </div>
                          <strong>{row.value}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="industry-report-note">{reportGallery.note}</p>
        </section>
      )}

      {deliverables && Array.isArray(deliverables.items) && (
        <section className="section industry-deliverables-section">
          <div className="section-header">
            <h2 className="section-title">{deliverables.title}</h2>
            <p className="section-sub">{deliverables.sub}</p>
          </div>
          <div className="industry-deliverables-grid">
            {deliverables.items.map((item, i) => (
              <div className="industry-deliverable-card" key={i}>
                <div className="industry-deliverable-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {directAccess && Array.isArray(directAccess.channels) && Array.isArray(directAccess.messages) && (
        <section className="section section-gray industry-chat-section">
          <div className="industry-chat-copy">
            <p className="industry-kicker">{directAccess.kicker}</p>
            <h2 className="section-title">{directAccess.title}</h2>
            <p className="section-sub">{directAccess.sub}</p>
            <div className="industry-channel-grid">
              {directAccess.channels.map((channel, i) => (
                <div className="industry-channel-pill" key={i}>
                  <span>{channel.initial}</span>
                  <strong>{channel.name}</strong>
                </div>
              ))}
            </div>
            <p className="industry-chat-note">{directAccess.note}</p>
          </div>
          <div className="industry-chat-window" aria-label={directAccess.windowLabel}>
            <div className="industry-chat-topbar">
              <div>
                <strong>{directAccess.agentName}</strong>
                <span>{directAccess.status}</span>
              </div>
              <span className="industry-chat-live">{directAccess.liveLabel}</span>
            </div>
            <div className="industry-chat-thread">
              {directAccess.messages.map((message, i) => (
                <div className={`industry-chat-message ${message.from === 'agent' ? 'is-agent' : 'is-user'}`} key={i}>
                  <span>{message.sender}</span>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!isRealEstate && controls && Array.isArray(controls.items) && (
        <section className="section section-gray industry-controls-section">
          <div className="industry-controls-copy">
            <p className="industry-kicker">{controls.kicker}</p>
            <h2 className="section-title">{controls.title}</h2>
            <p className="section-sub">{controls.sub}</p>
          </div>
          <div className="industry-controls-list">
            {controls.items.map((item, i) => (
              <div className="industry-control-item" key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="section section-gray">
        <div className="section-header">
          <h2 className="section-title">{howTitle}</h2>
        </div>
        <div className="steps">
          {Array.isArray(howSteps) && howSteps.map((step, i) => (
            <div className="step" key={i}>
              <div className="step-num" style={{ background: colors.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {!isRealEstate && pilot && Array.isArray(pilot.items) && (
        <section className="section industry-pilot-section">
          <div className="section-header">
            <h2 className="section-title">{pilot.title}</h2>
            <p className="section-sub">{pilot.sub}</p>
          </div>
          <div className="industry-pilot-grid">
            {pilot.items.map((item, i) => (
              <div className="industry-pilot-card" key={i}>
                <strong>{item.metric}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section" style={{ background: `linear-gradient(135deg, #111 0%, ${colors.accent}33 50%, #111 100%)` }}>
        <h2>{ctaTitle}</h2>
        <p>{ctaSub}</p>
        <a href="mailto:hello@peoplefree.work" className="btn btn-white">{ctaButton}</a>
      </section>
    </div>
  )
}
