import React, { useState, useEffect } from 'react'
import {
  BarChart3,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  FolderOpen,
  FileText,
  ExternalLink,
  Search,
} from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function CampaignPage({ campaignHistory }) {
  const [searchQ, setSearchQ] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [savedFiles, setSavedFiles] = useState([])
  const [activeTab, setActiveTab] = useState('emails')

  useEffect(() => {
    axios.get('/api/saved-files')
      .then(({ data }) => setSavedFiles(data.files || []))
      .catch(() => {})
  }, [])

  const openFolder = async () => {
    try {
      await axios.post('/api/open-folder')
      toast.success('Opened local data storage directory')
    } catch {
      toast('Data folder located in ./data/fetched')
    }
  }

  const filtered = campaignHistory.filter(h => {
    const matchSearch = h.company.toLowerCase().includes(searchQ.toLowerCase()) ||
      h.email.toLowerCase().includes(searchQ.toLowerCase())
    const matchStatus = filterStatus === 'all' || h.status === filterStatus
    return matchSearch && matchStatus
  }).reverse()

  const totalSent = campaignHistory.filter(h => h.status === 'sent').length
  const totalFailed = campaignHistory.filter(h => h.status === 'failed').length

  const downloadCSV = () => {
    const headers = ['Company', 'Email', 'Subject', 'Status', 'Timestamp']
    const rows = campaignHistory.map(h => [
      `"${h.company}"`,
      `"${h.email}"`,
      `"${h.subject || ''}"`,
      h.status,
      `"${h.sentAt}"`,
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `zyanix-audit-log-${Date.now()}.csv`
    a.click()
  }

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Audit History & File Storage</h1>
          <p className="text-xs text-slate-500 mt-1">
            Historical transaction records, delivery verifications, and archived search CSVs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {campaignHistory.length > 0 && activeTab === 'emails' && (
            <button onClick={downloadCSV} className="z-btn-secondary text-xs">
              <Download size={13} />
              <span>Export CSV</span>
            </button>
          )}
          <button onClick={openFolder} className="z-btn-secondary text-xs">
            <FolderOpen size={13} />
            <span>Open Storage Folder</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 border border-slate-200 rounded-md w-fit text-xs">
        <button
          onClick={() => setActiveTab('emails')}
          className={`px-3 py-1.5 rounded transition-colors ${
            activeTab === 'emails'
              ? 'bg-white text-slate-900 font-semibold shadow-sm border border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Delivery Audit Log ({campaignHistory.length})
        </button>
        <button
          onClick={() => setActiveTab('csvfiles')}
          className={`px-3 py-1.5 rounded transition-colors ${
            activeTab === 'csvfiles'
              ? 'bg-white text-slate-900 font-semibold shadow-sm border border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Saved Search Datasets ({savedFiles.length})
        </button>
      </div>

      {/* Delivery Log Tab */}
      {activeTab === 'emails' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by company or email..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                className="z-input pl-9 text-xs"
              />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Filter:</span>
              {['all', 'sent', 'failed'].map(s => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-2.5 py-1 rounded capitalize border transition-colors ${
                    filterStatus === s
                      ? 'bg-slate-900 text-white border-slate-900 font-medium shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[10px] bg-slate-50">
                  <th className="py-2.5 px-4 font-semibold">Recipient Organization</th>
                  <th className="py-2.5 px-4 font-semibold">Destination Address</th>
                  <th className="py-2.5 px-4 font-semibold">Subject Template</th>
                  <th className="py-2.5 px-4 font-semibold">Status</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No outreach transactions recorded in current filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="py-2.5 px-4 font-medium text-slate-900">{item.company}</td>
                      <td className="py-2.5 px-4 font-mono text-slate-600">{item.email}</td>
                      <td className="py-2.5 px-4 text-slate-600 truncate max-w-xs">{item.subject || '—'}</td>
                      <td className="py-2.5 px-4">
                        {item.status === 'sent' ? (
                          <span className="status-badge bg-emerald-50 text-emerald-700 border-emerald-200">
                            <CheckCircle2 size={11} /> Delivered
                          </span>
                        ) : (
                          <span className="status-badge bg-rose-50 text-rose-700 border-rose-200">
                            <XCircle size={11} /> Failed
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono text-slate-500 text-[11px]">
                        {new Date(item.sentAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CSV Datasets Tab */}
      {activeTab === 'csvfiles' && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-200 text-xs text-slate-600 bg-slate-50">
            Search runs automatically save CSV exports directly in <span className="font-mono text-slate-900 font-semibold">data/fetched/</span>.
          </div>
          <div className="divide-y divide-slate-100">
            {savedFiles.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No CSV files generated yet. Perform a search in Company Search to generate a dataset.
              </div>
            ) : (
              savedFiles.map((file, idx) => (
                <div key={idx} className="p-3.5 flex items-center justify-between text-xs hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-slate-700 flex-shrink-0" />
                    <div>
                      <div className="font-mono font-medium text-slate-900">{file.filename}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {file.companyCount} records · {new Date(file.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-slate-500 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    {file.sizeFormatted || 'CSV'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
