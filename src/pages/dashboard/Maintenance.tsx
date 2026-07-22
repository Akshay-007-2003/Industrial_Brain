import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wrench, AlertTriangle, TrendingDown, TrendingUp,
  Plus, Search, User, MoreVertical, Zap, ChevronRight, X,
  Check, UserCheck, XCircle
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal, ConfirmDialog } from '@/components/ui/Modal'
import { Dropdown } from '@/components/ui/Dropdown'
import { Progress } from '@/components/ui/Progress'
import { mockWorkOrders, mockAlerts, maintenanceKPIs } from '@/data/mockData'
import { useToast } from '@/store/toastStore'
import { cn, formatDate } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const failureTrend = [
  { month: 'Aug', mechanical: 4, electrical: 2, process: 1 },
  { month: 'Sep', mechanical: 3, electrical: 3, process: 2 },
  { month: 'Oct', mechanical: 5, electrical: 1, process: 1 },
  { month: 'Nov', mechanical: 2, electrical: 4, process: 3 },
  { month: 'Dec', mechanical: 3, electrical: 2, process: 1 },
  { month: 'Jan', mechanical: 2, electrical: 1, process: 1 },
]

const mtbfData = [
  { asset: 'Pump P-2041', mtbf: 2100, target: 2500 },
  { asset: 'Compressor C-1102', mtbf: 1840, target: 2500 },
  { asset: 'HX-305', mtbf: 3200, target: 2500 },
  { asset: 'Motor MV-4421', mtbf: 4100, target: 2500 },
  { asset: 'Boiler B-112', mtbf: 5200, target: 2500 },
]

type WO = typeof mockWorkOrders[0]
type Alert = typeof mockAlerts[0]

