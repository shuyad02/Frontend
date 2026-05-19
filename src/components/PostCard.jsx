import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Trash2, Edit2, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const PostCard = ({ post }) => {
  const { toggleLike, toggleSave, deletePost, editPost, user } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post?.content || '');

  const isOwnPost = user && post?.user?.username === user?.username;

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editContent.trim()) return;
    editPost(post.id, editContent);
    setIsEditing(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl mb-6 p-4 md:p-5 relative"
    >
      {/* Post Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px]">
            <img 
              src={post?.user?.avatar || "https://i.pravatar.cc/150?u=" + Math.random()} 
              alt="avatar" 
              className="w-full h-full rounded-full object-cover border-2 border-[#111827]"
            />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm flex items-center gap-1">
              {post?.user?.username || "alex_dev"}
              {post?.user?.verified && (
                <span className="text-blue-500 text-xs">✔</span>
              )}
            </h3>
            <p className="text-slate-400 text-xs">{post?.timestamp || "Just now"}</p>
          </div>
        </div>
        
        {/* Three Dots Action Button */}
        <div className="relative">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-slate-400 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-full"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {/* Action Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 glass rounded-xl shadow-xl border border-white/10 py-1.5 z-20">
              {isOwnPost ? (
                <>
                  <button 
                    onClick={() => { setIsEditing(true); setIsMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4 text-blue-400" /> Edit Post
                  </button>
                  <button 
                    onClick={() => { deletePost(post.id); setIsMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" /> Delete Post
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => { alert("Post reported."); setIsMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    Report Post
                  </button>
                  <button 
                    onClick={() => { alert("Post hidden."); setIsMenuOpen(false); }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
                  >
                    Hide Post
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        {isEditing ? (
          <form onSubmit={handleEditSubmit} className="space-y-3">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 text-sm resize-none"
              rows="3"
              required
            />
            <div className="flex gap-2 justify-end">
              <button 
                type="button" 
                onClick={() => { setIsEditing(false); setEditContent(post.content); }}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-500 flex items-center gap-1"
              >
                Save
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="text-slate-200 text-sm mb-3 whitespace-pre-wrap">
              {post?.content}
            </p>
            {post?.image && (
              <div className="rounded-xl overflow-hidden bg-slate-800 aspect-video relative">
                <img 
                  src={post.image} 
                  alt="Post content"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Post Actions */}
      <div className="flex justify-between items-center py-2 border-t border-white/10 mt-2">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => toggleLike(post.id)}
            className="flex items-center gap-2 group"
          >
            <Heart 
              className={`w-6 h-6 transition-all duration-300 group-hover:scale-110 ${post?.isLiked ? 'fill-red-500 text-red-500' : 'text-slate-400 group-hover:text-red-400'}`} 
            />
            <span className={`text-sm ${post?.isLiked ? 'text-red-500' : 'text-slate-400 group-hover:text-red-400'}`}>
              {post?.likes || 0}
            </span>
          </button>
          
          <button className="flex items-center gap-2 group text-slate-400 hover:text-blue-400 transition-colors">
            <MessageCircle className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-sm">{post?.comments || 0}</span>
          </button>
          
          <button className="flex items-center gap-2 group text-slate-400 hover:text-green-400 transition-colors hidden sm:flex">
            <Send className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </button>
        </div>
        
        <button 
          onClick={() => toggleSave(post.id)}
          className="text-slate-400 hover:text-white transition-colors group"
        >
          <Bookmark className={`w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${post?.isSaved ? 'fill-white text-white' : ''}`} />
        </button>
      </div>
    </motion.div>
  );
};

export default PostCard;
