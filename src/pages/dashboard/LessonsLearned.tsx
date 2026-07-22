import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen, AlertTriangle, Search, ChevronRight,
  Users, TrendingUp, Lightbulb, BookMarked, Zap, Plus, Save
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { mockLessons } from '@/data/mockData'
import { useToast } from '@/store/toastStore'
import { cn, formatDate } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const categoryColors: Record<string, { bg: string; text: string; badge: any }> = {
  Mechanical: { bg: '#dcfce7', text: '#14532d', badge: 'emerald' as const },
  'Rotating Equipment': { bg: '#eff6ff', text: '#1d4ed8', badge: 'blue' as const },
  Process: { bg: '#fef3e2', text: '#c65d07', badge: 'orange' as const },
  Safety: { bg: '#fef2f2', text: '#dc2626', badge: 'red' as const },
}

const severityBadge = {
  critical: 'red' as const,
  high: 'orange' as const,
  medium: 'amber' as const,
  low: 'blue' as const,
}

const industryPatterns = [
  { pattern: 'Mechanical Seal Failures in High-Temperature Service', occurrences: 47, industries: 'Steel, Petrochemical', source: 'NASSCOM-EY 2024 Safety Database', risk: 'high' },
  { pattern: 'Rotor Imbalance from Process Contamination', occurrences: 32, industries: 'Oil & Gas, Power', source: 'OGP Report 2023', risk: 'critical' },
  { pattern: 'ESD Valve Corrosion in Humid Environments', occurrences: 28, industries: 'Chemical, FMCG', source: 'Industry Safety Bulletin #144', risk: 'high' },
  { pattern: 'Cooling Water Treatment Failures Cascade', occurrences: 61, industries: 'All industries', source: 'BIS Research 2024', risk: 'medium' },
]

