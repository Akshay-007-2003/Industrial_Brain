import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Bot, User, Copy, ThumbsUp, ThumbsDown, Paperclip, Mic, Sparkles, ExternalLink } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn, formatDateTime } from '@/lib/utils'
import { mockChatHistory } from '@/data/mockData'
import { useToast } from '@/store/toastStore'

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }

const suggestedQueries = [
  "What is the maintenance history of Pump P-2041?",
  "Which assets have overdue compliance certificates?",
  "Show me all incidents related to mechanical seal failures",
  "What does OISD-STD-116 say about compressor safety valves?",
  "Summarise the RCA for the 2022 turbine failure",
  "Which work orders are due this week?",
]

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  sources?: { doc: string; page: number; confidence: number }[]
}

function MessageBubble({ msg }: { msg: Message }) {
  const { success } = useToast()
  const isUser = msg.role === 'user'

  const renderContent = (content: string) => {
    // Simple markdown rendering
    const lines = content.split('\n')
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-semibold mb-1">{line.replace(/\*\*/g, '')}</p>
      }
      if (line.startsWith('|') && line.includes('|')) {
        // Table row
        const cells = line.split('|').filter(Boolean)
        if (cells.every(c => c.includes('---'))) return null
        return (
          <tr key={i} className="border-b border-[#ede8df]">
            {cells.map((cell, j) => (
              <td key={j} className="px-3 py-1.5 text-xs">{cell.trim()}</td>
            ))}
          </tr>
        )
      }
      if (line.startsWith('- ') || line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.')) {
        return <li key={i} className="ml-4 text-sm leading-relaxed">{line.replace(/^[-\d.]+\s/, '')}</li>
      }
      if (line === '') return <div key={i} className="h-1.5" />
      // Bold inline
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i} className="text-sm leading-relaxed">
          {parts.map((part, j) =>
            part.startsWith('**') ? <strong key={j}>{part.replace(/\*\*/g, '')}</strong> : part
          )}
        </p>
      )
    })
  }

  // Check if there's a table in content
  const hasTable = msg.content.includes('|---|')

  return (
    <div className={cn('flex gap-3', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div className={cn(
        'w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-1',
        isUser ? 'bg-[#14532d]/10 border border-[#14532d]/20' : 'bg-[#14532d] border border-[#14532d]'
      )}>
        {isUser
          ? <User size={14} className="text-[#14532d]" />
          : <Bot size={14} className="text-white" />
        }
      </div>
      <div className={cn('max-w-[80%]', isUser ? 'items-end flex flex-col' : '')}>
        <div className={cn(
          'rounded-2xl px-4 py-3',
          isUser
            ? 'bg-[#14532d] text-white rounded-tr-sm'
            : 'bg-white border border-[#ede8df] card-shadow rounded-tl-sm'
        )}>
          {hasTable ? (
            <div className="overflow-x-auto">
              <table className="text-xs border-collapse">
                <tbody>{renderContent(msg.content)}</tbody>
              </table>
            </div>
          ) : (
            <div className={cn('space-y-0.5', isUser ? 'text-white' : 'text-[#222222]')}>
              {renderContent(msg.content)}
            </div>
          )}
        </div>

        {/* Sources */}
        {msg.sources && msg.sources.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {msg.sources.map((src, i) => (
              <button
                key={i}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f6f3ee] border border-[#ddd5c8] text-xs text-[#525252] hover:bg-[#ede8df] transition-colors"
              >
                <ExternalLink size={10} />
                {src.doc} · p.{src.page}
                <span className="text-[#14532d] font-medium ml-0.5">{src.confidence}%</span>
              </button>
            ))}
          </div>
        )}

        {/* Actions for assistant */}
        {!isUser && (
          <div className="mt-2 flex items-center gap-1">
            <button
              onClick={() => { navigator.clipboard.writeText(msg.content); success('Copied', 'Response copied to clipboard') }}
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#a3a3a3] hover:text-[#737373] hover:bg-[#f6f3ee] transition-colors"
            >
              <Copy size={11} />
            </button>
            <button className="w-6 h-6 rounded-md flex items-center justify-center text-[#a3a3a3] hover:text-[#14532d] hover:bg-[#f6f3ee] transition-colors">
              <ThumbsUp size={11} />
            </button>
            <button className="w-6 h-6 rounded-md flex items-center justify-center text-[#a3a3a3] hover:text-red-500 hover:bg-red-50 transition-colors">
              <ThumbsDown size={11} />
            </button>
            <span className="text-[10px] text-[#a3a3a3] ml-1">{formatDateTime(msg.timestamp)}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export function Copilot() {
  const [messages, setMessages] = useState<Message[]>(mockChatHistory)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { success } = useToast()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async (query?: string) => {
    const text = query ?? input.trim()
    if (!text || loading) return
    setInput('')

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMsg])
    setLoading(true)

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1400 + Math.random() * 800))

    const responses: Record<string, Message> = {
      default: {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Based on my analysis of your plant's knowledge base, here is what I found regarding **"${text}"**:\n\nI've searched across 14,892 indexed documents including engineering drawings, maintenance records, inspection reports, and regulatory documents.\n\n**Key findings:**\n- Relevant documentation found in 3 source documents\n- No critical compliance gaps identified for this query\n- Last update to related records: 14 January 2025\n\nWould you like me to drill deeper into any specific aspect, or generate a compliance evidence summary?`,
        timestamp: new Date().toISOString(),
        sources: [
          { doc: 'Equipment Register v12', page: 45, confidence: 88 },
          { doc: 'OISD-STD-116', page: 22, confidence: 82 },
        ],
      },
    }

    setMessages((prev) => [...prev, responses.default])
    setLoading(false)
  }

  return (
    <div className="max-w-[1280px] h-[calc(100vh-8rem)] flex flex-col gap-4">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#222222]">AI Expert Copilot</h2>
          <p className="text-sm text-[#737373] mt-1">RAG-powered assistant · 14,892 documents · 45,621 knowledge nodes</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="emerald" dot>Connected</Badge>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setMessages([])
              success('New conversation', 'Chat history cleared. Start a fresh query.')
            }}
          >
            New conversation
          </Button>
        </div>
      </motion.div>

      <div className="flex gap-4 flex-1 min-h-0">
        {/* Suggested queries sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="hidden xl:flex flex-col w-64 shrink-0"
        >
          <Card className="flex-1 flex flex-col" padding="none">
            <div className="px-4 py-3.5 border-b border-[#f6f3ee]">
              <p className="text-xs font-semibold text-[#737373] uppercase tracking-wide">Suggested queries</p>
            </div>
            <div className="p-3 space-y-1.5 overflow-y-auto">
              {suggestedQueries.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left text-xs text-[#525252] px-3 py-2.5 rounded-xl hover:bg-[#f6f3ee] hover:text-[#222222] transition-colors flex items-start gap-2 group"
                >
                  <Sparkles size={12} className="text-[#14532d] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{q}</span>
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Card padding="none" className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-5">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#14532d] flex items-center justify-center mb-4">
                    <Bot size={24} className="text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-[#222222] mb-1">IndustrialBrain Copilot</h3>
                  <p className="text-sm text-[#737373] max-w-sm leading-relaxed">
                    Ask any question about your plant's documents, equipment history, compliance status, or maintenance records.
                  </p>
                </div>
              )}
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
              {loading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#14532d] flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div className="bg-white border border-[#ede8df] rounded-2xl rounded-tl-sm px-4 py-3 card-shadow">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                            className="w-1.5 h-1.5 rounded-full bg-[#14532d]"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#737373]">Searching knowledge base…</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-[#f6f3ee] p-4">
              <div className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        sendMessage()
                      }
                    }}
                    placeholder="Ask about equipment history, compliance, maintenance procedures…"
                    rows={1}
                    className="w-full resize-none rounded-xl border border-[#ddd5c8] bg-white px-4 py-3 text-sm text-[#222222] placeholder:text-[#a3a3a3] focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/10 outline-none transition-all pr-20"
                    style={{ minHeight: 46, maxHeight: 120 }}
                  />
                  <div className="absolute right-2 bottom-2 flex items-center gap-1">
                    <button className="w-7 h-7 flex items-center justify-center text-[#a3a3a3] hover:text-[#737373] transition-colors">
                      <Paperclip size={14} />
                    </button>
                    <button className="w-7 h-7 flex items-center justify-center text-[#a3a3a3] hover:text-[#737373] transition-colors">
                      <Mic size={14} />
                    </button>
                  </div>
                </div>
                <Button
                  size="icon"
                  onClick={() => sendMessage()}
                  loading={loading}
                  disabled={!input.trim()}
                  className="shrink-0 h-[46px] w-[46px]"
                >
                  <Send size={16} />
                </Button>
              </div>
              <p className="text-[10px] text-[#a3a3a3] mt-2 text-center">
                Responses include source citations. Always verify critical decisions with original documents.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
