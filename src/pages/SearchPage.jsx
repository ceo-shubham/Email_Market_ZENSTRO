import React, { useState, useRef, useEffect } from 'react'
import {
  Search,
  Globe,
  Building2,
  Mail,
  Phone,
  User,
  ChevronDown,
  ChevronUp,
  Loader2,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  X,
  ExternalLink,
} from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const NICHES = [
  'E-commerce & Retail',
  'SaaS & Software',
  'Digital Marketing Agency',
  'Healthcare & MedTech',
  'FinTech & Finance',
  'EdTech & E-learning',
  'Real Estate & PropTech',
  'Logistics & Supply Chain',
  'Manufacturing & Industry',
  'Hospitality & Travel',
  'Legal & Compliance',
  'Non-Profit & NGO',
  'Media & Entertainment',
  'Startups (General)',
  'Restaurant & Food',
  'Fitness & Wellness',
  'Fashion & Apparel',
  'Architecture & Interior Design',
  'Event Management',
  'IT Services & Consulting',
]

const REGIONS = [
  'Global',
  'India',
  'United States',
  'United Kingdom',
  'Australia',
  'Canada',
  'Europe',
  'Southeast Asia',
  'Middle East',
]

function NichePicker({ selectedNiches, onChange }) {
  const [open, setOpen] = useState(false)
  const [customVal, setCustomVal] = useState('')
  const ref = useRef()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const toggle = (n) => {
    onChange(selectedNiches.includes(n) ? selectedNiches.filter(x => x !== n) : [...selectedNiches, n])
  }

  const addCustom = () => {
    const v = customVal.trim()
    if (v && !selectedNiches.includes(v)) {
      onChange([...selectedNiches, v])
      setCustomVal('')
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="z-input text-left flex items-center justify-between"
      >
        <span className={selectedNiches.length === 0 ? 'text-slate-400' : 'text-slate-900 font-medium'}>
          {selectedNiches.length === 0
            ? 'Select target industries...'
            : `${selectedNiches.length} selected`}
        </span>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Selected tags */}
      {selectedNiches.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {selectedNiches.map(n => (
            <span key={n} className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs text-slate-800">
              {n}
              <button onClick={() => toggle(n)} className="text-slate-400 hover:text-red-500 ml-0.5">
                <X size={11} />
              </button>
            </span>
          ))}
          <button onClick={() => onChange([])} className="text-xs text-slate-500 hover:text-slate-900 px-1 font-medium">
            Clear all
          </button>
        </div>
      )}

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden">
          <div className="max-h-60 overflow-y-auto p-1.5 space-y-0.5">
            {NICHES.map(n => {
              const active = selectedNiches.includes(n)
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => toggle(n)}
                  className={`w-full text-left px-3 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{n}</span>
                  {active && <CheckCircle2 size={12} className="text-blue-600" />}
                </button>
              )
            })}
          </div>
          <div className="p-2 border-t border-slate-200 bg-slate-50">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Custom category..."
                value={customVal}
                onChange={e => setCustomVal(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addCustom()}
                className="z-input text-xs py-1.5"
              />
              <button onClick={addCustom} className="z-btn-secondary text-xs px-3 py-1.5 whitespace-nowrap">
                <Plus size={12} /> Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function SearchPage({ setActivePage, foundCompanies, setFoundCompanies }) {
  const [selectedNiches, setSelectedNiches] = useState([])
  const [region, setRegion] = useState('Global')
  const [keywords, setKeywords] = useState('')
  const [fetchCount, setFetchCount] = useState(10)
  const [loading, setLoading] = useState(false)
  const [expandedRow, setExpandedRow] = useState(null)
  const [selected, setSelected] = useState([])
  const [searchDone, setSearchDone] = useState(false)

  const handleSearch = async () => {
    if (selectedNiches.length === 0) {
      toast.error('Select at least one industry category')
      return
    }
    setLoading(true)
    setSearchDone(false)
    try {
      const { data } = await axios.post('/api/search-companies', {
        niches: selectedNiches,
        region,
        keywords,
        fetchCount,
      })
      setFoundCompanies(data.companies || [])
      setSelected([])
      setSearchDone(true)
      const csvMsg = data.csvInfo ? ` and saved to ${data.csvInfo.filename}` : ''
      toast.success(`Retrieved ${data.companies?.length || 0} companies${csvMsg}`)
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Search failed. Verify API configuration.')
    } finally {
      setLoading(false)
    }
  }

  const toggleSelect = (idx) => {
    setSelected(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    )
  }

  const selectAll = () => {
    if (selected.length === foundCompanies.length) {
      setSelected([])
    } else {
      setSelected(foundCompanies.map((_, i) => i))
    }
  }

  const removeCompany = (idx) => {
    setFoundCompanies(prev => prev.filter((_, i) => i !== idx))
    setSelected(prev => prev.filter(i => i !== idx).map(i => i > idx ? i - 1 : i))
  }

  const proceedToEmail = () => {
    if (foundCompanies.length === 0) {
      toast.error('Search and locate companies first')
      return
    }
    setActivePage('email')
  }

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Company Discovery</h1>
          <p className="text-xs text-slate-500 mt-1">
            Query public corporate indexes and extract verified contact points.
          </p>
        </div>
      </div>

      {/* Query Form */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Industry Verticals</label>
            <NichePicker selectedNiches={selectedNiches} onChange={setSelectedNiches} />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Target Territory</label>
            <select
              value={region}
              onChange={e => setRegion(e.target.value)}
              className="z-input"
            >
              {REGIONS.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
              Search Modifiers <span className="text-slate-400 font-normal">(Optional query filters)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. software, enterprise, logistics, no-code..."
              value={keywords}
              onChange={e => setKeywords(e.target.value)}
              className="z-input"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
              <span>Target Batch Size</span>
              <span className="text-slate-900 font-mono font-bold">{fetchCount} leads</span>
            </div>
            <input
              type="range"
              min={5}
              max={50}
              step={5}
              value={fetchCount}
              onChange={e => setFetchCount(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleSearch}
            disabled={loading}
            className="z-btn-primary"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Executing Crawler...</span>
              </>
            ) : (
              <>
                <Search size={14} />
                <span>Run Company Search</span>
              </>
            )}
          </button>
          {foundCompanies.length > 0 && (
            <button
              onClick={handleSearch}
              disabled={loading}
              className="z-btn-secondary"
            >
              <RefreshCw size={13} />
              <span>Refresh Results</span>
            </button>
          )}
        </div>
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3 shadow-sm">
          <Loader2 size={24} className="text-slate-900 animate-spin mx-auto" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Crawling Public Sources</p>
            <p className="text-xs text-slate-500 mt-1">
              Executing search queries, parsing contact routes (/contact, /about), and extracting verified contact records.
            </p>
          </div>
        </div>
      )}

      {/* Results Table / Cards */}
      {!loading && foundCompanies.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-600">
                <strong className="text-slate-900 font-mono">{foundCompanies.length}</strong> records discovered
              </span>
              <button
                onClick={selectAll}
                className="text-xs text-blue-600 font-medium hover:underline"
              >
                {selected.length === foundCompanies.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
            <button
              onClick={proceedToEmail}
              className="z-btn-primary"
            >
              <span>{selected.length > 0 ? `Stage ${selected.length} Selected` : 'Stage All for Outreach'}</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="space-y-2">
            {foundCompanies.map((company, idx) => (
              <CompanyCard
                key={idx}
                company={company}
                idx={idx}
                selected={selected.includes(idx)}
                onToggle={() => toggleSelect(idx)}
                onRemove={() => removeCompany(idx)}
                expanded={expandedRow === idx}
                onExpand={() => setExpandedRow(expandedRow === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      )}

      {!loading && searchDone && foundCompanies.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center shadow-sm">
          <AlertCircle size={24} className="text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-900">No Matching Companies Discovered</p>
          <p className="text-xs text-slate-500 mt-1">Adjust search vertical, territory, or modifiers.</p>
        </div>
      )}
    </div>
  )
}

function CompanyCard({ company, idx, selected, onToggle, onRemove, expanded, onExpand }) {
  return (
    <div className={`bg-white border rounded-lg transition-colors shadow-sm ${selected ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200'}`}>
      <div className="flex items-center gap-3 px-4 py-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          className="rounded border-slate-300 text-slate-900 focus:ring-0 cursor-pointer"
        />

        <div className="w-7 h-7 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0">
          <Building2 size={14} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 text-sm truncate">{company.name}</span>
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="text-blue-600 hover:underline text-xs flex items-center gap-1 flex-shrink-0 font-mono"
              >
                <span>{new URL(company.website).hostname.replace('www.', '')}</span>
                <ExternalLink size={10} />
              </a>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
            {company.email && (
              <span className="flex items-center gap-1 font-mono text-slate-800">
                <Mail size={11} className="text-blue-600" />
                {company.email}
              </span>
            )}
            {company.industry && <span>· {company.industry}</span>}
            {company.country && <span>· {company.country}</span>}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {company.email ? (
            <span className="status-badge bg-emerald-50 text-emerald-700 border-emerald-200">
              <CheckCircle2 size={11} /> Verified Contact
            </span>
          ) : (
            <span className="status-badge bg-amber-50 text-amber-700 border-amber-200">
              <AlertCircle size={11} /> Missing Direct Email
            </span>
          )}

          <button
            onClick={onExpand}
            className="p-1 text-slate-400 hover:text-slate-700 rounded transition-colors"
            title="Toggle Details"
          >
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
          <button
            onClick={onRemove}
            className="p-1 text-slate-400 hover:text-red-500 rounded transition-colors"
            title="Remove record"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-3">
          {company.description && (
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider mb-1">Company Profile</div>
              <p className="text-xs text-slate-700 leading-relaxed">{company.description}</p>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1.5">
              <div className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Corporate Contacts</div>
              {company.email && (
                <div className="flex items-center gap-2 text-slate-800 font-mono">
                  <Mail size={12} className="text-blue-600" /> {company.email}
                </div>
              )}
              {company.phone && (
                <div className="flex items-center gap-2 text-slate-800 font-mono">
                  <Phone size={12} className="text-blue-600" /> {company.phone}
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1.5">
              <div className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">Identified Decision-Maker</div>
              {company.ownerName ? (
                <div className="flex items-center gap-2 text-slate-900 font-medium">
                  <User size={12} className="text-emerald-600" /> {company.ownerName}
                </div>
              ) : (
                <div className="text-slate-400 italic text-[11px]">No executive name extracted</div>
              )}
              {company.ownerEmail && (
                <div className="flex items-center gap-2 text-slate-800 font-mono">
                  <Mail size={12} className="text-emerald-600" /> {company.ownerEmail}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
