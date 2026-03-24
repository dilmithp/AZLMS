import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  usePublishCourseMutation,
} from '@/services/courseApi'
import { useSelector } from 'react-redux'
import { selectCurrentUser } from '@/store/authSlice'
import {
  Plus, Edit2, Trash2, Globe, BookOpen, Search, X, Loader2, CheckCircle, AlertTriangle
} from 'lucide-react'
import { cn } from '@/utils/cn'

const DIFFICULTY_OPTIONS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED']
const STATUS_COLORS: Record<string, string> = {
  PUBLISHED: 'bg-green-100 text-green-700',
  DRAFT: 'bg-slate-100 text-slate-600',
  ARCHIVED: 'bg-red-100 text-red-600',
}

const EMPTY_FORM = {
  title: '',
  description: '',
  difficulty: 'BEGINNER',
  durationMinutes: 60,
  thumbnailUrl: '',
  youtubeUrl: '',
  status: 'DRAFT',
}

export function AdminDashboard() {
  const user = useSelector(selectCurrentUser)
  const isAdmin = ['SUPER_ADMIN', 'ADMIN', 'TRAINER'].includes(user?.role)

  const { data: courses = [], isLoading } = useGetCoursesQuery({})
  const [createCourse] = useCreateCourseMutation()
  const [updateCourse] = useUpdateCourseMutation()
  const [deleteCourse] = useDeleteCourseMutation()
  const [publishCourse] = usePublishCourseMutation()

  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editCourse, setEditCourse] = useState<any | null>(null)
  const [formData, setFormData] = useState<any>(EMPTY_FORM)
  const [isSaving, setIsSaving] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; msg: string } | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const showToast = (type: 'success' | 'error', msg: string) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 3000)
  }

  const openCreate = () => {
    setEditCourse(null)
    setFormData(EMPTY_FORM)
    setShowModal(true)
  }

  const openEdit = (course: any) => {
    setEditCourse(course)
    setFormData({
      title: course.title || '',
      description: course.description || '',
      difficulty: course.difficulty || 'BEGINNER',
      durationMinutes: course.durationMinutes || 60,
      thumbnailUrl: course.thumbnailUrl || '',
      youtubeUrl: course.youtubeUrl || '',
      status: course.status || 'DRAFT',
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!formData.title.trim()) { showToast('error', 'Title is required'); return }
    setIsSaving(true)
    try {
      if (editCourse) {
        await updateCourse({ id: editCourse.courseId, ...formData }).unwrap()
        showToast('success', 'Course updated!')
      } else {
        await createCourse(formData).unwrap()
        showToast('success', 'Course created!')
      }
      setShowModal(false)
    } catch (e) {
      showToast('error', 'Failed to save course. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteCourse(id).unwrap()
      showToast('success', 'Course deleted.')
      setDeleteConfirm(null)
    } catch {
      showToast('error', 'Failed to delete course.')
    }
  }

  const handlePublish = async (id: string) => {
    try {
      await publishCourse(id).unwrap()
      showToast('success', 'Course published!')
    } catch {
      showToast('error', 'Publish failed.')
    }
  }

  const filtered = courses.filter((c: any) =>
    c.title?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AppShell>
      <div className="p-6 md:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

        {/* Toast */}
        {toast && (
          <div className={cn(
            'fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl text-sm font-semibold transition-all',
            toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          )}>
            {toast.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
            {toast.msg}
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Super Admin Hub</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage all courses, content, and publication status.</p>
          </div>
          {isAdmin && (
            <button
              onClick={openCreate}
              className="flex items-center gap-2 bg-tableau-blue text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-tableau-blue/90 transition-all shadow-md"
            >
              <Plus className="h-4 w-4" /> New Course
            </button>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Courses', value: courses.length, color: 'text-tableau-blue', bg: 'bg-tableau-blue/10' },
            { label: 'Published', value: courses.filter((c: any) => c.status === 'PUBLISHED').length, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Drafts', value: courses.filter((c: any) => c.status !== 'PUBLISHED').length, color: 'text-slate-500', bg: 'bg-slate-100' },
            { label: 'Total Users', value: 4, color: 'text-tableau-orange', bg: 'bg-tableau-orange/10' },
          ].map(s => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4">
              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center mb-2', s.bg)}>
                <BookOpen className={cn('h-5 w-5', s.color)} />
              </div>
              <p className="text-2xl font-black">{s.value}</p>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl bg-card text-sm focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* Course Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left p-4 font-semibold text-muted-foreground">Course</th>
                  <th className="text-left p-4 font-semibold text-muted-foreground">Difficulty</th>
                  <th className="text-left p-4 font-semibold text-muted-foreground">Duration</th>
                  <th className="text-left p-4 font-semibold text-muted-foreground">Status</th>
                  {isAdmin && <th className="text-right p-4 font-semibold text-muted-foreground">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                  </td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No courses found.</td></tr>
                ) : filtered.map((course: any) => (
                  <tr key={course.courseId} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-tableau-blue/10 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-tableau-blue" />
                        </div>
                        <div>
                          <p className="font-semibold line-clamp-1">{course.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">{course.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{course.difficulty || '—'}</td>
                    <td className="p-4 text-muted-foreground">{course.durationMinutes ? `${course.durationMinutes}m` : '—'}</td>
                    <td className="p-4">
                      <span className={cn('px-2 py-1 rounded-full text-xs font-bold', STATUS_COLORS[course.status] || 'bg-slate-100 text-slate-500')}>
                        {course.status || 'DRAFT'}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          {course.status !== 'PUBLISHED' && (
                            <button
                              onClick={() => handlePublish(course.courseId)}
                              className="flex items-center gap-1 text-xs bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1.5 rounded-lg font-semibold transition"
                            >
                              <Globe className="h-3 w-3" /> Publish
                            </button>
                          )}
                          <button
                            onClick={() => openEdit(course)}
                            className="p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(course.courseId)}
                            className="p-2 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">{editCourse ? 'Edit Course' : 'Create New Course'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-full hover:bg-muted"><X className="h-5 w-5" /></button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Course Title *</label>
                <input
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none"
                  placeholder="e.g. Sri Lankan Insurance Law Fundamentals"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none resize-none"
                  placeholder="Brief description of the course..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Difficulty</label>
                  <select
                    value={formData.difficulty}
                    onChange={e => setFormData({ ...formData, difficulty: e.target.value })}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none"
                  >
                    {DIFFICULTY_OPTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Duration (minutes)</label>
                  <input
                    type="number"
                    min={1}
                    value={formData.durationMinutes}
                    onChange={e => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) || 60 })}
                    className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Thumbnail URL (optional)</label>
                <input
                  value={formData.thumbnailUrl}
                  onChange={e => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-tableau-blue">YouTube Video URL (for playback) *</label>
                <input
                  value={formData.youtubeUrl}
                  onChange={e => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  className="w-full border-2 border-tableau-blue/30 rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-tableau-blue outline-none"
                  placeholder="https://www.youtube.com/watch?v=..."
                />
                <p className="text-[10px] text-muted-foreground mt-1">Providing this will automatically create the first lesson for this course.</p>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-border rounded-xl px-3 py-2.5 text-sm bg-background focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-border">
              <button onClick={() => setShowModal(false)} className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted transition">Cancel</button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tableau-blue text-white text-sm font-bold hover:bg-tableau-blue/90 disabled:opacity-50 transition shadow"
              >
                {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editCourse ? 'Save Changes' : 'Create Course'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-sm rounded-2xl shadow-2xl border border-border p-6 space-y-4">
            <div className="flex items-center gap-3 text-destructive">
              <AlertTriangle className="h-6 w-6" />
              <h3 className="text-lg font-bold">Delete Course?</h3>
            </div>
            <p className="text-sm text-muted-foreground">This action cannot be undone. The course and all its content will be permanently removed.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 rounded-xl border border-border text-sm font-medium hover:bg-muted">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="px-4 py-2 rounded-xl bg-destructive text-white text-sm font-bold hover:bg-destructive/90">Delete</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
