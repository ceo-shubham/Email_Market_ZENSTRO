import React, { useState } from 'react'
import {
  LayoutDashboard,
  Search,
  Mail,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  FileText,
  Building,
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'search', label: 'Company Search', icon: Search },
  { id: 'email', label: 'Email Campaigns', icon: Mail },
  { id: 'campaigns', label: 'History & Logs', icon: BarChart3 },
  { id: 'settings', label: 'Configuration', icon: Settings },
]

export default function Sidebar({ activePage, setActivePage }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`flex flex-col h-screen bg-white border-r border-slate-200 transition-all duration-200 select-none shadow-sm ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-200">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-slate-900 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              <Building size={14} />
            </div>
            <div>
              <div className="font-bold text-sm tracking-tight text-slate-900">ZYANIX</div>
              <div className="text-[10px] text-slate-500 font-medium tracking-wide">Outreach Pipeline</div>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-7 h-7 rounded bg-slate-900 flex items-center justify-center text-white font-bold text-xs mx-auto shadow-sm">
            <Building size={14} />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ${collapsed ? 'mx-auto mt-2' : ''}`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2.5 py-4 space-y-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                active
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              } ${collapsed ? 'justify-center px-0' : ''}`}
              title={collapsed ? label : ''}
            >
              <Icon
                size={16}
                className={active ? 'text-slate-900' : 'text-slate-400'}
              />
              {!collapsed && <span>{label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Legal & Version Footer */}
      {!collapsed ? (
        <div className="p-3 border-t border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <button
              onClick={() => setActivePage('privacy')}
              className={`hover:text-slate-900 transition-colors ${activePage === 'privacy' ? 'text-slate-900 font-semibold' : ''}`}
            >
              Privacy
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={() => setActivePage('terms')}
              className={`hover:text-slate-900 transition-colors ${activePage === 'terms' ? 'text-slate-900 font-semibold' : ''}`}
            >
              Terms
            </button>
            <span className="text-slate-300">·</span>
            <span className="text-[10px] text-slate-400">v1.2</span>
          </div>
        </div>
      ) : (
        <div className="p-2 border-t border-slate-200 flex flex-col items-center gap-2">
          <button
            onClick={() => setActivePage('privacy')}
            className="text-slate-400 hover:text-slate-700"
            title="Privacy Policy"
          >
            <Shield size={14} />
          </button>
        </div>
      )}
    </aside>
  )
}
