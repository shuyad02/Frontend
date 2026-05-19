import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, Bell, MessageSquare, User, Settings, LogOut, PlusSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user, setIsCreateOpen, notifications } = useAppContext();
  
  const unreadCount = notifications ? notifications.filter(n => !n.isRead).length : 0;

  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Explore', icon: Compass, path: '/explore' },
    { name: 'Create', icon: PlusSquare, path: '#', onClick: (e) => { e.preventDefault(); setIsCreateOpen(true); } },
    { name: 'Messages', icon: MessageSquare, path: '/messages' },
    { name: 'Notifications', icon: Bell, path: '/notifications' },
    { name: 'Profile', icon: User, path: '/profile/me' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-full w-full py-6 px-4 bg-transparent">
      {/* Logo */}
      <div className="mb-10 px-4">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
          Nexus
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={item.onClick}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group hover:bg-white/5 ${
                isActive && item.path !== '#' ? 'bg-white/10 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <item.icon className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            <span className="text-lg flex-1">{item.name}</span>
            {item.name === 'Notifications' && unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User / Logout */}
      <div className="mt-auto pt-6 border-t border-white/10">
        {user && (
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-white text-sm font-bold">{user.username}</p>
            </div>
          </div>
        )}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 rounded-xl w-full text-slate-400 hover:text-red-400 hover:bg-white/5 transition-all duration-300 group"
        >
          <LogOut className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-lg">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
