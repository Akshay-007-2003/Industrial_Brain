import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck, AlertTriangle, CheckCircle2, Clock, ExternalLink,
  Download, Search, ChevronRight, FileText, Zap, RefreshCw,
  CheckCheck, Plus, X
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProgressCircle } from '@/components/ui/Progress'
import { Modal, ConfirmDialog } from '@/components/ui/Modal'
import { mockComplianceItems } from '@/data/mockData'
import { useToast } from '@/store/toastStore'
import { cn, formatDate } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

const radarData = [
  { category: 'Safety', score: 92 },
  { category: 'Environmental', score: 88 },
  { category: 'Equipment', score: 95 },
  { category: 'Process', score: 79 },
  { category: 'Emergency', score: 96 },
  { category: 'Records', score: 84 },
]

const statusConfig = {
  compliant: { badge: 'emerald' as const, icon: <CheckCircle2 size={15} className="text-[#14532d]" />, label: 'Compliant' },
  'at-risk': { badge: 'amber' as const, icon: <Clock size={15} className="text-amber-600" />, label: 'At Risk' },
  overdue: { badge: 'red' as const, icon: <AlertTriangle size={15} className="text-red-600" />, label: 'Overdue' },
}

type ComplianceItem = typeof mockComplianceItems[0]

