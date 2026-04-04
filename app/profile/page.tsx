'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { AppProvider, useApp } from '@/context/AppContext';
import { PostCard } from '@/components/PostCard';
import { ArrowLeft, MapPin, Link as LinkIcon, Calendar } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

const ProfileContent = () => {
  const { currentUser, posts, likePost, addComment } = useApp();
  const userPosts = posts.filter((p) => p.author.id === currentUser?.id);

  if (!currentUser) return null;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Profile Content */}
        <div className="flex-1 overflow-y-auto max-w-2xl w-full border-r border-border">
          {/* Profile Header */}
          <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border px-4 sm:px-6 py-4 flex items-center gap-4">
            <Link href="/" className="p-2 hover:bg-muted rounded-full transition">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-foreground">{currentUser.name}</h1>
              <p className="text-sm text-muted-foreground">{userPosts.length} posts</p>
            </div>
          </div>

          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-primary to-accent" />

          {/* Profile Info */}
          <div className="px-4 sm:px-6 pb-4">
            {/* Avatar */}
            <div className="flex items-end justify-between -mt-16 mb-4">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-32 h-32 rounded-full border-4 border-card"
              />
              <button className="px-6 py-2 border-2 border-primary text-primary rounded-full font-bold hover:bg-primary/10 transition">
                Follow
              </button>
            </div>

            {/* Name and Handle */}
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-foreground">{currentUser.name}</h2>
              <p className="text-muted-foreground">{currentUser.handle}</p>
            </div>

            {/* Bio */}
            <p className="text-foreground mb-4">{currentUser.bio}</p>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-muted-foreground mb-4 text-sm">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </div>
              <div className="flex items-center gap-1">
                <LinkIcon className="w-4 h-4" />
                <a href="#" className="text-primary hover:underline">
                  portfolio.dev
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined March 2023
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6 mb-4 py-4 border-y border-border">
              <div className="hover:text-primary cursor-pointer">
                <span className="font-bold text-foreground">{currentUser.following}</span>
                <span className="text-muted-foreground"> Following</span>
              </div>
              <div className="hover:text-primary cursor-pointer">
                <span className="font-bold text-foreground">{currentUser.followers}</span>
                <span className="text-muted-foreground"> Followers</span>
              </div>
            </div>
          </div>

          {/* User Posts */}
          <div className="divide-y divide-border">
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={likePost}
                  onComment={addComment}
                />
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No posts yet. Start sharing your thoughts!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ProfilePage() {
  return (
    <AppProvider>
      <ProfileContent />
    </AppProvider>
  );
}
