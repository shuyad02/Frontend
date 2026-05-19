import { Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const RightSidebar = () => {
  const { searchQuery, setSearchQuery, followedUsers, toggleFollow } = useAppContext();

  return (
    <div className="hidden lg:block w-80 flex-shrink-0 sticky top-0 h-screen overflow-y-auto p-6 border-l border-white/10">
      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search posts..." 
          className="w-full bg-slate-800/50 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
        />
      </div>

      {/* Trending Section */}
      <div className="glass rounded-2xl p-5 mb-8">
        <h3 className="text-lg font-bold text-white mb-4">Trending Now</h3>
        <div className="space-y-4">
          {[
            { tag: 'ReactJS', tweets: '124k' },
            { tag: 'WebDevelopment', tweets: '89k' },
            { tag: 'TailwindCSS', tweets: '54k' },
            { tag: 'OpenAI', tweets: '412k' },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center cursor-pointer group">
              <div>
                <p className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">#{item.tag}</p>
                <p className="text-xs text-slate-500">{item.tweets} posts</p>
              </div>
              <button className="text-slate-400 hover:text-white px-2">···</button>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-lg font-bold text-white mb-4">Who to follow</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((num) => {
            const username = `creator_${num}`;
            const isFollowing = followedUsers.includes(username);

            return (
              <div key={num} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${num}`} 
                    alt="user" 
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">Creator {num}</p>
                    <p className="text-xs text-slate-400">@{username}</p>
                  </div>
                </div>
                <button 
                  onClick={() => toggleFollow(username)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                    isFollowing 
                      ? 'border-white/20 bg-transparent text-white hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20' 
                      : 'bg-white text-black hover:bg-slate-200'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
