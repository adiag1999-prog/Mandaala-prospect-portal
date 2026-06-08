import { useState, useCallback, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Progress } from '@/components/ui/progress'
import {
  Search, Play, Square, Zap, Building2, MapPin, Users, IndianRupee,
  Globe, Bookmark, ExternalLink, Sparkles, TrendingUp, ChevronDown, ChevronUp,
  X, Radio, Filter, Target, Brain, Eye, EyeOff, Download, MessageCircle,
  User, Mail, Linkedin, Phone, Shield, ArrowRight, Copy, Check
} from 'lucide-react'

const INDUSTRIES = [
  'IT/ITES', 'Pharmaceuticals', 'Manufacturing', 'Financial Services',
  'Real Estate', 'Automotive', 'Telecom', 'Healthcare', 'FMCG',
  'Energy', 'Education', 'Defense', 'Logistics', 'Retail',
]

const HYDERABAD_AREAS = [
  'HITEC City', 'Financial District', 'Gachibowli', 'Secunderabad',
  'Jeedimetla', 'Nacharam', 'Patancheru', 'Kanchanbagh',
  'Genome Valley', 'Hardware Park', 'BHEL Township', 'Shamshabad',
  'Uppal', 'Jubilee Hills', 'Banjara Hills', 'Abids',
]

const EMPLOYEE_RANGES = [
  { label: 'Any Size', min: 0, max: 999999 },
  { label: '1,000+', min: 1000, max: 999999 },
  { label: '5,000+', min: 5000, max: 999999 },
  { label: '10,000+', min: 10000, max: 999999 },
  { label: '50,000+', min: 50000, max: 999999 },
  { label: '1,00,000+', min: 100000, max: 999999 },
]

const REVENUE_OPTIONS = [
  { label: 'Any Revenue', min: 0 },
  { label: '₹100Cr+', min: 100 },
  { label: '₹500Cr+', min: 500 },
  { label: '₹1,000Cr+', min: 1000 },
  { label: '₹5,000Cr+', min: 5000 },
  { label: '₹10,000Cr+', min: 10000 },
]

interface POCContact {
  name: string
  title: string
  department: string
  seniority: 'C-Suite' | 'VP/Director' | 'Head' | 'Manager' | 'Lead'
  linkedinPattern: string
  emailPattern: string
  likelyBudget: string
  reachability: 'High' | 'Medium' | 'Low'
  bestApproach: string
}

interface ProspectResult {
  id: string
  name: string
  industry: string
  employees: number
  employeeRange: string
  revenue: string
  area: string
  website: string
  tags: string[]
  signals: string
  buyerProfile: string
  matchScore: number
  matchReasons: string[]
  contacts: POCContact[]
}

function getReachabilityColor(r: string) {
  if (r === 'High') return 'bg-emerald-100 text-emerald-700 border-emerald-200'
  if (r === 'Medium') return 'bg-amber-100 text-amber-700 border-amber-200'
  return 'bg-red-100 text-red-700 border-red-200'
}

function getSeniorityIcon(s: string) {
  if (s === 'C-Suite') return '👑'
  if (s === 'VP/Director') return '⭐'
  if (s === 'Head') return '🎯'
  return '📋'
}

