'use client';

import React, { useState } from 'react';
import { Post } from '@/context/AppContext';
import { Heart, MessageCircle, Share2, MoreHorizontal, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment }) => {
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [comment, setComment] = useState('');

  const handleComment = () => {
    if (comment.trim()) {
      onComment(post.id);
      setComment('');
      setShowCommentInput(false);
    }
  };

  return (
    <article className="bg-card border border-border rounded-lg p-4 sm:p-6 hover:shadow-md transition">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-12 h-12 rounded-full border-2 border-primary"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 flex-wrap">
              <span className="font-bold text-foreground hover:underline cursor-pointer">
                {post.author.name}
              </span>
              {post.author.verified && (
                <Check className="w-4 h-4 text-primary fill-primary" />
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              {post.author.handle} · {formatDistanceToNow(post.timestamp, { addSuffix: true })}
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-muted rounded-full transition">
          <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Content */}
      <p className="text-foreground mb-4 leading-relaxed whitespace-pre-wrap break-words">
        {post.content}
      </p>

      {/* Image */}
      {post.image && (
        <div className="mb-4 rounded-lg overflow-hidden bg-muted">
          <img
            src={post.image}
            alt="Post content"
            className="w-full h-auto object-cover max-h-96"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground py-3 border-t border-b border-border mb-4">
        <span className="hover:text-primary cursor-pointer">{post.likes} likes</span>
        <span className="hover:text-primary cursor-pointer">{post.comments} replies</span>
        <span className="hover:text-primary cursor-pointer">{post.shares} shares</span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between text-muted-foreground mb-4">
        <button
          onClick={() => onComment(post.id)}
          className="flex items-center gap-2 flex-1 justify-center py-2 rounded-lg hover:bg-muted hover:text-primary transition"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Reply</span>
        </button>
        <button className="flex items-center gap-2 flex-1 justify-center py-2 rounded-lg hover:bg-muted hover:text-accent transition">
          <Share2 className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Share</span>
        </button>
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-2 flex-1 justify-center py-2 rounded-lg transition ${
            post.liked
              ? 'text-destructive hover:bg-destructive/10'
              : 'hover:bg-muted hover:text-destructive'
          }`}
        >
          <Heart
            className="w-5 h-5"
            fill={post.liked ? 'currentColor' : 'none'}
          />
          <span className="hidden sm:inline text-sm">Like</span>
        </button>
      </div>

      {/* Comment Input */}
      {showCommentInput && (
        <div className="flex gap-3 pt-4 border-t border-border">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="Your avatar"
            className="w-10 h-10 rounded-full border-2 border-primary"
          />
          <div className="flex-1">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Post your reply!"
              className="w-full bg-muted rounded-lg p-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => {
                  setShowCommentInput(false);
                  setComment('');
                }}
                className="px-4 py-2 rounded-lg text-foreground hover:bg-muted transition"
              >
                Cancel
              </button>
              <button
                onClick={handleComment}
                disabled={!comment.trim()}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
