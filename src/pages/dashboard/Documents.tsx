import { useState, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Upload, Search, FileText, File, Table, FolderOpen,
  CheckCircle2, AlertCircle, Loader2, MoreVertical, Download,
  Eye, Trash2, Tag, Zap, ChevronDown, RefreshCw, X, Plus
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Dropdown } from '@/components/ui/Dropdown'
import { EmptyState } from '@/components/ui/Skeleton'
import { Modal, ConfirmDialog } from '@/components/ui/Modal'
import { Progress } from '@/components/ui/Progress'
import { mockDocuments } from '@/data/mockData'
import { formatFileSize, formatDateTime, cn } from '@/lib/utils'
import { useToast } from '@/store/toastStore'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.06 } } }

type DocStatus = 'indexed' | 'processing' | 'failed'
type Doc = typeof mockDocuments[0]

const statusConfig: Record<DocStatus, { label: string; badge: any; icon: React.ReactNode }> = {
  indexed: { label: 'Indexed', badge: 'emerald' as const, icon: <CheckCircle2 size={13} className="text-emerald-900" /> },
  processing: { label: 'Processing', badge: 'amber' as const, icon: <Loader2 size={13} className="text-amber-600 animate-spin" /> },
  failed: { label: 'Failed', badge: 'red' as const, icon: <AlertCircle size={13} className="text-red-600" /> },
}

const typeIcon: Record<string, React.ReactNode> = {
  PDF: <FileText size={16} className="text-red-500" />,
  XLSX: <Table size={16} className="text-green-600" />,
  DOCX: <File size={16} className="text-blue-500" />,
  CSV: <Table size={16} className="text-purple-500" />,
}

const CATEGORIES = ['All', 'OEM Manual', 'Inspection Report', 'Engineering Drawing', 'Regulatory', 'Work Order', 'Safety Procedure', 'Operating Procedure', 'Condition Monitoring', 'RCA Report']

