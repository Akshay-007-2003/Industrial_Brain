import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  User, Building2, Bell, Shield, Database,
  Network, Key, Save, Eye, EyeOff, Zap, Globe, Mail,
  Trash2, Plus, Check, X, AlertTriangle
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal, ConfirmDialog } from '@/components/ui/Modal'
import { useToast } from '@/store/toastStore'
import { useProfileStore } from '@/store/profileStore'
import { cn } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Please enter a valid email address'),
  role: z.string().min(1, 'Role is required'),
  plant: z.string().min(1, 'Plant is required'),
  phone: z.string().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Network },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'security', label: 'Security', icon: Shield },
]

type Integration = { name: string; description: string; status: 'connected' | 'disconnected'; icon: any }

const initialIntegrations: Integration[] = [
  { name: 'SAP PM', description: 'Sync work orders and asset master data', status: 'connected', icon: Database },
  { name: 'SharePoint', description: 'Index documents from SharePoint document libraries', status: 'connected', icon: Globe },
  { name: 'Maximo', description: 'Import maintenance history and work order data', status: 'disconnected', icon: Database },
  { name: 'OSIsoft PI', description: 'Real-time process data for predictive analytics', status: 'disconnected', icon: Zap },
  { name: 'Email Archive', description: 'Index operational email archives (MIME format)', status: 'connected', icon: Mail },
]

type ApiKey = { id: string; name: string; key: string; created: string; lastUsed: string; visible: boolean }

const initialApiKeys: ApiKey[] = [
  { id: 'key-1', name: 'Production API Key', key: 'ib_prod_sk_9f3a2b1c8d7e6f5a4b3c2d1e0f9a8b7c', created: '01 Jan 2025', lastUsed: '15 Jan 2025', visible: false },
  { id: 'key-2', name: 'Development API Key', key: 'ib_dev_sk_4a2b1c8d7e6f5a4b3c2d1e0f9a8b7c3d', created: '15 Dec 2024', lastUsed: 'Never', visible: false },
]

type Session = { id: string; device: string; location: string; current: boolean }

const initialSessions: Session[] = [
  { id: 's1', device: 'Chrome on Windows 11', location: 'Mumbai, India', current: true },
  { id: 's2', device: 'Safari on iPhone 16', location: 'Mumbai, India', current: false },
  { id: 's3', device: 'Firefox on macOS', location: 'Pune, India', current: false },
]

