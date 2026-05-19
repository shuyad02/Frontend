import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Registered users state
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('nexus_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nexus_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [followedUsers, setFollowedUsers] = useState(() => {
    const saved = localStorage.getItem('nexus_followed');
    return saved ? JSON.parse(saved) : ['creator_1'];
  });

  const [chatHistories, setChatHistories] = useState(() => {
    const saved = localStorage.getItem('nexus_chats');
    if (saved) return JSON.parse(saved);
    return {
      1: [
        { id: 1, sender: 'them', text: "Hey! Did you check out the new design?" },
        { id: 2, sender: 'me', text: "Yes, it looks amazing! The glassmorphism is spot on. 🚀" }
      ],
      2: [
        { id: 1, sender: 'them', text: "Hey, how's the project going?" }
      ],
      3: [
        { id: 1, sender: 'them', text: "Are we still meeting at 5?" }
      ],
      4: [
        { id: 1, sender: 'them', text: "Can you send me the repo link?" }
      ],
      5: [
        { id: 1, sender: 'them', text: "Great job on the presentation today!" }
      ]
    };
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('nexus_notifications');
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, type: 'like', userName: 'Alex', action: 'liked your post.', time: '2m ago', iconType: 'Heart', isRead: false },
      { id: 2, type: 'comment', userName: 'Sarah', action: 'commented: "This looks amazing!"', time: '1h ago', iconType: 'MessageCircle', isRead: true },
      { id: 3, type: 'follow', userName: 'David', action: 'started following you.', time: '3h ago', iconType: 'UserPlus', isRead: true }
    ];
  });

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('nexus_posts');
    if (saved) return JSON.parse(saved);
    
    // Default mock posts
    return [
      {
        id: 'p1',
        content: "Just shipped a new feature using React and Tailwind CSS! The developer experience is absolutely incredible. 🚀✨ #frontend #reactjs #webdev",
        image: "https://picsum.photos/seed/post1/800/400",
        timestamp: "2 hours ago",
        likes: 124,
        comments: 34,
        isLiked: false,
        isSaved: false,
        user: { username: "alex_dev", avatar: "https://i.pravatar.cc/150?u=me", verified: true }
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('nexus_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('nexus_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('nexus_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('nexus_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('nexus_followed', JSON.stringify(followedUsers));
  }, [followedUsers]);

  useEffect(() => {
    localStorage.setItem('nexus_chats', JSON.stringify(chatHistories));
  }, [chatHistories]);

  // Actions
  const signup = (userData) => {
    const exists = registeredUsers.find(u => u.email === userData.email);
    if (exists) return { success: false, message: "User already exists!" };
    
    const newUser = { 
      ...userData, 
      avatar: `https://i.pravatar.cc/150?u=${userData.username}`, 
      verified: false 
    };
    setRegisteredUsers([...registeredUsers, newUser]);
    return { success: true };
  };

  const login = (email, password) => {
    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password. Please sign up first." };
  };

  const logout = () => {
    setUser(null);
  };

  const deleteAccount = () => {
    if (!user) return;
    const updatedUsers = registeredUsers.filter(u => u.email !== user.email);
    setRegisteredUsers(updatedUsers);
    
    // Clean up posts by this user
    const updatedPosts = posts.filter(p => p.user.username !== user.username);
    setPosts(updatedPosts);
    
    setUser(null);
  };

  const updateProfile = (profileData) => {
    if (!user) return;
    const updatedUser = { ...user, ...profileData };
    setUser(updatedUser);
    setRegisteredUsers(registeredUsers.map(u => u.email === user.email ? updatedUser : u));
    // Also update username in posts made by this user
    setPosts(posts.map(p => {
      if (p.user.username === user.username) {
        return { ...p, user: { ...p.user, username: updatedUser.username } };
      }
      return p;
    }));
  };

  const createPost = (content, image = null) => {
    if (!user) return;
    const newPost = {
      id: `p${Date.now()}`,
      content,
      image,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      isLiked: false,
      isSaved: false,
      user: { username: user.username, avatar: user.avatar, verified: user.verified }
    };
    setPosts([newPost, ...posts]);

    // Simulate an interaction notification after 6 seconds
    setTimeout(() => {
      const names = ['Emma', 'Raj', 'Sophia', 'Lucas'];
      const actions = [
        { type: 'like', text: 'liked your post.', icon: 'Heart' },
        { type: 'comment', text: 'commented: "Awesome post! Keep sharing. 🔥"', icon: 'MessageCircle' }
      ];
      
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];

      const newNotif = {
        id: Date.now(),
        type: randomAction.type,
        userName: randomName,
        action: randomAction.text,
        time: 'Just now',
        iconType: randomAction.icon,
        isRead: false
      };

      // Read from localStorage to ensure we don't overwrite other states
      const savedNotifs = JSON.parse(localStorage.getItem('nexus_notifications') || '[]');
      setNotifications([newNotif, ...savedNotifs]);
    }, 6000);
  };

  const deletePost = (postId) => {
    setPosts(posts.filter(p => p.id !== postId));
  };

  const editPost = (postId, newContent) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, content: newContent } : p));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const toggleFollow = (username) => {
    if (followedUsers.includes(username)) {
      setFollowedUsers(followedUsers.filter(u => u !== username));
    } else {
      setFollowedUsers([...followedUsers, username]);
    }
  };

  const sendChatMessage = (chatId, messageText) => {
    const userMsg = { id: Date.now(), sender: 'me', text: messageText };
    
    setChatHistories(prev => {
      const updated = {
        ...prev,
        [chatId]: [...(prev[chatId] || []), userMsg]
      };
      return updated;
    });

    // Simulate reply after 1.5 seconds
    setTimeout(() => {
      const replies = [
        "Sounds like a plan! 👍",
        "Let me check and get back to you.",
        "That's awesome, tell me more!",
        "Perfect, see you then!",
        "Thanks for the update!"
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const replyMsg = { id: Date.now() + 1, sender: 'them', text: randomReply };
      
      setChatHistories(prev => {
        const updated = {
          ...prev,
          [chatId]: [...(prev[chatId] || []), replyMsg]
        };
        return updated;
      });
    }, 1500);
  };

  const toggleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isCurrentlyLiked = post.isLiked;
        return {
          ...post,
          isLiked: !isCurrentlyLiked,
          likes: isCurrentlyLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };
  
  const toggleSave = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, isSaved: !post.isSaved };
      }
      return post;
    }));
  };

  return (
    <AppContext.Provider value={{ 
      user, posts, signup, login, logout, deleteAccount, updateProfile, 
      createPost, deletePost, editPost, toggleLike, toggleSave, isCreateOpen, setIsCreateOpen,
      notifications, markAllNotificationsAsRead, clearNotifications,
      followedUsers, toggleFollow,
      chatHistories, sendChatMessage,
      searchQuery, setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);


