import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import Navbar from '../components/Navbar';
import { useAppContext } from '../context/AppContext';
import { X, Image } from 'lucide-react';

const MainLayout = () => {
  const { isCreateOpen, setIsCreateOpen, createPost } = useAppContext();
  const [postContent, setPostContent] = useState('');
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!postContent.trim() && !selectedImage) return;
    createPost(postContent, selectedImage);
    setPostContent('');
    setSelectedImage(null);
    setIsCreateOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[var(--color-bg-primary)]">
      {/* Mobile Navbar - only visible on small screens */}
      <div className="md:hidden sticky top-0 z-50">
        <Navbar />
      </div>

      {/* Desktop Sidebar - hidden on mobile */}
      <div className="hidden md:flex w-64 lg:w-72 flex-shrink-0 border-r border-white/10 sticky top-0 h-screen">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 pb-16 md:pb-0 overflow-y-auto">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 w-full z-50">
        <BottomNav />
      </div>

      {/* Global Create Post Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass w-full max-w-lg rounded-3xl p-6 relative border border-white/10">
            <button 
              onClick={() => { setIsCreateOpen(false); setSelectedImage(null); setPostContent(''); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h2 className="text-xl font-bold text-white mb-6">Create New Post</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What's on your mind? Share something creative..."
                className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm resize-none"
                rows="4"
              />

              {/* Image Preview */}
              {selectedImage && (
                <div className="relative rounded-xl overflow-hidden max-h-48 bg-slate-800/50 border border-slate-700">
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
              
              <div className="flex justify-between items-center pt-2">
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
                  disabled={!postContent.trim() && !selectedImage}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl px-6 py-2.5 font-semibold shadow-lg transition-all duration-300 disabled:opacity-50"
                >
                  Share Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout;