export function Settings() {
  const [activeSection, setActiveSection] = useState('profile')
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingOrg, setSavingOrg] = useState(false)
  const [notifications, setNotifications] = useState({
    criticalAlerts: true,
    complianceDue: true,
    workOrderUpdates: true,
    knowledgeUpdates: false,
    weeklyReport: true,
    newPatterns: true,
  })
  const [integrations, setIntegrations] = useState(initialIntegrations)
  const [configureModal, setConfigureModal] = useState<Integration | null>(null)
  const [apiKeys, setApiKeys] = useState(initialApiKeys)
  const [revokeKey, setRevokeKey] = useState<ApiKey | null>(null)
  const [sessions, setSessions] = useState(initialSessions)
  const [revokeSession, setRevokeSession] = useState<Session | null>(null)
  const [twoFAEnabled, setTwoFAEnabled] = useState(false)
  const [twoFAModal, setTwoFAModal] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', newPwd: '', confirm: '' })
  const { success, error: toastError } = useToast()
  const { profile: storeProfile, setProfile } = useProfileStore()

  // Org form state
  const [orgForm, setOrgForm] = useState({
    name: 'Bharat Steel Pvt. Ltd.',
    industry: 'Steel & Metals',
    country: 'India',
    cin: 'U27100MH2001PTC123456',
  })

  // Seed from the shared store so the form always reflects the last saved name
  const [savedProfile, setSavedProfile] = useState(storeProfile)

  const { register, handleSubmit, reset, formState: { errors, isDirty } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: storeProfile,
  })

  async function onProfileSubmit(data: ProfileFormData) {
    setSavingProfile(true)
    await new Promise(r => setTimeout(r, 800))
    const saved = { ...data, phone: data.phone ?? '' }
    setSavedProfile(saved)
    setProfile(saved)   // propagate to sidebar + any other consumer
    reset(data)
    setSavingProfile(false)
    success('Profile updated', 'Your profile has been saved successfully.')
  }

  async function saveOrg() {
    setSavingOrg(true)
    await new Promise(r => setTimeout(r, 700))
    setSavingOrg(false)
    success('Organization updated', 'Organization settings saved successfully.')
  }

  function toggleIntegration(name: string) {
    setIntegrations(prev => prev.map(i =>
      i.name === name ? { ...i, status: i.status === 'connected' ? 'disconnected' : 'connected' } : i
    ))
    const integ = integrations.find(i => i.name === name)
    if (integ?.status === 'disconnected') {
      success(`${name} connected`, 'Integration is being configured.')
    } else {
      success(`${name} disconnected`, 'Integration has been removed.')
    }
  }

  function toggleKeyVisibility(id: string) {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, visible: !k.visible } : k))
  }

  function doRevokeKey(key: ApiKey) {
    setApiKeys(prev => prev.filter(k => k.id !== key.id))
    setRevokeKey(null)
    success('API key revoked', `"${key.name}" has been permanently revoked.`)
  }

  function generateNewKey() {
    const newKey: ApiKey = {
      id: `key-${Date.now()}`,
      name: `API Key ${apiKeys.length + 1}`,
      key: `ib_sk_${Math.random().toString(36).substring(2, 34)}`,
      created: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      lastUsed: 'Never',
      visible: true,
    }
    setApiKeys(prev => [...prev, newKey])
    success('New API key generated', 'Copy it now — it won\'t be shown again in full.')
  }

  function doRevokeSession(s: Session) {
    setSessions(prev => prev.filter(sess => sess.id !== s.id))
    setRevokeSession(null)
    success('Session revoked', `Session on "${s.device}" has been terminated.`)
  }

  function updatePassword() {
    if (!passwordForm.current) { toastError('Current password required'); return }
    if (passwordForm.newPwd.length < 8) { toastError('New password must be at least 8 characters'); return }
    if (passwordForm.newPwd !== passwordForm.confirm) { toastError('Passwords do not match'); return }
    setPasswordForm({ current: '', newPwd: '', confirm: '' })
    success('Password updated', 'Your password has been changed successfully.')
  }

  function enableTwoFA() {
    setTwoFAEnabled(true)
    setTwoFAModal(false)
    success('2FA enabled', 'Two-factor authentication is now active on your account.')
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-7xl">
      <motion.div variants={fadeUp}>
        <h2 className="text-xl font-bold text-charcoal-700">Settings</h2>
        <p className="text-sm text-charcoal-300 mt-1">Manage your profile, organization, and platform configuration</p>
      </motion.div>

      <div className="flex gap-6">
        {/* Sidebar nav */}
        <motion.div variants={fadeUp} className="hidden lg:block w-52 shrink-0">
          <nav className="space-y-0.5">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                  activeSection === s.id ? 'bg-emerald-900 text-white' : 'text-charcoal-400 hover:bg-sand-100 hover:text-charcoal-700'
                )}
              >
                <s.icon size={15} className={activeSection === s.id ? 'text-white' : 'text-charcoal-300'} />
                {s.label}
              </button>
            ))}
          </nav>
        </motion.div>

        <motion.div variants={fadeUp} className="flex-1 min-w-0 space-y-5">
          {/* Mobile section selector */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={cn(
                  'flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium border whitespace-nowrap transition-all',
                  activeSection === s.id ? 'bg-emerald-900 text-white border-emerald-900' : 'bg-white text-charcoal-400 border-sand-300'
                )}
              >
                <s.icon size={12} />
                {s.label}
              </button>
            ))}
          </div>

          {/* Profile */}
          {activeSection === 'profile' && (
            <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-5">
              <Card>
                <h3 className="text-base font-semibold text-charcoal-700 mb-5">Profile Information</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-900/10 border border-emerald-900/20 flex items-center justify-center shrink-0">
                    <User size={24} className="text-emerald-900" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal-700">{savedProfile.name}</p>
                    <p className="text-xs text-charcoal-300">{savedProfile.role} · {savedProfile.plant}</p>
                    <button type="button" className="text-xs text-emerald-900 font-medium mt-1 hover:underline">Change photo</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Full name" error={errors.name?.message} {...register('name')} />
                  <Input label="Email address" type="email" error={errors.email?.message} {...register('email')} />
                  <Input label="Job title / Role" error={errors.role?.message} {...register('role')} />
                  <Input label="Plant / Site" error={errors.plant?.message} {...register('plant')} />
                  <Input label="Phone" type="tel" {...register('phone')} />
                </div>
              </Card>
              <div className="flex items-center justify-end gap-3">
                {isDirty && (
                  <button
                    type="button"
                    onClick={() => reset(savedProfile)}
                    className="text-sm text-charcoal-300 hover:text-charcoal-700 transition-colors"
                  >
                    Discard changes
                  </button>
                )}
                <Button type="submit" loading={savingProfile} leftIcon={<Save size={15} />}>
                  Save changes
                </Button>
              </div>
            </form>
          )}

          {/* Organization */}
          {activeSection === 'organization' && (
            <div className="space-y-5">
              <Card>
                <h3 className="text-base font-semibold text-charcoal-700 mb-5">Organization Settings</h3>
                <div className="space-y-4">
                  <Input
                    label="Organization name"
                    value={orgForm.name}
                    onChange={e => setOrgForm(p => ({ ...p, name: e.target.value }))}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Industry"
                      value={orgForm.industry}
                      onChange={e => setOrgForm(p => ({ ...p, industry: e.target.value }))}
                    />
                    <Input
                      label="Country"
                      value={orgForm.country}
                      onChange={e => setOrgForm(p => ({ ...p, country: e.target.value }))}
                    />
                  </div>
                  <Input
                    label="CIN / Registration number"
                    value={orgForm.cin}
                    onChange={e => setOrgForm(p => ({ ...p, cin: e.target.value }))}
                  />
                </div>
                <div className="mt-5 flex justify-end">
                  <Button loading={savingOrg} onClick={saveOrg} leftIcon={<Save size={15} />}>Save organization</Button>
                </div>
              </Card>
              <Card>
                <h3 className="text-sm font-semibold text-charcoal-700 mb-4">Plants & Units</h3>
                {['Unit 1 — Blast Furnace', 'Unit 2 — Steel Melting', 'Unit 3 — Rolling Mill', 'Unit 4 — Power Plant'].map((unit) => (
                  <div key={unit} className="flex items-center justify-between py-3 border-b border-sand-100 last:border-0">
                    <div className="flex items-center gap-3">
                      <Building2 size={14} className="text-charcoal-300" />
                      <span className="text-sm text-charcoal-700">{unit}</span>
                    </div>
                    <Badge variant="emerald" dot>Active</Badge>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <Card>
              <h3 className="text-base font-semibold text-charcoal-700 mb-5">Notification Preferences</h3>
              <div className="space-y-4">
                {(Object.entries({
                  criticalAlerts: 'Critical AI alerts',
                  complianceDue: 'Compliance requirements due soon',
                  workOrderUpdates: 'Work order status updates',
                  knowledgeUpdates: 'New knowledge graph connections',
                  weeklyReport: 'Weekly performance report',
                  newPatterns: 'New industry failure patterns detected',
                }) as [keyof typeof notifications, string][]).map(([key, label]) => (
                  <div key={key} className="flex items-center justify-between py-2 border-b border-sand-100 last:border-0">
                    <p className="text-sm font-medium text-charcoal-700">{label}</p>
                    <button
                      type="button"
                      onClick={() => setNotifications(prev => ({ ...prev, [key]: !prev[key] }))}
                      className={cn(
                        'relative rounded-full transition-colors duration-200 shrink-0',
                        notifications[key] ? 'bg-emerald-900' : 'bg-sand-300'
                      )}
                      style={{ width: 40, height: 22 }}
                      role="switch"
                      aria-checked={notifications[key]}
                    >
                      <span
                        className="absolute top-0.5 bg-white rounded-full shadow-sm transition-transform duration-200"
                        style={{
                          width: 18,
                          height: 18,
                          transform: notifications[key] ? 'translateX(20px)' : 'translateX(2px)',
                        }}
                      />
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-end">
                <Button onClick={() => success('Preferences saved', 'Notification settings updated.')}>
                  Save preferences
                </Button>
              </div>
            </Card>
          )}

          {/* Integrations */}
          {activeSection === 'integrations' && (
            <div className="space-y-4">
              {integrations.map((integ) => (
                <Card key={integ.name}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sand-100 border border-sand-200 flex items-center justify-center shrink-0">
                      <integ.icon size={18} className="text-charcoal-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-semibold text-charcoal-700">{integ.name}</p>
                        <Badge variant={integ.status === 'connected' ? 'emerald' : 'default'} dot>
                          {integ.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-charcoal-300">{integ.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      {integ.status === 'connected' && (
                        <button
                          onClick={() => setConfigureModal(integ)}
                          className="h-8 px-3 text-xs border border-sand-300 rounded-lg text-charcoal-400 hover:bg-sand-100 transition-colors"
                        >
                          Configure
                        </button>
                      )}
                      <button
                        onClick={() => toggleIntegration(integ.name)}
                        className={cn(
                          'h-8 px-3 text-xs rounded-lg transition-colors',
                          integ.status === 'connected'
                            ? 'border border-red-200 text-red-600 hover:bg-red-50'
                            : 'bg-emerald-900 text-white hover:bg-emerald-800'
                        )}
                      >
                        {integ.status === 'connected' ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* API Keys */}
          {activeSection === 'api' && (
            <div className="space-y-4">
              <Card>
                <h3 className="text-base font-semibold text-charcoal-700 mb-4">API Keys</h3>
                {apiKeys.length === 0 ? (
                  <p className="text-sm text-charcoal-300 text-center py-6">No API keys. Generate one below.</p>
                ) : (
                  <div className="space-y-3 mb-4">
                    {apiKeys.map((apiKey) => (
                      <div key={apiKey.id} className="p-4 rounded-xl bg-sand-100 border border-sand-200">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-charcoal-700">{apiKey.name}</p>
                          <button
                            onClick={() => setRevokeKey(apiKey)}
                            className="text-xs text-red-600 hover:underline flex items-center gap-1"
                          >
                            <Trash2 size={11} /> Revoke
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="text-xs font-mono text-charcoal-300 flex-1 truncate">
                            {apiKey.visible ? apiKey.key : `${apiKey.key.slice(0, 12)}${'•'.repeat(24)}`}
                          </code>
                          <button
                            onClick={() => toggleKeyVisibility(apiKey.id)}
                            className="text-charcoal-300 hover:text-charcoal-700 shrink-0"
                          >
                            {apiKey.visible ? <EyeOff size={14} /> : <Eye size={14} />}
                          </button>
                        </div>
                        <p className="text-[10px] text-charcoal-200 mt-1">Created {apiKey.created} · Last used {apiKey.lastUsed}</p>
                      </div>
                    ))}
                  </div>
                )}
                <Button
                  variant="secondary"
                  leftIcon={<Key size={14} />}
                  onClick={generateNewKey}
                >
                  Generate new API key
                </Button>
              </Card>
            </div>
          )}

          {/* Security */}
          {activeSection === 'security' && (
            <div className="space-y-4">
              <Card>
                <h3 className="text-base font-semibold text-charcoal-700 mb-5">Change Password</h3>
                <div className="space-y-3">
                  <Input
                    label="Current password"
                    type="password"
                    placeholder="••••••••"
                    value={passwordForm.current}
                    onChange={e => setPasswordForm(p => ({ ...p, current: e.target.value }))}
                  />
                  <Input
                    label="New password"
                    type="password"
                    placeholder="Min. 8 characters"
                    value={passwordForm.newPwd}
                    onChange={e => setPasswordForm(p => ({ ...p, newPwd: e.target.value }))}
                  />
                  <Input
                    label="Confirm new password"
                    type="password"
                    placeholder="••••••••"
                    value={passwordForm.confirm}
                    onChange={e => setPasswordForm(p => ({ ...p, confirm: e.target.value }))}
                    error={passwordForm.confirm && passwordForm.newPwd !== passwordForm.confirm ? 'Passwords do not match' : undefined}
                  />
                </div>
                <Button className="mt-4" size="sm" onClick={updatePassword}>Update password</Button>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-charcoal-700 mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-charcoal-400">Add an extra layer of security to your account</p>
                    <Badge variant={twoFAEnabled ? 'emerald' : 'amber'} dot className="mt-1">
                      {twoFAEnabled ? 'Enabled' : 'Not enabled'}
                    </Badge>
                  </div>
                  <Button
                    variant={twoFAEnabled ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => {
                      if (twoFAEnabled) {
                        setTwoFAEnabled(false)
                        success('2FA disabled', '2FA has been turned off.')
                      } else {
                        setTwoFAModal(true)
                      }
                    }}
                  >
                    {twoFAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                  </Button>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-charcoal-700 mb-4">Active Sessions</h3>
                {sessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between py-3 border-b border-sand-100 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-charcoal-700">{session.device}</p>
                      <p className="text-xs text-charcoal-300">{session.location}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {session.current
                        ? <Badge variant="emerald" dot>Current</Badge>
                        : (
                          <button
                            onClick={() => setRevokeSession(session)}
                            className="text-xs text-red-600 hover:underline"
                          >
                            Revoke
                          </button>
                        )
                      }
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}
        </motion.div>
      </div>

      {/* Configure Integration Modal */}
      {configureModal && (
        <Modal
          open={!!configureModal}
          onClose={() => setConfigureModal(null)}
          title={`Configure ${configureModal.name}`}
          size="md"
          footer={
            <>
              <button onClick={() => setConfigureModal(null)} className="h-9 px-4 rounded-xl text-sm border border-sand-300 text-charcoal-700 hover:bg-sand-100 transition-colors">Cancel</button>
              <Button onClick={() => { success(`${configureModal.name} configured`, 'Integration settings saved.'); setConfigureModal(null) }}>Save configuration</Button>
            </>
          }
        >
          <div className="space-y-4">
            <Input label="API Endpoint URL" defaultValue="https://api.enterprise.com/v2" />
            <Input label="Authentication Token" type="password" placeholder="••••••••••••••••" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Sync interval (minutes)" defaultValue="15" type="number" />
              <div>
                <label className="text-sm font-medium text-charcoal-700 mb-1.5 block">Direction</label>
                <select className="w-full h-10 rounded-xl border border-sand-300 bg-white px-3.5 text-sm outline-none focus:outline-2 focus:outline-offset-0 focus:outline-emerald-900/30">
                  <option>Bidirectional</option>
                  <option>Read only</option>
                  <option>Write only</option>
                </select>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-900/20 flex items-center gap-2">
              <Check size={14} className="text-emerald-900" />
              <span className="text-xs text-emerald-900">Connection verified — last sync 4 minutes ago</span>
            </div>
          </div>
        </Modal>
      )}

      {/* 2FA Setup Modal */}
      <Modal
        open={twoFAModal}
        onClose={() => setTwoFAModal(false)}
        title="Enable Two-Factor Authentication"
        size="sm"
        footer={
          <>
            <button onClick={() => setTwoFAModal(false)} className="h-9 px-4 rounded-xl text-sm border border-sand-300 text-charcoal-700 hover:bg-sand-100">Cancel</button>
            <Button onClick={enableTwoFA}>Enable 2FA</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-sand-100 border border-sand-200 text-center">
            <div className="w-24 h-24 mx-auto bg-charcoal-700 rounded-xl mb-3 grid grid-cols-5 gap-0.5 p-2">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className={cn('rounded-sm', Math.random() > 0.5 ? 'bg-white' : 'bg-transparent')} />
              ))}
            </div>
            <p className="text-xs text-charcoal-300">Scan with your authenticator app</p>
          </div>
          <Input label="Verification code" placeholder="6-digit code" maxLength={6} />
        </div>
      </Modal>

      {/* Revoke API Key Confirm */}
      <ConfirmDialog
        open={!!revokeKey}
        onClose={() => setRevokeKey(null)}
        onConfirm={() => doRevokeKey(revokeKey!)}
        title="Revoke API key?"
        description={`"${revokeKey?.name}" will be permanently revoked. Any services using this key will stop working immediately.`}
        confirmLabel="Revoke key"
        confirmVariant="destructive"
      />

      {/* Revoke Session Confirm */}
      <ConfirmDialog
        open={!!revokeSession}
        onClose={() => setRevokeSession(null)}
        onConfirm={() => doRevokeSession(revokeSession!)}
        title="Revoke session?"
        description={`The session on "${revokeSession?.device}" (${revokeSession?.location}) will be immediately terminated.`}
        confirmLabel="Revoke session"
        confirmVariant="destructive"
      />
    </motion.div>
  )
}
