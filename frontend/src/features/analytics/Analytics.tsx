import { useGetPersonalAnalyticsQuery } from '@/services/analyticsApi'
import { AppShell } from '@/components/layout/AppShell'
import { TrendingUp, Users, Award, Clock, ArrowUpRight } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Analytics() {
  const { data: analytics, isLoading } = useGetPersonalAnalyticsQuery(undefined)

  const stats = [
    { name: 'Total Learning Time', value: analytics?.hoursSpent ? `${analytics.hoursSpent}h` : '42h 15m', change: '+12%', icon: Clock, color: 'text-tableau-blue' },
    { name: 'Courses Completed', value: analytics?.coursesCompleted || '8', change: '+2', icon: Award, color: 'text-tableau-green' },
    { name: 'XP Earned', value: analytics?.xpEarned || '2000', change: '+5%', icon: TrendingUp, color: 'text-tableau-orange' },
    { name: 'Team Rank', value: '#4', change: 'Top 5%', icon: Users, color: 'text-tableau-teal' },
  ]
  if (isLoading) return <div className="p-8">Loading analytics...</div>

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header>
          <h1 className="text-3xl font-extrabold text-slate-900">Performance Analytics</h1>
          <p className="text-muted-foreground">Detailed breakdown of your learning journey and sales impact.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat: any) => {
            const Icon = stat.icon
            return (
              <div key={stat.name} className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4">
                   <div className={cn("p-2 rounded-lg bg-slate-100 group-hover:bg-tableau-blue/10 transition-colors", stat.color)}>
                      <Icon className="h-6 w-6" />
                   </div>
                   <span className="flex items-center gap-1 text-xs font-bold text-tableau-green bg-tableau-green/10 px-2 py-1 rounded-full">
                      {stat.change} <ArrowUpRight className="h-3 w-3" />
                   </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{stat.name}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-6">
              <h3 className="text-xl font-bold">XP Multiplier Over Time</h3>
              <div className="h-64 w-full flex items-end gap-2 px-2">
                 {[40, 60, 45, 80, 55, 90, 75, 100, 65, 85, 95, 110].map((h, i) => (
                   <div 
                     key={i} 
                     className="flex-1 bg-tableau-blue/20 hover:bg-tableau-blue transition-all rounded-t-sm relative group"
                     style={{ height: `${h}%` }}
                   >
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Month {i+1}: {h*10} XP
                     </div>
                   </div>
                 ))}
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-bold tracking-widest pt-2">
                 <span>Jan</span>
                 <span>Jun</span>
                 <span>Dec</span>
              </div>
           </div>

           <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-6">
              <h3 className="text-xl font-bold">Skill Distribution</h3>
              <div className="flex items-center justify-center h-64 relative">
                 {/* Svg Circle Chart */}
                 <svg className="w-48 h-48 -rotate-90">
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="24" fill="transparent" className="text-slate-100" />
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="24" fill="transparent" strokeDasharray="502" strokeDashoffset="120" className="text-tableau-blue" />
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="24" fill="transparent" strokeDasharray="502" strokeDashoffset="400" className="text-tableau-teal" />
                 </svg>
                 <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-bold">84%</span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Expertise</span>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-tableau-blue" />
                    <span className="text-sm font-medium">Life Insurance</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-tableau-teal" />
                    <span className="text-sm font-medium">Compliance</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </AppShell>
  )
}
