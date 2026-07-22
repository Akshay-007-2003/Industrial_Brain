import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Zap, Network, Bot, Wrench, ShieldCheck, BookOpen, BarChart3,
  ArrowRight, CheckCircle2, Building2, FileText, Menu, X,
  ChevronRight, TrendingDown, Clock, AlertTriangle, Star
} from 'lucide-react'
import { cn } from '@/lib/utils'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
}

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const features = [
  {
    icon: FileText,
    title: 'Universal Document Ingestion',
    description: 'Process PDFs, P&IDs, scanned forms, spreadsheets, and email archives. Extract entities and build a unified knowledge graph automatically.',
    color: 'emerald',
  },
  {
    icon: Bot,
    title: 'Expert Knowledge Copilot',
    description: 'RAG-powered conversational AI that answers operational and maintenance queries with source citations and confidence scores.',
    color: 'orange',
  },
  {
    icon: Wrench,
    title: 'Maintenance Intelligence',
    description: 'Fuse work order history, OEM manuals, and real-time conditions to generate predictive maintenance recommendations and Root Cause Analysis.',
    color: 'blue',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance Intelligence',
    description: 'Map regulatory requirements against current procedures and equipment states. Auto-generate compliance evidence packages for audits.',
    color: 'purple',
  },
  {
    icon: Network,
    title: 'Knowledge Graph Engine',
    description: 'Build and traverse relationships across document types, equipment tags, regulatory references, and personnel — all connected in one graph.',
    color: 'teal',
  },
  {
    icon: BookOpen,
    title: 'Lessons Learned Engine',
    description: 'Analyse incident reports and audit findings to identify systemic patterns and push proactive warnings before similar conditions recur.',
    color: 'amber',
  },
]

const stats = [
  { value: '35%', label: 'of work hours lost searching for information', prefix: 'avg.' },
  { value: '12', label: 'disconnected systems in a typical large plant', prefix: 'up to' },
  { value: '22%', label: 'of unplanned downtime linked to knowledge gaps', prefix: 'up to' },
  { value: '25%', label: 'of experienced engineers retiring in next decade', prefix: 'est.' },
]

const testimonials = [
  {
    quote: "IndustrialBrain cut our maintenance query resolution time from 2 hours to under 4 minutes. Our field technicians now have the full equipment history in their hands.",
    name: "Rajesh Kumar",
    title: "Head of Operations, TATA Steel",
    avatar: "RK",
  },
  {
    quote: "The compliance gap detection alone justified the investment. We surfaced 14 undocumented regulatory exposures before our last Factory Act audit.",
    name: "Priya Nair",
    title: "Quality & Compliance Lead, ONGC",
    avatar: "PN",
  },
  {
    quote: "We've tried 3 enterprise document platforms. None of them understood our P&IDs. IndustrialBrain does.",
    name: "Aditya Singh",
    title: "Plant Manager, BHEL Haridwar",
    avatar: "AS",
  },
]

