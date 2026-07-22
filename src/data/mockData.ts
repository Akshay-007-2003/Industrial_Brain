// Mock data for the entire application

export const mockDocuments = [
  { id: 'doc-001', name: 'Pump P-2041 Maintenance Manual', type: 'PDF', category: 'OEM Manual', size: 4812800, status: 'indexed', entities: 124, tags: ['pump', 'maintenance', 'P-2041'], uploadedAt: '2025-01-10T09:22:00Z', plant: 'Unit 3', confidence: 97 },
  { id: 'doc-002', name: 'Boiler Safety Inspection Report Q4-2024', type: 'PDF', category: 'Inspection Report', size: 2097152, status: 'indexed', entities: 89, tags: ['boiler', 'safety', 'Q4-2024'], uploadedAt: '2025-01-12T14:15:00Z', plant: 'Unit 3', confidence: 94 },
  { id: 'doc-003', name: 'P&ID Drawing — Cooling Tower Loop C', type: 'PDF', category: 'Engineering Drawing', size: 9437184, status: 'processing', entities: 0, tags: ['P&ID', 'cooling-tower', 'loop-C'], uploadedAt: '2025-01-14T08:00:00Z', plant: 'Unit 1', confidence: 0 },
  { id: 'doc-004', name: 'Factory Act Compliance Checklist 2024', type: 'XLSX', category: 'Regulatory', size: 614400, status: 'indexed', entities: 56, tags: ['compliance', 'factory-act', '2024'], uploadedAt: '2025-01-08T11:30:00Z', plant: 'All', confidence: 99 },
  { id: 'doc-005', name: 'Compressor C-1102 Work Order History', type: 'CSV', category: 'Work Order', size: 307200, status: 'indexed', entities: 203, tags: ['compressor', 'work-order', 'C-1102'], uploadedAt: '2025-01-11T16:45:00Z', plant: 'Unit 2', confidence: 96 },
  { id: 'doc-006', name: 'OISD-STD-116 Operating Procedures', type: 'PDF', category: 'Regulatory', size: 3145728, status: 'indexed', entities: 312, tags: ['OISD', 'operating-procedures'], uploadedAt: '2025-01-05T10:00:00Z', plant: 'All', confidence: 98 },
  { id: 'doc-007', name: 'Heat Exchanger HX-305 Fouling Analysis', type: 'PDF', category: 'Inspection Report', size: 1572864, status: 'indexed', entities: 67, tags: ['heat-exchanger', 'HX-305', 'fouling'], uploadedAt: '2025-01-09T13:20:00Z', plant: 'Unit 3', confidence: 92 },
  { id: 'doc-008', name: 'Emergency Response Plan v3.2', type: 'DOCX', category: 'Safety Procedure', size: 819200, status: 'indexed', entities: 145, tags: ['emergency', 'safety', 'ERP'], uploadedAt: '2025-01-06T09:00:00Z', plant: 'All', confidence: 95 },
  { id: 'doc-009', name: 'Valve Isolation Procedure — Area B', type: 'PDF', category: 'Operating Procedure', size: 512000, status: 'failed', entities: 0, tags: ['valve', 'isolation', 'area-B'], uploadedAt: '2025-01-13T07:15:00Z', plant: 'Unit 2', confidence: 0 },
  { id: 'doc-010', name: 'Motor MV-4421 Vibration Trend Report', type: 'PDF', category: 'Condition Monitoring', size: 2621440, status: 'indexed', entities: 78, tags: ['motor', 'vibration', 'MV-4421'], uploadedAt: '2025-01-07T15:00:00Z', plant: 'Unit 1', confidence: 91 },
  { id: 'doc-011', name: 'PESO Certificate — Storage Tanks', type: 'PDF', category: 'Regulatory', size: 409600, status: 'indexed', entities: 34, tags: ['PESO', 'storage', 'certificate'], uploadedAt: '2025-01-04T12:00:00Z', plant: 'Unit 3', confidence: 99 },
  { id: 'doc-012', name: 'Turbine T-880 Root Cause Analysis 2023', type: 'PDF', category: 'RCA Report', size: 5242880, status: 'indexed', entities: 187, tags: ['turbine', 'RCA', 'T-880'], uploadedAt: '2025-01-03T10:30:00Z', plant: 'Unit 1', confidence: 95 },
]

