import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FileText, Network, Bot, Wrench, ShieldCheck,
  BookOpen, BarChart3, Settings, ChevronRight, Bell, Search,
  LogOut, User, Menu, Zap, ChevronDown, Building2, Check,
  AlertTriangle, Clock
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useProfileStore } from '@/store/profileStore'
import { usePlantStore } from '@/store/plantStore'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
  { icon: FileText, label: 'Documents', path: '/dashboard/documents' },
  { icon: Network, label: 'Knowledge Graph', path: '/dashboard/knowledge-graph' },
  { icon: Bot, label: 'AI Copilot', path: '/dashboard/copilot' },
  { icon: Wrench, label: 'Maintenance & RCA', path: '/dashboard/maintenance' },
  { icon: ShieldCheck, label: 'Compliance', path: '/dashboard/compliance' },
  { icon: BookOpen, label: 'Lessons Learned', path: '/dashboard/lessons' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics' },
]

const bottomNavItems = [
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
]

function UserCard() {
  const { profile } = useProfileStore()
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sand-100 transition-colors cursor-pointer">
      <div className="w-7 h-7 rounded-full bg-emerald-900/10 border border-emerald-900/20 flex items-center justify-center shrink-0">
        <User size={13} className="text-emerald-900" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-charcoal-700 truncate">{profile.name}</p>
        <p className="text-[10px] text-charcoal-300 truncate">{profile.role}</p>
      </div>
      <LogOut size={13} className="text-charcoal-300 shrink-0" />
    </div>
  )
}

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const location = useLocation()
  const { selectedPlant, setSelectedPlant } = usePlantStore()
  const [plantDropOpen, setPlantDropOpen] = useState(false)

  const plants = [
    'Unit 1 — Blast Furnace',
    'Unit 2 — Steel Melting',
    'Unit 3 — Rolling Mill',
    'Unit 4 — Power Plant',
  ]

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(path)
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-sand-200">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={onClose}>
          <div className="w-8 h-8 rounded-lg bg-emerald-900 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <span className="text-sm font-bold text-charcoal-700 tracking-tight">IndustrialBrain</span>
            <span className="text-[10px] text-charcoal-300 block leading-none">AI Knowledge Platform</span>
          </div>
        </Link>
      </div>

      {/* Plant selector */}
      <div className="px-4 py-3 border-b border-sand-200 relative">
        <button
          onClick={() => setPlantDropOpen(v => !v)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-sand-100 border border-sand-300 hover:bg-sand-200 transition-colors text-left"
        >
          <Building2 size={14} className="text-emerald-900 shrink-0" />
          <span className="text-xs font-medium text-charcoal-700 flex-1 truncate">{selectedPlant}</span>
          <ChevronDown size={12} className={cn('text-charcoal-300 shrink-0 transition-transform', plantDropOpen && 'rotate-180')} />
        </button>
        <AnimatePresence>
          {plantDropOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute left-4 right-4 top-full mt-1 z-50 bg-white rounded-xl border border-sand-200 shadow-lg py-1"
            >
              {plants.map(plant => (
                <button
                  key={plant}
                  onClick={() => { setSelectedPlant(plant); setPlantDropOpen(false) }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-left hover:bg-sand-100 transition-colors"
                >
                  <Building2 size={13} className="text-charcoal-300 shrink-0" />
                  <span className="text-xs text-charcoal-700">{plant}</span>
                  {plant === selectedPlant && <Check size={12} className="text-emerald-900 ml-auto shrink-0" />}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto">
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  active
                    ? 'bg-emerald-900 text-white'
                    : 'text-charcoal-400 hover:bg-sand-100 hover:text-charcoal-700'
                )}
              >
                <item.icon size={16} className={cn(active ? 'text-white' : 'text-charcoal-300')} />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight size={14} className="text-white/60" />}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Bottom nav */}
      <div className="px-3 py-3 border-t border-sand-200">
        <div className="space-y-0.5 mb-3">
          {bottomNavItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  active
                    ? 'bg-emerald-900 text-white'
                    : 'text-charcoal-400 hover:bg-sand-100 hover:text-charcoal-700'
                )}
              >
                <item.icon size={16} className={cn(active ? 'text-white' : 'text-charcoal-300')} />
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* User card — reads from shared profile store */}
        <UserCard />
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-sand-200 h-full shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/30 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white border-r border-sand-200 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

