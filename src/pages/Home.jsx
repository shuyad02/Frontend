import { useState } from 'react';
import PostCard from '../components/PostCard';
import RightSidebar from '../components/RightSidebar';
import { Plus, Image, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { posts, user, createPost, searchQuery } = useAppContext();
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostContent.trim() && !selectedImage) return;
    createPost(newPostContent, selectedImage);
    setNewPostContent('');
    setSelectedImage(null);
  };

  const filteredPosts = posts.filter(post => 
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex w-full">
      {/* Main Feed */}
      <div className="flex-1 px-4 sm:px-6 py-6 max-w-2xl mx-auto w-full">
        {/* Stories Section */}
        <div className="mb-8 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {/* Create Story */}
          <div className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center relative hover:border-blue-500 transition-colors">
              <Plus className="w-6 h-6 text-slate-400" />
            </div>
            <span className="text-xs text-slate-400">Add Story</span>
          </div>
          
          {/* Other Stories */}
          {[1, 2, 3, 4, 5, 6].map((story) => (
            <div key={story} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px] group-hover:scale-105 transition-transform">
                <img 
                  src={`https://i.pravatar.cc/150?u=story${story}`} 
                  alt="story" 
                  className="w-full h-full rounded-full border-2 border-[#0f172a] object-cover"
                />
              </div>
              <span className="text-xs text-slate-200">User {story}</span>
            </div>
          ))}
        </div>

        {/* Create Post Input */}
        <form onSubmit={handleCreatePost} className="glass rounded-2xl p-4 mb-8 space-y-4">
          <div className="flex items-center gap-4">
            <img src={user?.avatar || "https://i.pravatar.cc/150?u=me"} alt="me" className="w-10 h-10 rounded-full" />
            <input 
              type="text"
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              className="flex-1 bg-slate-800/50 rounded-full px-5 py-3 text-white placeholder-slate-400 text-sm border border-transparent focus:outline-none focus:border-blue-500 w-full"
              placeholder="What's on your mind?"
            />
          </div>

          {/* Image Preview */}
          {selectedImage && (
            <div className="relative rounded-xl overflow-hidden max-h-60 bg-slate-800/50 border border-slate-700">
              <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-black/60 hover:bg-black text-white p-1 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center pt-2 border-t border-white/5">
            <label className="flex items-center gap-2 text-slate-400 hover:text-blue-500 cursor-pointer transition-colors text-sm font-medium">
              <Image className="w-5 h-5" />
              <span>Add Photo</span>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                className="hidden" 
              />
            </label>
            <button 
              type="submit" 
              disabled={!newPostContent.trim() && !selectedImage} 
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full font-semibold text-sm disabled:opacity-50 transition-colors"
            >
              Post
            </button>
          </div>
        </form>

        {/* Posts */}
        <div className="space-y-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-20 text-slate-500">
              No matching posts found.
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar (Desktop only) */}
      <RightSidebar />
    </div>
  );
};

export default Home;
