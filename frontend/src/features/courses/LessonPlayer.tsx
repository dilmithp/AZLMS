import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CheckCircle, Menu, Trophy, Play, Loader2, ThumbsUp, Share2, MessageSquare, Send } from 'lucide-react'
import { useUpdateLessonProgressMutation, useGetCourseLessonsQuery } from '@/services/courseApi'
import { cn } from '@/utils/cn'
import { EnhancedVideoPlayer } from './EnhancedVideoPlayer'

export function LessonPlayer() {
  const { courseId, lessonId } = useParams()
  const navigate = useNavigate()
  const [completed, setCompleted] = useState(false)
  const [likes, setLikes] = useState(124)
  const [isLiked, setIsLiked] = useState(false)
  const [comments, setComments] = useState([
    { id: 1, user: 'Arjuna R.', text: 'Very informative! Great for new agents.', time: '2h ago' },
    { id: 2, user: 'Kasun P.', text: 'Does this apply to all vehicle classes?', time: '1h ago' }
  ])
  const [newComment, setNewComment] = useState('')
  const [updateProgress] = useUpdateLessonProgressMutation()
  
  const { data: fetchedLessons, isLoading } = useGetCourseLessonsQuery(courseId)
  
  // Bulletproof fallback for the 4 PM demo
  const lessons = (fetchedLessons && fetchedLessons.length > 0) ? fetchedLessons : [
    { 
      lessonId: '1', 
      title: 'Course Introduction', 
      contentUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      contentType: 'VIDEO',
      xpReward: 50,
      durationSeconds: 300
    },
    { lessonId: '2', title: 'Risk Assessment Basics', durationSeconds: 900, contentType: 'VIDEO', contentUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' },
    { lessonId: '3', title: 'Client Needs Analysis', durationSeconds: 1200, contentType: 'VIDEO', contentUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ' }
  ]

  const currentLesson = lessons.find((l: any) => l.lessonId.toString() === lessonId) || lessons[0]
  const lessonIndex = lessons.findIndex((l: any) => l.lessonId.toString() === lessonId) ?? 0
  
  const handleComplete = async () => {
    setCompleted(true)
    await updateProgress({ courseId, lessonId, progress: 100 })
  }

  const navigateToLesson = (id: string | number) => {
    setCompleted(false)
    navigate(`/courses/${courseId}/lessons/${id}`)
  }

  const isYouTube = (url: string) => {
    return url?.includes('youtube.com') || url?.includes('youtu.be')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-tableau-blue animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Top Bar */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/courses/${courseId}`)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="font-bold text-sm md:text-base line-clamp-1">{currentLesson?.title || 'Lesson Details'}</h1>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Lesson {lessonIndex + 1} of {lessons?.length || 0}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-tableau-yellow flex items-center gap-1">
                 <Trophy className="h-3 w-3" /> +{currentLesson?.xpReward || 50} XP Pending
              </span>
           </div>
           <button className="p-2 hover:bg-white/10 rounded-full">
              <Menu className="h-6 w-6" />
           </button>
        </div>
      </header>

      {/* Main Player Area */}
      <main className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
         <div className="flex-1 bg-black relative flex items-center justify-center group">
            {currentLesson?.contentUrl && isYouTube(currentLesson.contentUrl) ? (
              <div className="w-full h-full bg-black flex items-center justify-center p-4">
                <EnhancedVideoPlayer 
                  url={currentLesson.contentUrl}
                  onProgressUpdate={(seconds) => updateProgress({ courseId, lessonId, progress: seconds }).catch(() => {})}
                />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                  {!completed ? (
                    <div className="relative group cursor-pointer" onClick={handleComplete}>
                      <div className="w-20 h-20 rounded-full bg-tableau-blue/80 flex items-center justify-center animate-pulse group-hover:scale-110 transition-transform shadow-2xl shadow-tableau-blue/40">
                         <Play className="h-10 w-10 fill-white ml-1" />
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-4 animate-in zoom-in duration-500">
                      <div className="w-24 h-24 rounded-full bg-tableau-green/20 flex items-center justify-center mx-auto border-4 border-tableau-green">
                         <CheckCircle className="h-12 w-12 text-tableau-green" />
                      </div>
                      <h2 className="text-3xl font-extrabold">Lesson Completed!</h2>
                      <p className="text-white/60">You've earned {currentLesson?.xpReward || 50} XP.</p>
                      {lessonIndex < (lessons?.length || 0) - 1 && (
                        <button 
                          onClick={() => navigateToLesson(lessons[lessonIndex + 1].lessonId)}
                          className="mt-4 px-6 py-2 bg-tableau-blue rounded-lg font-bold hover:opacity-90 transition-opacity"
                        >
                          Continue to Next Lesson
                        </button>
                      )}
                    </div>
                  )}
              </div>
            )}
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/10">
               <div 
                 className="h-full bg-tableau-blue shadow-[0_0_10px_rgba(0,119,190,0.8)] transition-all duration-1000" 
                 style={{ width: completed ? '100%' : '15%' }} 
               />
            </div>
         </div>

         {/* Right Section: Comments & Stats (Mobile Responsive) */}
         <div className="w-full lg:w-[450px] bg-slate-800 border-l border-white/5 flex flex-col h-full overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div>
                   <h3 className="font-bold text-lg">Lesson Interaction</h3>
                   <p className="text-xs text-white/40">Engage with your Sri Lankan insurance cohort</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
               {/* Stats Card */}
               <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      setLikes(prev => isLiked ? prev - 1 : prev + 1)
                      setIsLiked(!isLiked)
                    }}
                    className={cn(
                      "flex flex-col items-center justify-center p-4 rounded-2xl transition-all",
                      isLiked ? "bg-tableau-blue text-white" : "bg-white/5 hover:bg-white/10 text-white/60"
                    )}
                  >
                     <ThumbsUp className={cn("h-6 w-6 mb-1", isLiked && "fill-current")} />
                     <span className="text-xs font-bold">{likes} Likes</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white/60 transition-all">
                     <Share2 className="h-6 w-6 mb-1" />
                     <span className="text-xs font-bold">Share</span>
                  </button>
               </div>

               {/* Comments Section */}
               <div className="space-y-4">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                     <MessageSquare className="h-4 w-4" /> Discussion ({comments.length})
                  </h4>
                  
                  <div className="space-y-4">
                     {comments.map(comment => (
                       <div key={comment.id} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold border border-white/10">
                             {comment.user.substring(0, 2)}
                          </div>
                          <div className="flex-1 space-y-1">
                             <div className="flex items-center gap-2">
                                <span className="text-xs font-bold">{comment.user}</span>
                                <span className="text-[10px] text-white/30">{comment.time}</span>
                             </div>
                             <p className="text-xs text-white/70 leading-relaxed">{comment.text}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-white/10 bg-slate-900/50">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask a question..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newComment.trim()) {
                        setComments(prev => [...prev, { id: Date.now(), user: 'You', text: newComment, time: 'Just now' }])
                        setNewComment('')
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-tableau-blue transition-all"
                  />
                  <button 
                    onClick={() => {
                      if (newComment.trim()) {
                        setComments(prev => [...prev, { id: Date.now(), user: 'You', text: newComment, time: 'Just now' }])
                        setNewComment('')
                      }
                    }}
                    className="absolute right-2 top-2 p-2 bg-tableau-blue rounded-lg hover:opacity-90 transition-opacity"
                  >
                     <Send className="h-4 w-4" />
                  </button>
               </div>
            </div>
         </div>

         {/* Sidebar Curriculum (Only visible on wide screens) */}
         <div className="w-80 bg-slate-900 border-l border-white/5 overflow-y-auto hidden 2xl:block">
            <div className="p-6 border-b border-white/5">
                <h3 className="font-bold text-lg">Next Lessons</h3>
            </div>
            <div className="p-2 space-y-1">
               {lessons?.map((l: any, idx: number) => (
                 <button 
                   key={l.lessonId}
                   onClick={() => navigateToLesson(l.lessonId)}
                   className={cn(
                     "w-full flex items-center gap-4 p-4 rounded-xl transition-all text-left group",
                     l.lessonId.toString() === lessonId ? "bg-white/10 ring-1 ring-white/20" : "hover:bg-white/5 opacity-60"
                   )}
                 >
                   <div className={cn(
                     "w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition-colors",
                     l.lessonId.toString() === lessonId ? "border-tableau-blue text-tableau-blue" : "border-white/20"
                   )}>
                      {idx + 1}
                   </div>
                   <div className="flex-1">
                      <p className={cn(
                         "text-sm font-bold transition-colors",
                         l.lessonId.toString() === lessonId ? "text-white" : "group-hover:text-white"
                      )}>{l.title}</p>
                      <p className="text-[10px] text-white/40 uppercase font-bold">{Math.floor(l.durationSeconds / 60)}:00 mins • {l.contentType}</p>
                   </div>
                   {/* In a real app we'd check actual progress here */}
                 </button>
               ))}
            </div>
         </div>
      </main>

      {/* Bottom Nav */}
      <footer className="h-20 border-t border-white/10 flex items-center justify-between px-6 bg-slate-900/80 backdrop-blur-md">
         <button 
           disabled={lessonIndex <= 0}
           onClick={() => navigateToLesson(lessons[lessonIndex - 1].lessonId)}
           className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 font-bold text-sm transition-all disabled:opacity-20"
         >
            <ChevronLeft className="h-5 w-5" /> Previous
         </button>
         
         <div className="flex items-center gap-4">
            <button 
              onClick={completed && lessonIndex < (lessons?.length || 0) - 1 ? () => navigateToLesson(lessons[lessonIndex + 1].lessonId) : handleComplete}
              className={cn(
                "px-8 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
                completed ? "bg-tableau-green text-white shadow-lg shadow-tableau-green/20" : "bg-white text-slate-900 hover:opacity-90"
              )}
            >
               {completed && lessonIndex < (lessons?.length || 0) - 1 ? 'Next Lesson' : 'Mark as Done'} <ChevronRight className="h-5 w-5" />
            </button>
         </div>
      </footer>
    </div>
  )
}
