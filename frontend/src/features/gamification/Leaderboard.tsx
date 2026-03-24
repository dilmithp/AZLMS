import { AppShell } from '@/components/layout/AppShell'
import { Trophy, Medal, Star, TrendingUp } from 'lucide-react'
import { useGetLeaderboardQuery } from '@/services/gamificationApi'
import { cn } from '@/utils/cn'

export function Leaderboard() {
  const { data: rankings, isLoading } = useGetLeaderboardQuery({})

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tableau-blue"></div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-tableau-blue to-tableau-teal bg-clip-text text-transparent">Agent Excellence</h1>
            <p className="text-muted-foreground mt-1 text-lg">Real-time rankings for the Q3 Sales Challenge</p>
          </div>
          <div className="bg-card border border-border px-4 py-2 rounded-xl flex items-center gap-3 shadow-sm">
             <TrendingUp className="text-tableau-green h-5 w-5" />
             <span className="text-sm font-semibold">Updated 5 min ago</span>
          </div>
        </header>

        {/* Podium / Top 3 */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          {(rankings || []).slice(0, 3).map((item: any, i: number) => {
            const colors = [
                { border: 'border-tableau-yellow', text: 'text-tableau-yellow', bg: 'bg-tableau-yellow/10', icon: Trophy, height: 'h-64' },
                { border: 'border-slate-300', text: 'text-slate-400', bg: 'bg-slate-100', icon: Medal, height: 'h-56' },
                { border: 'border-tableau-orange', text: 'text-tableau-orange', bg: 'bg-tableau-orange/10', icon: Star, height: 'h-48' }
            ]
            const config = colors[i] || colors[1]
            const Icon = config.icon
            
            return (
              <div key={item.rank} className={cn("bg-card border-x border-t rounded-t-3xl p-6 flex flex-col items-center justify-center text-center shadow-lg relative", config.border, config.height)}>
                <div className={cn("absolute -top-6 p-4 rounded-full border-4 border-card", config.bg)}>
                   <Icon className={cn("h-8 w-8", config.text)} />
                </div>
                <div className="w-16 h-16 rounded-full bg-muted mt-4 mb-3 border-2 border-white overflow-hidden">
                   <img src={`https://i.pravatar.cc/150?u=${item.user?.firstName}`} alt="avatar" />
                </div>
                <h3 className="font-bold text-lg">{item.user?.firstName} {item.user?.lastName}</h3>
                <p className="text-muted-foreground font-medium">Rank {item.rank}</p>
                <div className="mt-4 px-4 py-1.5 rounded-full bg-tableau-blue/5 text-tableau-blue font-bold text-sm">
                   {item.xpTotal?.toLocaleString()} XP
                </div>
              </div>
            )
          })}
        </section>

        {/* The rest of the list */}
        <section className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 p-4 bg-muted/50 text-xs font-bold uppercase text-muted-foreground tracking-wider border-b border-border">
            <div className="col-span-1">Rank</div>
            <div className="col-span-7">Agent</div>
            <div className="col-span-2 text-right">Badges</div>
            <div className="col-span-2 text-right">Total XP</div>
          </div>
          <div className="divide-y divide-border">
            {(rankings || []).map((item: any) => (
              <div key={item.rank} className="grid grid-cols-12 p-4 items-center hover:bg-muted/30 transition-colors">
                <div className="col-span-1 font-bold text-muted-foreground">{item.rank}</div>
                <div className="col-span-7 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-muted" />
                   <span className="font-semibold">{item.user?.firstName} {item.user?.lastName}</span>
                </div>
                <div className="col-span-2 text-right">
                   <span className="text-sm font-medium">--</span>
                </div>
                <div className="col-span-2 text-right font-bold text-tableau-blue">
                   {item.xpTotal?.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
