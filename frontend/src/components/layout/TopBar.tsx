import { Bell, Search } from 'lucide-react'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '@/store/authSlice'
import { useGetNotificationsQuery } from '@/services/notificationApi'

export function TopBar() {
  const user = useSelector(selectCurrentUser)
  const { data: notifications } = useGetNotificationsQuery(undefined)
  
  // Handle both array and paginated object responses
  const notificationList = Array.isArray(notifications) 
    ? notifications 
    : (notifications as any)?.content || []
    
  const unreadCount = notificationList.filter((n: any) => !n.read).length

  // Get user display initials
  const email = user?.email || ''
  const firstName = user?.firstName || email.split('@')[0] || 'U'
  const initials = firstName.slice(0, 2).toUpperCase()

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses, badges, people..."
            className="w-full pl-9 pr-4 py-2 bg-muted rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-colors"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center bg-destructive text-[10px] text-white rounded-full">
              {unreadCount}
            </span>
          )}
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-tableau-blue flex items-center justify-center text-white font-bold text-xs">
            {initials}
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-semibold leading-none">{firstName}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role?.toLowerCase().replace('_', ' ') || 'agent'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