export const mockWorkOrders = [
  { id: 'WO-2025-0089', asset: 'Pump P-2041', description: 'Seal replacement and alignment check', priority: 'high', status: 'open', assignee: 'R. Sharma', dueDate: '2025-01-20', openedAt: '2025-01-14T08:00:00Z', failureMode: 'Mechanical Seal Leak', rca: null },
  { id: 'WO-2025-0088', asset: 'Compressor C-1102', description: 'Vibration anomaly investigation', priority: 'critical', status: 'in-progress', assignee: 'M. Patel', dueDate: '2025-01-16', openedAt: '2025-01-13T14:30:00Z', failureMode: 'High Vibration', rca: 'Rotor imbalance confirmed — bearing wear' },
  { id: 'WO-2025-0087', asset: 'Heat Exchanger HX-305', description: 'Scheduled tube cleaning', priority: 'medium', status: 'completed', assignee: 'S. Kumar', dueDate: '2025-01-12', openedAt: '2025-01-08T09:00:00Z', failureMode: 'Fouling', rca: 'Scale buildup from untreated cooling water' },
  { id: 'WO-2025-0086', asset: 'Motor MV-4421', description: 'Insulation resistance test', priority: 'low', status: 'completed', assignee: 'A. Singh', dueDate: '2025-01-10', openedAt: '2025-01-07T11:00:00Z', failureMode: 'Preventive', rca: null },
  { id: 'WO-2025-0085', asset: 'Boiler B-112', description: 'Safety valve testing and certification', priority: 'high', status: 'open', assignee: 'P. Gupta', dueDate: '2025-01-22', openedAt: '2025-01-14T10:00:00Z', failureMode: 'Scheduled Inspection', rca: null },
  { id: 'WO-2025-0084', asset: 'Valve VG-2201', description: 'Actuator calibration', priority: 'medium', status: 'in-progress', assignee: 'R. Sharma', dueDate: '2025-01-18', openedAt: '2025-01-12T09:30:00Z', failureMode: 'Calibration Drift', rca: null },
  { id: 'WO-2025-0083', asset: 'Turbine T-880', description: 'Post-overhaul inspection', priority: 'high', status: 'completed', assignee: 'M. Patel', dueDate: '2025-01-09', openedAt: '2025-01-04T08:00:00Z', failureMode: 'Post-maintenance', rca: 'Blade erosion identified — replaced stage 3' },
]

export const mockAlerts = [
  { id: 'alert-001', type: 'predictive', severity: 'critical', asset: 'Compressor C-1102', message: 'Bearing wear pattern matches pre-failure signature from 2022 incident', confidence: 89, suggestedAction: 'Schedule bearing inspection within 72 hours', createdAt: '2025-01-15T06:30:00Z' },
  { id: 'alert-002', type: 'compliance', severity: 'high', asset: 'Boiler B-112', message: 'Safety valve certification expires in 8 days (OISD-STD-1 requirement)', confidence: 100, suggestedAction: 'Schedule statutory inspection with approved agency', createdAt: '2025-01-15T08:00:00Z' },
  { id: 'alert-003', type: 'knowledge', severity: 'medium', asset: 'Pump P-2041', message: 'Similar seal failure pattern detected in 3 peer incidents (2019, 2021, 2023)', confidence: 76, suggestedAction: 'Review Lessons Learned LLR-2023-014 before repair', createdAt: '2025-01-15T09:15:00Z' },
  { id: 'alert-004', type: 'predictive', severity: 'medium', asset: 'Heat Exchanger HX-305', message: 'Fouling rate increasing — next cleaning required in 45 days', confidence: 82, suggestedAction: 'Pre-schedule shutdown slot in maintenance calendar', createdAt: '2025-01-14T15:00:00Z' },
  { id: 'alert-005', type: 'compliance', severity: 'low', asset: 'Storage Tank T-401', message: 'Annual PESO inspection overdue by 12 days', confidence: 100, suggestedAction: 'Raise inspection request with PESO inspector', createdAt: '2025-01-13T10:00:00Z' },
]

export const mockComplianceItems = [
  { id: 'comp-001', regulation: 'Factory Act 1948 — Sec 37', requirement: 'Pressure vessel inspection every 12 months', asset: 'Boiler B-112', status: 'at-risk', lastChecked: '2025-01-14', dueDate: '2025-01-23', evidence: ['INS-2024-0044', 'CERT-2024-B112'] },
  { id: 'comp-002', regulation: 'OISD-STD-116 — Clause 7.4', requirement: 'Emergency shutdown test every 6 months', asset: 'Compressor C-1102', status: 'compliant', lastChecked: '2025-01-10', dueDate: '2025-07-10', evidence: ['WO-2024-1245', 'TEST-2024-C1102'] },
  { id: 'comp-003', regulation: 'PESO Certificate', requirement: 'Petroleum storage tank annual renewal', asset: 'Storage Tank T-401', status: 'overdue', lastChecked: '2024-12-31', dueDate: '2025-01-01', evidence: ['CERT-2024-T401'] },
  { id: 'comp-004', regulation: 'Environmental Norms — NOC', requirement: 'Stack emission monitoring quarterly', asset: 'Boiler B-112', status: 'compliant', lastChecked: '2025-01-05', dueDate: '2025-04-05', evidence: ['ENV-2025-001'] },
  { id: 'comp-005', regulation: 'Factory Act — Sec 21', requirement: 'Guarding of machinery — annual audit', asset: 'All rotating equipment', status: 'compliant', lastChecked: '2024-12-15', dueDate: '2025-12-15', evidence: ['AUD-2024-001'] },
  { id: 'comp-006', regulation: 'OISD-STD-149 — Clause 5', requirement: 'Fire detection system annual test', asset: 'Plant Area A, B, C', status: 'at-risk', lastChecked: '2025-01-02', dueDate: '2025-01-25', evidence: [] },
]

