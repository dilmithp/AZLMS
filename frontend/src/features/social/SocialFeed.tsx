import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { useGetSocialFeedQuery, useLikePostMutation, useCreatePostMutation } from '@/services/socialApi'
import { MessageSquare, ThumbsUp, Share2, Send, MoreHorizontal, X } from 'lucide-react'
import { cn } from '@/utils/cn'

export function SocialFeed() {
  const { data: posts, isLoading } = useGetSocialFeedQuery({})
  const [createPost] = useCreatePostMutation()
  const [likePost] = useLikePostMutation()
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({})
  const [showNewPost, setShowNewPost] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')

  const handleCreatePost = async () => {
    if (!newPostContent.trim()) return
    await createPost({ content: newPostContent })
    setShowNewPost(false)
    setNewPostContent('')
  }

  const handleLike = (postId: string) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }))
    likePost(postId)
  }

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
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Social Dashboard</h1>
          <button 
            onClick={() => setShowNewPost(true)}
            className="bg-tableau-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-tableau-blue/20 hover:opacity-90 transition-all font-premium"
          >
            New Post
          </button>
        </header>

        {showNewPost && (
          <div className="bg-card border border-tableau-blue/30 rounded-2xl p-6 shadow-xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Create a Post</h3>
              <button onClick={() => setShowNewPost(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
            </div>
            <textarea 
              className="w-full h-32 p-4 rounded-xl border border-border focus:ring-2 focus:ring-tableau-blue outline-none resize-none text-sm"
              placeholder="Share an insurance tip or celebrate a win..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
            />
            <div className="flex justify-end mt-4">
              <button 
                onClick={handleCreatePost}
                className="bg-tableau-blue text-white px-8 py-2.5 rounded-xl font-bold hover:opacity-90 shadow-lg shadow-tableau-blue/20"
              >
                Post Now
              </button>
            </div>
          </div>
        )}

        <section className="space-y-4">
          {(posts || []).map((post: any) => {
            const isLiked = likedPosts[post.postId]
            return (
              <div key={post.postId} className="bg-card border border-border rounded-2xl shadow-sm hover:border-tableau-blue/30 transition-all overflow-hidden">
                 <div className="p-4 flex items-start justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-12 h-12 rounded-full bg-slate-100 border border-border overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${post.user?.firstName}`} alt="avatar" />
                     </div>
                     <div>
                       <h3 className="font-bold text-slate-900">{post.user?.firstName} {post.user?.lastName}</h3>
                       <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Insurance Agent • 2h ago</p>
                     </div>
                   </div>
                   <button className="text-muted-foreground hover:bg-slate-100 p-2 rounded-full transition-colors">
                      <MoreHorizontal className="h-5 w-5" />
                   </button>
                 </div>
                 
                 <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                      {post.content}
                    </p>
                 </div>
  
                 <div className="px-5 py-3 flex items-center justify-between text-xs text-muted-foreground border-t border-slate-50 bg-slate-50/50">
                    <div className="flex items-center gap-1 font-bold text-tableau-blue">
                      <ThumbsUp className={cn("h-3.5 w-3.5", isLiked && "fill-tableau-blue")} />
                      {(post.upvotes || 0) + (isLiked ? 1 : 0)} Likes
                    </div>
                    <div className="flex items-center gap-4 font-semibold">
                       <span>0 Comments</span>
                       <span>0 Shares</span>
                    </div>
                 </div>
  
                 <div className="grid grid-cols-4 border-t border-slate-100">
                    <button 
                      onClick={() => handleLike(post.postId)}
                      className={cn(
                        "flex items-center justify-center gap-2 py-4 hover:bg-slate-50 transition-all font-bold text-xs uppercase tracking-tight",
                        isLiked ? "text-tableau-blue" : "text-slate-500"
                      )}
                    >
                      <ThumbsUp className={cn("h-4 w-4", isLiked && "fill-tableau-blue")} />
                      <span>{isLiked ? 'Liked' : 'Like'}</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-4 hover:bg-slate-50 transition-all text-slate-500 font-bold text-xs uppercase tracking-tight">
                      <MessageSquare className="h-4 w-4" />
                      <span>Comment</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-4 hover:bg-slate-50 transition-all text-slate-500 font-bold text-xs uppercase tracking-tight">
                      <Share2 className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 py-4 hover:bg-slate-50 transition-all text-slate-500 font-bold text-xs uppercase tracking-tight">
                      <Send className="h-4 w-4" />
                      <span>Send</span>
                    </button>
                 </div>
              </div>
            )
          })}
        </section>
      </div>
    </AppShell>
  )
}
