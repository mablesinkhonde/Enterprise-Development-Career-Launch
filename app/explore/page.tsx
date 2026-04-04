'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { AppProvider, useApp } from '@/context/AppContext';
import { PostCard } from '@/components/PostCard';
import { TrendingUp } from 'lucide-react';

const ExploreContent = () => {
  const { posts, likePost, addComment } = useApp();

  const categories = [
    { id: 1, name: 'Technology', color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Design', color: 'from-purple-500 to-purple-600' },
    { id: 3, name: 'Development', color: 'from-green-500 to-green-600' },
    { id: 4, name: 'Startups', color: 'from-orange-500 to-orange-600' },
    { id: 5, name: 'Business', color: 'from-pink-500 to-pink-600' },
    { id: 6, name: 'Marketing', color: 'from-indigo-500 to-indigo-600' },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Explore Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto border-r border-border">
            {/* Page Header */}
            <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border px-4 sm:px-6 py-4 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Explore</h1>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-2 gap-4 p-4 sm:p-6">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`h-24 rounded-lg bg-gradient-to-br ${category.color} p-4 text-white font-bold hover:shadow-lg transition transform hover:scale-105 flex items-end justify-start`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Trending Posts */}
            <div className="px-4 sm:px-6 py-4 border-t border-border">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Trending from your interests
              </h2>
            </div>

            {/* Posts Feed */}
            <div className="divide-y divide-border">
              {posts.slice(0, 5).map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={likePost}
                  onComment={addComment}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ExplorePage() {
  return (
    <AppProvider>
      <ExploreContent />
    </AppProvider>
  );
}