export const mockLessons = [
  { id: 'll-001', title: 'Mechanical Seal Failure in High-Temperature Pumps', incident: 'INC-2023-014', date: '2023-08-15', severity: 'high', category: 'Mechanical', rootCause: 'Inadequate cooling flush flow during startup', lessons: ['Always verify flush flow before starting high-temp pumps', 'Add startup checklist item for seal flush verification'], relatedAssets: ['P-2041', 'P-2042', 'P-2044'], occurrences: 3, preventedBy: 'Startup procedure update' },
  { id: 'll-002', title: 'Rotor Imbalance Leading to Bearing Failure', incident: 'INC-2022-031', date: '2022-11-20', severity: 'critical', category: 'Rotating Equipment', rootCause: 'Debris accumulation on rotor blades during operation', lessons: ['Implement quarterly vibration trending thresholds', 'Add rotor inspection to 6-month PM schedule'], relatedAssets: ['C-1102', 'C-1103'], occurrences: 2, preventedBy: 'Vibration monitoring alert' },
  { id: 'll-003', title: 'Heat Exchanger Fouling — Cooling Water Treatment Failure', incident: 'INC-2023-027', date: '2023-09-30', severity: 'medium', category: 'Process', rootCause: 'Cooling water treatment chemical dosing pump failure went undetected', lessons: ['Install low-level alarm on treatment chemical tanks', 'Daily water quality log review mandatory'], relatedAssets: ['HX-305', 'HX-310'], occurrences: 4, preventedBy: 'Chemical treatment protocol update' },
  { id: 'll-004', title: 'Emergency Shutdown Failure — Stuck Solenoid Valve', incident: 'INC-2021-008', date: '2021-04-12', severity: 'critical', category: 'Safety', rootCause: 'Corrosion in solenoid valve body due to humidity ingress', lessons: ['Bi-annual solenoid valve test mandatory', 'Seal all ESD valve enclosures to IP65'], relatedAssets: ['ESD-201', 'ESD-202', 'ESD-203'], occurrences: 1, preventedBy: 'Mandatory ESD testing protocol' },
  { id: 'll-005', title: 'Permit-to-Work Violation — Concurrent Operations', incident: 'INC-2024-002', date: '2024-01-08', severity: 'high', category: 'Safety', rootCause: 'PTW system not updated when adjacent work started', lessons: ['PTW software must flag conflicting permits automatically', 'Toolbox talk to include adjacent work review'], relatedAssets: ['Plant Area B'], occurrences: 2, preventedBy: 'PTW digital system upgrade' },
]

export const mockKnowledgeNodes = [
  { id: 'n1', label: 'Pump P-2041', type: 'asset', x: 400, y: 200 },
  { id: 'n2', label: 'Mechanical Seal', type: 'component', x: 250, y: 120 },
  { id: 'n3', label: 'INC-2023-014', type: 'incident', x: 200, y: 280 },
  { id: 'n4', label: 'WO-2025-0089', type: 'workorder', x: 550, y: 150 },
  { id: 'n5', label: 'OEM Manual', type: 'document', x: 520, y: 300 },
  { id: 'n6', label: 'OISD-STD-116', type: 'regulation', x: 650, y: 240 },
  { id: 'n7', label: 'Seal Failure Pattern', type: 'pattern', x: 300, y: 380 },
  { id: 'n8', label: 'R. Sharma', type: 'person', x: 150, y: 180 },
  { id: 'n9', label: 'Cooling Tower Loop C', type: 'system', x: 480, y: 400 },
]

export const mockKnowledgeEdges = [
  { source: 'n1', target: 'n2', label: 'HAS_COMPONENT' },
  { source: 'n1', target: 'n3', label: 'RELATED_TO' },
  { source: 'n1', target: 'n4', label: 'HAS_WORKORDER' },
  { source: 'n1', target: 'n5', label: 'DOCUMENTED_IN' },
  { source: 'n5', target: 'n6', label: 'REFERENCES' },
  { source: 'n3', target: 'n7', label: 'EXHIBITS' },
  { source: 'n3', target: 'n8', label: 'ASSIGNED_TO' },
  { source: 'n1', target: 'n9', label: 'PART_OF' },
]