export function Documents() {
  const [docs, setDocs] = useState(mockDocuments)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [viewDoc, setViewDoc] = useState<Doc | null>(null)
  const [tagsDoc, setTagsDoc] = useState<Doc | null>(null)
  const [deleteDoc, setDeleteDoc] = useState<Doc | null>(null)
  const [newTag, setNewTag] = useState('')
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const { success, error: toastError } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const uploadingRef = useRef(false)   // guard against double-fire

  const filtered = docs.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    const matchesCategory = categoryFilter === 'All' || d.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) simulateUpload(files[0])
  }, [])

  function guessType(name: string): string {
    if (name.endsWith('.xlsx') || name.endsWith('.xls')) return 'XLSX'
    if (name.endsWith('.docx') || name.endsWith('.doc')) return 'DOCX'
    if (name.endsWith('.csv')) return 'CSV'
    return 'PDF'
  }

  function simulateUpload(file: File) {
    if (uploadingRef.current) return   // prevent double-fire
    uploadingRef.current = true

    const docId = `doc-${Date.now()}`
    const fileName = file.name
    const fileType = guessType(fileName)
    const fileSize = file.size || Math.floor(Math.random() * 4_000_000) + 500_000

    setUploading(true)
    setUploadProgress(0)

    // Step 1 — progress bar simulation (upload + OCR phase)
    const interval = setInterval(() => {
      setUploadProgress((p) => {
        const next = p + 8 + Math.random() * 6
        if (next >= 100) {
          clearInterval(interval)
          // Add doc as "processing" and close modal — guard against StrictMode double-invoke
          setDocs((prev) => {
            if (prev.some(d => d.id === docId)) return prev
            return [{
              id: docId,
              name: fileName,
              type: fileType,
              category: 'Operating Procedure',
              size: fileSize,
              status: 'processing' as DocStatus,
              entities: 0,
              tags: ['new'],
              uploadedAt: new Date().toISOString(),
              plant: 'Unit 3',
              confidence: 0,
            }, ...prev]
          })
          setUploading(false)
          setUploadModalOpen(false)
          uploadingRef.current = false
          success('Document uploaded', `"${fileName}" is queued for AI extraction.`)

          // Step 2 — simulate AI extraction pipeline completing after ~4s
          let extractProgress = 0
          const extractInterval = setInterval(() => {
            extractProgress += 1
            if (extractProgress >= 3) {
              clearInterval(extractInterval)
              // Transition to indexed with realistic extracted data
              const entities = Math.floor(Math.random() * 180) + 30
              const confidence = Math.floor(Math.random() * 12) + 86
              setDocs((prev) => prev.map((d) =>
                d.id === docId
                  ? { ...d, status: 'indexed' as DocStatus, entities, confidence }
                  : d
              ))
              success('Extraction complete', `"${fileName}" indexed — ${entities} entities extracted at ${confidence}% confidence.`)
            }
          }, 1400)

          return 100
        }
        return next
      })
    }, 200)
  }

  function openFilePicker() {
    if (uploadingRef.current) return
    fileInputRef.current?.click()
  }

  function handleDelete(doc: Doc) {
    setDocs((prev) => prev.filter((d) => d.id !== doc.id))
    setDeleteDoc(null)
    success('Document removed', `"${doc.name}" has been deleted from the knowledge base.`)
  }

  function handleDownload(doc: Doc) {
    // Simulate download with a toast
    success('Download started', `"${doc.name}" is being downloaded.`)
  }

  function retryDoc(id: string) {
    setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'processing' as DocStatus } : d))
    success('Retry initiated', 'Document re-queued for processing.')
    // Simulate completion after 3s
    setTimeout(() => {
      setDocs(prev => prev.map(d =>
        d.id === id ? { ...d, status: 'indexed' as DocStatus, entities: Math.floor(Math.random() * 100) + 20, confidence: Math.floor(Math.random() * 15) + 80 } : d
      ))
    }, 3000)
  }

  function addTag(docId: string, tag: string) {
    if (!tag.trim()) return
    setDocs(prev => prev.map(d =>
      d.id === docId && !d.tags.includes(tag.trim())
        ? { ...d, tags: [...d.tags, tag.trim()] }
        : d
    ))
    setNewTag('')
  }

  function removeTag(docId: string, tag: string) {
    setDocs(prev => prev.map(d =>
      d.id === docId ? { ...d, tags: d.tags.filter(t => t !== tag) } : d
    ))
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-7xl">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-charcoal-700">Document Intelligence</h2>
          <p className="text-sm text-charcoal-300 mt-1">
            {docs.filter(d => d.status === 'indexed').length.toLocaleString()} documents indexed · {docs.filter(d => d.status === 'processing').length} processing
          </p>
        </div>
        <Button leftIcon={<Upload size={16} />} onClick={() => setUploadModalOpen(true)}>
          Upload document
        </Button>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total documents', value: docs.length.toLocaleString() },
          { label: 'Entities extracted', value: docs.reduce((a, d) => a + d.entities, 0).toLocaleString() },
          { label: 'Avg. confidence', value: `${Math.round(docs.filter(d => d.confidence > 0).reduce((a, d) => a + d.confidence, 0) / Math.max(1, docs.filter(d => d.confidence > 0).length))}%` },
          { label: 'Document types', value: [...new Set(docs.map(d => d.type))].length.toString() },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <Card padding="sm">
              <p className="text-2xl font-bold text-charcoal-700">{stat.value}</p>
              <p className="text-xs text-charcoal-300 mt-0.5">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap">
        <div className="flex-1 min-w-50 max-w-sm">
          <Input
            placeholder="Search documents, tags…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftElement={<Search size={15} />}
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'h-8 px-3 rounded-lg text-xs font-medium border transition-all',
                categoryFilter === cat
                  ? 'bg-emerald-900 text-white border-emerald-900'
                  : 'bg-white text-charcoal-400 border-sand-300 hover:bg-sand-100'
              )}
            >
              {cat}
            </button>
          ))}
          {CATEGORIES.length > 5 && (
            <Dropdown
              trigger={
                <button className={cn(
                  'h-8 px-3 rounded-lg text-xs font-medium border transition-all flex items-center gap-1',
                  CATEGORIES.slice(5).includes(categoryFilter)
                    ? 'bg-emerald-900 text-white border-emerald-900'
                    : 'bg-white text-charcoal-400 border-sand-300 hover:bg-sand-100'
                )}>
                  {CATEGORIES.slice(5).includes(categoryFilter) ? categoryFilter : 'More'}
                  <ChevronDown size={12} />
                </button>
              }
              items={CATEGORIES.slice(5).map((cat) => ({
                label: cat,
                onClick: () => setCategoryFilter(cat),
              }))}
            />
          )}
        </div>
      </motion.div>

      {/* Document table */}
      <motion.div variants={fadeUp}>
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sand-100 bg-sand-50">
                  {['Document', 'Category', 'Plant', 'Status', 'Entities', 'Confidence', 'Uploaded', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-charcoal-300 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <EmptyState
                        icon={<FolderOpen size={22} />}
                        title="No documents found"
                        description="Try adjusting your search or filters, or upload a new document."
                        action={<Button size="sm" onClick={() => { setSearch(''); setCategoryFilter('All') }}>Clear filters</Button>}
                      />
                    </td>
                  </tr>
                ) : (
                  filtered.map((doc) => {
                    const sc = statusConfig[doc.status as DocStatus]
                    return (
                      <tr key={doc.id} className="hover:bg-sand-50 transition-colors group">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-sand-100 border border-sand-200 flex items-center justify-center shrink-0">
                              {typeIcon[doc.type] ?? <FileText size={16} className="text-charcoal-300" />}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-charcoal-700 truncate max-w-55">{doc.name}</p>
                              <p className="text-xs text-charcoal-200">{formatFileSize(doc.size)} · {doc.type}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="default">{doc.category}</Badge>
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-300">{doc.plant}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            {sc.icon}
                            <Badge variant={sc.badge}>{sc.label}</Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-charcoal-700">{doc.entities > 0 ? doc.entities : '—'}</td>
                        <td className="px-4 py-3">
                          {doc.confidence > 0 ? (
                            <div className="flex items-center gap-2 min-w-20">
                              <Progress value={doc.confidence} size="sm" className="flex-1" />
                              <span className="text-xs text-charcoal-300 w-7 text-right tabular-nums">{doc.confidence}%</span>
                            </div>
                          ) : '—'}
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-200 whitespace-nowrap">{formatDateTime(doc.uploadedAt)}</td>
                        <td className="px-4 py-3">
                          <Dropdown
                            trigger={
                              <button className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-charcoal-300 hover:bg-sand-100 transition-all">
                                <MoreVertical size={15} />
                              </button>
                            }
                            items={[
                              { icon: <Eye size={14} />, label: 'View details', onClick: () => setViewDoc(doc) },
                              { icon: <Download size={14} />, label: 'Download', onClick: () => handleDownload(doc) },
                              { icon: <Tag size={14} />, label: 'Edit tags', onClick: () => { setTagsDoc(doc); setNewTag('') } },
                              ...(doc.status === 'failed' ? [{ icon: <RefreshCw size={14} />, label: 'Retry processing', onClick: () => retryDoc(doc.id) }] : []),
                              { divider: true },
                              { icon: <Trash2 size={14} />, label: 'Delete', destructive: true, onClick: () => setDeleteDoc(doc) },
                            ]}
                          />
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Upload Modal */}
      <Modal
        open={uploadModalOpen}
        onClose={() => !uploading && setUploadModalOpen(false)}
        title="Upload Document"
        description="Add documents to the IndustrialBrain knowledge base"
        size="md"
      >
        {uploading ? (
          <div className="py-4 space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 size={18} className="text-emerald-900 animate-spin shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-charcoal-700">Processing document…</p>
                <p className="text-xs text-charcoal-300 mt-0.5">Extracting entities and building knowledge graph nodes</p>
              </div>
            </div>
            <Progress value={uploadProgress} showLabel color="emerald" size="md" />
            <div className="grid grid-cols-3 gap-2 text-center">
              {['OCR Extraction', 'Entity Detection', 'Graph Indexing'].map((step, i) => (
                <div key={step} className={cn(
                  'py-2 px-3 rounded-lg border text-xs font-medium',
                  uploadProgress > i * 33 ? 'border-emerald-900/20 bg-emerald-100 text-emerald-900' : 'border-sand-200 bg-sand-100 text-charcoal-200'
                )}>
                  {step}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Hidden real file input — single instance, no double-fire */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.xlsx,.docx,.csv,.png,.jpg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) simulateUpload(file)
                // reset so same file can be re-selected
                e.target.value = ''
              }}
            />
            <div
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              className={cn(
                'border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer',
                dragging ? 'border-emerald-900 bg-emerald-100/30' : 'border-sand-300 hover:border-emerald-900/40 hover:bg-sand-100'
              )}
              onClick={openFilePicker}
            >
              <Upload size={28} className="mx-auto text-charcoal-300 mb-3" />
              <p className="text-sm font-medium text-charcoal-700">Drop files here or click to browse</p>
              <p className="text-xs text-charcoal-300 mt-1">PDF, XLSX, DOCX, CSV, PNG, JPG up to 100MB</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {['PDF', 'XLSX', 'P&ID', 'DOCX', 'CSV', 'Images'].map((fmt) => (
                <Badge key={fmt} variant="default">{fmt}</Badge>
              ))}
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-sand-100 border border-sand-300">
              <Zap size={15} className="text-emerald-900 shrink-0 mt-0.5" />
              <p className="text-xs text-charcoal-400">
                IndustrialBrain automatically extracts equipment tags, regulatory references, personnel names, and process parameters — building your knowledge graph as it processes.
              </p>
            </div>
          </div>
        )}
      </Modal>

      {/* View Document Modal */}
      {viewDoc && (
        <Modal open={!!viewDoc} onClose={() => setViewDoc(null)} title={viewDoc.name} size="lg">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Type', value: viewDoc.type },
                { label: 'Category', value: viewDoc.category },
                { label: 'Plant', value: viewDoc.plant },
                { label: 'Status', value: viewDoc.status },
                { label: 'File size', value: formatFileSize(viewDoc.size) },
                { label: 'Entities extracted', value: viewDoc.entities.toString() },
                { label: 'Confidence', value: `${viewDoc.confidence}%` },
                { label: 'Uploaded', value: formatDateTime(viewDoc.uploadedAt) },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-sand-100 border border-sand-200">
                  <p className="text-[10px] text-charcoal-300 uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-charcoal-700">{item.value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-charcoal-300 uppercase tracking-wide mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {viewDoc.tags.map((tag) => <Badge key={tag} variant="default">{tag}</Badge>)}
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button size="sm" variant="secondary" leftIcon={<Download size={14} />} onClick={() => handleDownload(viewDoc)}>
                Download
              </Button>
              <Button size="sm" variant="secondary" leftIcon={<Tag size={14} />} onClick={() => { setTagsDoc(viewDoc); setViewDoc(null) }}>
                Edit tags
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Edit Tags Modal */}
      {tagsDoc && (
        <Modal
          open={!!tagsDoc}
          onClose={() => setTagsDoc(null)}
          title="Edit Tags"
          description={tagsDoc.name}
          size="sm"
          footer={<Button onClick={() => setTagsDoc(null)}>Done</Button>}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 min-h-10">
              {docs.find(d => d.id === tagsDoc.id)?.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sand-100 border border-sand-300 text-xs text-charcoal-400">
                  {tag}
                  <button onClick={() => removeTag(tagsDoc.id, tag)} className="text-charcoal-200 hover:text-red-500 transition-colors ml-0.5">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add new tag…"
                value={newTag}
                onChange={e => setNewTag(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { addTag(tagsDoc.id, newTag); } }}
                className="flex-1"
              />
              <Button
                size="md"
                variant="secondary"
                onClick={() => addTag(tagsDoc.id, newTag)}
                disabled={!newTag.trim()}
                leftIcon={<Plus size={14} />}
              >
                Add
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteDoc}
        onClose={() => setDeleteDoc(null)}
        onConfirm={() => handleDelete(deleteDoc!)}
        title="Delete document?"
        description={`"${deleteDoc?.name}" will be permanently removed from the knowledge base and all associated entities will be unlinked.`}
        confirmLabel="Delete document"
        confirmVariant="destructive"
      />
    </motion.div>
  )
}
