'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { AppProvider, useApp, Message } from '@/context/AppContext';
import { Search, Send } from 'lucide-react';

const MessagesContent = () => {
  const { messages, currentUser } = useApp();
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(
    messages.length > 0 ? messages[0] : null
  );
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  const conversations = messages.reduce((acc, msg) => {
    const key = msg.sender.id === currentUser?.id ? msg.recipient.id : msg.sender.id;
    if (!acc[key]) {
      acc[key] = msg.sender.id === currentUser?.id ? msg.recipient : msg.sender;
    }
    return acc;
  }, {} as Record<string, any>);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        <div className="flex-1 overflow-hidden flex">
          {/* Messages List */}
          <div className="w-full md:w-80 border-r border-border flex flex-col">
            {/* Search and Header */}
            <div className="p-4 border-b border-border">
              <h1 className="text-2xl font-bold text-foreground mb-4">Messages</h1>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 bg-muted rounded-full text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
              </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto divide-y divide-border">
              {Object.values(conversations).length > 0 ? (
                Object.values(conversations).map((user) => (
                  <button
                    key={user.id}
                    onClick={() => setSelectedMessage(messages.find((m) => m.sender.id === user.id || m.recipient.id === user.id) || null)}
                    className={`w-full text-left p-4 hover:bg-muted transition ${
                      selectedMessage?.sender.id === user.id || selectedMessage?.recipient.id === user.id
                        ? 'bg-muted'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 rounded-full border-2 border-primary"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-foreground">{user.name}</div>
                        <div className="text-sm text-muted-foreground truncate">
                          {user.handle}
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No conversations yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Chat Area */}
          {selectedMessage ? (
            <div className="hidden md:flex flex-1 flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center gap-3">
                <img
                  src={
                    selectedMessage.sender.id === currentUser?.id
                      ? selectedMessage.recipient.avatar
                      : selectedMessage.sender.avatar
                  }
                  alt={
                    selectedMessage.sender.id === currentUser?.id
                      ? selectedMessage.recipient.name
                      : selectedMessage.sender.name
                  }
                  className="w-10 h-10 rounded-full border-2 border-primary"
                />
                <div>
                  <div className="font-bold text-foreground">
                    {selectedMessage.sender.id === currentUser?.id
                      ? selectedMessage.recipient.name
                      : selectedMessage.sender.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {selectedMessage.sender.id === currentUser?.id
                      ? selectedMessage.recipient.handle
                      : selectedMessage.sender.handle}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-end space-y-4">
                <div className="flex gap-3">
                  <img
                    src={
                      selectedMessage.sender.id === currentUser?.id
                        ? selectedMessage.recipient.avatar
                        : selectedMessage.sender.avatar
                    }
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-primary flex-shrink-0"
                  />
                  <div className="bg-muted rounded-lg p-3 max-w-xs">
                    <p className="text-foreground">{selectedMessage.content}</p>
                  </div>
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleSendMessage();
                    }}
                    placeholder="Type a message..."
                    className="flex-1 bg-muted rounded-full px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageText.trim()}
                    className="p-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p className="text-lg font-semibold">No conversation selected</p>
                <p className="text-sm">Choose a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function MessagesPage() {
  return (
    <AppProvider>
      <MessagesContent />
    </AppProvider>
  );
}