export const mockChatHistory = [
  {
    id: 'chat-001',
    role: 'user' as const,
    content: "What is the last inspection date for pump P-2041, and are there any known failure patterns?",
    timestamp: '2025-01-15T10:30:00Z',
  },
  {
    id: 'chat-002',
    role: 'assistant' as const,
    content: "**Pump P-2041 — Last Inspection:** 15 January 2025 (Inspection Report INS-2024-0892)\n\n**Known Failure Patterns:**\n1. **Mechanical Seal Leak (3 occurrences):** Incidents in 2019, 2021, and 2023 — all linked to insufficient cooling flush flow during startup. See Lessons Learned LLR-2023-014.\n2. **Bearing wear** detected in the current work order (WO-2025-0089) — consistent with historical vibration signature.\n\n**Recommended Actions:**\n- Verify seal flush flow before restart per updated SOP-P2041-v4\n- Review OEM manual section 5.3 for startup checklist",
    timestamp: '2025-01-15T10:30:12Z',
    sources: [
      { doc: 'INS-2024-0892', page: 3, confidence: 97 },
      { doc: 'LLR-2023-014', page: 1, confidence: 94 },
      { doc: 'SOP-P2041-v4', page: 7, confidence: 91 },
    ],
  },
  {
    id: 'chat-003',
    role: 'user' as const,
    content: "What regulatory requirements apply to Boiler B-112?",
    timestamp: '2025-01-15T10:35:00Z',
  },
  {
    id: 'chat-004',
    role: 'assistant' as const,
    content: "**Boiler B-112 — Applicable Regulatory Requirements:**\n\n| Regulation | Requirement | Status | Due Date |\n|---|---|---|---|\n| Factory Act 1948 — Sec 37 | Annual pressure vessel inspection | ⚠️ At Risk | 23 Jan 2025 |\n| OISD-STD-116 — Cl 5.2 | Safety valve testing every 12 months | ✅ Compliant | Jul 2025 |\n| Environmental NOC | Quarterly stack emission monitoring | ✅ Compliant | Apr 2025 |\n\n**⚠️ Immediate attention required:** The Factory Act pressure vessel inspection certificate (CERT-2024-B112) expires in 8 days. Schedule with a licensed Inspector of Factories.",
    timestamp: '2025-01-15T10:35:09Z',
    sources: [
      { doc: 'Factory Act Compliance Checklist 2024', page: 12, confidence: 99 },
      { doc: 'OISD-STD-116', page: 34, confidence: 98 },
    ],
  },
]

export const overviewStats = {
  documentsIndexed: 14892,
  queriesAnswered: 8471,
  assetsMapped: 3204,
  complianceScore: 94.2,
  openWorkOrders: 23,
  criticalAlerts: 3,
  knowledgeNodes: 45621,
  avgQueryTime: 3.8,
}

export const documentTrend = [
  { month: 'Aug', count: 890 },
  { month: 'Sep', count: 1240 },
  { month: 'Oct', count: 1680 },
  { month: 'Nov', count: 2100 },
  { month: 'Dec', count: 2890 },
  { month: 'Jan', count: 3450 },
]

export const queryTrend = [
  { day: 'Mon', count: 234 },
  { day: 'Tue', count: 312 },
  { day: 'Wed', count: 289 },
  { day: 'Thu', count: 401 },
  { day: 'Fri', count: 356 },
  { day: 'Sat', count: 178 },
  { day: 'Sun', count: 145 },
]

export const documentCategories = [
  { name: 'Engineering Drawings', count: 3241, color: '#14532d' },
  { name: 'Inspection Reports', count: 4102, color: '#c65d07' },
  { name: 'Work Orders', count: 2891, color: '#3b82f6' },
  { name: 'OEM Manuals', count: 1823, color: '#7c3aed' },
  { name: 'Regulatory', count: 1456, color: '#d97706' },
  { name: 'Operating Procedures', count: 1379, color: '#0d9488' },
]

export const maintenanceKPIs = [
  { metric: 'MTBF (Mean Time Between Failures)', value: '2,847', unit: 'hours', change: '+12%', trend: 'up' },
  { metric: 'MTTR (Mean Time To Repair)', value: '4.2', unit: 'hours', change: '-18%', trend: 'down' },
  { metric: 'PM Compliance', value: '96.4', unit: '%', change: '+3.1%', trend: 'up' },
  { metric: 'Unplanned Downtime', value: '34', unit: 'hours/month', change: '-31%', trend: 'down' },
]