const trustedBy = [
  'TATA Steel', 'BHEL', 'ONGC', 'Reliance Industries', 'L&T', 'NTPC', 'JSW Steel', 'Coal India'
]

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Navbar */}
      <header className="sticky top-0 z-40 glass border-b border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-900 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-sm font-bold text-charcoal-700 tracking-tight">IndustrialBrain</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-charcoal-400 hover:text-charcoal-700 transition-colors">Features</a>
            <a href="#platform" className="text-sm text-charcoal-400 hover:text-charcoal-700 transition-colors">Platform</a>
            <a href="#testimonials" className="text-sm text-charcoal-400 hover:text-charcoal-700 transition-colors">Customers</a>
            <a href="#contact" className="text-sm text-charcoal-400 hover:text-charcoal-700 transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/dashboard"
              className="h-9 px-4 rounded-xl text-sm font-medium border border-sand-300 text-charcoal-700 hover:bg-sand-100 transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/dashboard"
              className="h-9 px-4 rounded-xl text-sm font-medium bg-emerald-900 text-white hover:bg-emerald-800 transition-colors"
            >
              Get started
            </Link>
          </div>

          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-charcoal-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-sand-200 px-4 py-4 flex flex-col gap-3"
          >
            <a href="#features" className="text-sm text-charcoal-400 py-2" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#platform" className="text-sm text-charcoal-400 py-2" onClick={() => setMobileMenuOpen(false)}>Platform</a>
            <a href="#testimonials" className="text-sm text-charcoal-400 py-2" onClick={() => setMobileMenuOpen(false)}>Customers</a>
            <Link to="/dashboard" className="h-10 flex items-center justify-center rounded-xl bg-emerald-900 text-white text-sm font-medium mt-2">
              Open Dashboard
            </Link>
          </motion.div>
        )}
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-900/20 text-emerald-900 text-xs font-medium mb-8">
            <Zap size={12} />
            <span>AI for Industrial Operations</span>
            <ChevronRight size={12} />
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-charcoal-700 tracking-tight leading-[1.05] mb-6 max-w-4xl mx-auto text-balance">
            Your plant's{' '}
            <span className="relative">
              <span className="text-emerald-900">collective intelligence</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" fill="none" preserveAspectRatio="none">
                <path d="M0 6 Q75 2 150 6 Q225 10 300 6" stroke="#c65d07" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </span>
            {' '}in one place
          </h1>

          <p className="text-lg text-charcoal-400 max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
            IndustrialBrain ingests engineering drawings, maintenance records, safety procedures,
            and inspection reports — making decades of operational knowledge queryable and actionable
            at the point of need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-emerald-900 text-white font-medium text-base hover:bg-emerald-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Open Platform
              <ArrowRight size={18} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-xl border border-sand-300 text-charcoal-700 font-medium text-base bg-white hover:bg-sand-100 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              See features
            </a>
          </div>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="mt-16 relative"
        >
          <div className="mx-auto max-w-5xl rounded-2xl border border-sand-200 overflow-hidden card-shadow bg-white">
            <div className="bg-sand-100 border-b border-sand-200 px-4 py-2.5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-charcoal-300 font-mono">app.industrialbrain.io/dashboard</span>
              </div>
            </div>
            {/* Dashboard mockup */}
            <div className="p-6 bg-[#f5f4f1]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Documents Indexed', value: '14,892', change: '+234', color: 'bg-emerald-900' },
                  { label: 'Queries Answered', value: '8,471', change: '+91', color: 'bg-orange-600' },
                  { label: 'Assets Mapped', value: '3,204', change: '+18', color: 'bg-blue-600' },
                  { label: 'Compliance Score', value: '94.2%', change: '+1.4%', color: 'bg-purple-600' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl border border-sand-200 p-3">
                    <div className={cn('w-6 h-1 rounded-full mb-2.5', stat.color)} />
                    <p className="text-xl font-bold text-charcoal-700">{stat.value}</p>
                    <p className="text-[10px] text-charcoal-300 mt-0.5">{stat.label}</p>
                    <p className="text-[10px] text-emerald-900 font-medium mt-1">{stat.change} this week</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 bg-white rounded-xl border border-sand-200 p-4">
                  <p className="text-xs font-semibold text-charcoal-700 mb-3">Document Processing Activity</p>
                  <div className="flex items-end gap-1 h-16">
                    {[45, 72, 58, 89, 63, 94, 71, 82, 67, 95, 78, 88].map((v, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-emerald-900/20 hover:bg-emerald-900/40 transition-colors"
                        style={{ height: `${v}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-sand-200 p-4">
                  <p className="text-xs font-semibold text-charcoal-700 mb-3">AI Copilot</p>
                  <div className="space-y-2">
                    <div className="bg-sand-100 rounded-lg px-3 py-2 text-xs text-charcoal-400">What's the last inspection date for pump P-2041?</div>
                    <div className="bg-emerald-900 rounded-lg px-3 py-2 text-xs text-white ml-4">15 Jan 2025 — see INS-2024-0892</div>
                    <div className="flex items-center gap-1.5 px-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-900 animate-pulse" />
                      <span className="text-[10px] text-charcoal-300">Analysing 3 documents…</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-sand-50 to-transparent pointer-events-none" />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="bg-emerald-900 py-16">
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <motion.div key={stat.value} variants={fadeUp} className="text-center">
                <p className="text-xs text-white/50 uppercase tracking-widest mb-1">{stat.prefix}</p>
                <p className="text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-white/70 leading-snug">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Features */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-xs font-semibold text-emerald-900 uppercase tracking-widest mb-3">Platform Features</p>
            <h2 className="text-4xl font-bold text-charcoal-700 tracking-tight mb-4 text-balance">
              Every dimension of industrial knowledge
            </h2>
            <p className="text-charcoal-400 max-w-xl mx-auto leading-relaxed">
              Six integrated AI agents that work together to eliminate knowledge fragmentation across your operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-sand-200 p-6 card-shadow hover:card-shadow-hover hover:-translate-y-0.5 transition-all duration-250 group"
              >
                <div className={cn(
                  'w-11 h-11 rounded-xl flex items-center justify-center mb-4',
                  feature.color === 'emerald' && 'bg-emerald-100',
                  feature.color === 'orange' && 'bg-orange-100',
                  feature.color === 'blue' && 'bg-blue-50',
                  feature.color === 'purple' && 'bg-purple-50',
                  feature.color === 'teal' && 'bg-teal-50',
                  feature.color === 'amber' && 'bg-amber-50',
                )}>
                  <feature.icon size={20} className={cn(
                    feature.color === 'emerald' && 'text-emerald-900',
                    feature.color === 'orange' && 'text-orange-600',
                    feature.color === 'blue' && 'text-blue-600',
                    feature.color === 'purple' && 'text-purple-600',
                    feature.color === 'teal' && 'text-teal-600',
                    feature.color === 'amber' && 'text-amber-600',
                  )} />
                </div>
                <h3 className="text-base font-semibold text-charcoal-700 mb-2 group-hover:text-emerald-900 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-charcoal-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Platform section */}
      <section id="platform" className="py-24 bg-sand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <p className="text-xs font-semibold text-emerald-900 uppercase tracking-widest mb-3">How it works</p>
              <h2 className="text-4xl font-bold text-charcoal-700 tracking-tight mb-4 text-balance">
                From fragmented docs to unified intelligence
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Ingest everything',
                  description: 'Connect your document systems — SharePoint, email archives, ERP, DMS. IndustrialBrain ingests PDFs, P&IDs, spreadsheets, scanned forms, and MIME emails using computer vision and OCR.',
                  icon: FileText,
                },
                {
                  step: '02',
                  title: 'Build the knowledge graph',
                  description: 'An AI pipeline extracts entities — equipment tags, process parameters, regulatory references, personnel — and automatically builds a unified knowledge graph that updates as new documents arrive.',
                  icon: Network,
                },
                {
                  step: '03',
                  title: 'Query and act',
                  description: 'Field technicians, engineers, and compliance teams query the full corpus in natural language. Every answer comes with source citations, confidence scores, and direct links to originating documents.',
                  icon: Bot,
                },
              ].map((item) => (
                <motion.div key={item.step} variants={fadeUp} className="relative">
                  <div className="text-6xl font-black text-sand-200 mb-4">{item.step}</div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-sand-200 flex items-center justify-center mb-4 card-shadow">
                    <item.icon size={18} className="text-emerald-900" />
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal-700 mb-2">{item.title}</h3>
                  <p className="text-sm text-charcoal-300 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Problem context */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold text-orange-600 uppercase tracking-widest mb-3">The Problem</p>
            <h2 className="text-4xl font-bold text-charcoal-700 tracking-tight mb-6 text-balance">
              Industrial knowledge fragmentation is a safety problem
            </h2>
            <p className="text-charcoal-400 leading-relaxed mb-6">
              The average large Indian plant operates across 7–12 disconnected document systems.
              Maintenance teams make decisions without complete equipment history or failure pattern context.
              When experienced engineers retire, decades of undocumented knowledge leave with them.
            </p>
            <div className="space-y-3">
              {[
                { icon: Clock, text: '35% of working hours spent searching for information (McKinsey 2024)' },
                { icon: AlertTriangle, text: '18–22% of unplanned downtime linked to knowledge gaps (BIS Research)' },
                { icon: TrendingDown, text: '25% of industrial engineers retiring in next decade (NASSCOM-EY)' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 border border-orange-600/20 flex items-center justify-center shrink-0">
                    <item.icon size={15} className="text-orange-600" />
                  </div>
                  <p className="text-sm text-charcoal-400 leading-relaxed pt-1.5">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
            {[
              { label: 'Avg. query resolution time', before: '2.4 hrs', after: '3.8 min', improvement: '97% faster' },
              { label: 'Unplanned downtime reduction', before: 'baseline', after: '-31%', improvement: 'proven' },
              { label: 'Compliance gaps found', before: '0 (manual)', after: '14 avg.', improvement: 'per audit' },
              { label: 'Engineer onboarding time', before: '6 months', after: '6 weeks', improvement: '4× faster' },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-2xl border border-sand-200 p-4 card-shadow">
                <p className="text-[10px] text-charcoal-300 uppercase tracking-wide mb-3">{item.label}</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-xs text-charcoal-200 line-through">{item.before}</span>
                  <span className="text-xl font-bold text-emerald-900">{item.after}</span>
                </div>
                <span className="text-[10px] font-medium text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                  {item.improvement}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">Customer Stories</p>
              <h2 className="text-4xl font-bold text-white tracking-tight text-balance">
                Trusted by India's industrial leaders
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {testimonials.map((t) => (
                <motion.div key={t.name} variants={fadeUp} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                  <div className="flex gap-0.5 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed mb-5">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-xs font-semibold text-white">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-white/60">{t.title}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trusted by logos */}
            <div className="text-center">
              <p className="text-xs text-white/40 uppercase tracking-widest mb-6">Trusted by</p>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {trustedBy.map((name) => (
                  <span key={name} className="text-sm font-medium text-white/50 hover:text-white/80 transition-colors">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <AnimatedSection>
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-900/20 text-emerald-900 text-xs font-medium mb-8">
              <Building2 size={12} />
              <span>Enterprise-ready</span>
            </div>
            <h2 className="text-5xl font-bold text-charcoal-700 tracking-tight mb-6 text-balance">
              Ready to eliminate knowledge fragmentation?
            </h2>
            <p className="text-charcoal-400 text-lg max-w-xl mx-auto leading-relaxed mb-10">
              Get a live demo with your own plant's documents. See IndustrialBrain find answers your team has been searching for.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-emerald-900 text-white font-medium hover:bg-emerald-800 transition-all hover:scale-[1.02]"
              >
                Start free trial
                <ArrowRight size={18} />
              </Link>
              <a
                href="mailto:demo@industrialbrain.io"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl border border-sand-300 text-charcoal-700 font-medium bg-white hover:bg-sand-100 transition-all hover:scale-[1.02]"
              >
                Request demo
              </a>
            </div>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-sand-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-2">
              <Link to="/" className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg bg-emerald-900 flex items-center justify-center">
                  <Zap size={14} className="text-white" />
                </div>
                <span className="text-sm font-bold text-charcoal-700">IndustrialBrain</span>
              </Link>
              <p className="text-sm text-charcoal-300 leading-relaxed max-w-xs">
                AI-powered Industrial Knowledge Intelligence platform for asset-intensive industries.
              </p>
            </div>
            {[
              { title: 'Platform', links: ['Document Intelligence', 'Knowledge Graph', 'AI Copilot', 'Maintenance RCA', 'Compliance'] },
              { title: 'Industries', links: ['Steel & Metals', 'Oil & Gas', 'Power Generation', 'Heavy Engineering', 'Mining'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact', 'Privacy Policy'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold text-charcoal-700 uppercase tracking-wider mb-3">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-charcoal-300 hover:text-charcoal-700 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-sand-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-charcoal-200">© 2025 IndustrialBrain Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-charcoal-200 hover:text-charcoal-300 transition-colors">Terms</a>
              <a href="#" className="text-xs text-charcoal-200 hover:text-charcoal-300 transition-colors">Privacy</a>
              <a href="#" className="text-xs text-charcoal-200 hover:text-charcoal-300 transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
