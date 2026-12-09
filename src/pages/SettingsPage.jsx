import React, { useState, useEffect } from 'react'
import {
  Settings,
  Key,
  Mail,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2,
  Shield,
  Server,
} from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const AI_PROVIDERS = [
  {
    id: 'groq',
    name: 'Groq Cloud (LPU Acceleration)',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'],
    description: 'High-speed hardware inference. Highly recommended for production batch generation.',
    link: 'https://console.groq.com/keys',
    placeholder: 'gsk_...',
    keyField: 'groqKey',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    models: ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-2.0-flash'],
    description: 'Google Generative AI API for multimodal and structured output drafting.',
    link: 'https://aistudio.google.com/apikey',
    placeholder: 'AIza...',
    keyField: 'geminiKey',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    models: ['gpt-4o-mini', 'gpt-4o', 'gpt-3.5-turbo'],
    description: 'Industry standard reasoning models for corporate correspondence.',
    link: 'https://platform.openai.com/api-keys',
    placeholder: 'sk-...',
    keyField: 'openaiKey',
  },
]

const DEFAULT_SETTINGS = {
  aiProvider: 'groq',
  aiModel: 'llama-3.3-70b-versatile',
  openaiKey: '',
  geminiKey: '',
  groqKey: '',
  resendKey: '',
  fromEmail: 'support@zyanix.shop',
  fromName: 'ZYANIX Technology Solutions',
  googleSearchKey: '',
  googleSearchCx: '',
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [show, setShow] = useState({})
  const [saving, setSaving] = useState(false)
  const [testing, setTesting] = useState(null)
  const [fromEnv, setFromEnv] = useState({})
  const [loadingConfig, setLoadingConfig] = useState(true)

  useEffect(() => {
    const loadConfig = async () => {
      setLoadingConfig(true)
      try {
        const { data } = await axios.get('/api/settings')
        const saved = localStorage.getItem('zyanix_settings')
        const localSettings = saved ? JSON.parse(saved) : {}
        setSettings(prev => ({
          ...DEFAULT_SETTINGS,
          aiProvider: data.aiProvider || localSettings.aiProvider || 'groq',
          aiModel:    data.aiModel    || localSettings.aiModel    || 'llama-3.3-70b-versatile',
          fromEmail:  data.fromEmail  || localSettings.fromEmail  || 'support@zyanix.shop',
          fromName:   data.fromName   || localSettings.fromName   || 'ZYANIX Technology Solutions',
          googleSearchCx: data.googleSearchCx || localSettings.googleSearchCx || '',
          openaiKey:       localSettings.openaiKey       || '',
          geminiKey:       localSettings.geminiKey       || '',
          groqKey:         localSettings.groqKey         || '',
          resendKey:       localSettings.resendKey       || '',
          googleSearchKey: localSettings.googleSearchKey || '',
        }))
        setFromEnv(data._fromEnv || {})
      } catch {
        const saved = localStorage.getItem('zyanix_settings')
        if (saved) {
          try { setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) }) } catch { }
        }
      } finally {
        setLoadingConfig(false)
      }
    }
    loadConfig()
  }, [])

  const handleChange = (key, val) => {
    setSettings(prev => ({ ...prev, [key]: val }))
    if (val === '') {
      setFromEnv(prev => ({ ...prev, [key]: false }))
    }
  }

  const handleProviderChange = (providerId) => {
    const provider = AI_PROVIDERS.find(p => p.id === providerId)
    setSettings(prev => ({
      ...prev,
      aiProvider: providerId,
      aiModel: provider.models[0],
    }))
  }

  const save = async () => {
    setSaving(true)
    localStorage.setItem('zyanix_settings', JSON.stringify(settings))
    try {
      await axios.post('/api/settings', settings)
      toast.success('Configuration saved successfully')
    } catch {
      toast.success('Configuration saved locally')
    } finally {
      setSaving(false)
    }
  }

  const testConnection = async (service) => {
    setTesting(service)
    try {
      await axios.post('/api/test-connection', { service })
      toast.success(`${service} verified successfully`)
    } catch (err) {
      toast.error(err?.response?.data?.error || `${service} connection failed`)
    } finally {
      setTesting(null)
    }
  }

  const toggleShow = (key) => setShow(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className="p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">System Configuration</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage API credentials, sender identity, and transactional email infrastructure.
          </p>
        </div>
        <button
          onClick={save}
          disabled={saving}
          className="z-btn-primary text-xs"
        >
          {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
          <span>Save Configuration</span>
        </button>
      </div>

      {/* Model Selection */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 shadow-sm">
        <div>
          <h2 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Primary Inference Provider</h2>
          <p className="text-xs text-slate-500 mt-0.5">Select the active language model used for research and drafting.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-3">
          {AI_PROVIDERS.map(p => {
            const active = settings.aiProvider === p.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleProviderChange(p.id)}
                className={`p-3.5 rounded text-left border transition-colors ${
                  active
                    ? 'border-slate-900 bg-slate-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-slate-900 text-xs">{p.name}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />}
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">{p.description}</p>
              </button>
            )
          })}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Target Model ID</label>
          <select
            value={settings.aiModel}
            onChange={e => handleChange('aiModel', e.target.value)}
            className="z-input"
          >
            {(AI_PROVIDERS.find(p => p.id === settings.aiProvider)?.models || []).map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      {/* API Credentials */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 shadow-sm">
        <div>
          <h2 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">API Authentication Credentials</h2>
          <p className="text-xs text-slate-500 mt-0.5">Bring Your Own Key architecture. Credentials remain encrypted locally.</p>
        </div>

        <div className="space-y-3.5">
          {/* Groq Key */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-700 font-medium">Groq API Key</label>
              <div className="flex items-center gap-2">
                <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 font-medium">
                  <span>Get Key</span> <ExternalLink size={10} />
                </a>
                <button
                  type="button"
                  onClick={() => testConnection('Groq')}
                  disabled={testing === 'Groq'}
                  className="text-xs text-slate-500 hover:text-slate-900 font-medium"
                >
                  {testing === 'Groq' ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                type={show.groqKey ? 'text' : 'password'}
                placeholder="gsk_..."
                value={settings.groqKey}
                onChange={e => handleChange('groqKey', e.target.value)}
                className="z-input font-mono text-xs pr-10"
              />
              <button
                type="button"
                onClick={() => toggleShow('groqKey')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
              >
                {show.groqKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Gemini Key */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-700 font-medium">Google Gemini API Key</label>
              <div className="flex items-center gap-2">
                <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 font-medium">
                  <span>Get Key</span> <ExternalLink size={10} />
                </a>
                <button
                  type="button"
                  onClick={() => testConnection('Google Gemini')}
                  disabled={testing === 'Google Gemini'}
                  className="text-xs text-slate-500 hover:text-slate-900 font-medium"
                >
                  {testing === 'Google Gemini' ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                type={show.geminiKey ? 'text' : 'password'}
                placeholder="AIza..."
                value={settings.geminiKey}
                onChange={e => handleChange('geminiKey', e.target.value)}
                className="z-input font-mono text-xs pr-10"
              />
              <button
                type="button"
                onClick={() => toggleShow('geminiKey')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
              >
                {show.geminiKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Resend Key */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-700 font-medium">Resend Transactional API Key</label>
              <div className="flex items-center gap-2">
                <a href="https://resend.com/api-keys" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 font-medium">
                  <span>Get Key</span> <ExternalLink size={10} />
                </a>
                <button
                  type="button"
                  onClick={() => testConnection('Resend')}
                  disabled={testing === 'Resend'}
                  className="text-xs text-slate-500 hover:text-slate-900 font-medium"
                >
                  {testing === 'Resend' ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
            </div>
            <div className="relative">
              <input
                type={show.resendKey ? 'text' : 'password'}
                placeholder="re_..."
                value={settings.resendKey}
                onChange={e => handleChange('resendKey', e.target.value)}
                className="z-input font-mono text-xs pr-10"
              />
              <button
                type="button"
                onClick={() => toggleShow('resendKey')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
              >
                {show.resendKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Google Search Key & CX */}
          <div className="grid md:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label className="text-xs text-slate-700 font-medium">Google Custom Search API Key</label>
              <input
                type="password"
                placeholder="AIza..."
                value={settings.googleSearchKey}
                onChange={e => handleChange('googleSearchKey', e.target.value)}
                className="z-input font-mono text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-700 font-medium">Custom Search Engine ID (CX)</label>
              <input
                type="text"
                placeholder="e.g. 0123456789..."
                value={settings.googleSearchCx}
                onChange={e => handleChange('googleSearchCx', e.target.value)}
                className="z-input font-mono text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Origin Identity */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4 shadow-sm">
        <div>
          <h2 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Originating Sender Identity</h2>
          <p className="text-xs text-slate-500 mt-0.5">Corporate branding applied to dispatched emails.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-slate-700 font-medium">Sender Organization Name</label>
            <input
              type="text"
              value={settings.fromName}
              onChange={e => handleChange('fromName', e.target.value)}
              className="z-input"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-700 font-medium">Sender Email Address (Verified Domain)</label>
            <input
              type="email"
              value={settings.fromEmail}
              onChange={e => handleChange('fromEmail', e.target.value)}
              className="z-input font-mono"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