function POCCard({ poc }: { poc: POCContact }) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      setTimeout(() => setCopied(null), 2000)
    } catch { /* fallback */ }
  }

  return (
    <div className="p-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-300 hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-sm font-bold text-indigo-600">
            {poc.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <p className="text-sm font-semibold flex items-center gap-1">
              {getSeniorityIcon(poc.seniority)} {poc.name}
            </p>
            <p className="text-xs text-muted-foreground">{poc.title}</p>
          </div>
        </div>
        <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium border ${getReachabilityColor(poc.reachability)}`}>
          {poc.reachability}
        </span>
      </div>

      <div className="space-y-1.5 mt-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Mail className="h-3 w-3 shrink-0" />
          <span className="truncate flex-1">{poc.emailPattern}</span>
          <button
            onClick={() => copyText(poc.emailPattern, 'email')}
            className="shrink-0 p-0.5 rounded hover:bg-gray-100 transition-colors"
            title="Copy email"
          >
            {copied === 'email' ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Linkedin className="h-3 w-3 shrink-0" />
          <span className="truncate flex-1">{poc.linkedinPattern}</span>
          <a
            href={`https://${poc.linkedinPattern}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 p-0.5 rounded hover:bg-gray-100 transition-colors"
            title="Open LinkedIn"
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <IndianRupee className="h-3 w-3 shrink-0" />
          <span>{poc.likelyBudget}</span>
        </div>
      </div>

      <div className="mt-2.5 p-2 bg-slate-50 rounded-md">
        <p className="text-[10px] font-semibold uppercase text-slate-500 mb-0.5">Best Approach</p>
        <p className="text-xs text-slate-700">{poc.bestApproach}</p>
      </div>
    </div>
  )
}

