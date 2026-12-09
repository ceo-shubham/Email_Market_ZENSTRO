import React from 'react'
import {
  Search,
  Mail,
  BarChart3,
  Globe,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Database,
  ShieldCheck,
  Cpu,
} from 'lucide-react'

export default function Dashboard({ setActivePage, campaignHistory, foundCompanies }) {
  const sentCount = campaignHistory.filter(h => h.status === 'sent').length
  const failedCount = campaignHistory.filter(h => h.status === 'failed').length
  const pendingCount = campaignHistory.filter(h => h.status === 'pending').length

  const stats = [
    {
      label: 'Prospects in Memory',
      value: foundCompanies.length,
      detail: 'Available for outreach in active session',
      icon: Globe,
    },
    {
      label: 'Delivered Messages',
      value: sentCount,
      detail: 'Verified deliveries via Resend API',
      icon: Mail,
    },
    {
      label: 'Pending Queue',
      value: pendingCount,
      detail: 'Awaiting user review or dispatch',
      icon: Clock,
    },
    {
      label: 'Recorded Campaigns',
      value: campaignHistory.length,
      detail: 'Logged in local tracking database',
      icon: BarChart3,
    },
  ]

  const quickActions = [
    {
      page: 'search',
      title: 'Company Search',
      description: 'Define target geography and categories to extract verified corporate leads.',
      icon: Search,
      actionText: 'Open Search',
    },
    {
      page: 'email',
      title: 'Email Campaigns',
      description: 'Review multi-model copy drafts, customize templates, and dispatch outreach.',
      icon: Mail,
      actionText: 'Compose & Review',
    },
    {
      page: 'campaigns',
      title: 'History & Logs',
      description: 'Inspect transaction IDs, export CSV callsets, and verify delivery timestamps.',
      icon: BarChart3,
      actionText: 'View History',
    },
  ]

  const capabilities = [
    { title: 'Web Applications', desc: 'Custom portals, e-commerce, and high-performance React/Node platforms' },
    { title: 'Workflow Automation', desc: 'Internal process automation, CRM integration, and scraping pipelines' },
    { title: 'Cloud Infrastructure', desc: 'DNS configuration, secure hosting, data backups, and server maintenance' },
    { title: 'Security Auditing', desc: 'Vulnerability assessment, code reviews, and infrastructure hardening' },
    { title: 'Technical Support', desc: 'Linux server troubleshooting, bug resolution, and SLA maintenance' },
  ]

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">System Overview</h1>
          <p className="text-xs text-slate-500 mt-1">
            Autonomous client discovery, contact harvesting, and transactional cold email delivery.
          </p>
        </div>
        <div className="flex items-center gap-2 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-xs font-medium text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
          <span>Engine Active</span>
        </div>
      </div>

      {/* Real Metric Counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, detail, icon: Icon }) => (
          <div key={label} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-3">
              <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
              <Icon size={16} className="text-slate-400" />
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono">{value}</div>
            <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">{detail}</p>
          </div>
        ))}
      </div>

      {/* Operational Workflows */}
      <div>
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Workflows</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {quickActions.map(({ page, title, description, icon: Icon, actionText }) => (
            <div
              key={page}
              className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-700 mb-3 border border-slate-200">
                  <Icon size={16} />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{description}</p>
              </div>
              <button
                onClick={() => setActivePage(page)}
                className="z-btn-secondary text-xs w-full justify-between"
              >
                <span>{actionText}</span>
                <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Service Offerings */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Commercial Capabilities Portfolio</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              These verified service profiles are referenced by the copywriting engine when generating client pitches.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
            5 Modules Configured
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {capabilities.map(c => (
            <div key={c.title} className="p-3 bg-slate-50 border border-slate-200 rounded">
              <div className="text-xs font-medium text-slate-900 mb-1">{c.title}</div>
              <div className="text-[11px] text-slate-500 leading-snug">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
