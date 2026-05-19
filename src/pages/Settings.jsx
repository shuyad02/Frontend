import { useState } from 'react';
import { User, Bell, Lock, Shield, Palette } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Settings = () => {
  const navigate = useNavigate();
  const { deleteAccount } = useAppContext();
  
  // Local state for toggles to simulate interactivity
  const [toggles, setToggles] = useState({
    'Push Notifications': true,
    'Email Notifications': false,
    'Two-Factor Auth': false,
  });

  const handleToggle = (item) => {
    if (toggles[item] !== undefined) {
      setToggles(prev => ({ ...prev, [item]: !prev[item] }));
    } else {
      alert(`${item} settings opened.`);
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      deleteAccount();
      navigate('/signup');
    }
  };

  const sections = [
    { title: 'Account Settings', icon: User, items: ['Edit Profile', 'Change Password', 'Privacy'] },
    { title: 'Notifications', icon: Bell, items: ['Push Notifications', 'Email Notifications'] },
    { title: 'Security', icon: Shield, items: ['Two-Factor Auth', 'Login Activity'] },
    { title: 'Appearance', icon: Palette, items: ['Theme', 'Language'] },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <section.icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-white">{section.title}</h2>
            </div>
            <div className="space-y-4">
              {section.items.map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => handleToggle(item)}
                  className="flex justify-between items-center cursor-pointer group"
                >
                  <span className="text-slate-300 group-hover:text-white transition-colors">{item}</span>
                  
                  {toggles[item] !== undefined ? (
                    <div className={`w-10 h-5 rounded-full relative transition-colors ${toggles[item] ? 'bg-blue-500' : 'bg-slate-700'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${toggles[item] ? 'translate-x-5' : 'translate-x-1'}`}></div>
                    </div>
                  ) : (
                    <span className="text-slate-500 group-hover:text-blue-400 transition-colors">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-white/10 text-center">
        <button 
          onClick={handleDeleteAccount}
          className="text-red-500 hover:text-red-400 font-semibold transition-colors"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;