export default function ProspectSearch() {
  const [results, setResults] = useState<ProspectResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [totalCount, setTotalCount] = useState(0)
  const [streamedCount, setStreamedCount] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(true)

  // Filters
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([])
  const [employeeRange, setEmployeeRange] = useState('0-999999')
  const [minRevenue, setMinRevenue] = useState('0')
  const [selectedAreas, setSelectedAreas] = useState<string[]>([])
  const [keywords, setKeywords] = useState('')
  const [signalsOnly, setSignalsOnly] = useState(false)

  const abortRef = useRef<AbortController | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const stopSearch = useCallback(() => {
    abortRef.current?.abort()
    setIsSearching(false)
    if (timerRef.current) clearInterval(timerRef.current)
  }, [])

  const startSearch = useCallback(() => {
    stopSearch()
    setResults([])
    setStreamedCount(0)
    setTotalCount(0)
    setElapsed(0)
    setIsSearching(true)

    const controller = new AbortController()
    abortRef.current = controller

    const er = employeeRange.split('-')
    const minEmp = parseInt(er[0]) || 0
    const maxEmp = parseInt(er[1]) || 999999

    const params = new URLSearchParams()
    if (selectedIndustries.length) params.set('industries', selectedIndustries.join(','))
    params.set('minEmployees', String(minEmp))
    params.set('maxEmployees', String(maxEmp))
    if (minRevenue !== '0') params.set('minRevenue', minRevenue)
    if (selectedAreas.length) params.set('areas', selectedAreas.join(','))
    if (keywords) params.set('keywords', keywords)
    if (signalsOnly) params.set('signals', 'true')

    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000)

    const url = `/api/prospect-search?${params.toString()}`

    fetch(url, { signal: controller.signal })
      .then(response => {
        const reader = response.body?.getReader()
        const decoder = new TextDecoder()
        if (!reader) return

        let buffer = ''

        function process() {
          reader.read().then(({ done, value }) => {
            if (done) {
              setIsSearching(false)
              if (timerRef.current) clearInterval(timerRef.current)
              return
            }

            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split('\n')
            buffer = lines.pop() || ''

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                try {
                  const data = JSON.parse(line.slice(6))
                  if (data.type === 'meta') {
                    setTotalCount(data.total)
                  } else if (data.type === 'result') {
                    setResults(prev => [...prev, data.data])
                    setStreamedCount(data.index)
                  } else if (data.type === 'done') {
                    setIsSearching(false)
                    if (timerRef.current) clearInterval(timerRef.current)
                  }
                } catch { /* skip malformed */ }
              }
            }
            process()
          }).catch(() => {
            setIsSearching(false)
            if (timerRef.current) clearInterval(timerRef.current)
          })
        }
        process()
      })
      .catch(() => {
        setIsSearching(false)
        if (timerRef.current) clearInterval(timerRef.current)
      })
  }, [selectedIndustries, employeeRange, minRevenue, selectedAreas, keywords, signalsOnly, stopSearch])

  const handleSave = async (prospect: ProspectResult) => {
    setSaved(prev => new Set([...prev, prospect.id]))
    try {
      await fetch('/api/prospect-save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prospect),
      })
    } catch { /* saved in UI regardless */ }
  }

  const toggleIndustry = (ind: string) => {
    setSelectedIndustries(prev =>
      prev.includes(ind) ? prev.filter(i => i !== ind) : [...prev, ind]
    )
  }

  const toggleArea = (area: string) => {
    setSelectedAreas(prev =>
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    )
  }

  const clearFilters = () => {
    setSelectedIndustries([])
    setEmployeeRange('0-999999')
    setMinRevenue('0')
    setSelectedAreas([])
    setKeywords('')
    setSignalsOnly(false)
  }

  const activeFilterCount = [
    selectedIndustries.length > 0,
    employeeRange !== '0-999999',
    minRevenue !== '0',
    selectedAreas.length > 0,
    keywords.length > 0,
    signalsOnly,
  ].filter(Boolean).length

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const exportCSV = () => {
    const headers = ['Company', 'Industry', 'Employees', 'Revenue', 'Area', 'Match Score', 'Website', 'Buying Signal', 'POC Name', 'POC Title', 'POC Department', 'POC Email', 'POC LinkedIn', 'POC Reachability', 'POC Best Approach', 'Tags']
    const rows = results.flatMap(r => {
      if (r.contacts && r.contacts.length > 0) {
        return r.contacts.map(poc => [
          r.name, r.industry, String(r.employees), r.revenue, r.area,
          `${r.matchScore}%`, r.website, r.signals,
          poc.name, poc.title, poc.department, poc.emailPattern,
          `https://${poc.linkedinPattern}`, poc.reachability, poc.bestApproach,
          r.tags.join('; '),
        ])
      }
      return [[
        r.name, r.industry, String(r.employees), r.revenue, r.area,
        `${r.matchScore}%`, r.website, r.signals,
        '', '', '', '', '', '', '',
        r.tags.join('; '),
      ]]
    })
    const csv = [headers, ...rows].map(row => row.map(c => `"${(c || '').replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mandaala-prospects-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const shareWhatsApp = () => {
    const lines = results.map((r, i) => {
      const pocText = r.contacts && r.contacts.length > 0
        ? r.contacts.map(p => `   👤 *${p.name}* (${p.title})\n      📧 ${p.emailPattern} | 📱 ${p.reachability}\n      💡 ${p.bestApproach}`).join('\n')
        : ''
      return `${i + 1}. *${r.name}* (${r.industry})\n   👥 ${r.employeeRange} | 📍 ${r.area} | 💰 ${r.revenue}\n   🎯 Score: ${r.matchScore}%\n   ${r.signals ? `⚡ ${r.signals}\n` : ''}${pocText ? `   📋 *POC Contacts:*\n${pocText}\n` : ''}🌐 ${r.website}`
    })
    const text = `🏢 *Mandaala Prospect Results*\n${results.length} Hyderabad enterprises found\n\n${lines.join('\n\n')}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50 border-emerald-200'
    if (score >= 60) return 'text-blue-600 bg-blue-50 border-blue-200'
    if (score >= 40) return 'text-amber-600 bg-amber-50 border-amber-200'
    return 'text-gray-600 bg-gray-50 border-gray-200'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      {/* Hero Search Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Mandaala Prospect Engine</h1>
              <p className="text-white/70 text-sm">Live prospect discovery for Hyderabad enterprise market</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6 flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              <Input
                className="pl-12 h-12 bg-white/10 backdrop-blur border-white/20 text-white placeholder:text-white/40 focus:bg-white/15 focus:border-white/40 text-base"
                placeholder="Search for gifting keywords: employee merchandise, festival gifts, annual day, brand activation..."
                value={keywords}
                onChange={e => setKeywords(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && startSearch()}
              />
            </div>
            <Button
              size="lg"
              className={`h-12 px-8 font-semibold ${isSearching
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-white text-indigo-600 hover:bg-white/90'
                }`}
              onClick={isSearching ? stopSearch : startSearch}
            >
              {isSearching ? (
                <><Square className="h-5 w-5 mr-2" />Stop</>
              ) : (
                <><Play className="h-5 w-5 mr-2" />Search Prospects</>
              )}
            </Button>
          </div>

          {/* Quick Stats */}
          {(isSearching || results.length > 0) && (
            <div className="mt-4 flex items-center gap-6 text-sm text-white/70">
              <span className="flex items-center gap-1.5">
                <Radio className={`h-3.5 w-3.5 ${isSearching ? 'text-emerald-400 animate-pulse' : 'text-white/40'}`} />
                {isSearching ? 'Live streaming...' : 'Complete'}
              </span>
              <span>{streamedCount} / {totalCount} prospects found</span>
              <span>{elapsed}s elapsed</span>
              {saved.size > 0 && <span className="text-amber-300">{saved.size} saved</span>}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Filters Toggle */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2 text-muted-foreground"
          >
            <Filter className="h-4 w-4" />
            ICP Filters
            {activeFilterCount > 0 && (
              <Badge className="ml-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                {activeFilterCount}
              </Badge>
            )}
            {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs text-muted-foreground">
              <X className="h-3 w-3 mr-1" />Clear all
            </Button>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <Card className="mb-6 border-indigo-100">
            <CardContent className="p-5 space-y-5">
              {/* Industry */}
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  <Building2 className="h-3.5 w-3.5 inline mr-1" />Industry Vertical
                </Label>
                <div className="flex flex-wrap gap-2">
                  {INDUSTRIES.map(ind => (
                    <button
                      key={ind}
                      onClick={() => toggleIndustry(ind)}
                      className={`px-3 py-1.5 rounded-full text-sm border transition-all ${selectedIndustries.includes(ind)
                        ? 'bg-indigo-100 text-indigo-700 border-indigo-300 font-medium'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-200'
                        }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Company Size + Revenue + Area row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                    <Users className="h-3.5 w-3.5 inline mr-1" />Company Size
                  </Label>
                  <Select value={employeeRange} onValueChange={setEmployeeRange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {EMPLOYEE_RANGES.map(r => (
                        <SelectItem key={r.label} value={`${r.min}-${r.max}`}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                    <IndianRupee className="h-3.5 w-3.5 inline mr-1" />Min Revenue
                  </Label>
                  <Select value={minRevenue} onValueChange={setMinRevenue}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {REVENUE_OPTIONS.map(r => (
                        <SelectItem key={r.label} value={String(r.min)}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <div className="flex items-center gap-3 w-full">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <TrendingUp className="h-3.5 w-3.5 inline mr-1" />Buying Signals
                    </Label>
                    <Switch checked={signalsOnly} onCheckedChange={setSignalsOnly} />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Hyderabad Areas */}
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">
                  <MapPin className="h-3.5 w-3.5 inline mr-1" />Hyderabad Location
                </Label>
                <div className="flex flex-wrap gap-2">
                  {HYDERABAD_AREAS.map(area => (
                    <button
                      key={area}
                      onClick={() => toggleArea(area)}
                      className={`px-3 py-1.5 rounded-full text-sm border transition-all ${selectedAreas.includes(area)
                        ? 'bg-violet-100 text-violet-700 border-violet-300 font-medium'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-violet-200'
                        }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress Bar */}
        {isSearching && totalCount > 0 && (
          <div className="mb-6">
            <Progress value={(streamedCount / totalCount) * 100} className="h-2" />
          </div>
        )}

        {/* Results Header */}
        {results.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">
                {results.length} Prospects Found
              </h2>
              {isSearching && (
                <Badge className="bg-emerald-100 text-emerald-700 animate-pulse">
                  <Radio className="h-3 w-3 mr-1" />LIVE
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              {saved.size > 0 && (
                <Badge variant="outline" className="text-amber-600">
                  <Bookmark className="h-3 w-3 mr-1" />{saved.size} saved
                </Badge>
              )}
              <Button size="sm" variant="outline" onClick={exportCSV} className="gap-1.5">
                <Download className="h-3.5 w-3.5" />Export CSV
              </Button>
              <Button size="sm" variant="outline" onClick={shareWhatsApp} className="gap-1.5 bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100">
                <MessageCircle className="h-3.5 w-3.5" />Share on WhatsApp
              </Button>
            </div>
          </div>
        )}

        {/* Results Stream */}
        <div ref={resultsRef} className="space-y-4">
          {results.map((prospect, idx) => (
            <Card
              key={prospect.id}
              className={`transition-all duration-300 hover:shadow-lg border ${prospect.matchScore >= 80 ? 'border-emerald-200 bg-emerald-50/30' :
                  prospect.matchScore >= 60 ? 'border-blue-200 bg-blue-50/30' :
                    'border-gray-200'
                }`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Company Name + Score */}
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold truncate">{prospect.name}</h3>
                      <div className={`shrink-0 px-3 py-1 rounded-lg border font-bold text-lg ${getScoreColor(prospect.matchScore)}`}>
                        {prospect.matchScore}%
                      </div>
                    </div>

                    {/* Quick Info Row */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5" />
                        {prospect.industry}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {prospect.employeeRange} employees
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {prospect.area}
                      </span>
                      {prospect.revenue !== 'N/A' && (
                        <span className="flex items-center gap-1">
                          <IndianRupee className="h-3.5 w-3.5" />
                          {prospect.revenue}
                        </span>
                      )}
                    </div>

                    {/* Match Reasons */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {prospect.matchReasons.map((reason, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {reason}
                        </Badge>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {prospect.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 shrink-0">
                    <Button
                      size="sm"
                      variant={saved.has(prospect.id) ? 'default' : 'outline'}
                      onClick={() => handleSave(prospect)}
                      disabled={saved.has(prospect.id)}
                      className={saved.has(prospect.id) ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                    >
                      <Bookmark className="h-3.5 w-3.5 mr-1" />
                      {saved.has(prospect.id) ? 'Saved' : 'Save'}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setExpandedCard(expandedCard === prospect.id ? null : prospect.id)}
                    >
                      <Brain className="h-3.5 w-3.5 mr-1" />
                      {expandedCard === prospect.id ? <EyeOff className="h-3.5 w-3.5 mr-1" /> : <Eye className="h-3.5 w-3.5 mr-1" />}
                      Intel
                    </Button>
                  </div>
                </div>

                {/* Expanded Intel Panel */}
                {expandedCard === prospect.id && (
                  <div className="mt-4 pt-4 border-t space-y-4">
                    {/* Buying Signal */}
                    {prospect.signals && (
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <p className="text-xs font-semibold text-amber-700 uppercase mb-1 flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" />Buying Signal
                        </p>
                        <p className="text-sm text-amber-800">{prospect.signals}</p>
                      </div>
                    )}

                    {/* Decision Maker Profile */}
                    {prospect.buyerProfile && (
                      <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                        <p className="text-xs font-semibold text-indigo-700 uppercase mb-1 flex items-center gap-1">
                          <Target className="h-3.5 w-3.5" />Decision Maker Profile
                        </p>
                        <p className="text-sm text-indigo-800">{prospect.buyerProfile}</p>
                      </div>
                    )}

                    {/* Point of Contact Cards */}
                    {prospect.contacts && prospect.contacts.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5" />Key Decision Makers ({prospect.contacts.length})
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {prospect.contacts.map((poc, i) => (
                            <POCCard key={i} poc={poc} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Website */}
                    <div className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                      <a
                        href={prospect.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-indigo-600 hover:underline flex items-center gap-1"
                      >
                        {prospect.website}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {!isSearching && results.length === 0 && (
          <div className="text-center py-20">
            <div className="h-20 w-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center">
              <Search className="h-10 w-10 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Ready to Find Prospects</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Set your ICP filters above and click <strong>Search Prospects</strong> to stream
              Hyderabad enterprise companies in real-time.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              💡 Try selecting <strong>Pharmaceuticals</strong> + <strong>10,000+ employees</strong> to find high-value pharma prospects
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
