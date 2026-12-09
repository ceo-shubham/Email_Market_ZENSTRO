import React from 'react'
import { FileText, ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react'

export default function TermsOfService({ setActivePage }) {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 bg-white border border-slate-200 rounded-lg shadow-sm my-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <button
            onClick={() => setActivePage('dashboard')}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors mb-2 font-medium"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Terms & Conditions</h1>
          <p className="text-xs text-slate-500 mt-1">Effective Date: October 17, 2026 | Version 1.2</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-700 font-medium">
          <FileText size={14} className="text-blue-600" />
          <span>Commercial License</span>
        </div>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-600">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">1. Agreement to Terms</h2>
          <p>
            By deploying, installing, or operating the ZYANIX Outreach Engine software, you agree to be bound by these Terms and Conditions. If you are entering into this agreement on behalf of a company, agency, or other legal entity, you represent that you possess the authority to bind such entity.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">2. Acceptable Use Policy</h2>
          <p>
            You agree to utilize the software solely for legitimate business-to-business (B2B) communications and lead research. You expressly agree not to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
            <li>Conduct mass unsolicited consumer marketing (B2C) without prior opt-in consent.</li>
            <li>Send misleading, fraudulent, or harassing messages or transmit malicious code.</li>
            <li>Forge email headers or misrepresent sender identity in violation of CAN-SPAM or CASL.</li>
            <li>Scrape data in deliberate violation of individual website rate limits or robots exclusions.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">3. User Responsibility & Third-Party Accounts</h2>
          <p>
            The software facilitates interactions with third-party APIs (such as Groq, Google Cloud Search, and Resend). Users are exclusively responsible for maintaining their own third-party accounts in good standing and ensuring compliance with those third parties' respective terms of service. ZYANIX assumes no liability for suspensions, quota exhaustion, or termination of third-party API accounts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">4. Intellectual Property & License Grant</h2>
          <p>
            ZYANIX Technology Solutions grants you a non-exclusive, commercial license to install, operate, and utilize the software within your organization. All title, intellectual property, and proprietary algorithms remain the exclusive property of ZYANIX. All data and contacts acquired through your use of the system remain your exclusive property.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">5. Limitation of Liability</h2>
          <p>
            In no event shall ZYANIX Technology Solutions or its contributors be held liable for any indirect, consequential, punitive, or incidental damages, including but not limited to loss of business profits, domain reputation damage, or service interruptions arising out of the use or inability to use this software.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">6. Modifications & Governing Law</h2>
          <p>
            We reserve the right to modify these terms as legislation or technological standards evolve. These terms shall be governed and construed in accordance with the laws applicable to enterprise software licenses.
          </p>
        </section>
      </div>
    </div>
  )
}
