import { Link } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Trophy, BookOpen, Clock, Target, ArrowRight, ShieldCheck } from 'lucide-react'
import { cn } from '@/utils/cn'

import { useGetUserStatsQuery } from '@/services/userApi'

export function Dashboard() {
  const { data: stats, isLoading } = useGetUserStatsQuery(undefined)

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tableau-blue"></div>
        </div>
      </AppShell>
    )
  }

  const quickStats = [
    { label: 'Total XP', value: stats?.xp?.toLocaleString() || '0', icon: Target, color: 'text-tableau-orange', bg: 'bg-tableau-orange/10' },
    { label: 'Courses Done', value: stats?.coursesDone?.toString() || '0', icon: BookOpen, color: 'text-tableau-blue', bg: 'bg-tableau-blue/10' },
    { label: 'Hours Learned', value: stats?.hoursLearned?.toString() || '0', icon: Clock, color: 'text-tableau-teal', bg: 'bg-tableau-teal/10' },
    { label: 'Badges', value: stats?.badgesCount?.toString() || '0', icon: Trophy, color: 'text-tableau-yellow', bg: 'bg-tableau-yellow/10' },
  ]

  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Welcome Header */}
        <section className="bg-gradient-to-r from-tableau-blue flex flex-col md:flex-row justify-between items-start md:items-center to-tableau-teal p-6 md:p-8 rounded-2xl text-white shadow-lg">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold">Welcome back, Agent! 👋</h1>
            <p className="opacity-90 max-w-lg">
              You are on a {stats?.streakDays || 0}-day learning streak. Keep it up to earn the "Consistent Learner" badge this week!
            </p>
          </div>
          <div className="mt-6 md:mt-0 bg-white/20 px-6 py-4 rounded-xl flex items-center gap-4 border border-white/20">
            <Trophy className="h-10 w-10 text-tableau-yellow" />
            <div>
              <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Current Rank</p>
              <p className="text-2xl font-bold">{stats?.rank || 'Bronze Tier'}</p>
            </div>
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col gap-2">
                <div className={cn("p-2 rounded-lg w-fit", stat.bg)}>
                  <Icon className={cn("h-5 w-5", stat.color)} />
                </div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </section>

        {/* Continued Learning */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Resume Learning</h2>
            <button className="text-sm text-tableau-blue hover:underline flex items-center gap-1 font-medium">
              View all <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/courses/68c5f438-86f9-4c5f-9129-2bf749a9d951" className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-sm group hover:border-tableau-blue transition-colors cursor-pointer">
              <div className="w-24 h-24 bg-tableau-blue/10 rounded-lg flex items-center justify-center relative overflow-hidden">
                 <BookOpen className="h-8 w-8 text-tableau-blue z-10" />
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-2">
                <h3 className="font-semibold line-clamp-1">Advanced Negotiation Tactics</h3>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-tableau-green h-2 rounded-full w-[65%]" />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>65% Complete</span>
                  <span>2 hrs left</span>
                </div>
              </div>
            </Link>
            
            <Link to="/courses/a2b3c4d5-e6f7-8901-2345-67890abcdef1" className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-sm group hover:border-tableau-blue transition-colors cursor-pointer">
              <div className="w-24 h-24 bg-tableau-orange/10 rounded-lg flex items-center justify-center relative overflow-hidden">
                 <ShieldCheck className="h-8 w-8 text-tableau-orange z-10" />
              </div>
              <div className="flex-1 flex flex-col justify-center space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold line-clamp-1">Q3 Compliance Review</h3>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-destructive/10 text-destructive rounded-full">Mandatory</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-tableau-orange h-2 rounded-full w-[20%]" />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>20% Complete</span>
                  <span className="text-destructive font-medium">Due in 3 days</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  )
}
