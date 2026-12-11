import { useState } from 'react'
import { RealEstateIcon } from './RealEstateIcons'

const PRESETS = [
  { id: 'solo', label: 'Solo Top Producer', chats: 6, dailyMsgs: 85 },
  { id: 'team', label: '5-Agent Team', chats: 14, dailyMsgs: 190 },
  { id: 'brokerage', label: '25-Agent Brokerage', chats: 26, dailyMsgs: 360 },
]

export default function RealEstateImpactExplorer() {
  const [presetId, setPresetId] = useState('team')
  const [groupChats, setGroupChats] = useState(14)
  const [dailyMessages, setDailyMessages] = useState(190)

  const applyPreset = (preset) => {
    setPresetId(preset.id)
    setGroupChats(preset.chats)
    setDailyMessages(preset.dailyMsgs)
  }

  // Conservative, transparent illustrative model
  const groupShare = Math.min(0.75, 0.35 + groupChats * 0.015)
  const estimatedGroupMsgs = Math.round(dailyMessages * groupShare)
  const priorityAlerts = Math.max(1, Math.round(dailyMessages * 0.045 + groupChats * 0.12))
  const digestBatched = Math.max(0, dailyMessages - priorityAlerts)
  const noiseFilteredPct = Math.min(98, Math.max(85, Math.round((digestBatched / dailyMessages) * 100)))

  // ~0.45 min saved per triaged/batched distraction across a 6-day brokerage week
  const weeklyHoursReclaimed = Math.max(1.5, Math.round(((digestBatched * 0.42 * 6) / 60) * 10) / 10)

  // SVG bar widths (normalized to max 400 daily messages)
  const maxBar = 320
  const rawW = Math.max(48, Math.round((dailyMessages / 400) * maxBar))
  const groupW = Math.max(36, Math.round((estimatedGroupMsgs / 400) * maxBar))
  const digestW = Math.max(40, Math.round((digestBatched / 400) * maxBar))
  const alertW = Math.max(18, Math.round((priorityAlerts / 400) * maxBar))

  return (
    <section className="section section-gray re-impact-section" id="brokerage-impact">
      <div className="re-impact-inner">
        <div className="section-header re-impact-header">
          <p className="industry-kicker">Brokerage Signal Explorer</p>
          <h2 className="section-title">See how much daily chat noise your team can silence</h2>
          <p className="section-sub">
            Adjust active group chats and daily message volume to model how priority alerting and daily digests reduce interruptions.
          </p>
        </div>

        <div className="re-impact-card">
          <div className="re-impact-controls">
            <div className="re-preset-row" role="group" aria-label="Brokerage size presets">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`re-preset-btn ${presetId === preset.id ? 'is-active' : ''}`}
                  onClick={() => applyPreset(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="re-slider-group">
              <div className="re-slider-label">
                <label htmlFor="re-chats-slider">Active group chats monitored</label>
                <strong>{groupChats} threads</strong>
              </div>
              <input
                id="re-chats-slider"
                type="range"
                min="2"
                max="30"
                step="1"
                value={groupChats}
                onChange={(e) => {
                  setPresetId('custom')
                  setGroupChats(Number(e.target.value))
                }}
              />
              <div className="re-slider-bounds">
                <span>2 chats</span>
                <span>30 chats</span>
              </div>
            </div>

            <div className="re-slider-group">
              <div className="re-slider-label">
                <label htmlFor="re-msgs-slider">Daily texts &amp; emails across team</label>
                <strong>{dailyMessages} / day</strong>
              </div>
              <input
                id="re-msgs-slider"
                type="range"
                min="30"
                max="400"
                step="5"
                value={dailyMessages}
                onChange={(e) => {
                  setPresetId('custom')
                  setDailyMessages(Number(e.target.value))
                }}
              />
              <div className="re-slider-bounds">
                <span>30 / day</span>
                <span>400 / day</span>
              </div>
            </div>

            <div className="re-impact-kpis">
              <div className="re-kpi-box">
                <span className="re-kpi-icon"><RealEstateIcon name="mute" size={18} /></span>
                <strong>{noiseFilteredPct}%</strong>
                <span>Non-urgent pings silenced</span>
              </div>
              <div className="re-kpi-box">
                <span className="re-kpi-icon"><RealEstateIcon name="alertBell" size={18} /></span>
                <strong>{priorityAlerts} / day</strong>
                <span>Priority alerts surfaced</span>
              </div>
              <div className="re-kpi-box">
                <span className="re-kpi-icon"><RealEstateIcon name="calendar" size={18} /></span>
                <strong>{weeklyHoursReclaimed} hrs</strong>
                <span>Est. weekly triage reclaimed</span>
              </div>
            </div>
          </div>

          <div className="re-impact-visual">
            <div className="re-svg-header">
              <strong>Daily Signal-to-Noise Breakdown</strong>
              <span>Illustrative daily message routing</span>
            </div>

            <svg
              viewBox="0 0 460 236"
              className="re-impact-svg"
              role="img"
              aria-label={`Illustrative comparison of ${dailyMessages} daily messages reduced to ${priorityAlerts} priority alerts and ${digestBatched} daily digest items`}
            >
              <defs>
                <linearGradient id="reGradEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
                <linearGradient id="reGradSlate" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#94a3b8" />
                </linearGradient>
                <linearGradient id="reGradSoft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d1fae5" />
                  <stop offset="100%" stopColor="#a7f3d0" />
                </linearGradient>
              </defs>

              {/* Row 1: Total incoming */}
              <text x="0" y="20" className="re-svg-label">Total daily texts &amp; emails</text>
              <text x="460" y="20" textAnchor="end" className="re-svg-val">{dailyMessages} msgs</text>
              <rect x="0" y="30" width="460" height="16" rx="8" fill="#eef2f7" />
              <rect x="0" y="30" width={Math.min(460, Math.round((rawW / maxBar) * 460))} height="16" rx="8" fill="url(#reGradSlate)" />

              {/* Row 2: Giant group chat volume */}
              <text x="0" y="78" className="re-svg-label">From active group chats ({groupChats} threads)</text>
              <text x="460" y="78" textAnchor="end" className="re-svg-val">~{estimatedGroupMsgs} msgs</text>
              <rect x="0" y="88" width="460" height="16" rx="8" fill="#eef2f7" />
              <rect x="0" y="88" width={Math.min(460, Math.round((groupW / maxBar) * 460))} height="16" rx="8" fill="#94a3b8" />

              {/* Row 3: Batched into Daily Digest */}
              <text x="0" y="136" className="re-svg-label">Muted &amp; batched into Daily Digest</text>
              <text x="460" y="136" textAnchor="end" className="re-svg-val">{digestBatched} items</text>
              <rect x="0" y="146" width="460" height="16" rx="8" fill="#eef2f7" />
              <rect x="0" y="146" width={Math.min(460, Math.round((digestW / maxBar) * 460))} height="16" rx="8" fill="url(#reGradSoft)" />

              {/* Row 4: Immediate Priority Alerts */}
              <text x="0" y="194" className="re-svg-label-strong">Immediate priority alerts sent privately</text>
              <text x="460" y="194" textAnchor="end" className="re-svg-val-accent">{priorityAlerts} alerts</text>
              <rect x="0" y="204" width="460" height="18" rx="9" fill="#ecfdf5" />
              <rect x="0" y="204" width={Math.max(24, Math.min(460, Math.round((alertW / maxBar) * 460)))} height="18" rx="9" fill="url(#reGradEmerald)" />
            </svg>

            <div className="re-impact-summary-strip">
              <RealEstateIcon name="shield" size={16} />
              <span>Group chats stay muted and read-only. You only see urgent breakouts + one calm digest.</span>
            </div>
          </div>
        </div>

        <p className="re-impact-note">
          Illustrative scenario based on typical brokerage communication volume. Actual time saved depends on your active threads, team size, and urgency rules.
        </p>
      </div>
    </section>
  )
}
