import React, { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import SearchPage from './pages/SearchPage.jsx'
import EmailPage from './pages/EmailPage.jsx'
import CampaignPage from './pages/CampaignPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsOfService from './pages/TermsOfService.jsx'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [foundCompanies, setFoundCompanies] = useState([])
  const [campaignHistory, setCampaignHistory] = useState([])

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard
          setActivePage={setActivePage}
          campaignHistory={campaignHistory}
          foundCompanies={foundCompanies}
        />
      case 'search':
        return <SearchPage
          setActivePage={setActivePage}
          foundCompanies={foundCompanies}
          setFoundCompanies={setFoundCompanies}
        />
      case 'email':
        return <EmailPage
          foundCompanies={foundCompanies}
          campaignHistory={campaignHistory}
          setCampaignHistory={setCampaignHistory}
        />
      case 'campaigns':
        return <CampaignPage campaignHistory={campaignHistory} />
      case 'settings':
        return <SettingsPage />
      case 'privacy':
        return <PrivacyPolicy setActivePage={setActivePage} />
      case 'terms':
        return <TermsOfService setActivePage={setActivePage} />
      default:
        return <Dashboard setActivePage={setActivePage} campaignHistory={campaignHistory} foundCompanies={foundCompanies} />
    }
  }

  return (
    <div className="flex h-screen bg-zyanix-dark overflow-hidden font-sans text-zyanix-text">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            color: '#0F172A',
            border: '1px solid #E2E8F0',
            borderRadius: '6px',
            fontSize: '13px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
          },
        }}
      />
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  )
}
