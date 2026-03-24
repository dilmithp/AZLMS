import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Search, Filter, Play, Star } from 'lucide-react'
import { cn } from '@/utils/cn'

import { useGetCoursesQuery } from '@/services/courseApi'

export function CourseCatalog() {
  const [filter, setFilter] = useState('All')
  const { data: courses, isLoading } = useGetCoursesQuery({})

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tableau-blue"></div>
        </div>
      </AppShell>
    )
  }

  // Map backend courses to UI needs
  const displayCourses = (courses || []).map((course: any) => ({
    id: course.courseId,
    title: course.title,
    category: course.difficulty || 'Basics', 
    rating: 4.5 + (Math.random() * 0.5), // Mock rating since not in DB yet
    xp: course.durationMinutes * 2, // Mock XP based on duration
    time: `${Math.floor(course.durationMinutes / 60)}h ${course.durationMinutes % 60}m`,
    description: course.description,
    image: 'bg-tableau-blue/20',
    iconColor: 'text-tableau-blue'
  }))

  const filteredCourses = filter === 'All' 
    ? displayCourses 
    : displayCourses.filter((c: any) => c.category === filter)

  return (
    <AppShell>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Course Catalog</h1>
          
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Find a course..." 
                className="pl-9 pr-4 py-2 border border-border rounded-lg text-sm bg-card focus:ring-2 focus:ring-primary outline-none" 
              />
            </div>
            <button className="p-2 border border-border rounded-lg bg-card text-muted-foreground hover:bg-muted transition-colors">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course: any) => (
            <Link 
              key={course.id} 
              to={`/courses/${course.id}`} 
              className="group bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className={cn("h-40 w-full flex items-center justify-center relative", course.image)}>
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-tableau-orange flex items-center gap-1 shadow-sm">
                  <Star className="h-3 w-3 fill-tableau-orange" /> {course.rating.toFixed(1)}
                </div>
                <Play className={cn("h-12 w-12 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer", course.iconColor)} />
              </div>
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-start mb-1">
                   <span className="text-xs font-semibold text-muted-foreground uppercase">{course.category}</span>
                </div>
                <h3 className="font-bold text-lg leading-tight line-clamp-2 h-10">{course.title}</h3>
                
                <div className="pt-3 border-t border-border flex justify-between items-center text-sm font-medium">
                  <span className="text-tableau-green flex items-center gap-1">
                    +{course.xp} XP
                  </span>
                  <span className="text-muted-foreground">
                    {course.time}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
