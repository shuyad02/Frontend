import { useState } from 'react';
import { Send, Phone, Video, Info, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Messages = () => {
  const { chatHistories, sendChatMessage } = useAppContext();
  const [activeChat, setActiveChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [mobileView, setMobileView] = useState('list'); // 'list' or 'chat'
  
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    sendChatMessage(activeChat, newMessage);
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-screen -mx-4 md:mx-0">
      {/* Chats List */}
      <div className={`w-full md:w-80 border-r border-white/10 flex flex-col ${mobileView === 'list' ? 'flex' : 'hidden md:flex'}`}>
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {[1, 2, 3, 4, 5].map((chat) => (
            <div 
              key={chat} 
              onClick={() => { setActiveChat(chat); setMobileView('chat'); }}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${activeChat === chat ? 'bg-white/10' : 'hover:bg-white/5'}`}
            >
              <div className="relative">
                <img src={`https://i.pravatar.cc/150?u=chat${chat}`} alt="user" className="w-12 h-12 rounded-full" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--color-bg-primary)]"></div>
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="text-white font-semibold text-sm truncate">User {chat}</h4>
                <p className="text-slate-400 text-xs truncate">
                  {chatHistories[chat]?.[chatHistories[chat].length - 1]?.text || "No messages yet"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Chat */}
      <div className={`flex-1 flex flex-col bg-[var(--color-bg-primary)] relative ${mobileView === 'chat' ? 'flex' : 'hidden md:flex'}`}>
        <div className="glass px-6 py-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMobileView('list')}
              className="md:hidden text-slate-400 hover:text-white mr-1 p-1 hover:bg-white/5 rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <img src={`https://i.pravatar.cc/150?u=chat${activeChat}`} alt="user" className="w-10 h-10 rounded-full" />
            <div>
              <h3 className="text-white font-bold">User {activeChat}</h3>
              <p className="text-green-400 text-xs">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <Phone className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            <Video className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            <Info className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {(chatHistories[activeChat] || []).map((msg) => (
            <div key={msg.id} className={`flex gap-3 max-w-[80%] ${msg.sender === 'me' ? 'ml-auto justify-end' : ''}`}>
              {msg.sender === 'them' && (
                <img src={`https://i.pravatar.cc/150?u=chat${activeChat}`} alt="user" className="w-8 h-8 rounded-full" />
              )}
              <div className={`${msg.sender === 'me' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-800 text-white rounded-tl-none'} p-3 rounded-2xl text-sm break-words`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[var(--color-bg-primary)] border-t border-white/10">
          <form onSubmit={handleSendMessage} className="glass rounded-full flex items-center px-4 py-2">
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Start a new message" 
              className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder:text-slate-400 py-2"
            />
            <button type="submit" className="text-blue-500 hover:text-blue-400 p-2 rounded-full transition-colors disabled:opacity-50" disabled={!newMessage.trim()}>
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Messages;
