import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  Legend, ComposedChart, Line
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { documentTrend, documentCategories } from '@/data/mockData'
import { TrendingUp, Download, Calendar, Check, ChevronDown } from 'lucide-react'
import { useToast } from '@/store/toastStore'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const DATE_RANGES = [
  { label: 'Last 7 days',  value: '7d' },
  { label: 'Last 30 days', value: '30d' },
  { label: 'Jan 2025',     value: 'jan25' },
  { label: 'Dec 2024',     value: 'dec24' },
  { label: 'Q4 2024',      value: 'q4-24' },
  { label: 'Last 6 months',value: '6m' },
]

const entityExtractionData = [
  { type: 'Equipment Tags', count: 18420, accuracy: 97 },
  { type: 'Regulatory Refs', count: 4891, accuracy: 99 },
  { type: 'Personnel', count: 3201, accuracy: 94 },
  { type: 'Process Params', count: 9847, accuracy: 91 },
  { type: 'Dates & Events', count: 22140, accuracy: 96 },
  { type: 'Locations', count: 6743, accuracy: 93 },
]

const queryResponseData = [
  { week: 'W-48', avgTime: 8.2, queries: 412 },
  { week: 'W-49', avgTime: 6.8, queries: 534 },
  { week: 'W-50', avgTime: 5.1, queries: 621 },
  { week: 'W-51', avgTime: 4.7, queries: 718 },
  { week: 'W-52', avgTime: 4.2, queries: 634 },
  { week: 'W-1', avgTime: 3.8, queries: 847 },
]

const downtimeData = [
  { month: 'Aug', planned: 24, unplanned: 18 },
  { month: 'Sep', planned: 20, unplanned: 15 },
  { month: 'Oct', planned: 28, unplanned: 12 },
  { month: 'Nov', planned: 16, unplanned: 10 },
  { month: 'Dec', planned: 22, unplanned: 8 },
  { month: 'Jan', planned: 18, unplanned: 6 },
]

