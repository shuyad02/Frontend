import { useEffect } from 'react';
import { Heart, MessageCircle, UserPlus, Star, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const iconMap = {
  Heart: { icon: Heart, color: 'text-red-500', bg: 'bg-red-500/10' },
  MessageCircle: { icon: MessageCircle, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  UserPlus: { icon: UserPlus, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  Star: { icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
};

const Notifications = () => {
  const { notifications, markAllNotificationsAsRead, clearNotifications } = useAppContext();

  useEffect(() => {
    markAllNotificationsAsRead();
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Notifications</h1>
        {notifications.length > 0 && (
          <button 
            onClick={clearNotifications}
            className="flex items-center gap-1.5 text-slate-400 hover:text-red-400 text-sm font-semibold transition-colors glass px-3 py-1.5 rounded-xl border border-white/10"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        )}
      </div>

      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((notif) => {
            const mappedIcon = iconMap[notif.iconType] || iconMap.Heart;
            const IconComponent = mappedIcon.icon;
            
            return (
              <div 
                key={notif.id} 
                className={`glass p-4 rounded-2xl flex items-start gap-4 hover:bg-white/5 transition-colors cursor-pointer relative border ${notif.isRead ? 'border-transparent' : 'border-blue-500/30'}`}
              >
                {!notif.isRead && (
                  <span className="absolute top-4 right-4 w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                )}
                <div className={`p-3 rounded-full ${mappedIcon.bg}`}>
                  <IconComponent className={`w-6 h-6 ${mappedIcon.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm">
                    <span className="font-bold">{notif.userName}</span> {notif.action}
                  </p>
                  <p className="text-slate-400 text-xs mt-1">{notif.time}</p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 text-slate-500">
            No notifications yet!
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
