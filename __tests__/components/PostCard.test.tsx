import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PostCard } from '@/components/PostCard';
import { Post } from '@/context/AppContext';

describe('PostCard Component', () => {
  const mockPost: Post = {
    id: '1',
    author: {
      id: '1',
      name: 'Test Author',
      handle: '@testauthor',
      avatar: 'https://example.com/avatar.jpg',
      bio: 'Test bio',
      followers: 100,
      following: 50,
      verified: true,
    },
    content: 'This is a test post',
    timestamp: new Date(),
    likes: 10,
    comments: 5,
    shares: 2,
    liked: false,
  };

  const mockOnLike = jest.fn();
  const mockOnComment = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders post content correctly', () => {
    render(
      <PostCard post={mockPost} onLike={mockOnLike} onComment={mockOnComment} />
    );

    expect(screen.getByText('This is a test post')).toBeInTheDocument();
    expect(screen.getByText('Test Author')).toBeInTheDocument();
    expect(screen.getByText('@testauthor')).toBeInTheDocument();
  });

  it('displays like count', () => {
    render(
      <PostCard post={mockPost} onLike={mockOnLike} onComment={mockOnComment} />
    );

    expect(screen.getByText('10 likes')).toBeInTheDocument();
  });

  it('displays comment count', () => {
    render(
      <PostCard post={mockPost} onLike={mockOnLike} onComment={mockOnComment} />
    );

    expect(screen.getByText('5 replies')).toBeInTheDocument();
  });

  it('calls onLike when like button is clicked', () => {
    render(
      <PostCard post={mockPost} onLike={mockOnLike} onComment={mockOnComment} />
    );

    const likeButtons = screen.getAllByText('Like');
    fireEvent.click(likeButtons[likeButtons.length - 1]);

    expect(mockOnLike).toHaveBeenCalledWith('1');
  });

  it('shows verified badge for verified authors', () => {
    render(
      <PostCard post={mockPost} onLike={mockOnLike} onComment={mockOnComment} />
    );

    const verifiedBadge = screen.getByRole('img', { hidden: true });
    expect(verifiedBadge).toBeInTheDocument();
  });
});
