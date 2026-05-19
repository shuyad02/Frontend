import { Bell, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { notifications } = useAppContext();
  const unreadCount = notifications ? notifications.filter(n => !n.isRead).length : 0;

  return (
    <div className="glass border-b border-white/10 px-4 py-3 flex justify-between items-center z-50">
      <Link to="/" className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
        Nexus
      </Link>
      
      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-white transition-colors">
          <Search className="w-6 h-6" />
        </button>
        <Link to="/notifications" className="text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold border border-[var(--color-bg-primary)]">
              {unreadCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
