import { useState } from 'react'
import { RealEstateIcon } from './RealEstateIcons'

const ALERT_RULES = [
  { id: 'lockbox', label: 'Lockbox & access issues' },
  { id: 'closing', label: 'Closing & contingency deadlines' },
  { id: 'vip', label: 'VIP client escalations' },
  { id: 'quiet', label: 'After-hours quiet filter (9 PM to 7 AM)' },
]

const SCENARIOS = [
  {
    id: 'lockbox',
    tabLabel: 'Listing & Lockbox Group',
    participants: 18,
    totalDailyMessages: 47,
    threadName: '418 Oakridge Listing Team',
    threadMeta: '18 participants · Stager, Photo, Co-List, Admin, Agents',
    propertyLabel: '418 Oakridge Terrace',
    contextSummary: 'Buyer showing scheduled at 2:30 PM with Sarah Lin (Compass). Verified backup lockbox code on listing sheet.',
    messages: [
      {
        id: 'l1',
        sender: 'Maya (Staging)',
        time: '1:42 PM',
        text: 'Living room pillows swapped and dining table is set. Leaving keys on the kitchen island.',
        category: 'noise',
      },
      {
        id: 'l2',
        sender: 'Devon (Photo)',
        time: '1:49 PM',
        text: 'Uploaded 42 twilight edits to Drive. Let me know if you want the front-porch crop tighter.',
        category: 'noise',
      },
      {
        id: 'l3',
        sender: 'Chris (Co-List)',
        time: '1:54 PM',
        text: 'Looks awesome Devon, thank you!! 🙌',
        category: 'noise',
      },
      {
        id: 'l4',
        sender: 'Sarah Lin (Buyer Agent)',
        time: '2:09 PM',
        text: 'Standing at 418 Oakridge with my clients for the 2:30 showing. The Supra box is flashing red and the CBS code 4821 is rejected. Can someone help ASAP?',
        category: 'lockbox',
        urgentTitle: 'Lockbox access failure 21 min before showing',
        urgentReason: 'Matched rule: Lockbox & access issues · Active 2:30 PM showing on calendar',
        draftRecipient: 'Direct SMS to Sarah Lin (Buyer Agent)',
        draftReply: 'Hi Sarah, sorry for the hiccup at 418 Oakridge. The backup keypad code on the side gate is 7390# and the spare key is inside the secondary box (code 6148). Let me know once you are in.',
      },
      {
        id: 'l5',
        sender: 'Jules (Admin)',
        time: '2:11 PM',
        text: 'Also reminder to drop open house directional signs back at the office bin Monday.',
        category: 'noise',
      },
      {
        id: 'l6',
        sender: 'Carlos (Landscaping)',
        time: '10:48 PM',
        text: 'Hey team, trimmed the front hedges and moved the trash bins behind the fence. All set for tomorrow!',
        category: 'afterHoursNoise',
        urgentTitle: 'Late-night vendor update (10:48 PM)',
        urgentReason: 'After-hours quiet filter is OFF: late-night non-urgent text surfaced',
        draftRecipient: 'Optional acknowledgment tomorrow morning',
        draftReply: 'Thanks Carlos, appreciate you getting the front yard ready ahead of tomorrow’s showings.',
      },
    ],
    digestItems: [
      { label: 'Staging complete', detail: 'Maya confirmed living room pillows & dining setup; keys left on kitchen island (1:42 PM).' },
      { label: 'Photography delivered', detail: '42 twilight edits uploaded to shared Drive folder by Devon (1:49 PM).' },
      { label: 'Office reminder', detail: 'Return open-house directional signs to office bin by Monday (2:11 PM).' },
      { label: 'Curb appeal ready', detail: 'Carlos trimmed front hedges and stowed bins at 10:48 PM (held overnight by quiet filter).' },
    ],
  },
  {
    id: 'closing',
    tabLabel: 'Closing & Inspection Thread',
    participants: 14,
    totalDailyMessages: 39,
    threadName: '902 Harbor View Closing',
    threadMeta: '14 participants · Lender, Title, Inspector, TC, Contractors',
    propertyLabel: '902 Harbor View Rd',
    contextSummary: 'Under contract ($1.18M). Appraisal contingency originally tracked for Friday 5:00 PM in transaction folder.',
    messages: [
      {
        id: 'c1',
        sender: 'Mike (Plumber)',
        time: '10:12 AM',
        text: 'Shutoff valve under guest bath is replaced. Invoice emailed to the TC.',
        category: 'noise',
      },
      {
        id: 'c2',
        sender: 'Elena (Title)',
        time: '10:34 AM',
        text: 'Received the HOA resale certificate, adding it to the closing portal now.',
        category: 'noise',
      },
      {
        id: 'c3',
        sender: 'Greg (Lender)',
        time: '11:08 AM',
        text: 'Heads up: underwriting needs the signed appraisal addendum and condo questionnaire by tomorrow 3:00 PM instead of Friday or we lose the rate-lock extension.',
        category: 'closing',
        urgentTitle: 'Appraisal deadline moved up 24 hours',
        urgentReason: 'Matched rule: Closing & contingency deadlines · Rate-lock extension at risk',
        draftRecipient: 'Email + SMS to Transaction Coordinator & Buyer',
        draftReply: 'Hi Greg, flagged the moved-up 3:00 PM deadline tomorrow. I am looping in our TC now to get the signed appraisal addendum and HOA questionnaire over to underwriting by noon.',
      },
      {
        id: 'c4',
        sender: 'Tanya (Staging)',
        time: '11:15 AM',
        text: 'Do you want the patio furniture picked up Tuesday or Wednesday morning?',
        category: 'noise',
      },
      {
        id: 'c5',
        sender: 'Rob (Handyman)',
        time: '9:52 PM',
        text: 'Picked up the matching paint sample from Sherwin-Williams, will touch up the hallway Thursday.',
        category: 'afterHoursNoise',
        urgentTitle: 'Late-night contractor update (9:52 PM)',
        urgentReason: 'After-hours quiet filter is OFF: late-night non-urgent text surfaced',
        draftRecipient: 'Optional acknowledgment tomorrow morning',
        draftReply: 'Thanks Rob, Thursday works well for the hallway touch-up.',
      },
    ],
    digestItems: [
      { label: 'Plumbing repair complete', detail: 'Guest bath shutoff valve replaced; invoice sent to TC by Mike (10:12 AM).' },
      { label: 'HOA packet logged', detail: 'Elena uploaded HOA resale certificate to closing portal (10:34 AM).' },
      { label: 'De-staging pickup', detail: 'Tanya asked whether Tuesday or Wednesday morning works for patio furniture pickup (11:15 AM).' },
      { label: 'Paint touch-up scheduled', detail: 'Rob grabbed matching paint sample for Thursday hallway touch-up (9:52 PM, held overnight).' },
    ],
  },
  {
    id: 'vip',
    tabLabel: 'Showing Feedback & Team Chat',
    participants: 24,
    totalDailyMessages: 62,
    threadName: 'Westside Brokerage & VIP Team',
    threadMeta: '24 participants · Listing Team, Buyer Agents, VIP Sellers, Admin',
    propertyLabel: '1420 Maple Crest Ct',
    contextSummary: 'VIP Seller (Dr. Patel) had 3 private showings yesterday. Two buyer-agent feedback notes arrived in email, not yet sent to seller.',
    messages: [
      {
        id: 'v1',
        sender: 'Nina (Buyer Agent)',
        time: '3:05 PM',
        text: 'Confirmed for the 4:00 PM preview on Elmwood, thanks!',
        category: 'noise',
      },
      {
        id: 'v2',
        sender: 'Office Admin',
        time: '3:18 PM',
        text: 'Brochure boxes restocked in the supply closet if anyone needs extras for Sunday.',
        category: 'noise',
      },
      {
        id: 'v3',
        sender: 'Dr. Patel (VIP Seller)',
        time: '3:27 PM',
        text: 'We still have not heard any feedback from yesterday’s three showings at Maple Crest. Unless someone updates us today, please pause all weekend showings.',
        category: 'vip',
        urgentTitle: 'VIP seller threatening to pause weekend showings',
        urgentReason: 'Matched rule: VIP client escalations · 2 email feedback notes already matched',
        draftRecipient: 'Direct SMS to Dr. Patel (VIP Seller)',
        draftReply: 'Hi Dr. Patel, apologies for the delay. We received feedback from two of yesterday’s buyer agents (both loved the kitchen renovation and yard, and one asked about roof age) and are chasing the third now. Calling you at 4:15 PM with the full summary before confirming this weekend’s slots.',
      },
      {
        id: 'v4',
        sender: 'Liam (Agent)',
        time: '3:29 PM',
        text: 'Anyone have a spare feather flag I can borrow for Saturday 1 to 4?',
        category: 'noise',
      },
      {
        id: 'v5',
        sender: 'Priya (Marketing)',
        time: '11:14 PM',
        text: 'Just scheduled the Instagram carousel for tomorrow at 9 AM. Goodnight everyone!',
        category: 'afterHoursNoise',
        urgentTitle: 'Late-night marketing check-in (11:14 PM)',
        urgentReason: 'After-hours quiet filter is OFF: late-night non-urgent text surfaced',
        draftRecipient: 'No reply needed',
        draftReply: 'Looks great Priya, thanks for getting the carousel queued.',
      },
    ],
    digestItems: [
      { label: 'Preview confirmed', detail: 'Nina confirmed 4:00 PM Elmwood preview (3:05 PM).' },
      { label: 'Supply restock', detail: 'Brochure boxes restocked in office supply closet for Sunday open houses (3:18 PM).' },
      { label: 'Team gear request', detail: 'Liam looking for a spare open-house feather flag for Saturday 1 to 4 PM (3:29 PM).' },
      { label: 'Social post queued', detail: 'Priya scheduled 9 AM Instagram carousel at 11:14 PM (held overnight by quiet filter).' },
    ],
  },
]

