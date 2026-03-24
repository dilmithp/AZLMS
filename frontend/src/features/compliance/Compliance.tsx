import { useGetComplianceStatusQuery } from '@/services/analyticsApi'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { ShieldCheck, AlertCircle, Calendar, FileText, ExternalLink } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Compliance() {
  const navigate = useNavigate()
  const { data: complianceData, isLoading } = useGetComplianceStatusQuery(undefined)

  const certifications = (complianceData || []).map((c: any) => ({
    id: c.complianceId,
    name: c.course?.title || 'Regulatory Training',
    status: c.isMandatory ? 'Mandatory' : 'Optional',
    date: c.deadlineType || 'Annual',
    expiry: c.recurrenceDays ? `Every ${c.recurrenceDays} days` : 'Mar 15, 2025',
    color: c.isMandatory ? 'bg-tableau-orange/10 text-tableau-orange' : 'bg-tableau-green/10 text-tableau-green'
  }))

  if (certifications.length === 0 && !isLoading) {
    // Fallback Mock Data if empty
    certifications.push(
      { id: 1, name: 'Anti-Money Laundering (AML) 2024', status: 'Completed', date: 'Mar 15, 2024', expiry: 'Mar 15, 2025', color: 'bg-tableau-green/10 text-tableau-green' },
      { id: 2, name: 'Cybersecurity Fundamentals', status: 'Mandatory', date: 'Due Soon', expiry: 'Apr 01, 2024', color: 'bg-tableau-orange/10 text-tableau-orange' },
      { id: 3, name: 'Privacy & Data Protection', status: 'Completed', date: 'Jan 10, 2024', expiry: 'Jan 10, 2025', color: 'bg-tableau-green/10 text-tableau-green' },
    )
  }

  if (isLoading) return <div className="p-8">Loading compliance data...</div>

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500">
        <header>
          <h1 className="text-3xl font-extrabold text-slate-900">Compliance & Regulatory</h1>
          <p className="text-muted-foreground">Manage your mandatory certifications and regulatory training.</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-tableau-orange/5 border border-tableau-orange/20 p-6 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-tableau-orange/10 rounded-xl text-tableau-orange">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-tableau-orange text-lg">Action Required</h3>
              <p className="text-sm text-slate-600 mt-1">Your annual Cybersecurity refresher is due in 7 days. Failure to complete this may affect your sales license validity.</p>
              <button 
                onClick={() => navigate('/courses/a2b3c4d5-e6f7-8901-2345-67890abcdef1')}
                className="mt-3 px-6 py-2 bg-tableau-orange text-white rounded-xl text-sm font-bold shadow-lg shadow-tableau-orange/20 hover:opacity-90 transition-all font-premium uppercase tracking-wider"
              >
                Start Training Now
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-border bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Your Certifications</h3>
              <button className="text-tableau-blue text-sm font-bold flex items-center gap-1 hover:underline">
                Download Full Report <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            <div className="divide-y divide-border">
              {certifications.map((cert: any) => (
                <div key={cert.id} className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{cert.name}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">
                          <Calendar className="h-3 w-3" /> Expiry: {cert.expiry}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase", cert.color || 'bg-tableau-blue/10 text-tableau-blue')}>
                      {cert.status}
                    </span>
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                      <ExternalLink className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
           </div>
        </div>
      </div>
    </AppShell>
  )
}