export function Analytics() {
  const { success } = useToast()
  const [dateRange, setDateRange] = useState('jan25')
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [exporting, setExporting] = useState(false)

  const selectedRange = DATE_RANGES.find((r) => r.value === dateRange)!

  const handleExport = async () => {
    setExporting(true)
    // Simulate report generation
    await new Promise((r) => setTimeout(r, 1600))
    // Build a minimal CSV blob from entity extraction data
    const rows = [
      ['Entity Type', 'Count', 'Accuracy (%)'],
      ...entityExtractionData.map((e) => [e.type, e.count, e.accuracy]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analytics-report-${dateRange}.csv`
    a.click()
    URL.revokeObjectURL(url)
    setExporting(false)
    success('Report exported', `analytics-report-${dateRange}.csv downloaded successfully.`)
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Analytics</h2>
          <p className="text-sm text-[#737373] mt-1">Platform performance, knowledge quality, and operational impact</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Date range picker */}
          <div className="relative">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Calendar size={14} />}
              rightIcon={<ChevronDown size={12} />}
              onClick={() => setShowDatePicker((v) => !v)}
            >
              {selectedRange.label}
            </Button>
            <AnimatePresence>
              {showDatePicker && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-1.5 w-44 bg-white border border-[#ede8df] rounded-xl shadow-lg z-50 py-1 overflow-hidden"
                >
                  {DATE_RANGES.map((r) => (
                    <button
                      key={r.value}
                      onClick={() => { setDateRange(r.value); setShowDatePicker(false) }}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm text-[#525252] hover:bg-[#f6f3ee] hover:text-[#222222] transition-colors"
                    >
                      {r.label}
                      {r.value === dateRange && <Check size={13} className="text-[#14532d]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download size={14} />}
            loading={exporting}
            onClick={handleExport}
          >
            {exporting ? 'Exporting…' : 'Export report'}
          </Button>
        </div>
      </motion.div>

      {/* Platform performance */}
      <motion.div variants={fadeUp}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#737373] uppercase tracking-wide">Platform Performance</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Avg. query response', value: '3.8s', change: '-51%', note: 'vs traditional search (8+ min)' },
            { label: 'Entity extraction accuracy', value: '95.2%', change: '+2.1%', note: 'vs last month' },
            { label: 'Knowledge graph coverage', value: '84.6%', change: '+5.3%', note: 'of documented assets' },
            { label: 'User adoption rate', value: '92%', change: '+14%', note: 'of engineering staff' },
          ].map((s) => (
            <Card key={s.label}>
              <p className="text-xs text-[#737373] mb-2">{s.label}</p>
              <p className="text-3xl font-bold text-[#222222]">{s.value}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <TrendingUp size={12} className="text-[#14532d]" />
                <span className="text-xs font-medium text-[#14532d]">{s.change}</span>
                <span className="text-xs text-[#a3a3a3]">{s.note}</span>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={fadeUp}>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-[#222222]">Document Ingestion — Cumulative Growth</h3>
                <p className="text-xs text-[#737373] mt-0.5">Total indexed documents over time</p>
              </div>
              <Badge variant="emerald" dot>Active</Badge>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={documentTrend}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14532d" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#14532d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#f6f3ee" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} width={45} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 12 }} />
                <Area type="monotone" dataKey="count" stroke="#14532d" strokeWidth={2} fill="url(#grad1)" name="Documents" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card>
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-[#222222]">Query Volume & Response Time</h3>
              <p className="text-xs text-[#737373] mt-0.5">Weekly copilot queries and avg. response time</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <ComposedChart data={queryResponseData}>
                <CartesianGrid stroke="#f6f3ee" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} width={40} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} width={35} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 12 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar yAxisId="left" dataKey="queries" fill="#14532d" radius={[3, 3, 0, 0]} name="Queries" opacity={0.7} />
                <Line yAxisId="right" type="monotone" dataKey="avgTime" stroke="#c65d07" strokeWidth={2} dot={false} name="Avg time (s)" />
              </ComposedChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Entity extraction accuracy */}
      <motion.div variants={fadeUp}>
        <Card>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-[#222222]">Entity Extraction Quality</h3>
              <p className="text-xs text-[#737373] mt-0.5">Accuracy and volume by entity type</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {entityExtractionData.map((entity) => (
              <div key={entity.type} className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg width="64" height="64" className="-rotate-90">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#f6f3ee" strokeWidth="5" />
                    <motion.circle
                      cx="32" cy="32" r="26"
                      fill="none"
                      stroke="#14532d"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 26}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 26 * (1 - entity.accuracy / 100) }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-[#222222]">{entity.accuracy}%</span>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#222222]">{entity.type}</p>
                <p className="text-[10px] text-[#737373]">{entity.count.toLocaleString()} extracted</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Downtime chart */}
      <motion.div variants={fadeUp}>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#222222]">Operational Impact — Downtime Reduction</h3>
              <p className="text-xs text-[#737373] mt-0.5">Monthly planned vs unplanned downtime (hours)</p>
            </div>
            <Badge variant="emerald">−31% unplanned this period</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={downtimeData}>
              <CartesianGrid stroke="#f6f3ee" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="planned" fill="#ede8df" radius={[3, 3, 0, 0]} name="Planned downtime" />
              <Bar dataKey="unplanned" fill="#c65d07" radius={[3, 3, 0, 0]} name="Unplanned downtime" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Document categories breakdown */}
      <motion.div variants={fadeUp}>
        <Card>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#222222]">Knowledge Base Composition</h3>
            <p className="text-xs text-[#737373] mt-0.5">Document category distribution across all indexed content</p>
          </div>
          <div className="space-y-3">
            {documentCategories.map((cat) => {
              const total = documentCategories.reduce((a, c) => a + c.count, 0)
              const pct = Math.round((cat.count / total) * 100)
              return (
                <div key={cat.name} className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm text-[#525252] w-44 shrink-0">{cat.name}</span>
                  <div className="flex-1 h-2 bg-[#f6f3ee] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-sm font-medium text-[#222222] w-12 text-right tabular-nums">{cat.count.toLocaleString()}</span>
                  <span className="text-xs text-[#a3a3a3] w-8 text-right tabular-nums">{pct}%</span>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