export default function RealEstateSmsAlertDemo() {
  const [scenarioId, setScenarioId] = useState('lockbox')
  const [activeRules, setActiveRules] = useState({
    lockbox: true,
    closing: true,
    vip: true,
    quiet: true,
  })
  const [rightTab, setRightTab] = useState('alert')
  const [showDraft, setShowDraft] = useState(true)
  const [copiedId, setCopiedId] = useState(null)

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0]

  const toggleRule = (ruleId) => {
    setActiveRules((prev) => ({ ...prev, [ruleId]: !prev[ruleId] }))
  }

  const isMessageEscalated = (msg) => {
    if (msg.category === 'lockbox') return activeRules.lockbox
    if (msg.category === 'closing') return activeRules.closing
    if (msg.category === 'vip') return activeRules.vip
    if (msg.category === 'afterHoursNoise') return !activeRules.quiet
    return false
  }

  const escalatedMessages = scenario.messages.filter(isMessageEscalated)
  const alertCount = escalatedMessages.length
  const mutedCount = Math.max(0, scenario.totalDailyMessages - alertCount)
  const noiseFilteredPct = Math.round((mutedCount / scenario.totalDailyMessages) * 100)

  const handleCopyDraft = (msg) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(msg.draftReply).catch(() => {})
    }
    setCopiedId(msg.id)
    setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 2000)
  }

  return (
    <section className="section re-sim-section" id="sms-group-simulator" aria-label="Interactive giant SMS group chat AI alerting simulator">
      <div className="re-sim-header">
        <p className="industry-kicker">Interactive Flagship Workflow</p>
        <h2 className="section-title">Mute the 25-person group text. Never miss the one message that saves the deal.</h2>
        <p className="section-sub">
          Add your AI assistant’s dedicated line as a silent listener, mute the noisy thread on your phone, and receive a private priority alert only when your rules trigger.
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="re-sim-scenarios" role="tablist" aria-label="Choose a real estate group chat scenario">
        {SCENARIOS.map((item) => {
          const selected = item.id === scenario.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`re-sim-scenario-btn ${selected ? 'is-active' : ''}`}
              onClick={() => {
                setScenarioId(item.id)
                setRightTab('alert')
                setShowDraft(true)
              }}
            >
              <span className="re-sim-scenario-title">{item.tabLabel}</span>
              <span className="re-sim-scenario-meta">{item.participants} participants · {item.totalDailyMessages} msgs/day</span>
            </button>
          )
        })}
      </div>

      {/* Live Alert Rules + Signal Meter */}
      <div className="re-sim-controls-bar">
        <div className="re-sim-rules-wrap">
          <span className="re-sim-rules-label">Active Alert Rules (click to test):</span>
          <div className="re-sim-chips">
            {ALERT_RULES.map((rule) => {
              const on = activeRules[rule.id]
              return (
                <button
                  key={rule.id}
                  type="button"
                  aria-pressed={on}
                  className={`re-sim-chip ${on ? 'is-on' : 'is-off'}`}
                  onClick={() => toggleRule(rule.id)}
                >
                  <span className="re-sim-chip-dot" aria-hidden="true" />
                  {rule.label}
                </button>
              )
            })}
          </div>
        </div>
        <div className="re-sim-signal-pill" aria-live="polite">
          <RealEstateIcon name="spark" size={16} />
          <span>
            <strong>{scenario.totalDailyMessages} messages → {alertCount} {alertCount === 1 ? 'priority alert' : 'priority alerts'}</strong>
            {' · '}
            {noiseFilteredPct}% noise muted <em>(illustrative)</em>
          </span>
        </div>
      </div>

      {/* Live Split View */}
      <div className="re-sim-grid">
        {/* LEFT: Muted Giant SMS Group Chat */}
        <div className="re-sim-panel re-sim-panel-left">
          <div className="re-sim-panel-top">
            <div>
              <div className="re-sim-thread-title">
                <RealEstateIcon name="smsGroup" size={18} />
                <strong>{scenario.threadName}</strong>
              </div>
              <span className="re-sim-thread-meta">{scenario.threadMeta}</span>
            </div>
            <div className="re-sim-badges">
              <span className="re-badge-muted">
                <RealEstateIcon name="mute" size={13} />
                Muted on phone
              </span>
              <span className="re-badge-silent">Silent read-only AI</span>
            </div>
          </div>

          <div className="re-sim-messages">
            {scenario.messages.map((msg) => {
              const escalated = isMessageEscalated(msg)
              const isAfterHours = msg.category === 'afterHoursNoise'
              return (
                <div
                  key={msg.id}
                  className={`re-msg-row ${escalated ? (isAfterHours ? 'is-escalated-amber' : 'is-escalated') : 'is-muted'}`}
                >
                  <div className="re-msg-meta">
                    <span className="re-msg-sender">{msg.sender}</span>
                    <span className="re-msg-time">{msg.time}</span>
                    <span className={`re-msg-tag ${escalated ? 'tag-alert' : 'tag-muted'}`}>
                      {escalated ? 'Escalated to alert' : (isAfterHours ? 'Held · Quiet hours' : 'Muted noise')}
                    </span>
                  </div>
                  <p className="re-msg-text">{msg.text}</p>
                </div>
              )
            })}
          </div>

          <div className="re-sim-panel-foot">
            <span>Showing key excerpts from {scenario.totalDailyMessages} daily group messages (illustrative)</span>
            <span className="re-foot-guard">AI never replies inside this group</span>
          </div>
        </div>

        {/* RIGHT: Separate Priority Alert Channel + Daily Digest */}
        <div className="re-sim-panel re-sim-panel-right">
          <div className="re-sim-right-top">
            <div className="re-sim-right-heading">
              <span className="re-sim-right-icon">
                <RealEstateIcon name={rightTab === 'alert' ? 'alertBell' : 'digest'} size={18} />
              </span>
              <div>
                <strong>Your Private Channel</strong>
                <span>Separate SMS, WhatsApp, or Email · Zero group leakage</span>
              </div>
            </div>

            <div className="re-sim-right-tabs" role="tablist" aria-label="Alert or daily digest view">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'alert'}
                className={`re-subtab ${rightTab === 'alert' ? 'is-active' : ''}`}
                onClick={() => setRightTab('alert')}
              >
                Priority Alerts ({alertCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'digest'}
                className={`re-subtab ${rightTab === 'digest' ? 'is-active' : ''}`}
                onClick={() => setRightTab('digest')}
              >
                Daily Digest ({scenario.digestItems.length})
              </button>
            </div>
          </div>

          {rightTab === 'alert' ? (
            <div className="re-sim-alert-body">
              {escalatedMessages.length === 0 ? (
                <div className="re-empty-alert">
                  <RealEstateIcon name="check" size={24} />
                  <h4>All quiet: no active alert rules triggered</h4>
                  <p>
                    Every message in <strong>{scenario.threadName}</strong> was safely captured and queued for your Daily Digest. Toggle a rule chip above to see an immediate priority breakout.
                  </p>
                </div>
              ) : (
                escalatedMessages.map((msg) => (
                  <div className="re-alert-card" key={msg.id}>
                    <div className="re-alert-card-head">
                      <span className={`re-priority-pill ${msg.category === 'afterHoursNoise' ? 'is-amber' : ''}`}>
                        {msg.category === 'afterHoursNoise' ? 'After-hours alert' : 'High-priority alert'}
                      </span>
                      <span className="re-alert-time">{msg.time}</span>
                    </div>
                    <h4>{msg.urgentTitle}</h4>
                    <p className="re-alert-reason">{msg.urgentReason}</p>

                    <div className="re-alert-context">
                      <span className="re-context-label">Matched Listing & Client Context · {scenario.propertyLabel}</span>
                      <p>{scenario.contextSummary}</p>
                    </div>

                    <div className="re-draft-box">
                      <div className="re-draft-head">
                        <span className="re-draft-title">
                          <RealEstateIcon name="draft" size={15} />
                          Ready-to-review draft reply ({msg.draftRecipient})
                        </span>
                        <button
                          type="button"
                          className="re-draft-toggle"
                          onClick={() => setShowDraft((v) => !v)}
                        >
                          {showDraft ? 'Hide draft' : 'Preview draft'}
                        </button>
                      </div>
                      {showDraft && (
                        <>
                          <p className="re-draft-text">“{msg.draftReply}”</p>
                          <div className="re-draft-actions">
                            <button
                              type="button"
                              className="re-copy-btn"
                              onClick={() => handleCopyDraft(msg)}
                            >
                              {copiedId === msg.id ? 'Draft copied' : 'Copy draft to review'}
                            </button>
                            <span className="re-human-pill">Human sends · Never auto-posted to group</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="re-sim-digest-body">
              <div className="re-digest-banner">
                <strong>7:30 AM Brokerage Digest · {scenario.propertyLabel}</strong>
                <span>{mutedCount} non-urgent messages summarized in 4 bullets so nothing slips through.</span>
              </div>
              <div className="re-digest-list">
                {scenario.digestItems.map((item, idx) => (
                  <div className="re-digest-item" key={idx}>
                    <span className="re-digest-bullet" />
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="re-sim-disclosure">
        Illustrative simulation. Dedicated US phone number, approved carrier setup, and SMS/MMS/RCS group-chat listening are configured and verified during your brokerage pilot.
      </p>
    </section>
  )
}
