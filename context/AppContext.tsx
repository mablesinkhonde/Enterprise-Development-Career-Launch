'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  verified: boolean;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'message';
  user: User;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface Message {
  id: string;
  sender: User;
  recipient: User;
  content: string;
  timestamp: Date;
  read: boolean;
}

interface AppContextType {
  currentUser: User | null;
  posts: Post[];
  notifications: Notification[];
  messages: Message[];
  unreadCount: number;
  darkMode: boolean;
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: string) => void;
  toggleFollowUser: (userId: string) => void;
  toggleDarkMode: () => void;
  markNotificationAsRead: (notificationId: string) => void;
  markMessageAsRead: (messageId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const mockUser: User = {
    id: '1',
    name: 'Alex Johnson',
    handle: '@alexjohn',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Web Developer | Tech Enthusiast | Coffee Lover ☕',
    followers: 1234,
    following: 567,
    verified: true,
  };

  const [currentUser] = useState<User>(mockUser);
  const [darkMode, setDarkMode] = useState(false);
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        id: '2',
        name: 'Sarah Chen',
        handle: '@sarahchen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Designer & Creative',
        followers: 5420,
        following: 234,
        verified: true,
      },
      content: 'Just launched my new portfolio website! Check it out and let me know what you think. Built with React, TypeScript, and Tailwind CSS.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 342,
      comments: 45,
      shares: 23,
      liked: false,
    },
    {
      id: '2',
      author: {
        id: '3',
        name: 'Mike Williams',
        handle: '@mikewilliams',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Backend Engineer at TechCorp',
        followers: 3210,
        following: 450,
        verified: false,
      },
      content: 'Working on an exciting new project with the team. Microservices architecture is proving to be a game-changer for our scalability!',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      likes: 234,
      comments: 32,
      shares: 18,
      liked: true,
    },
    {
      id: '3',
      author: {
        id: '4',
        name: 'Emma Davis',
        handle: '@emmadavis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Product Manager | Startup Enthusiast',
        followers: 2890,
        following: 567,
        verified: true,
      },
      content: 'Just finished reading "Inspired" by Marty Cagan. Every product team should read this book! Amazing insights on product strategy.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      likes: 567,
      comments: 89,
      shares: 145,
      liked: false,
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'like',
      user: {
        id: '2',
        name: 'Sarah Chen',
        handle: '@sarahchen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Designer & Creative',
        followers: 5420,
        following: 234,
        verified: true,
      },
      message: 'liked your post',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: '2',
      type: 'follow',
      user: {
        id: '5',
        name: 'James Brown',
        handle: '@jamesbrown',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Freelance Developer',
        followers: 1200,
        following: 340,
        verified: false,
      },
      message: 'started following you',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
    },
  ]);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      sender: {
        id: '2',
        name: 'Sarah Chen',
        handle: '@sarahchen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        bio: 'Designer & Creative',
        followers: 5420,
        following: 234,
        verified: true,
      },
      recipient: mockUser,
      content: 'Hey! Love your recent posts about web development',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      read: true,
    },
  ]);

  const likePost = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
              liked: !post.liked,
            }
          : post
      )
    );
  }, []);

  const addComment = useCallback((postId: string, comment: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );
  }, []);

  const toggleFollowUser = useCallback((userId: string) => {
    // In a real app, this would be an API call
    console.log('Following user:', userId);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark');
    }
  }, []);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  }, []);

  const markMessageAsRead = useCallback((messageId: string) => {
    // In a real app, this would update the message
    console.log('Message marked as read:', messageId);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const value: AppContextType = {
    currentUser,
    posts,
    notifications,
    messages,
    unreadCount,
    darkMode,
    likePost,
    addComment,
    toggleFollowUser,
    toggleDarkMode,
    markNotificationAsRead,
    markMessageAsRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
