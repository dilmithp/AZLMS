import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Trophy, Users, User } from 'lucide-react'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'Courses', icon: BookOpen, path: '/courses' },
  { name: 'Rank', icon: Trophy, path: '/leaderboard' },
  { name: 'Social', icon: Users, path: '/social' },
  { name: 'Profile', icon: User, path: '/profile' },
]

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex justify-around items-center px-2 pb-safe z-50">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = location.pathname === item.path
        
        return (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1",
              isActive ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className={cn("h-5 w-5 transition-transform duration-200", isActive && "scale-110")} />
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
