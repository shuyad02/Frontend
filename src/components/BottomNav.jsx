import { NavLink } from 'react-router-dom';
import { Home, Compass, PlusSquare, MessageSquare, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BottomNav = () => {
  const { setIsCreateOpen } = useAppContext();

  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Explore', icon: Compass, path: '/explore' },
    { name: 'Create', icon: PlusSquare, path: '#', action: true, onClick: (e) => { e.preventDefault(); setIsCreateOpen(true); } },
    { name: 'Messages', icon: MessageSquare, path: '/messages' },
    { name: 'Profile', icon: User, path: '/profile/me' },
  ];

  return (
    <div className="glass border-t border-white/10 px-6 py-3 pb-safe flex justify-between items-center rounded-t-2xl">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        if (item.action) {
          return (
            <button
              key={item.name}
              onClick={item.onClick}
              className="flex flex-col items-center justify-center w-12 h-12 text-slate-400 hover:text-white transition-all duration-300"
            >
              <IconComponent 
                className="w-8 h-8 text-blue-500 hover:scale-110 transition-transform" 
                strokeWidth={2}
              />
            </button>
          );
        }
        return (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 ${
                isActive ? 'text-blue-500' : 'text-slate-400 hover:text-white'
              }`
            }
          >
            <IconComponent 
              className="w-6 h-6" 
              strokeWidth={2}
            />
          </NavLink>
        );
      })}
    </div>
  );
};

export default BottomNav;
