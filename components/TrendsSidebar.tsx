'use client';

import React from 'react';
import { TrendingUp, X } from 'lucide-react';

interface Trend {
  id: string;
  tag: string;
  category: string;
  tweets: number;
}

interface Suggestion {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  verified: boolean;
}

export const TrendsSidebar: React.FC = () => {
  const trends: Trend[] = [
    { id: '1', tag: '#ReactJS', category: 'Technology Trending', tweets: 245000 },
    { id: '2', tag: '#WebDevelopment', category: 'Programming Trending', tweets: 189000 },
    { id: '3', tag: '#TypeScript', category: 'Technology Trending', tweets: 156000 },
    { id: '4', tag: '#NextJS', category: 'Framework Trending', tweets: 128000 },
    { id: '5', tag: '#TailwindCSS', category: 'Design Trending', tweets: 94000 },
  ];

  const suggestions: Suggestion[] = [
    {
      id: '1',
      name: 'React Official',
      handle: '@reactjs',
      avatar: 'https://images.unsplash.com/photo-1633356713697-36d3cf146dbe?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      verified: true,
    },
    {
      id: '2',
      name: 'Vercel',
      handle: '@vercel',
      avatar: 'https://images.unsplash.com/photo-1633356713697-36d3cf146dbe?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      verified: true,
    },
    {
      id: '3',
      name: 'Web Dev Tips',
      handle: '@webdevtips',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      verified: false,
    },
  ];

  return (
    <aside className="hidden lg:block w-80 ml-6">
      {/* Trends Section */}
      <div className="bg-card border border-border rounded-2xl p-4 mb-4">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          What&apos;s happening!
        </h2>
        <div className="space-y-1">
          {trends.map((trend) => (
            <button
              key={trend.id}
              className="w-full text-left p-3 rounded-lg hover:bg-muted transition flex items-center justify-between group"
            >
              <div className="flex-1 min-w-0">
                <div className="text-xs text-muted-foreground">{trend.category}</div>
                <div className="font-bold text-foreground hover:underline">{trend.tag}</div>
                <div className="text-xs text-muted-foreground">
                  {(trend.tweets / 1000).toFixed(0)}K posts
                </div>
              </div>
              <X className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
            </button>
          ))}
        </div>
        <button className="w-full text-primary text-center py-3 hover:bg-muted rounded-lg transition font-semibold">
          Show more
        </button>
      </div>

      {/* Suggestions Section */}
      <div className="bg-card border border-border rounded-2xl p-4">
        <h2 className="text-xl font-bold text-foreground mb-4">Who to follow</h2>
        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <img
                  src={suggestion.avatar}
                  alt={suggestion.name}
                  className="w-10 h-10 rounded-full border-2 border-primary"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-foreground truncate">
                    {suggestion.name}
                  </div>
                  <div className="text-sm text-muted-foreground truncate">
                    {suggestion.handle}
                  </div>
                </div>
              </div>
              <button className="ml-2 px-4 py-2 bg-primary text-primary-foreground rounded-full font-bold hover:opacity-90 transition text-sm whitespace-nowrap">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