interface TopbarProps {
  onMenuClick: () => void
}

const notifications = [
  { id: 'n1', title: 'Compressor C-1102 bearing alert', type: 'critical', time: '6 min ago' },
  { id: 'n2', title: 'Boiler B-112 cert expires in 8 days', type: 'warning', time: '2 hrs ago' },
  { id: 'n3', title: 'New document indexed: HX-305 RCA', type: 'info', time: '4 hrs ago' },
]

export function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [readNotifs, setReadNotifs] = useState<string[]>([])

  const getPageTitle = () => {
    const map: Record<string, string> = {
      '/dashboard': 'Overview',
      '/dashboard/documents': 'Document Intelligence',
      '/dashboard/knowledge-graph': 'Knowledge Graph',
      '/dashboard/copilot': 'AI Expert Copilot',
      '/dashboard/maintenance': 'Maintenance & RCA',
      '/dashboard/compliance': 'Quality & Compliance',
      '/dashboard/lessons': 'Lessons Learned',
      '/dashboard/analytics': 'Analytics',
      '/dashboard/settings': 'Settings',
    }
    return map[location.pathname] ?? 'IndustrialBrain'
  }

  return (
    <header className="h-14 bg-white border-b border-sand-200 flex items-center px-4 lg:px-6 gap-4 shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-charcoal-300 hover:bg-sand-100 transition-colors"
        aria-label="Open navigation"
      >
        <Menu size={18} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-charcoal-700 truncate">{getPageTitle()}</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 240, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <input
                autoFocus
                placeholder="Search documents, assets…"
                className="h-8 w-full px-3 rounded-lg border border-sand-300 text-sm bg-white outline-none focus:outline-2 focus:outline-offset-0 focus:outline-emerald-900/30"
                onBlur={() => setSearchOpen(false)}
              />
            </motion.div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-charcoal-300 hover:bg-sand-100 transition-colors"
              aria-label="Search"
            >
              <Search size={16} />
            </button>
          )}
        </AnimatePresence>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(v => !v)}
            className="relative w-8 h-8 rounded-lg flex items-center justify-center text-charcoal-300 hover:bg-sand-100 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={16} />
            {readNotifs.length < notifications.length && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-orange-600" />
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-sand-200 card-shadow z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-sand-200 flex items-center justify-between">
                    <span className="text-sm font-semibold text-charcoal-700">Notifications</span>
                    <button
                      onClick={() => setReadNotifs(notifications.map(n => n.id))}
                      className="text-xs text-emerald-900 font-medium hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-sand-100">
                    {notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => setReadNotifs(prev => [...prev, n.id])}
                        className={cn(
                          'flex items-start gap-3 px-4 py-3 hover:bg-sand-50 cursor-pointer transition-colors',
                          !readNotifs.includes(n.id) && 'bg-sand-100/50'
                        )}
                      >
                        <div className={cn(
                          'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                          n.type === 'critical' ? 'bg-red-50' : n.type === 'warning' ? 'bg-amber-50' : 'bg-emerald-100'
                        )}>
                          {n.type === 'critical'
                            ? <AlertTriangle size={13} className="text-red-600" />
                            : n.type === 'warning'
                              ? <Clock size={13} className="text-amber-600" />
                              : <Check size={13} className="text-emerald-900" />
                          }
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-charcoal-700 leading-snug">{n.title}</p>
                          <p className="text-[10px] text-charcoal-200 mt-0.5">{n.time}</p>
                        </div>
                        {!readNotifs.includes(n.id) && (
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-2" />
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
