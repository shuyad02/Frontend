import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Explore = () => {
  const { searchQuery, setSearchQuery } = useAppContext();
  const [activeImage, setActiveImage] = useState(null);

  // Define some tags to filter categories
  const categories = ['All', 'Design', 'Technology', 'Nature', 'Travel', 'Art'];
  const [activeCategory, setActiveCategory] = useState('All');

  const exploreItems = [
    { id: 1, tag: 'Design', img: 'https://picsum.photos/seed/explore1/800/800' },
    { id: 2, tag: 'Technology', img: 'https://picsum.photos/seed/explore2/800/800' },
    { id: 3, tag: 'Nature', img: 'https://picsum.photos/seed/explore3/800/800' },
    { id: 4, tag: 'Travel', img: 'https://picsum.photos/seed/explore4/800/800' },
    { id: 5, tag: 'Art', img: 'https://picsum.photos/seed/explore5/800/800' },
    { id: 6, tag: 'Design', img: 'https://picsum.photos/seed/explore6/800/800' },
    { id: 7, tag: 'Technology', img: 'https://picsum.photos/seed/explore7/800/800' },
    { id: 8, tag: 'Nature', img: 'https://picsum.photos/seed/explore8/800/800' },
    { id: 9, tag: 'Travel', img: 'https://picsum.photos/seed/explore9/800/800' }
  ];

  const filteredItems = exploreItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.tag === activeCategory;
    const matchesSearch = item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Mobile Search */}
      <div className="relative mb-6 md:hidden">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search categories..." 
          className="w-full bg-slate-800/50 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
        />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Explore</h1>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
              activeCategory === cat 
                ? 'bg-blue-600 border-blue-500 text-white' 
                : 'border-white/10 bg-slate-800/50 text-slate-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Explore Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 auto-rows-[150px] md:auto-rows-[200px]">
          {filteredItems.map((item, i) => (
            <div 
              key={item.id} 
              onClick={() => setActiveImage(item.img)}
              className={`rounded-xl bg-slate-800 overflow-hidden group cursor-pointer relative ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <img 
                src={item.img} 
                alt="explore item" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-xs font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white">
                  #{item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-500">
          No explore content found for "{searchQuery}".
        </div>
      )}

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <button 
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white hover:scale-110 transition-transform"
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={activeImage} 
            alt="Enlarged explore preview" 
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border border-white/10 object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default Explore;
