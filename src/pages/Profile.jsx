import { useState } from 'react';
import { Settings, MapPin, Link as LinkIcon, Calendar, X } from 'lucide-react';
import PostCard from '../components/PostCard';
import { useAppContext } from '../context/AppContext';

const Profile = () => {
  const { user, posts, updateProfile, followedUsers } = useAppContext();
  const [activeTab, setActiveTab] = useState('Posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Edit Profile Form State
  const [formData, setFormData] = useState({
    username: user?.username || '',
    bio: user?.bio || 'Full-stack developer building the future of the web. Passionate about UI/UX, React, and creating magical user experiences. ✨',
    location: user?.location || 'San Francisco, CA',
    website: user?.website || 'github.com/alexdev',
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditModalOpen(false);
  };

  // Filter posts based on active tab
  const userPosts = posts.filter(p => p.user?.username === user?.username) || [];
  const likedPosts = posts.filter(p => p.isLiked) || [];

  return (
    <div className="max-w-4xl mx-auto pb-10 relative">
      {/* Cover Image */}
      <div className="h-48 md:h-64 w-full bg-slate-800 relative">
        <img 
          src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1200&q=80" 
          alt="cover" 
          className="w-full h-full object-cover"
        />
        {/* Avatar */}
        <div className="absolute -bottom-16 left-6 md:left-10">
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1">
            <img 
              src={user?.avatar || "https://i.pravatar.cc/150?u=me"} 
              alt="avatar" 
              className="w-full h-full rounded-full border-4 border-[#0f172a] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="pt-20 px-6 md:px-10">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              {user?.username || "Guest User"}
              {user?.verified && <span className="text-blue-500 text-sm">✔</span>}
            </h1>
            <p className="text-slate-400">@{user?.username || "guest"}</p>
          </div>
          <button 
            onClick={() => setIsEditModalOpen(true)}
            className="glass px-6 py-2 rounded-full font-semibold text-white hover:bg-white/10 transition-colors border border-white/20"
          >
            Edit Profile
          </button>
        </div>

        <p className="text-white text-sm mb-4 max-w-lg leading-relaxed">
          {user?.bio || formData.bio}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm mb-6">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {user?.location || formData.location}
          </div>
          <div className="flex items-center gap-1">
            <LinkIcon className="w-4 h-4" /> 
            <a href="#" className="text-blue-400 hover:underline">
              {user?.website || formData.website}
            </a>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" /> Joined May 2026
          </div>
        </div>

        <div className="flex items-center gap-6 mb-8 border-b border-white/10 pb-6">
          <div className="text-slate-400"><span className="font-bold text-white">{450 + followedUsers.length}</span> Following</div>
          <div className="text-slate-400"><span className="font-bold text-white">12.5k</span> Followers</div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-6 border-b border-white/10">
          {['Posts', 'Replies', 'Media', 'Likes'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 border-b-2 transition-all ${activeTab === tab ? 'border-blue-500 text-white font-semibold' : 'border-transparent text-slate-400 hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6 max-w-2xl">
          {activeTab === 'Posts' && (
            userPosts.length > 0 ? (
              userPosts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-10 text-slate-500">No posts yet. Go to Home feed to write a post!</div>
            )
          )}

          {activeTab === 'Replies' && (
            <div className="text-center py-10 text-slate-500">No replies yet.</div>
          )}

          {activeTab === 'Media' && (
            <div className="text-center py-10 text-slate-500">No media uploaded yet.</div>
          )}

          {activeTab === 'Likes' && (
            likedPosts.length > 0 ? (
              likedPosts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-10 text-slate-500">No liked posts yet.</div>
            )
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass w-full max-w-md rounded-3xl p-6 relative border border-white/10">
            <button 
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold text-white mb-6">Edit Profile</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
                <input 
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                <textarea 
                  rows="3"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Website</label>
                <input 
                  type="text" 
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-3 font-semibold shadow-lg transition-colors mt-4"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
