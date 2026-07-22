import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useProfileStore } from '@/store/profileStore'
import { usePlantStore } from '@/store/plantStore'
import {
  FileText, Network, Bot, Wrench, ShieldCheck, BookOpen,
  BarChart3, ArrowRight, TrendingUp, TrendingDown, AlertTriangle,
  Clock, CheckCircle2, Activity
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import {
  overviewStats, documentTrend, queryTrend,
  documentCategories, mockAlerts, mockWorkOrders
} from '@/data/mockData'
import { cn } from '@/lib/utils'
import { formatDateTime } from '@/lib/utils'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

const statCards = [
  {
    label: 'Documents Indexed',
    value: overviewStats.documentsIndexed.toLocaleString('en-IN'),
    change: '+234',
    trend: 'up',
    icon: FileText,
    link: '/dashboard/documents',
    color: 'emerald',
  },
  {
    label: 'Queries Answered',
    value: overviewStats.queriesAnswered.toLocaleString('en-IN'),
    change: '+91',
    trend: 'up',
    icon: Bot,
    link: '/dashboard/copilot',
    color: 'orange',
  },
  {
    label: 'Knowledge Nodes',
    value: overviewStats.knowledgeNodes.toLocaleString('en-IN'),
    change: '+1.2k',
    trend: 'up',
    icon: Network,
    link: '/dashboard/knowledge-graph',
    color: 'blue',
  },
  {
    label: 'Compliance Score',
    value: `${overviewStats.complianceScore}%`,
    change: '+1.4%',
    trend: 'up',
    icon: ShieldCheck,
    link: '/dashboard/compliance',
    color: 'purple',
  },
  {
    label: 'Open Work Orders',
    value: overviewStats.openWorkOrders.toString(),
    change: '+3',
    trend: 'neutral',
    icon: Wrench,
    link: '/dashboard/maintenance',
    color: 'amber',
  },
  {
    label: 'Critical Alerts',
    value: overviewStats.criticalAlerts.toString(),
    change: '-2',
    trend: 'down-good',
    icon: AlertTriangle,
    link: '/dashboard/maintenance',
    color: 'red',
  },
]

const alertSeverityBadge: Record<string, 'red' | 'orange' | 'amber' | 'blue' | 'default'> = {
  critical: 'red',
  high: 'orange',
  medium: 'amber',
  low: 'blue',
}

const alertTypeBadge: Record<string, 'purple' | 'emerald' | 'blue' | 'default'> = {
  predictive: 'purple',
  compliance: 'emerald',
  knowledge: 'blue',
}

const colorMap: Record<string, string> = {
  emerald: '#14532d',
  orange: '#c65d07',
  blue: '#3b82f6',
  purple: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
}

export function Overview() {
  const { profile } = useProfileStore()
  const { selectedPlant } = usePlantStore()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  // Extract first name only
  const firstName = profile.name.split(' ')[0]

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-[1280px]"
    >
      {/* Welcome banner */}
      <motion.div variants={fadeUp} className="bg-[#14532d] rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-bold mb-1">{greeting}, {firstName}</h2>
              <p className="text-white/70 text-sm">
                {selectedPlant} · {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-center">
                <p className="text-xl font-bold">{overviewStats.criticalAlerts}</p>
                <p className="text-[10px] text-white/60">Critical alerts</p>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-center">
                <p className="text-xl font-bold">{overviewStats.openWorkOrders}</p>
                <p className="text-[10px] text-white/60">Open work orders</p>
              </div>
              <div className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-center">
                <p className="text-xl font-bold">{overviewStats.avgQueryTime}m</p>
                <p className="text-[10px] text-white/60">Avg. query time</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <Link to={stat.link}>
              <Card hover className="h-full">
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${colorMap[stat.color]}15` }}
                  >
                    <stat.icon size={17} style={{ color: colorMap[stat.color] }} />
                  </div>
                  <span className={cn(
                    'text-xs font-medium flex items-center gap-0.5',
                    stat.trend === 'up' && 'text-[#14532d]',
                    stat.trend === 'down-good' && 'text-[#14532d]',
                    stat.trend === 'neutral' && 'text-[#737373]',
                    stat.trend === 'down-bad' && 'text-red-600',
                  )}>
                    {stat.trend === 'up' && <TrendingUp size={12} />}
                    {stat.trend === 'down-good' && <TrendingDown size={12} />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#222222] mb-0.5">{stat.value}</p>
                <p className="text-[11px] text-[#737373] leading-tight">{stat.label}</p>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div variants={fadeUp} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-semibold text-[#222222]">Document Ingestion Trend</h3>
                <p className="text-xs text-[#737373] mt-0.5">Cumulative documents indexed per month</p>
              </div>
              <Badge variant="emerald" dot>Live</Badge>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={documentTrend}>
                <defs>
                  <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14532d" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#14532d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#a3a3a3' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 12 }}
                  cursor={{ stroke: '#14532d', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area type="monotone" dataKey="count" stroke="#14532d" strokeWidth={2} fill="url(#emeraldGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        <motion.div variants={fadeUp}>
          <Card className="h-full flex flex-col">
            <div className="mb-5">
              <h3 className="text-base font-semibold text-[#222222]">Document Categories</h3>
              <p className="text-xs text-[#737373] mt-0.5">By document type</p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={documentCategories} dataKey="count" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2}>
                    {documentCategories.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ede8df', borderRadius: 10, fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5 mt-2">
              {documentCategories.slice(0, 4).map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs text-[#737373] flex-1 truncate">{cat.name}</span>
                  <span className="text-xs font-medium text-[#222222]">{cat.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Alerts & Work Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active Alerts */}
        <motion.div variants={fadeUp}>
          <Card padding="none" className="overflow-hidden">
            <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#222222]">Active Alerts</h3>
                <p className="text-xs text-[#737373] mt-0.5">AI-generated recommendations</p>
              </div>
              <Link to="/dashboard/maintenance" className="text-xs text-[#14532d] font-medium hover:underline flex items-center gap-1">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-[#f6f3ee]">
              {mockAlerts.slice(0, 4).map((alert) => (
                <div key={alert.id} className="px-6 py-3.5 hover:bg-[#fafaf7] transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                      alert.severity === 'critical' && 'bg-red-50',
                      alert.severity === 'high' && 'bg-[#fef3e2]',
                      alert.severity === 'medium' && 'bg-amber-50',
                      alert.severity === 'low' && 'bg-blue-50',
                    )}>
                      <AlertTriangle size={15} className={cn(
                        alert.severity === 'critical' && 'text-red-600',
                        alert.severity === 'high' && 'text-[#c65d07]',
                        alert.severity === 'medium' && 'text-amber-600',
                        alert.severity === 'low' && 'text-blue-600',
                      )} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className="text-xs font-semibold text-[#222222]">{alert.asset}</span>
                        <Badge variant={alertSeverityBadge[alert.severity]} dot>{alert.severity}</Badge>
                        <Badge variant={alertTypeBadge[alert.type]}>{alert.type}</Badge>
                      </div>
                      <p className="text-xs text-[#737373] leading-snug">{alert.message}</p>
                    </div>
                    <span className="text-[10px] text-[#a3a3a3] shrink-0">{alert.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Work Orders */}
        <motion.div variants={fadeUp}>
          <Card padding="none" className="overflow-hidden">
            <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#222222]">Recent Work Orders</h3>
                <p className="text-xs text-[#737373] mt-0.5">Maintenance activities</p>
              </div>
              <Link to="/dashboard/maintenance" className="text-xs text-[#14532d] font-medium hover:underline flex items-center gap-1">
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-[#f6f3ee]">
              {mockWorkOrders.slice(0, 4).map((wo) => (
                <div key={wo.id} className="px-6 py-3.5 hover:bg-[#fafaf7] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-2 h-2 rounded-full shrink-0',
                      wo.status === 'open' && 'bg-amber-500',
                      wo.status === 'in-progress' && 'bg-blue-500',
                      wo.status === 'completed' && 'bg-[#14532d]',
                    )} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-0.5">
                        <span className="text-xs font-mono text-[#737373]">{wo.id}</span>
                        <span className="text-xs font-medium text-[#222222] truncate">{wo.asset}</span>
                      </div>
                      <p className="text-xs text-[#737373] truncate">{wo.description}</p>
                    </div>
                    <Badge variant={
                      wo.priority === 'critical' ? 'red' :
                      wo.priority === 'high' ? 'orange' :
                      wo.priority === 'medium' ? 'amber' : 'default'
                    }>{wo.priority}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div variants={fadeUp}>
        <h3 className="text-sm font-semibold text-[#222222] mb-3">Quick actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: Bot, label: 'Ask AI Copilot', desc: 'Query your knowledge base', link: '/dashboard/copilot', color: 'orange' },
            { icon: FileText, label: 'Upload Document', desc: 'Add to knowledge base', link: '/dashboard/documents', color: 'emerald' },
            { icon: Wrench, label: 'New Work Order', desc: 'Log maintenance task', link: '/dashboard/maintenance', color: 'blue' },
            { icon: ShieldCheck, label: 'Compliance Check', desc: 'Review regulatory status', link: '/dashboard/compliance', color: 'purple' },
          ].map((action) => (
            <Link key={action.label} to={action.link}>
              <Card hover className="h-full">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${colorMap[action.color]}15` }}
                >
                  <action.icon size={17} style={{ color: colorMap[action.color] }} />
                </div>
                <p className="text-sm font-semibold text-[#222222] mb-0.5">{action.label}</p>
                <p className="text-xs text-[#737373]">{action.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
