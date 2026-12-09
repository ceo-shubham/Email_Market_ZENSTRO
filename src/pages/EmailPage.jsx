import React, { useState, useRef } from 'react'
import {
  Mail,
  Send,
  Edit3,
  Loader2,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Building2,
  AlertCircle,
  FileText,
  Sliders,
  Check,
} from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

export default function EmailPage({ foundCompanies, campaignHistory, setCampaignHistory }) {
  const [subject, setSubject] = useState('Partnership Inquiry — ZYANIX Technology Solutions')
  const [customNote, setCustomNote] = useState('')
  const [generatedEmails, setGeneratedEmails] = useState({})
  const [editedEmails, setEditedEmails] = useState({})
  const [expandedIdx, setExpandedIdx] = useState(null)
  const [generatingIdx, setGeneratingIdx] = useState(null)
  const [sendingIdx, setSendingIdx] = useState(null)
  const [sentStatus, setSentStatus] = useState({})
  const [evaluationResults, setEvaluationResults] = useState({})
  const [bulkRunning, setBulkRunning] = useState(false)
  const stopBulk = useRef(false)

  const getEmailBody = (idx) =>
    editedEmails[idx] !== undefined ? editedEmails[idx] : generatedEmails[idx] || ''

  const generateOne = async (company, idx) => {
    setGeneratingIdx(idx)
    try {
      const { data } = await axios.post('/api/generate-email', {
        company,
        customNote,
        subject,
      })
      setGeneratedEmails(prev => ({ ...prev, [idx]: data.emailBody }))
      if (data.suggestedSubject) {
        foundCompanies[idx].suggestedSubject = data.suggestedSubject
      }
      if (data.battleResult) {
        setEvaluationResults(prev => ({ ...prev, [idx]: data.battleResult }))
      }
      setEditedEmails(prev => {
        const copy = { ...prev }
        delete copy[idx]
        return copy
      })
      setExpandedIdx(idx)
      toast.success(`Draft generated for ${company.name}`)
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Failed to generate email')
    } finally {
      setGeneratingIdx(null)
    }
  }

  const generateAll = async () => {
    const companies = foundCompanies.filter(c => c.email)
    if (companies.length === 0) {
      toast.error('No companies with verified emails available')
      return
    }
    toast.loading(`Generating drafts for ${companies.length} records...`, { id: 'gen-all' })
    for (let i = 0; i < foundCompanies.length; i++) {
      if (!foundCompanies[i].email) continue
      setGeneratingIdx(i)
      try {
        const { data } = await axios.post('/api/generate-email', {
          company: foundCompanies[i],
          customNote,
          subject,
        })
        setGeneratedEmails(prev => ({ ...prev, [i]: data.emailBody }))
        if (data.battleResult) {
          setEvaluationResults(prev => ({ ...prev, [i]: data.battleResult }))
        }
      } catch { /* continue */ }
      setGeneratingIdx(null)
    }
    toast.success('Batch generation complete', { id: 'gen-all' })
  }

  const sendOne = async (company, idx) => {
    if (!company.email) {
      toast.error('Record missing valid recipient address')
      return
    }
    const body = getEmailBody(idx)
    if (!body) {
      toast.error('Generate or compose email draft first')
      return
    }
    setSendingIdx(idx)
    try {
      const emailSubject = company.suggestedSubject || subject
      await axios.post('/api/send-email', {
        to: company.email,
        subject: emailSubject,
        body,
        companyName: company.name,
      })
      setSentStatus(prev => ({ ...prev, [idx]: 'sent' }))
      setCampaignHistory(prev => [
        ...prev,
        {
          company: company.name,
          email: company.email,
          subject: emailSubject,
          status: 'sent',
          sentAt: new Date().toISOString(),
        },
      ])
      toast.success(`Dispatched to ${company.email}`)
    } catch (err) {
      setSentStatus(prev => ({ ...prev, [idx]: 'failed' }))
      setCampaignHistory(prev => [
        ...prev,
        {
          company: company.name,
          email: company.email,
          subject: company.suggestedSubject || subject,
          status: 'failed',
          sentAt: new Date().toISOString(),
        },
      ])
      toast.error(err?.response?.data?.error || 'Email dispatch failed')
    } finally {
      setSendingIdx(null)
    }
  }

  const sendAll = async () => {
    const ready = foundCompanies.map((c, i) => ({ c, i })).filter(({ c, i }) => c.email && getEmailBody(i))
    if (ready.length === 0) {
      toast.error('No generated drafts with valid emails ready to send')
      return
    }
    setBulkRunning(true)
    stopBulk.current = false
    toast.loading(`Dispatching queue (${ready.length} emails)...`, { id: 'bulk-send' })

    for (let k = 0; k < ready.length; k++) {
      if (stopBulk.current) {
        toast.dismiss('bulk-send')
        toast('Queue paused by user')
        break
      }
      const { c, i } = ready[k]
      await sendOne(c, i)
      // Rate limiting buffer: 1.5s between dispatches
      await new Promise(r => setTimeout(r, 1500))
    }
    setBulkRunning(false)
    toast.success('Queue processing concluded', { id: 'bulk-send' })
  }

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Outreach Campaign Dispatch</h1>
          <p className="text-xs text-slate-500 mt-1">
            Review personalized copy, compare drafting models, and dispatch verified transactions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {foundCompanies.length > 0 && (
            <>
              <button
                onClick={generateAll}
                disabled={generatingIdx !== null || bulkRunning}
                className="z-btn-secondary text-xs"
              >
                <span>Draft All Pitches</span>
              </button>
              <button
                onClick={sendAll}
                disabled={bulkRunning}
                className="z-btn-primary text-xs"
              >
                <Send size={13} />
                <span>Dispatch Verified Queue</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Global Campaign Configuration */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 shadow-sm">
        <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Campaign Parameters</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-slate-600 font-medium">Default Subject Template</label>
            <input
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="z-input"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-slate-600 font-medium">Campaign Instructions / Value Angles</label>
            <input
              type="text"
              placeholder="e.g. emphasize guaranteed 1-week turnaround and web automation capabilities..."
              value={customNote}
              onChange={e => setCustomNote(e.target.value)}
              className="z-input"
            />
          </div>
        </div>
      </div>

      {/* Companies Queue List */}
      {foundCompanies.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center shadow-sm">
          <Mail size={24} className="text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-900">No Prospects in Active Queue</p>
          <p className="text-xs text-slate-500 mt-1">
            Execute a search in the Company Search module to stage targets here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {foundCompanies.map((company, idx) => {
            const body = getEmailBody(idx)
            const isGenerating = generatingIdx === idx
            const isSending = sendingIdx === idx
            const status = sentStatus[idx]
            const isExpanded = expandedIdx === idx
            const evaluation = evaluationResults[idx]

            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm"
              >
                <div className="flex items-center justify-between p-4 gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0">
                      <Building2 size={15} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 text-sm truncate">{company.name}</span>
                        {company.industry && (
                          <span className="text-xs text-slate-500">· {company.industry}</span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5 truncate">
                        {company.email || 'No email harvested'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {status === 'sent' && (
                      <span className="status-badge bg-emerald-50 text-emerald-700 border-emerald-200">
                        <CheckCircle2 size={11} /> Sent
                      </span>
                    )}
                    {status === 'failed' && (
                      <span className="status-badge bg-rose-50 text-rose-700 border-rose-200">
                        <XCircle size={11} /> Failed
                      </span>
                    )}

                    <button
                      onClick={() => generateOne(company, idx)}
                      disabled={isGenerating || isSending}
                      className="z-btn-secondary text-xs px-3 py-1.5"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 size={12} className="animate-spin" />
                          <span>Drafting...</span>
                        </>
                      ) : (
                        <span>{body ? 'Regenerate' : 'Draft Pitch'}</span>
                      )}
                    </button>

                    {body && (
                      <>
                        <button
                          onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                          className="z-btn-secondary text-xs px-2.5 py-1.5"
                          title="Toggle editor"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => sendOne(company, idx)}
                          disabled={isSending || !company.email}
                          className="z-btn-primary text-xs px-3 py-1.5"
                        >
                          {isSending ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <>
                              <Send size={12} />
                              <span>Dispatch</span>
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Expanded Draft Editor & Model Evaluation */}
                {isExpanded && body && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/70">
                    {evaluation && (
                      <div className="p-2.5 bg-blue-50/80 border border-blue-200 rounded text-xs space-y-1">
                        <div className="flex items-center justify-between text-blue-900 font-semibold">
                          <span>Model Evaluation Summary</span>
                          <span className="font-mono text-[11px] text-blue-700">Selected: Candidate {evaluation.winner}</span>
                        </div>
                        <p className="text-slate-600 text-[11px] leading-relaxed">{evaluation.reason}</p>
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">
                        Subject Line
                      </label>
                      <input
                        type="text"
                        value={company.suggestedSubject || subject}
                        onChange={e => {
                          company.suggestedSubject = e.target.value
                          setGeneratedEmails({ ...generatedEmails })
                        }}
                        className="z-input text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">
                        Outreach Body (Plain text automatically converted to responsive corporate HTML)
                      </label>
                      <textarea
                        rows={7}
                        value={body}
                        onChange={e => setEditedEmails({ ...editedEmails, [idx]: e.target.value })}
                        className="z-input text-xs font-mono leading-relaxed"
                      />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
