'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { AppProvider, useApp } from '@/context/AppContext';
import { Heart, MessageCircle, UserPlus, Mail } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const NotificationsContent = () => {
  const { notifications, markNotificationAsRead } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-destructive" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-primary" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-accent" />;
      case 'message':
        return <Mail className="w-5 h-5 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto max-w-2xl w-full border-r border-border">
          {/* Page Header */}
          <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border px-4 sm:px-6 py-4">
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          </div>

          {/* Notifications Items */}
          <div className="divide-y divide-border">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => markNotificationAsRead(notification.id)}
                  className={`p-4 sm:p-6 hover:bg-muted/50 transition cursor-pointer ${
                    !notification.read ? 'bg-muted/30' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {getIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <img
                          src={notification.user.avatar}
                          alt={notification.user.name}
                          className="w-10 h-10 rounded-full border-2 border-primary"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-foreground">
                            <span className="font-bold hover:underline">
                              {notification.user.name}
                            </span>
                            {' '}
                            <span className="text-muted-foreground">
                              {notification.message}
                            </span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDistanceToNow(notification.timestamp, {
                              addSuffix: true,
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Unread Indicator */}
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-lg font-semibold mb-2">No notifications yet</p>
                <p className="text-sm">
                  When someone likes, replies, or follows you, you&apos;ll see it here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function NotificationsPage() {
  return (
    <AppProvider>
      <NotificationsContent />
    </AppProvider>
  );
}
