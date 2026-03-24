import { useParams, useNavigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { useGetCourseByIdQuery, useGetCourseLessonsQuery, useEnrollInCourseMutation } from '@/services/courseApi'
import { Play, Clock, Award, CheckCircle, ChevronRight, BookOpen } from 'lucide-react'
import { cn } from '@/utils/cn'

export function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: course, isLoading: courseLoading } = useGetCourseByIdQuery(id)
  const { data: lessons, isLoading: lessonsLoading } = useGetCourseLessonsQuery(id)
  const [enroll, { isLoading: enrolling }] = useEnrollInCourseMutation()

  if (courseLoading || lessonsLoading) {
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
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Column: Info */}
          <div className="flex-1 space-y-6">
            <header className="space-y-4">
              <button 
                onClick={() => navigate('/courses')}
                className="text-sm font-medium text-muted-foreground hover:text-tableau-blue flex items-center gap-1 transition-colors"
              >
                 <ChevronRight className="h-4 w-4 rotate-180" /> Back to Catalog
              </button>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{course?.title}</h1>
              <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                 <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {course?.durationMinutes} mins</span>
                 <span className="flex items-center gap-1.5"><Award className="h-4 w-4" /> Beginner Level</span>
                 <span className="px-2 py-0.5 rounded-full bg-tableau-blue/10 text-tableau-blue text-xs font-bold uppercase">Insurance</span>
              </div>
            </header>

            <section className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
               <h2 className="text-xl font-bold">About this course</h2>
               <p className="text-slate-600 leading-relaxed">
                 {course?.description || "This comprehensive course covers all essential aspects of the insurance domain. You will learn about risk management, policy structures, and client negotiation tactics. Designed for agents who want to excel in their field."}
               </p>
            </section>

            <section className="space-y-4">
               <h2 className="text-xl font-bold">Curriculum</h2>
               <div className="space-y-3">
                  {(lessons || [
                    { lessonId: '1', title: 'Course Introduction', duration: '5m' },
                    { lessonId: '2', title: 'Risk Assessment Basics', duration: '15m' },
                    { lessonId: '3', title: 'Client Needs Analysis', duration: '20m' }
                  ]).map((lesson: any, i: number) => (
                    <div 
                      key={lesson.lessonId}
                      className="group flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-tableau-blue transition-all cursor-pointer shadow-sm"
                      onClick={() => navigate(`/courses/${id}/lessons/${lesson.lessonId}`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                           {i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 group-hover:text-tableau-blue transition-colors">{lesson.title}</h4>
                          <span className="text-xs text-muted-foreground">{lesson.duration || '10m'} • Video</span>
                        </div>
                      </div>
                      <Play className="h-5 w-5 text-slate-300 group-hover:text-tableau-blue transition-colors" />
                    </div>
                  ))}
               </div>
            </section>
          </div>

          {/* Right Column: CTA Box */}
          <div className="w-full md:w-80 space-y-6">
             <div className="bg-card border border-border rounded-2xl p-6 shadow-xl shadow-slate-200 sticky top-24">
                <div className="aspect-video bg-tableau-blue/10 rounded-xl flex items-center justify-center mb-6">
                   <BookOpen className="h-12 w-12 text-tableau-blue/40" />
                </div>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-900">Enroll Today</span>
                      <span className="text-tableau-green font-bold text-sm">FREE</span>
                   </div>
                    <button 
                      disabled={enrolling}
                      onClick={async () => {
                        try {
                          await enroll({ courseId: id }).unwrap()
                          const firstLessonId = lessons?.[0]?.lessonId || '1'
                          navigate(`/courses/${id}/lessons/${firstLessonId}`)
                        } catch (err) {
                          console.error('Enrollment failed', err)
                          // Fallback navigation even if error (for mock/demo purposes)
                          navigate(`/courses/${id}/lessons/1`)
                        }
                      }}
                      className="w-full py-4 rounded-xl bg-tableau-blue text-white font-bold shadow-lg shadow-tableau-blue/20 hover:opacity-90 disabled:opacity-50 transition-all font-premium uppercase tracking-wider"
                    >
                      {enrolling ? 'Enrolling...' : 'Enroll Now'}
                    </button>
                   <ul className="space-y-2 pt-2">
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                         <CheckCircle className="h-4 w-4 text-tableau-green" /> Earn +500 XP
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-600">
                         <CheckCircle className="h-4 w-4 text-tableau-green" /> Get "Base Knowledge" Badge
                      </li>
                   </ul>
                </div>
             </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