export function Maintenance() {
  const [workOrders, setWorkOrders] = useState(mockWorkOrders)
  const [alerts, setAlerts] = useState(mockAlerts)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [newWOOpen, setNewWOOpen] = useState(false)
  const [selectedWO, setSelectedWO] = useState<WO | null>(null)
  const [assignModal, setAssignModal] = useState<WO | null>(null)
  const [closeConfirm, setCloseConfirm] = useState<WO | null>(null)
  const [rcaModal, setRcaModal] = useState<WO | null>(null)
  const [newWO, setNewWO] = useState({ asset: '', description: '', priority: 'medium', assignee: '' })
  const [assignee, setAssignee] = useState('')
  const { success, warning } = useToast()

  const filtered = workOrders.filter((wo) => {
    const matchSearch =
      wo.asset.toLowerCase().includes(search.toLowerCase()) ||
      wo.id.toLowerCase().includes(search.toLowerCase()) ||
      wo.description.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || wo.status === statusFilter
    return matchSearch && matchStatus
  })

  function createWorkOrder() {
    if (!newWO.asset || !newWO.description) return
    const id = `WO-2025-${String(workOrders.length + 90).padStart(4, '0')}`
    setWorkOrders(prev => [{
      id,
      asset: newWO.asset,
      description: newWO.description,
      priority: newWO.priority as any,
      status: 'open',
      assignee: newWO.assignee || 'Unassigned',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      openedAt: new Date().toISOString(),
      failureMode: 'New',
      rca: null,
    }, ...prev])
    setNewWOOpen(false)
    setNewWO({ asset: '', description: '', priority: 'medium', assignee: '' })
    success('Work order created', `${id} has been created and assigned.`)
  }

  function acknowledgeAlert(id: string) {
    setAlerts(prev => prev.filter(a => a.id !== id))
    success('Alert acknowledged', 'The alert has been dismissed and logged.')
  }

  function createWOFromAlert(alert: Alert) {
    const id = `WO-2025-${String(workOrders.length + 90).padStart(4, '0')}`
    setWorkOrders(prev => [{
      id,
      asset: alert.asset,
      description: alert.suggestedAction,
      priority: alert.severity === 'critical' ? 'critical' : alert.severity === 'high' ? 'high' : 'medium',
      status: 'open',
      assignee: 'Unassigned',
      dueDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      openedAt: new Date().toISOString(),
      failureMode: alert.type === 'predictive' ? 'Predictive — AI Flagged' : 'Compliance',
      rca: null,
    }, ...prev])
    success('Work order created', `${id} created from alert for ${alert.asset}.`)
  }

  function closeWorkOrder(wo: WO) {
    setWorkOrders(prev => prev.map(w => w.id === wo.id ? { ...w, status: 'completed' } : w))
    setCloseConfirm(null)
    success('Work order closed', `${wo.id} has been marked as completed.`)
  }

  function assignWorkOrder(wo: WO) {
    if (!assignee.trim()) return
    setWorkOrders(prev => prev.map(w => w.id === wo.id ? { ...w, assignee, status: 'in-progress' } : w))
    setAssignModal(null)
    setAssignee('')
    success('Work order assigned', `${wo.id} assigned to ${assignee}.`)
  }

  function startRCA(wo: WO) {
    setWorkOrders(prev => prev.map(w =>
      w.id === wo.id
        ? { ...w, rca: w.rca ?? `AI Analysis in progress — Initial findings: Failure mode "${w.failureMode}" detected. Cross-referencing with 3 similar historical incidents. Root cause identification pending field inspection.` }
        : w
    ))
    setRcaModal(workOrders.find(w => w.id === wo.id) ?? wo)
    success('RCA initiated', `Root cause analysis started for ${wo.id}.`)
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Maintenance Intelligence & RCA</h2>
          <p className="text-sm text-[#737373] mt-1">AI-powered predictive maintenance and root cause analysis</p>
        </div>
        <Button leftIcon={<Plus size={16} />} onClick={() => setNewWOOpen(true)}>New work order</Button>
      </motion.div>

      {/* KPI cards */}
      <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {maintenanceKPIs.map((kpi) => (
          <motion.div key={kpi.metric} variants={fadeUp}>
            <Card>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] text-[#737373] leading-tight">{kpi.metric}</p>
                {kpi.trend === 'up'
                  ? <TrendingUp size={14} className="text-[#14532d]" />
                  : <TrendingDown size={14} className="text-[#14532d]" />
                }
              </div>
              <p className="text-2xl font-bold text-[#222222]">
                {kpi.value}<span className="text-sm font-normal text-[#737373] ml-1">{kpi.unit}</span>
              </p>
              <Badge
                variant={kpi.change.startsWith('-') && kpi.metric.includes('Downtime')
                  ? 'emerald'
                  : kpi.change.startsWith('+') && kpi.metric.includes('Compliance')
                    ? 'emerald'
                    : kpi.change.startsWith('-') && kpi.metric.includes('Repair')
                      ? 'emerald'
                      : 'emerald'}
                className="mt-2"
              >
                {kpi.change}
              </Badge>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Predictive alerts */}
      <motion.div variants={fadeUp}>
        <Card padding="none" className="overflow-hidden">
          <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center">
                <Zap size={16} className="text-red-600" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#222222]">AI Predictive Alerts</h3>
                <p className="text-xs text-[#737373]">{alerts.length} active recommendations</p>
              </div>
            </div>
            {alerts.length > 0 && <Badge variant="red" dot>{alerts.filter(a => a.severity === 'critical').length} critical</Badge>}
          </div>
          <AnimatePresence initial={false}>
            {alerts.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#737373]">
                <Check size={24} className="mx-auto text-[#14532d] mb-2" />
                All alerts acknowledged — no active recommendations
              </div>
            ) : (
              <div className="divide-y divide-[#f6f3ee]">
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={{ duration: 0.2 }}
                    className="px-6 py-4 hover:bg-[#fafaf7] transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'w-9 h-9 rounded-xl flex items-center justify-center shrink-0',
                        alert.severity === 'critical' && 'bg-red-50',
                        alert.severity === 'high' && 'bg-[#fef3e2]',
                        alert.severity === 'medium' && 'bg-amber-50',
                        alert.severity === 'low' && 'bg-blue-50',
                      )}>
                        <AlertTriangle size={16} className={cn(
                          alert.severity === 'critical' && 'text-red-600',
                          alert.severity === 'high' && 'text-[#c65d07]',
                          alert.severity === 'medium' && 'text-amber-600',
                          alert.severity === 'low' && 'text-blue-600',
                        )} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-sm font-semibold text-[#222222]">{alert.asset}</span>
                          <Badge variant={alert.severity === 'critical' ? 'red' : alert.severity === 'high' ? 'orange' : alert.severity === 'medium' ? 'amber' : 'blue'} dot>
                            {alert.severity}
                          </Badge>
                          <Badge variant={alert.type === 'predictive' ? 'purple' : alert.type === 'compliance' ? 'emerald' : 'blue'}>
                            {alert.type}
                          </Badge>
                          <span className="text-xs text-[#a3a3a3] ml-auto">Confidence: {alert.confidence}%</span>
                        </div>
                        <p className="text-sm text-[#525252] mb-2">{alert.message}</p>
                        <div className="flex items-center gap-2">
                          <ChevronRight size={12} className="text-[#14532d]" />
                          <p className="text-xs text-[#14532d] font-medium">{alert.suggestedAction}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="h-7 px-3 text-xs border border-[#ddd5c8] rounded-lg text-[#222222] hover:bg-[#f6f3ee] transition-colors flex items-center gap-1"
                        >
                          <Check size={11} /> Acknowledge
                        </button>
                        <button
                          onClick={() => createWOFromAlert(alert)}
                          className="h-7 px-3 text-xs bg-[#14532d] text-white rounded-lg hover:bg-[#166534] transition-colors flex items-center gap-1"
                        >
                          <Plus size={11} /> Create WO
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={fadeUp}>
          <Card>
            <h3 className="text-sm font-semibold text-[#222222] mb-1">Failure Mode Trend</h3>
            <p className="text-xs text-[#737373] mb-4">Monthly breakdown by failure category</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={failureTrend}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 11 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="mechanical" fill="#14532d" radius={[3, 3, 0, 0]} name="Mechanical" />
                <Bar dataKey="electrical" fill="#c65d07" radius={[3, 3, 0, 0]} name="Electrical" />
                <Bar dataKey="process" fill="#3b82f6" radius={[3, 3, 0, 0]} name="Process" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card>
            <h3 className="text-sm font-semibold text-[#222222] mb-1">MTBF by Asset</h3>
            <p className="text-xs text-[#737373] mb-4">Mean time between failures (hours) vs target</p>
            <div className="space-y-3">
              {mtbfData.map((item) => (
                <div key={item.asset}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#525252] truncate flex-1">{item.asset}</span>
                    <span className="text-xs font-medium text-[#222222] ml-3">{item.mtbf.toLocaleString()}h</span>
                  </div>
                  <div className="h-2 bg-[#f6f3ee] rounded-full overflow-hidden">
                    <motion.div
                      className={cn('h-full rounded-full', item.mtbf >= item.target ? 'bg-[#14532d]' : 'bg-amber-500')}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (item.mtbf / 6000) * 100)}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Work orders table */}
      <motion.div variants={fadeUp}>
        <Card padding="none" className="overflow-hidden">
          <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-sm font-semibold text-[#222222]">Work Orders</h3>
            <div className="flex items-center gap-3 flex-wrap">
              <Input
                placeholder="Search work orders…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftElement={<Search size={13} />}
                className="h-8 text-xs w-44"
              />
              <div className="flex gap-1.5">
                {['all', 'open', 'in-progress', 'completed'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={cn(
                      'h-7 px-2.5 rounded-lg text-xs font-medium border transition-all capitalize',
                      statusFilter === s
                        ? 'bg-[#14532d] text-white border-[#14532d]'
                        : 'bg-white text-[#525252] border-[#ddd5c8] hover:bg-[#f6f3ee]'
                    )}
                  >
                    {s === 'all' ? 'All' : s === 'in-progress' ? 'In Progress' : s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#f6f3ee] bg-[#fafaf7]">
                  {['Work Order', 'Asset', 'Description', 'Priority', 'Status', 'Assignee', 'Due Date', 'RCA', ''].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#737373] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f6f3ee]">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-sm text-[#737373]">
                      No work orders match your filters
                    </td>
                  </tr>
                ) : filtered.map((wo) => (
                  <tr
                    key={wo.id}
                    className="hover:bg-[#fafaf7] transition-colors group cursor-pointer"
                    onClick={() => setSelectedWO(wo)}
                  >
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono text-[#14532d]">{wo.id}</span>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-[#222222]">{wo.asset}</td>
                    <td className="px-4 py-3 text-xs text-[#737373] max-w-[200px] truncate">{wo.description}</td>
                    <td className="px-4 py-3">
                      <Badge variant={wo.priority === 'critical' ? 'red' : wo.priority === 'high' ? 'orange' : wo.priority === 'medium' ? 'amber' : 'default'} dot>
                        {wo.priority}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          wo.status === 'open' && 'bg-amber-500',
                          wo.status === 'in-progress' && 'bg-blue-500',
                          wo.status === 'completed' && 'bg-[#14532d]',
                        )} />
                        <span className="text-xs capitalize text-[#525252]">{wo.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-[#f6f3ee] border border-[#ede8df] flex items-center justify-center">
                          <User size={10} className="text-[#737373]" />
                        </div>
                        <span className="text-xs text-[#737373]">{wo.assignee}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#737373] whitespace-nowrap">{formatDate(wo.dueDate)}</td>
                    <td className="px-4 py-3">
                      {wo.rca ? (
                        <Badge variant="emerald" dot>RCA available</Badge>
                      ) : (
                        <span className="text-xs text-[#a3a3a3]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      <Dropdown
                        trigger={
                          <button className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-[#737373] hover:bg-[#f6f3ee] transition-all">
                            <MoreVertical size={14} />
                          </button>
                        }
                        items={[
                          { icon: <User size={14} />, label: 'View details', onClick: () => setSelectedWO(wo) },
                          { icon: <Zap size={14} />, label: 'Run RCA analysis', onClick: () => startRCA(wo), disabled: !!wo.rca },
                          { icon: <UserCheck size={14} />, label: 'Assign to engineer', onClick: () => { setAssignModal(wo); setAssignee(wo.assignee === 'Unassigned' ? '' : wo.assignee) } },
                          { divider: true },
                          {
                            icon: <XCircle size={14} />,
                            label: wo.status === 'completed' ? 'Already closed' : 'Close work order',
                            destructive: wo.status !== 'completed',
                            disabled: wo.status === 'completed',
                            onClick: () => setCloseConfirm(wo),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Work Order Detail Modal */}
      {selectedWO && (
        <Modal open={!!selectedWO} onClose={() => setSelectedWO(null)} title={selectedWO.id} size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Asset', value: selectedWO.asset },
                { label: 'Priority', value: selectedWO.priority },
                { label: 'Status', value: selectedWO.status },
                { label: 'Assignee', value: selectedWO.assignee },
                { label: 'Due Date', value: formatDate(selectedWO.dueDate) },
                { label: 'Failure Mode', value: selectedWO.failureMode },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df]">
                  <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-[#222222] capitalize">{item.value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Description</p>
              <p className="text-sm text-[#525252] bg-[#f6f3ee] rounded-xl p-4">{selectedWO.description}</p>
            </div>
            {selectedWO.rca && (
              <div>
                <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Root Cause Analysis</p>
                <div className="bg-[#dcfce7] border border-[#14532d]/20 rounded-xl p-4">
                  <p className="text-sm text-[#222222]">{selectedWO.rca}</p>
                </div>
              </div>
            )}
            <div className="flex gap-2 pt-1">
              {!selectedWO.rca && (
                <Button size="sm" variant="secondary" leftIcon={<Zap size={14} />} onClick={() => { startRCA(selectedWO); setSelectedWO(null) }}>
                  Run RCA Analysis
                </Button>
              )}
              {selectedWO.status !== 'completed' && (
                <Button size="sm" variant="secondary" leftIcon={<UserCheck size={14} />} onClick={() => { setAssignModal(selectedWO); setSelectedWO(null) }}>
                  Reassign
                </Button>
              )}
              {selectedWO.status !== 'completed' && (
                <Button size="sm" variant="destructive" leftIcon={<XCircle size={14} />} onClick={() => { setCloseConfirm(selectedWO); setSelectedWO(null) }}>
                  Close WO
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* RCA modal */}
      {rcaModal && (
        <Modal open={!!rcaModal} onClose={() => setRcaModal(null)} title={`RCA — ${rcaModal.id}`} size="lg">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="emerald" dot>Analysis complete</Badge>
              <Badge variant="default">{rcaModal.asset}</Badge>
            </div>
            <div className="bg-[#dcfce7] border border-[#14532d]/20 rounded-xl p-4">
              <p className="text-xs font-semibold text-[#14532d] uppercase tracking-wide mb-2">Root Cause Finding</p>
              <p className="text-sm text-[#222222]">
                {workOrders.find(w => w.id === rcaModal.id)?.rca ?? rcaModal.rca}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df]">
                <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">Failure mode</p>
                <p className="text-sm font-medium text-[#222222]">{rcaModal.failureMode}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#f6f3ee] border border-[#ede8df]">
                <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">Asset</p>
                <p className="text-sm font-medium text-[#222222]">{rcaModal.asset}</p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">Recommended action</p>
              <p className="text-sm text-[#222222]">{rcaModal.description}</p>
            </div>
          </div>
        </Modal>
      )}

      {/* Assign Modal */}
      {assignModal && (
        <Modal
          open={!!assignModal}
          onClose={() => setAssignModal(null)}
          title="Assign Work Order"
          description={`Assign ${assignModal.id} to an engineer`}
          size="sm"
          footer={
            <>
              <button onClick={() => setAssignModal(null)} className="h-9 px-4 rounded-xl text-sm border border-[#ddd5c8] text-[#222222] hover:bg-[#f6f3ee] transition-colors">Cancel</button>
              <Button onClick={() => assignWorkOrder(assignModal)} disabled={!assignee.trim()}>Assign</Button>
            </>
          }
        >
          <div className="space-y-3">
            <Input
              label="Engineer name"
              placeholder="e.g. R. Sharma"
              value={assignee}
              onChange={e => setAssignee(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {['R. Sharma', 'M. Patel', 'S. Kumar', 'A. Singh', 'P. Gupta'].map(name => (
                <button
                  key={name}
                  onClick={() => setAssignee(name)}
                  className={cn(
                    'h-7 px-3 rounded-lg text-xs border transition-all',
                    assignee === name
                      ? 'bg-[#14532d] text-white border-[#14532d]'
                      : 'bg-white text-[#525252] border-[#ddd5c8] hover:bg-[#f6f3ee]'
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* Close Confirm */}
      <ConfirmDialog
        open={!!closeConfirm}
        onClose={() => setCloseConfirm(null)}
        onConfirm={() => closeWorkOrder(closeConfirm!)}
        title="Close work order?"
        description={`This will mark ${closeConfirm?.id} as completed. This action cannot be undone.`}
        confirmLabel="Close work order"
        confirmVariant="destructive"
      />

      {/* New Work Order Modal */}
      <Modal
        open={newWOOpen}
        onClose={() => setNewWOOpen(false)}
        title="Create Work Order"
        description="Log a new maintenance activity"
        size="md"
        footer={
          <>
            <button onClick={() => setNewWOOpen(false)} className="h-9 px-4 rounded-xl text-sm border border-[#ddd5c8] text-[#222222] hover:bg-[#f6f3ee] transition-colors">Cancel</button>
            <Button onClick={createWorkOrder} disabled={!newWO.asset || !newWO.description}>Create work order</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Asset / Equipment" placeholder="e.g. Pump P-2041" value={newWO.asset} onChange={e => setNewWO(p => ({ ...p, asset: e.target.value }))} />
          <Input label="Description" placeholder="Brief description of the maintenance task" value={newWO.description} onChange={e => setNewWO(p => ({ ...p, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-[#222222] mb-1.5 block">Priority</label>
              <select
                className="w-full h-10 rounded-xl border border-[#ddd5c8] bg-white px-3.5 text-sm text-[#222222] focus:border-[#14532d] outline-none"
                value={newWO.priority}
                onChange={e => setNewWO(p => ({ ...p, priority: e.target.value }))}
              >
                {['low', 'medium', 'high', 'critical'].map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] mb-1.5 block">Assignee</label>
              <select
                className="w-full h-10 rounded-xl border border-[#ddd5c8] bg-white px-3.5 text-sm text-[#222222] focus:border-[#14532d] outline-none"
                value={newWO.assignee}
                onChange={e => setNewWO(p => ({ ...p, assignee: e.target.value }))}
              >
                <option value="">Unassigned</option>
                {['R. Sharma', 'M. Patel', 'S. Kumar', 'A. Singh', 'P. Gupta'].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
