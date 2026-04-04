'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { PostCard } from '@/components/PostCard';
import { TrendsSidebar } from '@/components/TrendsSidebar';
import { AppProvider, useApp } from '@/context/AppContext';
import { Heart, Image as ImageIcon } from 'lucide-react';

const FeedContent = () => {
  const { posts, likePost, addComment, currentUser } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [postContent, setPostContent] = useState('');

  const handlePostSubmit = () => {
    if (postContent.trim()) {
      console.log('New post:', postContent);
      setPostContent('');
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Feed */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex max-w-7xl mx-auto">
            {/* Left Sidebar - shown on desktop */}
            <div className="hidden md:block w-64 flex-shrink-0 border-r border-border">
              {/* Navigation will be in sidebar */}
            </div>

            {/* Main Feed */}
            <div className="flex-1 max-w-2xl border-r border-border">
              {/* Compose Tweet */}
              <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border p-4 sm:p-6">
                <div className="flex gap-4">
                  <img
                    src={currentUser?.avatar}
                    alt={currentUser?.name}
                    className="w-12 h-12 rounded-full border-2 border-primary flex-shrink-0"
                  />
                  <div className="flex-1">
                    <textarea
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      placeholder="What's happening?!"
                      className="w-full bg-transparent text-xl text-foreground placeholder-muted-foreground focus:outline-none resize-none"
                      rows={3}
                    />
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-primary/10 rounded-full transition text-primary">
                          <ImageIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 hover:bg-primary/10 rounded-full transition text-primary">
                          <Heart className="w-5 h-5" />
                        </button>
                      </div>
                      <button
                        onClick={handlePostSubmit}
                        disabled={!postContent.trim()}
                        className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-bold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Post
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Posts Feed */}
              <div className="divide-y divide-border">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={likePost}
                    onComment={addComment}
                  />
                ))}
              </div>
            </div>

            {/* Right Sidebar - Trends */}
            <div className="hidden lg:block flex-1 ml-6">
              <TrendsSidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Page() {
  return (
    <AppProvider>
      <FeedContent />
    </AppProvider>
  );
}
