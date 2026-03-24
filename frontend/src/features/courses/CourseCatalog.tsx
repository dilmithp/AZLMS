import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { Search, Filter, Play, Star } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { cn } from '@/utils/cn'

import { useGetCoursesQuery } from '@/services/courseApi'

const SkeletonCourseCard = () => (
  <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm animate-pulse">
    <div className="h-40 w-full bg-slate-800/50"></div>
    <div className="p-4 space-y-3">
      <div className="flex justify-between items-start mb-1">
         <div className="h-3 w-16 bg-slate-800/50 rounded"></div>
      </div>
      <div className="h-5 w-full bg-slate-800/50 rounded"></div>
      <div className="h-5 w-3/4 bg-slate-800/50 rounded"></div>
      <div className="pt-3 border-t border-border flex justify-between items-center">
        <div className="h-4 w-12 bg-slate-800/50 rounded"></div>
        <div className="h-4 w-16 bg-slate-800/50 rounded"></div>
      </div>
    </div>
  </div>
)

export function CourseCatalog() {
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(0)
  const { ref, inView } = useInView()
  
  const { data: courses, isLoading, isFetching } = useGetCoursesQuery({ page, size: 8 })
  const [allCourses, setAllCourses] = useState<any[]>([])
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    if (courses) {
      if (courses.length === 0) {
        setHasMore(false)
      } else {
        setAllCourses(prev => {
          const newCourses = courses.filter((c: any) => !prev.find(p => p.courseId === c.courseId))
          if (newCourses.length === 0 && page > 0) {
            setHasMore(false)
          }
          return [...prev, ...newCourses]
        })
      }
    }
  }, [courses, page])

  useEffect(() => {
    if (inView && !isFetching && hasMore && courses?.length > 0) {
      setPage(p => p + 1)
    }
  }, [inView, isFetching, hasMore, courses])

  // Map backend courses to UI needs
  const displayCourses = allCourses.map((course: any) => ({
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
            {isLoading && allCourses.length === 0 ? (
              Array.from({ length: 8 }).map((_, i) => <SkeletonCourseCard key={i} />)
            ) : filteredCourses.map((course: any) => (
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
          
          {/* Intersection Observer target for Infinite Scroll */}
          {isFetching && allCourses.length > 0 && Array.from({ length: 4 }).map((_, i) => <SkeletonCourseCard key={`fetch-${i}`} />)}
          <div ref={ref} className="h-10 w-full col-span-full" />
        </div>
      </div>
    </AppShell>
  )
}