export function Compliance() {
  const [items, setItems] = useState(mockComplianceItems)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState<ComplianceItem | null>(null)
  const [scanning, setScanning] = useState(false)
  const [markCompliantItem, setMarkCompliantItem] = useState<ComplianceItem | null>(null)
  const { success, warning } = useToast()

  const filtered = items.filter(item => {
    const matchSearch =
      item.regulation.toLowerCase().includes(search.toLowerCase()) ||
      item.asset.toLowerCase().includes(search.toLowerCase()) ||
      item.requirement.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || item.status === statusFilter
    return matchSearch && matchStatus
  })

  const compliantCount = items.filter(i => i.status === 'compliant').length
  const atRiskCount = items.filter(i => i.status === 'at-risk').length
  const overdueCount = items.filter(i => i.status === 'overdue').length
  const overallScore = Math.round((compliantCount / items.length) * 100)

  const pieData = [
    { name: 'Compliant', value: compliantCount, color: '#14532d' },
    { name: 'At Risk', value: atRiskCount, color: '#d97706' },
    { name: 'Overdue', value: overdueCount, color: '#dc2626' },
  ]

  async function runComplianceScan() {
    setScanning(true)
    await new Promise(r => setTimeout(r, 2200))
    setScanning(false)
    success('Compliance scan complete', `${items.length} requirements checked. ${overdueCount + atRiskCount} require attention.`)
  }

  function exportEvidence() {
    success('Export started', 'Compliance evidence package is being compiled. Download will begin shortly.')
  }

  function markAsCompliant(item: ComplianceItem) {
    setItems(prev => prev.map(i =>
      i.id === item.id ? { ...i, status: 'compliant', lastChecked: new Date().toISOString().split('T')[0] } : i
    ))
    setMarkCompliantItem(null)
    setSelected(null)
    success('Status updated', `${item.regulation} marked as compliant.`)
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Quality & Regulatory Compliance</h2>
          <p className="text-sm text-[#737373] mt-1">Factory Act · OISD · PESO · Environmental Norms</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download size={14} />}
            onClick={exportEvidence}
          >
            Export evidence
          </Button>
          <Button
            leftIcon={scanning ? undefined : <Zap size={14} />}
            size="sm"
            loading={scanning}
            onClick={runComplianceScan}
          >
            {scanning ? 'Scanning…' : 'Run scan'}
          </Button>
        </div>
      </motion.div>

      {/* Score cards */}
      <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={fadeUp} className="lg:col-span-1">
          <Card className="flex flex-col items-center justify-center text-center py-2">
            <ProgressCircle value={overallScore} size={80} strokeWidth={7} color="#14532d">
              <span className="text-base font-bold text-[#222222]">{overallScore}%</span>
            </ProgressCircle>
            <p className="text-sm font-semibold text-[#222222] mt-3">Overall Compliance</p>
            <Badge variant={overallScore >= 80 ? 'emerald' : overallScore >= 60 ? 'amber' : 'red'} dot className="mt-1">
              {overallScore >= 80 ? 'Good standing' : overallScore >= 60 ? 'Needs attention' : 'Critical'}
            </Badge>
          </Card>
        </motion.div>

        {[
          { label: 'Compliant', value: compliantCount, color: '#14532d', bg: '#dcfce7', icon: <CheckCircle2 size={18} />, filter: 'compliant' },
          { label: 'At Risk', value: atRiskCount, color: '#d97706', bg: '#fffbeb', icon: <Clock size={18} />, filter: 'at-risk' },
          { label: 'Overdue', value: overdueCount, color: '#dc2626', bg: '#fef2f2', icon: <AlertTriangle size={18} />, filter: 'overdue' },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <Card
              className="h-full cursor-pointer transition-all hover:-translate-y-0.5"
              onClick={() => setStatusFilter(statusFilter === stat.filter ? 'all' : stat.filter)}
              style={{ borderColor: statusFilter === stat.filter ? stat.color : undefined }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: stat.bg, color: stat.color }}>
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-[#222222]">{stat.value}</p>
              <p className="text-sm text-[#737373] mt-1">{stat.label} requirements</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={fadeUp}>
          <Card>
            <h3 className="text-sm font-semibold text-[#222222] mb-4">Compliance by Status</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={140} height={140}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-sm text-[#525252]">{d.name}</span>
                    <span className="text-sm font-semibold text-[#222222] ml-auto">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card>
            <h3 className="text-sm font-semibold text-[#222222] mb-4">Compliance Radar — Domain Coverage</h3>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#ede8df" />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: '#737373' }} />
                <Radar name="Score" dataKey="score" stroke="#14532d" fill="#14532d" fillOpacity={0.15} strokeWidth={2} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 11 }} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Compliance items table */}
      <motion.div variants={fadeUp}>
        <Card padding="none" className="overflow-hidden">
          <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-sm font-semibold text-[#222222]">Regulatory Requirements</h3>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]" />
                <input
                  placeholder="Search regulations…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-8 pl-8 pr-3 rounded-lg border border-[#ddd5c8] text-xs bg-white focus:border-[#14532d] outline-none w-44"
                />
              </div>
              <div className="flex gap-1.5">
                {['all', 'compliant', 'at-risk', 'overdue'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={cn(
                      'h-7 px-2.5 rounded-lg text-xs font-medium border transition-all',
                      statusFilter === s
                        ? 'bg-[#14532d] text-white border-[#14532d]'
                        : 'bg-white text-[#525252] border-[#ddd5c8] hover:bg-[#f6f3ee]'
                    )}
                  >
                    {s === 'all' ? 'All' : s === 'at-risk' ? 'At Risk' : s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <AnimatePresence>
            <div className="divide-y divide-[#f6f3ee]">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#737373]">
                  No requirements match your filters
                </div>
              ) : filtered.map((item) => {
                const sc = statusConfig[item.status as keyof typeof statusConfig]
                const isOverdue = item.status === 'overdue'
                const daysUntilDue = Math.ceil((new Date(item.dueDate).getTime() - Date.now()) / 86400000)

                return (
                  <div
                    key={item.id}
                    className="px-6 py-4 hover:bg-[#fafaf7] transition-colors cursor-pointer"
                    onClick={() => setSelected(item)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5',
                        item.status === 'compliant' ? 'bg-[#dcfce7]' :
                        item.status === 'at-risk' ? 'bg-amber-50' : 'bg-red-50'
                      )}>
                        {sc.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <div>
                            <p className="text-sm font-semibold text-[#222222]">{item.regulation}</p>
                            <p className="text-xs text-[#737373] mt-0.5">{item.requirement}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Badge variant={sc.badge} dot>{sc.label}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 mt-2 flex-wrap">
                          <span className="text-xs text-[#737373]">Asset: <span className="font-medium text-[#222222]">{item.asset}</span></span>
                          <span className="text-xs text-[#737373]">
                            Due: <span className={cn('font-medium', isOverdue ? 'text-red-600' : daysUntilDue <= 14 ? 'text-amber-600' : 'text-[#222222]')}>
                              {isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : daysUntilDue <= 0 ? 'Due today' : `${daysUntilDue} days`}
                            </span>
                          </span>
                          <span className="text-xs text-[#737373]">Evidence: {item.evidence.length} document{item.evidence.length !== 1 ? 's' : ''}</span>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-[#a3a3a3] shrink-0 mt-3" />
                    </div>
                  </div>
                )
              })}
            </div>
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Detail Modal */}
      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title={selected.regulation} size="md">
          <div className="space-y-4">
            <div className={cn(
              'p-4 rounded-xl border',
              selected.status === 'compliant' ? 'bg-[#dcfce7] border-[#14532d]/20' :
              selected.status === 'at-risk' ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'
            )}>
              <div className="flex items-center gap-2 mb-1">
                {statusConfig[selected.status as keyof typeof statusConfig].icon}
                <span className="text-sm font-semibold capitalize">{selected.status.replace('-', ' ')}</span>
              </div>
              <p className="text-sm text-[#525252]">{selected.requirement}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df]">
                <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">Asset</p>
                <p className="text-sm font-medium text-[#222222]">{selected.asset}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df]">
                <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">Due Date</p>
                <p className="text-sm font-medium text-[#222222]">{formatDate(selected.dueDate)}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Evidence Documents</p>
              {selected.evidence.length > 0 ? (
                <div className="space-y-2">
                  {selected.evidence.map((doc) => (
                    <button
                      key={doc}
                      onClick={() => success('Document opened', `Viewing ${doc}`)}
                      className="w-full flex items-center gap-2 p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df] hover:bg-[#ede8df] transition-colors text-left"
                    >
                      <FileText size={14} className="text-[#737373]" />
                      <span className="text-sm text-[#222222] flex-1">{doc}</span>
                      <ExternalLink size={13} className="text-[#a3a3a3]" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-center">
                  <AlertTriangle size={16} className="text-red-600 mx-auto mb-1" />
                  <p className="text-xs text-red-700">No evidence documents linked. This is a compliance gap.</p>
                </div>
              )}
            </div>
            {selected.status !== 'compliant' && (
              <div className="flex gap-2 pt-1">
                <Button
                  size="sm"
                  leftIcon={<CheckCheck size={14} />}
                  onClick={() => setMarkCompliantItem(selected)}
                >
                  Mark as compliant
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<Download size={14} />}
                  onClick={() => { exportEvidence(); setSelected(null) }}
                >
                  Export evidence
                </Button>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Mark Compliant Confirm */}
      <ConfirmDialog
        open={!!markCompliantItem}
        onClose={() => setMarkCompliantItem(null)}
        onConfirm={() => markAsCompliant(markCompliantItem!)}
        title="Mark as compliant?"
        description={`This will update the status of "${markCompliantItem?.regulation}" to compliant and record today as the last check date.`}
        confirmLabel="Mark compliant"
        confirmVariant="primary"
      />
    </motion.div>
  )
}
