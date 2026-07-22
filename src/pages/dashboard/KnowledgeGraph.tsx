import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Network, Search, ZoomIn, ZoomOut, RefreshCw,
  Cpu, FileText, AlertCircle, User, BookOpen, Layers,
  ChevronRight, ExternalLink, Info
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { mockKnowledgeNodes, mockKnowledgeEdges } from '@/data/mockData'
import { cn } from '@/lib/utils'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.07 } } }

const nodeTypeConfig: Record<string, { color: string; bg: string; icon: React.ReactNode; badge: any }> = {
  asset: { color: '#14532d', bg: '#dcfce7', icon: <Cpu size={12} />, badge: 'emerald' as const },
  component: { color: '#3b82f6', bg: '#eff6ff', icon: <Layers size={12} />, badge: 'blue' as const },
  incident: { color: '#dc2626', bg: '#fef2f2', icon: <AlertCircle size={12} />, badge: 'red' as const },
  workorder: { color: '#d97706', bg: '#fffbeb', icon: <FileText size={12} />, badge: 'amber' as const },
  document: { color: '#7c3aed', bg: '#f5f3ff', icon: <FileText size={12} />, badge: 'purple' as const },
  regulation: { color: '#0d9488', bg: '#f0fdfa', icon: <BookOpen size={12} />, badge: 'default' as const },
  pattern: { color: '#c65d07', bg: '#fef3e2', icon: <Network size={12} />, badge: 'orange' as const },
  person: { color: '#525252', bg: '#f9fafb', icon: <User size={12} />, badge: 'default' as const },
  system: { color: '#0284c7', bg: '#f0f9ff', icon: <Layers size={12} />, badge: 'blue' as const },
}

type NodePos = { x: number; y: number }

