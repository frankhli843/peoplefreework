export const SHOWCASE_INDUSTRIES = [
  'legal',
  'accounting',
  'manufacturing',
  'realEstate',
  'software',
  'content',
]

export const SHOWCASE_ROUTES = {
  legal: '/industries/legal',
  accounting: '/industries/accounting',
  manufacturing: '/industries/manufacturing',
  realEstate: '/industries/real-estate',
  software: '/industries/software',
  content: '/industries/content',
}

/**
 * Canonical invariant fixtures for the Chat-to-Report Showcase.
 * All names, codes, figures, and records are 100% fictional illustrative samples.
 * Monetary amounts stay explicitly USD across all 8 locales so values never drift.
 */
export const SHOWCASE_SCENARIOS = {
  legal: {
    id: 'legal',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    route: '/industries/legal',
    manualHours: 4.0,
    runSeconds: 21,
    totals: {
      verifiedHours: 14.2,
      verifiedUsd: 6390,
      draftEntries: 11,
      heldItems: 2,
    },
    chartMax: 6.4,
    bars: [
      { id: 'oakwood', code: 'DEMO-24-108', ratio: 100, status: 'ready', focal: true },
      { id: 'halcyon', code: 'DEMO-24-142', ratio: 75, status: 'ready', focal: false },
      { id: 'apex', code: 'DEMO-24-119', ratio: 47, status: 'ready', focal: false },
      { id: 'unmapped', code: 'DEMO-UNMAPPED', ratio: 18, status: 'held', focal: false },
    ],
    rows: [
      { id: 'oakwood', code: 'DEMO-24-108', amountUsd: 2880, hours: 6.4, status: 'ready' },
      { id: 'halcyon', code: 'DEMO-24-142', amountUsd: 2160, hours: 4.8, status: 'ready' },
      { id: 'apex', code: 'DEMO-24-119', amountUsd: 1350, hours: 3.0, status: 'ready' },
      { id: 'unmapped', code: 'DEMO-UNMAPPED', amountUsd: 0, hours: 0, status: 'held' },
    ],
    followups: [
      { id: 'entries', kind: 'drafts', highlightRowIds: ['oakwood', 'halcyon', 'apex'] },
      { id: 'heldReason', kind: 'inspection', highlightRowIds: ['unmapped'] },
    ],
  },
  accounting: {
    id: 'accounting',
    accent: '#0072b2',
    accentSoft: '#eff6ff',
    route: '/industries/accounting',
    manualHours: 3.5,
    runSeconds: 17,
    totals: {
      totalOverdueUsd: 42800,
      readyUsd: 24400,
      heldUsd: 18400,
      readyInvoices: 4,
      heldAccounts: 2,
    },
    chartMax: 18400,
    bars: [
      { id: 'bramble', code: 'DEMO-INV-4082', ratio: 52, status: 'ready', focal: true },
      { id: 'ridgeway', code: 'DEMO-INV-4091', ratio: 45, status: 'ready', focal: false },
      { id: 'harborline', code: 'DEMO-INV-4104', ratio: 36, status: 'ready', focal: false },
      { id: 'northshore', code: 'DEMO-INV-4077', ratio: 100, status: 'held', focal: false },
    ],
    rows: [
      { id: 'bramble', code: 'DEMO-INV-4082', amountUsd: 9600, overdueDays: 28, status: 'ready' },
      { id: 'ridgeway', code: 'DEMO-INV-4091', amountUsd: 8200, overdueDays: 21, status: 'ready' },
      { id: 'harborline', code: 'DEMO-INV-4104, 4109', amountUsd: 6600, overdueDays: 17, status: 'ready' },
      { id: 'northshore', code: 'DEMO-INV-4077', amountUsd: 18400, overdueDays: 24, status: 'held' },
    ],
    followups: [
      { id: 'reminders', kind: 'drafts', highlightRowIds: ['bramble', 'ridgeway', 'harborline'] },
      { id: 'heldWire', kind: 'inspection', highlightRowIds: ['northshore'] },
    ],
  },
  manufacturing: {
    id: 'manufacturing',
    accent: '#92400e',
    accentSoft: '#fffbeb',
    route: '/industries/manufacturing',
    manualHours: 3.0,
    runSeconds: 18,
    totals: {
      totalOrders: 22,
      onTrackOrders: 18,
      onTrackUsd: 164000,
      blockedOrders: 3,
      blockedUsd: 38500,
      heldOrders: 1,
      heldUsd: 7100,
    },
    chartMax: 16200,
    bars: [
      { id: 'wo884', code: 'DEMO-WO-884', ratio: 100, status: 'flagged', focal: true },
      { id: 'wo891', code: 'DEMO-WO-891', ratio: 83, status: 'flagged', focal: false },
      { id: 'wo897', code: 'DEMO-WO-897', ratio: 55, status: 'ready', focal: false },
      { id: 'wo903', code: 'DEMO-WO-903', ratio: 44, status: 'held', focal: false },
    ],
    rows: [
      { id: 'wo884', code: 'DEMO-WO-884', amountUsd: 16200, status: 'flagged' },
      { id: 'wo891', code: 'DEMO-WO-891', amountUsd: 13400, status: 'flagged' },
      { id: 'wo897', code: 'DEMO-WO-897', amountUsd: 8900, status: 'ready' },
      { id: 'wo903', code: 'DEMO-WO-903', amountUsd: 7100, status: 'held' },
    ],
    followups: [
      { id: 'vendorReply', kind: 'drafts', highlightRowIds: ['wo884', 'wo891', 'wo897'] },
      { id: 'shiftPriority', kind: 'inspection', highlightRowIds: ['wo884', 'wo903'] },
    ],
  },
  realEstate: {
    id: 'realEstate',
    accent: '#047857',
    accentSoft: '#ecfdf5',
    route: '/industries/real-estate',
    manualHours: 2.5,
    runSeconds: 15,
    totals: {
      totalMessages: 142,
      vendorNoise: 127,
      coordinatorLogged: 11,
      routineTotal: 138,
      urgentActions: 3,
      heldItems: 1,
    },
    chartMax: 127,
    bars: [
      { id: 'vendorNoise', code: '127', ratio: 100, status: 'neutral', focal: false },
      { id: 'coordinator', code: '11', ratio: 22, status: 'ready', focal: false },
      { id: 'brokerActions', code: '3', ratio: 14, status: 'ready', focal: true },
      { id: 'verbalHeld', code: '1', ratio: 10, status: 'held', focal: false },
    ],
    rows: [
      { id: 'willow', code: 'DEMO-742', status: 'flagged' },
      { id: 'brookside', code: 'DEMO-315', status: 'ready' },
      { id: 'cedar', code: 'DEMO-1904', status: 'ready' },
      { id: 'pinecrest', code: 'DEMO-88', status: 'held' },
    ],
    followups: [
      { id: 'clientDrafts', kind: 'drafts', highlightRowIds: ['willow', 'brookside', 'cedar'] },
      { id: 'noiseSummary', kind: 'inspection', highlightRowIds: ['pinecrest'] },
    ],
  },
  software: {
    id: 'software',
    accent: '#0369a1',
    accentSoft: '#f0f9ff',
    route: '/industries/software',
    manualHours: 2.5,
    runSeconds: 16,
    totals: {
      totalPrs: 17,
      clearPrs: 14,
      flaggedPrs: 2,
      heldPrs: 1,
    },
    chartMax: 14,
    bars: [
      { id: 'clearPrs', code: '14/17', ratio: 100, status: 'ready', focal: true },
      { id: 'pr424', code: 'DEMO-PR #424', ratio: 28, status: 'flagged', focal: false },
      { id: 'pr421', code: 'DEMO-PR #421', ratio: 22, status: 'flagged', focal: false },
      { id: 'pr426', code: 'DEMO-PR #426', ratio: 18, status: 'held', focal: false },
    ],
    rows: [
      { id: 'pr418', code: 'DEMO-PR #418', status: 'ready' },
      { id: 'pr424', code: 'DEMO-PR #424', status: 'flagged' },
      { id: 'pr421', code: 'DEMO-PR #421', status: 'flagged' },
      { id: 'pr426', code: 'DEMO-PR #426', status: 'held' },
    ],
    followups: [
      { id: 'migrationPatch', kind: 'drafts', highlightRowIds: ['pr424'] },
      { id: 'releaseChecklist', kind: 'inspection', highlightRowIds: ['pr424', 'pr421', 'pr426'] },
    ],
  },
  content: {
    id: 'content',
    accent: '#be185d',
    accentSoft: '#fdf2f8',
    route: '/industries/content',
    manualHours: 2.5,
    runSeconds: 15,
    totals: {
      totalDrops: 8,
      clearDrops: 6,
      qcDrops: 1,
      heldDrops: 1,
      sponsorUsd: 3200,
    },
    chartMax: 68,
    bars: [
      { id: 'vid19', code: 'DEMO-VID-19', ratio: 94, status: 'ready', focal: true },
      { id: 'art42', code: 'DEMO-ART-42', ratio: 85, status: 'ready', focal: false },
      { id: 'vid22', code: 'DEMO-VID-22', ratio: 62, status: 'flagged', focal: false },
      { id: 'spn08', code: 'DEMO-SPN-08', ratio: 44, status: 'held', focal: false },
    ],
    rows: [
      { id: 'vid19', code: 'DEMO-VID-19', status: 'ready' },
      { id: 'art42', code: 'DEMO-ART-42', status: 'ready' },
      { id: 'vid22', code: 'DEMO-VID-22', status: 'flagged' },
      { id: 'spn08', code: 'DEMO-SPN-08', status: 'held' },
    ],
    followups: [
      { id: 'sponsorNudge', kind: 'drafts', highlightRowIds: ['vid22', 'spn08'] },
      { id: 'retentionBreakdown', kind: 'inspection', highlightRowIds: ['vid19', 'art42'] },
    ],
  },
}
