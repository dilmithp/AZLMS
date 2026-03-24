import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectCurrentUser } from '@/store/authSlice'
import { 
  Home, 
  BookOpen, 
  Trophy, 
  Users, 
  ShieldCheck, 
  PieChart, 
  LogOut,
  Settings
} from 'lucide-react'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { name: 'Dashboard', icon: Home, path: '/' },
  { name: 'Courses', icon: BookOpen, path: '/courses' },
  { name: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
  { name: 'Social', icon: Users, path: '/social' },
  { name: 'Compliance', icon: ShieldCheck, path: '/compliance' },
  { name: 'Analytics', icon: PieChart, path: '/analytics' },
]

export function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const role = user?.role || 'AGENT'
  const isAdmin = role === 'SUPER_ADMIN' || role === 'ADMIN'

  return (
    <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <span className="text-xl font-bold bg-gradient-to-r from-tableau-blue to-tableau-teal bg-clip-text text-transparent">
          InsurLMS
        </span>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-muted-foreground")} />
              {item.name}
            </Link>
          )
        })}

        {isAdmin && (
          <Link
            to="/admin"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
              location.pathname === '/admin'
                ? "bg-primary/10 text-primary" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Settings className={cn("h-5 w-5", location.pathname === '/admin' ? "text-primary" : "text-muted-foreground")} />
            Super Admin
          </Link>
        )}
      </nav>

      <div className="p-4 border-t border-border space-y-4">
        <button 
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>

        <div className="bg-muted rounded-lg p-4 flex flex-col items-center text-center space-y-2">
          <div className="h-12 w-12 rounded-full bg-tableau-orange flex items-center justify-center text-white">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold">Gold Tier</p>
            <p className="text-xs text-muted-foreground">150 XP to Platinum</p>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden mt-2">
            <div className="h-full bg-tableau-green w-3/4 rounded-full" />
          </div>
        </div>
      </div>
    </aside>
  )
}