// Draggable SVG knowledge graph
function KnowledgeGraphSVG({
  nodes,
  edges,
  selected,
  onSelect,
  typeFilter,
  search,
}: {
  nodes: typeof mockKnowledgeNodes
  edges: typeof mockKnowledgeEdges
  selected: string | null
  onSelect: (id: string | null) => void
  typeFilter: string
  search: string
}) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })

  // Live positions — seeded from node data, then mutated by drag
  const [positions, setPositions] = useState<Record<string, NodePos>>(() =>
    Object.fromEntries(nodes.map(n => [n.id, { x: n.x, y: n.y }]))
  )

  // When the filtered node list changes (search/filter), seed any new nodes
  const seenIds = useRef<Set<string>>(new Set(nodes.map(n => n.id)))
  nodes.forEach(n => {
    if (!seenIds.current.has(n.id)) {
      seenIds.current.add(n.id)
      setPositions(prev => ({ ...prev, [n.id]: { x: n.x, y: n.y } }))
    }
  })

  // Drag state stored in a ref so mousemove doesn't cause re-renders mid-drag
  const drag = useRef<{
    nodeId: string
    startMouseX: number
    startMouseY: number
    startNodeX: number
    startNodeY: number
    moved: boolean
  } | null>(null)

  const svgRef = useRef<SVGSVGElement>(null)

  const handleNodeMouseDown = useCallback((
    e: React.MouseEvent,
    nodeId: string
  ) => {
    e.stopPropagation()
    const pos = positions[nodeId]
    drag.current = {
      nodeId,
      startMouseX: e.clientX,
      startMouseY: e.clientY,
      startNodeX: pos?.x ?? 0,
      startNodeY: pos?.y ?? 0,
      moved: false,
    }
    // Prevent text selection while dragging
    e.preventDefault()
  }, [positions])

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.startMouseX
    const dy = e.clientY - drag.current.startMouseY

    // Mark as a drag once the cursor moves more than 4px
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      drag.current.moved = true
    }

    if (!drag.current.moved) return

    // Scale delta from DOM space to SVG viewBox space
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const scaleX = 800 / rect.width   // viewBox width / rendered width
    const scaleY = 500 / rect.height  // viewBox height / rendered height
    // Also account for the CSS zoom transform
    const adjustedDx = dx * scaleX / zoom
    const adjustedDy = dy * scaleY / zoom

    const newX = drag.current.startNodeX + adjustedDx
    const newY = drag.current.startNodeY + adjustedDy

    setPositions(prev => ({
      ...prev,
      [drag.current!.nodeId]: { x: newX, y: newY },
    }))
  }, [zoom])

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (!drag.current) return
    // If the mouse barely moved, treat it as a click → select the node
    if (!drag.current.moved) {
      const id = drag.current.nodeId
      onSelect(selected === id ? null : id)
    }
    drag.current = null
  }, [onSelect, selected])

  const handleMouseLeave = useCallback(() => {
    drag.current = null
  }, [])

  const resetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    onSelect(null)
    // Reset positions to original
    setPositions(Object.fromEntries(nodes.map(n => [n.id, { x: n.x, y: n.y }])))
  }

  return (
    <div className="relative w-full h-full bg-[#fafaf7] rounded-xl border border-[#ede8df] overflow-hidden">
      {/* Controls */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
        <button
          onClick={() => setZoom(z => Math.min(z + 0.2, 2))}
          className="w-8 h-8 bg-white border border-[#ddd5c8] rounded-lg flex items-center justify-center text-[#737373] hover:bg-[#f6f3ee] transition-colors card-shadow"
        >
          <ZoomIn size={14} />
        </button>
        <button
          onClick={() => setZoom(z => Math.max(z - 0.2, 0.4))}
          className="w-8 h-8 bg-white border border-[#ddd5c8] rounded-lg flex items-center justify-center text-[#737373] hover:bg-[#f6f3ee] transition-colors card-shadow"
        >
          <ZoomOut size={14} />
        </button>
        <button
          onClick={resetView}
          className="w-8 h-8 bg-white border border-[#ddd5c8] rounded-lg flex items-center justify-center text-[#737373] hover:bg-[#f6f3ee] transition-colors card-shadow"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Grid background */}
      <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#ddd5c8" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 800 500"
        style={{ transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`, transformOrigin: 'center' }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        {/* Edges — use live positions */}
        {edges.map((edge, i) => {
          const srcPos = positions[edge.source]
          const tgtPos = positions[edge.target]
          const sourceNode = nodes.find(n => n.id === edge.source)
          const targetNode = nodes.find(n => n.id === edge.target)
          if (!sourceNode || !targetNode || !srcPos || !tgtPos) return null

          const isHighlighted = selected === edge.source || selected === edge.target

          return (
            <g key={i}>
              <line
                x1={srcPos.x}
                y1={srcPos.y}
                x2={tgtPos.x}
                y2={tgtPos.y}
                stroke={isHighlighted ? '#14532d' : '#ddd5c8'}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeDasharray={isHighlighted ? '' : '4 4'}
                opacity={isHighlighted ? 1 : 0.6}
              />
              <text
                x={(srcPos.x + tgtPos.x) / 2}
                y={(srcPos.y + tgtPos.y) / 2 - 5}
                textAnchor="middle"
                fontSize="9"
                fill="#a3a3a3"
                className="pointer-events-none"
              >
                {edge.label}
              </text>
            </g>
          )
        })}

        {/* Nodes — draggable */}
        {nodes.map((node) => {
          const config = nodeTypeConfig[node.type] ?? nodeTypeConfig.asset
          const isSelected = selected === node.id
          const isRelated = edges.some(
            e => (e.source === selected || e.target === selected) &&
                 (e.source === node.id || e.target === node.id)
          )
          const pos = positions[node.id] ?? { x: node.x, y: node.y }
          const isDraggingThis = drag.current?.nodeId === node.id
          // Dim nodes that don't match the active filter or search
          const matchesFilter = (typeFilter === 'all' || node.type === typeFilter) &&
            node.label.toLowerCase().includes(search.toLowerCase())
          const dimmed = !matchesFilter

          return (
            <g
              key={node.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
              style={{ cursor: isDraggingThis ? 'grabbing' : 'grab', opacity: dimmed ? 0.2 : 1 }}
            >
              <circle
                r={isSelected ? 30 : 24}
                fill={config.bg}
                stroke={isSelected ? config.color : isRelated ? config.color : '#ddd5c8'}
                strokeWidth={isSelected ? 2.5 : isRelated ? 2 : 1}
                className="transition-[r,stroke-width] duration-200"
              />
              <text textAnchor="middle" fontSize="20" dy="7" className="pointer-events-none select-none">
                {node.type === 'asset' ? '⚙' : node.type === 'incident' ? '⚠' : node.type === 'document' ? '📄' :
                  node.type === 'person' ? '👤' : node.type === 'regulation' ? '📋' : node.type === 'workorder' ? '🔧' : '🔗'}
              </text>
              <text
                textAnchor="middle"
                fontSize="9.5"
                dy="48"
                fill={isSelected ? config.color : '#525252'}
                fontWeight={isSelected ? '600' : '400'}
                className="pointer-events-none select-none"
              >
                {node.label.length > 16 ? node.label.slice(0, 14) + '…' : node.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="absolute bottom-3 left-3 text-[10px] text-[#a3a3a3] pointer-events-none">
        {nodes.length} nodes · {edges.length} edges · Zoom {Math.round(zoom * 100)}% · Drag nodes to rearrange
      </div>
    </div>
  )
}

export function KnowledgeGraph() {
  const [selected, setSelected] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  // Pass all nodes to the SVG so edges always have both endpoints;
  // nodes that don't match the current filter are rendered dimmed.
  const filteredNodes = mockKnowledgeNodes

  const selectedNode = mockKnowledgeNodes.find(n => n.id === selected)
  const relatedEdges = selected ? mockKnowledgeEdges.filter(e => e.source === selected || e.target === selected) : []
  const relatedNodes = relatedEdges.map(e => {
    const otherId = e.source === selected ? e.target : e.source
    return mockKnowledgeNodes.find(n => n.id === otherId)
  }).filter(Boolean)

  const nodeTypes = [...new Set(mockKnowledgeNodes.map(n => n.type))]

  return (
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6 max-w-[1280px]">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">Knowledge Graph</h2>
          <p className="text-sm text-[#737373] mt-1">
            45,621 nodes · 124,382 relationships · Updated 4 minutes ago
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="emerald" dot>Live graph</Badge>
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw size={14} />}>Refresh</Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Assets', value: '3,204', color: '#14532d', type: 'asset' },
          { label: 'Documents', value: '14,892', color: '#7c3aed', type: 'document' },
          { label: 'Incidents', value: '1,847', color: '#dc2626', type: 'incident' },
          { label: 'Regulations', value: '312', color: '#0d9488', type: 'regulation' },
          { label: 'Work Orders', value: '25,366', color: '#d97706', type: 'workorder' },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <button
              onClick={() => setTypeFilter(typeFilter === stat.type ? 'all' : stat.type)}
              className={cn(
                'w-full text-left p-4 rounded-2xl border transition-all',
                typeFilter === stat.type
                  ? 'border-[#14532d] bg-[#dcfce7]'
                  : 'border-[#ede8df] bg-white hover:bg-[#f6f3ee] card-shadow'
              )}
            >
              <div className="w-2 h-2 rounded-full mb-2" style={{ backgroundColor: stat.color }} />
              <p className="text-xl font-bold text-[#222222]">{stat.value}</p>
              <p className="text-xs text-[#737373] mt-0.5">{stat.label}</p>
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Main graph area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <motion.div variants={fadeUp} className="lg:col-span-3">
          <Card padding="none" className="overflow-hidden" style={{ height: 480 }}>
            <div className="px-4 py-3 border-b border-[#f6f3ee] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#222222]">Interactive Knowledge Graph — P-2041 Subgraph</h3>
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Search nodes…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  leftElement={<Search size={13} />}
                  className="h-7 text-xs w-40"
                />
              </div>
            </div>
            <div className="p-3" style={{ height: 'calc(100% - 52px)' }}>
              <KnowledgeGraphSVG
                nodes={filteredNodes}
                edges={mockKnowledgeEdges}
                selected={selected}
                onSelect={setSelected}
                typeFilter={typeFilter}
                search={search}
              />
            </div>
          </Card>
        </motion.div>

        {/* Node details panel */}
        <motion.div variants={fadeUp}>
          <Card className="h-full flex flex-col" style={{ minHeight: 480 }}>
            {selectedNode ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-base"
                    style={{ backgroundColor: nodeTypeConfig[selectedNode.type]?.bg }}
                  >
                    {selectedNode.type === 'asset' ? '⚙' : selectedNode.type === 'incident' ? '⚠' : '📄'}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#222222]">{selectedNode.label}</h4>
                    <Badge variant={nodeTypeConfig[selectedNode.type]?.badge ?? 'default'} className="mt-0.5">
                      {selectedNode.type}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-1.5 mb-4">
                  <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
                    Related nodes ({relatedNodes.length})
                  </p>
                  {relatedNodes.map((node) => {
                    if (!node) return null
                    const edge = relatedEdges.find(e => e.source === node.id || e.target === node.id)
                    return (
                      <button
                        key={node.id}
                        onClick={() => setSelected(node.id)}
                        className="w-full flex items-center gap-2 p-2.5 rounded-xl hover:bg-[#f6f3ee] transition-colors text-left"
                      >
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0"
                          style={{ backgroundColor: nodeTypeConfig[node.type]?.bg }}
                        >
                          {node.type === 'asset' ? '⚙' : node.type === 'incident' ? '⚠' : '📄'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#222222] truncate">{node.label}</p>
                          <p className="text-[10px] text-[#a3a3a3]">{edge?.label}</p>
                        </div>
                        <ChevronRight size={12} className="text-[#a3a3a3] shrink-0" />
                      </button>
                    )
                  })}
                </div>

                <div className="mt-auto pt-4 border-t border-[#f6f3ee]">
                  <Button variant="outline" size="sm" className="w-full" leftIcon={<ExternalLink size={14} />}>
                    Open in documents
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 text-center py-8">
                <div className="w-12 h-12 rounded-2xl bg-[#f6f3ee] border border-[#ede8df] flex items-center justify-center mb-3">
                  <Network size={20} className="text-[#737373]" />
                </div>
                <p className="text-sm font-medium text-[#222222] mb-1">Select a node</p>
                <p className="text-xs text-[#737373] leading-relaxed">
                  Click any node in the graph to explore its relationships and linked documents.
                </p>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Legend */}
      <motion.div variants={fadeUp}>
        <Card padding="sm">
          <div className="flex items-center gap-6 flex-wrap">
            <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide">Node types</p>
            {Object.entries(nodeTypeConfig).map(([type, config]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: config.bg, border: `2px solid ${config.color}` }} />
                <span className="text-xs text-[#525252] capitalize">{type}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