export function LessonsLearned() {
  const [lessons, setLessons] = useState(mockLessons)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [selected, setSelected] = useState<typeof mockLessons[0] | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [newLesson, setNewLesson] = useState({ title: '', category: 'Mechanical', severity: 'medium', rootCause: '', lessons: '', relatedAssets: '' })
  const { success } = useToast()

  const filtered = lessons.filter(l => {
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.category.toLowerCase().includes(search.toLowerCase()) ||
      l.relatedAssets.some(a => a.toLowerCase().includes(search.toLowerCase()))
    const matchCategory = categoryFilter === 'all' || l.category === categoryFilter
    return matchSearch && matchCategory
  })

  const categories = ['all', ...new Set(lessons.map(l => l.category))]

  async function runPatternScan() {
    setScanning(true)
    await new Promise(r => setTimeout(r, 2000))
    setScanning(false)
    success('Pattern scan complete', `Analysed ${lessons.reduce((a, l) => a + l.occurrences, 0)} incidents. 4 industry-wide patterns still active.`)
  }

  function addLesson() {
    if (!newLesson.title || !newLesson.rootCause) return
    const id = `ll-${Date.now()}`
    setLessons(prev => [{
      id,
      title: newLesson.title,
      incident: `INC-2025-${String(prev.length + 10).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      severity: newLesson.severity as any,
      category: newLesson.category,
      rootCause: newLesson.rootCause,
      lessons: newLesson.lessons.split('\n').filter(Boolean),
      relatedAssets: newLesson.relatedAssets.split(',').map(s => s.trim()).filter(Boolean),
      occurrences: 1,
      preventedBy: 'New entry',
    }, ...prev])
    setAddOpen(false)
    setNewLesson({ title: '', category: 'Mechanical', severity: 'medium', rootCause: '', lessons: '', relatedAssets: '' })
    success('Lesson added', 'New lesson has been saved to the knowledge base.')
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Lessons Learned & Failure Intelligence</h2>
          <p className="text-sm text-[#737373] mt-1">
            {lessons.length} lessons · {lessons.reduce((a, l) => a + l.occurrences, 0)} combined incidents analysed
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="emerald" dot>Industry patterns active</Badge>
          <Button size="sm" variant="secondary" leftIcon={<Zap size={14} />} loading={scanning} onClick={runPatternScan}>
            {scanning ? 'Scanning…' : 'Run pattern scan'}
          </Button>
          <Button size="sm" leftIcon={<Plus size={14} />} onClick={() => setAddOpen(true)}>
            Add lesson
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Lessons captured', value: lessons.length.toString(), icon: BookOpen, color: '#14532d' },
          { label: 'Total incidents analysed', value: lessons.reduce((a, l) => a + l.occurrences, 0).toString(), icon: AlertTriangle, color: '#c65d07' },
          { label: 'Patterns identified', value: '23', icon: TrendingUp, color: '#7c3aed' },
          { label: 'Prevented recurrences', value: '8', icon: Lightbulb, color: '#0d9488' },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <Card>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={17} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-bold text-[#222222]">{stat.value}</p>
              <p className="text-xs text-[#737373] mt-0.5">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Industry patterns alert */}
      <motion.div variants={fadeUp}>
        <Card padding="none" className="overflow-hidden border-[#c65d07]/20">
          <div className="px-6 py-4 border-b border-[#f6f3ee] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#fef3e2] flex items-center justify-center">
                <Zap size={16} className="text-[#c65d07]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#222222]">Active Industry-Wide Patterns</h3>
                <p className="text-xs text-[#737373]">Cross-referenced with external safety databases — 4 patterns match your plant profile</p>
              </div>
            </div>
            <Badge variant="orange" dot>4 active</Badge>
          </div>
          <div className="divide-y divide-[#f6f3ee]">
            {industryPatterns.map((p, i) => (
              <div key={i} className="px-6 py-3.5 hover:bg-[#fafaf7] transition-colors flex items-start gap-4">
                <div className={cn(
                  'w-2 h-2 rounded-full mt-2 shrink-0',
                  p.risk === 'critical' ? 'bg-red-500' : p.risk === 'high' ? 'bg-[#c65d07]' : 'bg-amber-500'
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#222222] mb-0.5">{p.pattern}</p>
                  <p className="text-xs text-[#737373]">{p.occurrences} industry incidents · {p.industries} · Source: {p.source}</p>
                </div>
                <Badge variant={p.risk === 'critical' ? 'red' : p.risk === 'high' ? 'orange' : 'amber'}>{p.risk}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]" />
          <input
            placeholder="Search lessons, assets, categories…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 pl-8 pr-3 rounded-xl border border-[#ddd5c8] text-sm bg-white focus:border-[#14532d] outline-none w-56"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'h-8 px-3 rounded-lg text-xs font-medium border transition-all capitalize',
                categoryFilter === cat
                  ? 'bg-[#14532d] text-white border-[#14532d]'
                  : 'bg-white text-[#525252] border-[#ddd5c8] hover:bg-[#f6f3ee]'
              )}
            >
              {cat === 'all' ? 'All categories' : cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Lessons cards */}
      <motion.div variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((lesson) => {
          const catConfig = categoryColors[lesson.category] ?? { bg: '#f6f3ee', text: '#525252', badge: 'default' as const }

          return (
            <motion.div key={lesson.id} variants={fadeUp}>
              <Card
                hover
                className="cursor-pointer h-full"
                onClick={() => setSelected(lesson)}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant={catConfig.badge}>{lesson.category}</Badge>
                    <Badge variant={severityBadge[lesson.severity as keyof typeof severityBadge]} dot>{lesson.severity}</Badge>
                  </div>
                  <span className="text-xs text-[#a3a3a3] shrink-0">{formatDate(lesson.date)}</span>
                </div>

                <h3 className="text-sm font-semibold text-[#222222] mb-2 leading-snug">{lesson.title}</h3>

                <div className="flex items-center gap-1.5 mb-3">
                  <BookMarked size={12} className="text-[#737373]" />
                  <span className="text-xs text-[#737373] font-mono">{lesson.incident}</span>
                </div>

                <div className="bg-[#f6f3ee] rounded-xl p-3 mb-3">
                  <p className="text-[10px] text-[#737373] uppercase tracking-wide mb-1">Root cause</p>
                  <p className="text-xs text-[#525252] leading-relaxed">{lesson.rootCause}</p>
                </div>

                <div className="space-y-1.5 mb-4">
                  {lesson.lessons.map((l, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <ChevronRight size={12} className="text-[#14532d] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#525252] leading-snug">{l}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#f6f3ee]">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <AlertTriangle size={11} className="text-[#c65d07]" />
                      <span className="text-xs text-[#737373]">{lesson.occurrences} occurrences</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={11} className="text-[#737373]" />
                      <span className="text-xs text-[#737373]">{lesson.relatedAssets.length} assets</span>
                    </div>
                  </div>
                  <Badge variant="emerald">Prevented by: {lesson.preventedBy.split(' ').slice(0, 2).join(' ')}…</Badge>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Detail Modal */}
      {selected && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title={selected.title} size="lg">
          <div className="space-y-5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={categoryColors[selected.category]?.badge ?? 'default'}>{selected.category}</Badge>
              <Badge variant={severityBadge[selected.severity as keyof typeof severityBadge]} dot>{selected.severity}</Badge>
              <Badge variant="default">Incident: {selected.incident}</Badge>
              <span className="text-xs text-[#737373] ml-auto">{formatDate(selected.date)}</span>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-red-700 uppercase tracking-wide mb-1">Root Cause</p>
              <p className="text-sm text-[#222222]">{selected.rootCause}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Lessons Learned</p>
              <div className="space-y-2">
                {selected.lessons.map((l, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-[#dcfce7] border border-[#14532d]/15 rounded-xl">
                    <ChevronRight size={14} className="text-[#14532d] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#222222]">{l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Related Assets</p>
                <div className="flex flex-wrap gap-2">
                  {selected.relatedAssets.map(a => <Badge key={a} variant="default">{a}</Badge>)}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">Prevention</p>
                <Badge variant="emerald">{selected.preventedBy}</Badge>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Lesson Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Lesson Learned"
        description="Document a new failure lesson for the knowledge base"
        size="lg"
        footer={
          <>
            <button onClick={() => setAddOpen(false)} className="h-9 px-4 rounded-xl text-sm border border-[#ddd5c8] text-[#222222] hover:bg-[#f6f3ee] transition-colors">Cancel</button>
            <Button onClick={addLesson} disabled={!newLesson.title || !newLesson.rootCause} leftIcon={<Save size={14} />}>Save lesson</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Lesson title"
            placeholder="e.g. Seal failure in high-temperature pumps"
            value={newLesson.title}
            onChange={e => setNewLesson(p => ({ ...p, title: e.target.value }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-[#222222] mb-1.5 block">Category</label>
              <select
                className="w-full h-10 rounded-xl border border-[#ddd5c8] bg-white px-3.5 text-sm text-[#222222] focus:border-[#14532d] outline-none"
                value={newLesson.category}
                onChange={e => setNewLesson(p => ({ ...p, category: e.target.value }))}
              >
                {['Mechanical', 'Rotating Equipment', 'Process', 'Safety', 'Electrical', 'Instrumentation'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#222222] mb-1.5 block">Severity</label>
              <select
                className="w-full h-10 rounded-xl border border-[#ddd5c8] bg-white px-3.5 text-sm text-[#222222] focus:border-[#14532d] outline-none"
                value={newLesson.severity}
                onChange={e => setNewLesson(p => ({ ...p, severity: e.target.value }))}
              >
                {['low', 'medium', 'high', 'critical'].map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-[#222222] mb-1.5 block">Root cause</label>
            <textarea
              className="w-full rounded-xl border border-[#ddd5c8] bg-white px-3.5 py-3 text-sm text-[#222222] placeholder:text-[#a3a3a3] focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/10 outline-none resize-none min-h-[80px]"
              placeholder="Describe the root cause of the failure…"
              value={newLesson.rootCause}
              onChange={e => setNewLesson(p => ({ ...p, rootCause: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[#222222] mb-1.5 block">Lessons (one per line)</label>
            <textarea
              className="w-full rounded-xl border border-[#ddd5c8] bg-white px-3.5 py-3 text-sm text-[#222222] placeholder:text-[#a3a3a3] focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/10 outline-none resize-none min-h-[80px]"
              placeholder="Line 1: First lesson learned&#10;Line 2: Second lesson learned"
              value={newLesson.lessons}
              onChange={e => setNewLesson(p => ({ ...p, lessons: e.target.value }))}
            />
          </div>
          <Input
            label="Related assets (comma-separated)"
            placeholder="e.g. P-2041, P-2042, C-1102"
            value={newLesson.relatedAssets}
            onChange={e => setNewLesson(p => ({ ...p, relatedAssets: e.target.value }))}
          />
        </div>
      </Modal>
    </motion.div>
  )
}
