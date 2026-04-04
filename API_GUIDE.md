# SocialHub API Integration Guide

## Overview

This document describes the data structures, API endpoints, and integration patterns for the SocialHub application. Currently, the application uses mock data through React Context. This guide prepares the codebase for future API integration.

## Current State: Mock Data

The application currently uses mock data defined in `AppContext.tsx`:

```typescript
// Mock user
const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  handle: '@alexjohn',
  avatar: 'https://images.unsplash.com/...',
  bio: 'Web Developer | Tech Enthusiast',
  followers: 1234,
  following: 567,
  verified: true,
};

// Mock posts array
const [posts, setPosts] = useState<Post[]>([
  {
    id: '1',
    author: { /* User data */ },
    content: 'Post content...',
    likes: 342,
    // ...
  },
  // More posts
]);
```

## Data Models

### User

```typescript
interface User {
  id: string;                // Unique identifier
  name: string;              // Full name
  handle: string;            // @username
  avatar: string;            // Avatar URL
  bio: string;               // User bio/description
  followers: number;         // Follower count
  following: number;         // Following count
  verified: boolean;         // Verification badge
  email?: string;            // User email (hidden from public profile)
  location?: string;         // User location
  website?: string;          // Website URL
  joinedAt?: Date;          // Account creation date
}
```

### Post

```typescript
interface Post {
  id: string;                // Unique identifier
  author: User;              // Post author
  content: string;           // Post text content
  image?: string;            // Attached image URL
  timestamp: Date;           // Post creation time
  likes: number;             // Like count
  comments: number;          // Comment count
  shares: number;            // Share count
  liked: boolean;            // Current user liked this post
  
  // Future fields
  hashtags?: string[];       // Extracted hashtags
  mentions?: string[];       // Mentioned users
  replyTo?: string;         // If reply, ID of parent post
}
```

### Comment

```typescript
interface Comment {
  id: string;
  postId: string;            // Parent post ID
  author: User;
  content: string;
  timestamp: Date;
  likes: number;
  liked: boolean;
  
  // Nested replies (future)
  replies?: Comment[];
}
```

### Notification

```typescript
interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'message';
  user: User;                // User performing action
  message: string;           // Notification text
  timestamp: Date;
  read: boolean;
  postId?: string;          // Related post (if applicable)
  
  // Future fields
  actionUrl?: string;       // Link to action
  metadata?: Record<string, any>;
}
```

### Message

```typescript
interface Message {
  id: string;
  conversationId: string;   // Chat thread ID
  sender: User;
  recipient: User;
  content: string;
  timestamp: Date;
  read: boolean;
  
  // Future fields
  edited?: boolean;
  deleted?: boolean;
  attachments?: string[];   // File URLs
}
```

## Planned API Endpoints

### Authentication Endpoints

```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login
POST   /api/auth/logout            Logout
POST   /api/auth/refresh           Refresh auth token
GET    /api/auth/me                Current user info
```

### User Endpoints

```
GET    /api/users/:id              Get user profile
PUT    /api/users/:id              Update profile
GET    /api/users/:id/posts        Get user's posts
GET    /api/users/:id/followers    List followers
GET    /api/users/:id/following    List following
POST   /api/users/:id/follow       Follow user
DELETE /api/users/:id/follow       Unfollow user
```

### Post Endpoints

```
GET    /api/posts                  List posts (feed)
POST   /api/posts                  Create post
GET    /api/posts/:id              Get post details
PUT    /api/posts/:id              Update post
DELETE /api/posts/:id              Delete post
GET    /api/posts/:id/comments     List comments
POST   /api/posts/:id/comments     Add comment
```

### Post Interaction Endpoints

```
POST   /api/posts/:id/like         Like post
DELETE /api/posts/:id/like         Unlike post
POST   /api/posts/:id/share        Share post
POST   /api/posts/:id/bookmark     Bookmark post
DELETE /api/posts/:id/bookmark     Remove bookmark
```

### Comment Endpoints

```
GET    /api/comments/:id           Get comment
PUT    /api/comments/:id           Edit comment
DELETE /api/comments/:id           Delete comment
POST   /api/comments/:id/like      Like comment
DELETE /api/comments/:id/like      Unlike comment
```

### Messaging Endpoints

```
GET    /api/conversations          List conversations
POST   /api/conversations          Start conversation
GET    /api/conversations/:id      Get conversation
POST   /api/conversations/:id/messages  Send message
GET    /api/messages/:id           Get message details
DELETE /api/messages/:id           Delete message
```

### Notification Endpoints

```
GET    /api/notifications          List notifications
POST   /api/notifications/:id/read Mark as read
DELETE /api/notifications/:id      Delete notification
PUT    /api/notifications/read-all Mark all as read
```

### Search Endpoints

```
GET    /api/search                 Search posts/users
GET    /api/search/posts           Search posts only
GET    /api/search/users           Search users only
GET    /api/search/hashtags        Search hashtags
```

### Trending Endpoints

```
GET    /api/trending               Trending topics
GET    /api/trending/posts         Trending posts
GET    /api/trending/hashtags      Trending hashtags
```

## API Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Alex Johnson",
    // ... resource data
  },
  "message": "Optional success message"
}
```

### List Response

```json
{
  "success": true,
  "data": [
    { "id": "1", /* ... */ },
    { "id": "2", /* ... */ }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 156,
    "pages": 8
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

## API Integration Pattern

### Current: Using Mock Data

```typescript
// AppContext.tsx
const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

const likePost = (postId: string) => {
  // Direct state mutation
  setPosts(prev =>
    prev.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    )
  );
};
```

### Future: With API Integration

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const likePost = async (postId: string) => {
  try {
    const response = await apiClient.post(`/posts/${postId}/like`);
    
    // Update local state with server response
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? response.data.data  // Updated post from server
          : post
      )
    );
  } catch (error) {
    console.error('Like post failed:', error);
    // Show error toast to user
  }
};
```

## Authentication Flow

### Login Example

```typescript
const login = async (email: string, password: string) => {
  try {
    const response = await apiClient.post('/auth/login', {
      email,
      password,
    });

    const { token, user } = response.data.data;

    // Store auth token
    localStorage.setItem('authToken', token);

    // Update context with user
    setCurrentUser(user);

    return true;
  } catch (error) {
    console.error('Login failed:', error);
    return false;
  }
};
```

### Auto-login on App Start

```typescript
useEffect(() => {
  const loadUser = async () => {
    try {
      const response = await apiClient.get('/auth/me');
      setCurrentUser(response.data.data);
    } catch (error) {
      // User not logged in
      console.log('Not authenticated');
    }
  };

  loadUser();
}, []);
```

## Error Handling

### Error Types

```typescript
enum ErrorCode {
  // Authentication
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',

  // Validation
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_INPUT = 'INVALID_INPUT',

  // Resource
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',

  // Server
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
}
```

### Error Handling Pattern

```typescript
const likePost = async (postId: string) => {
  try {
    const response = await apiClient.post(`/posts/${postId}/like`);
    setPosts(prev =>
      prev.map(post =>
        post.id === postId ? response.data.data : post
      )
    );
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorCode = error.response?.data?.error?.code;

      switch (errorCode) {
        case 'UNAUTHORIZED':
          // Redirect to login
          break;
        case 'NOT_FOUND':
          // Show "Post not found" message
          break;
        case 'VALIDATION_ERROR':
          // Show validation errors
          break;
        default:
          // Show generic error
      }
    }
  }
};
```

## Pagination

### Query Parameters

```typescript
interface ListParams {
  page?: number;      // Page number (1-indexed)
  limit?: number;     // Items per page
  sort?: string;      // Sort field: 'newest', 'popular', 'trending'
  filter?: string;    // Filter type
}

// Usage
const getPosts = async (params: ListParams) => {
  const response = await apiClient.get('/posts', { params });
  return response.data.data;
};

// Call
const posts = await getPosts({ page: 1, limit: 20, sort: 'newest' });
```

### Pagination Response

```json
{
  "success": true,
  "data": [ /* posts array */ ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 500,
    "pages": 25,
    "hasMore": true
  }
}
```

## Real-Time Updates (WebSocket)

### Future WebSocket Integration

```typescript
// Socket connection
const socket = io(process.env.NEXT_PUBLIC_API_URL);

// Listen for new posts
socket.on('post:new', (post) => {
  setPosts(prev => [post, ...prev]);
});

// Listen for likes
socket.on('post:liked', ({ postId, likeCount }) => {
  setPosts(prev =>
    prev.map(post =>
      post.id === postId
        ? { ...post, likes: likeCount }
        : post
    )
  );
});

// Emit like event
const likePost = async (postId: string) => {
  socket.emit('post:like', { postId });
};
```

## Rate Limiting

### Rate Limit Headers

The API includes rate limiting to prevent abuse:

```
X-RateLimit-Limit: 100        // Requests per window
X-RateLimit-Remaining: 95     // Remaining requests
X-RateLimit-Reset: 1234567890 // Reset timestamp (Unix)
```

### Handling Rate Limits

```typescript
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 429) {
      const resetTime = error.response.headers['x-ratelimit-reset'];
      const waitSeconds = Math.ceil(
        (resetTime * 1000 - Date.now()) / 1000
      );
      
      console.warn(`Rate limited. Retry after ${waitSeconds} seconds`);
      // Implement exponential backoff
    }
    return Promise.reject(error);
  }
);
```

## File Uploads

### Image Upload Pattern

```typescript
const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await apiClient.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data.data.url; // Image URL
};

// Usage in post creation
const createPost = async (content: string, image?: File) => {
  let imageUrl: string | undefined;

  if (image) {
    imageUrl = await uploadImage(image);
  }

  const response = await apiClient.post('/posts', {
    content,
    image: imageUrl,
  });

  return response.data.data;
};
```

## Caching Strategy

### Local State Caching

```typescript
// Cache posts to avoid refetching
const [postsCache, setPostsCache] = useState<Map<string, Post>>(new Map());

const getPosts = async () => {
  // Check cache first
  if (postsCache.size > 0) {
    return Array.from(postsCache.values());
  }

  // Fetch from API
  const response = await apiClient.get('/posts');
  const posts = response.data.data;

  // Update cache
  const cache = new Map();
  posts.forEach((post: Post) => {
    cache.set(post.id, post);
  });
  setPostsCache(cache);

  return posts;
};
```

## Testing API Integration

### Mock API Client

```typescript
// __tests__/setup.ts
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock successful response
mockedAxios.get.mockResolvedValue({
  data: {
    success: true,
    data: { id: '1', content: 'Test post' },
  },
});

// Test the context action
it('should like a post', async () => {
  render(
    <AppProvider>
      <TestComponent />
    </AppProvider>
  );

  // Trigger action
  fireEvent.click(screen.getByText('Like'));

  // Verify API was called
  expect(mockedAxios.post).toHaveBeenCalledWith('/posts/1/like');
});
```

## Migration Guide: Mock to API

### Step 1: Create API Client

```typescript
// lib/api.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

### Step 2: Update AppContext

Replace mock data with API calls:

```typescript
const [posts, setPosts] = useState<Post[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadPosts = async () => {
    try {
      const response = await apiClient.get('/posts');
      setPosts(response.data.data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  loadPosts();
}, []);
```

### Step 3: Update Actions

Replace state mutations with API calls:

```typescript
const likePost = async (postId: string) => {
  try {
    const response = await apiClient.post(`/posts/${postId}/like`);
    setPosts(prev =>
      prev.map(post =>
        post.id === postId ? response.data.data : post
      )
    );
  } catch (error) {
    console.error('Like failed:', error);
  }
};
```

## Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure backend CORS headers allow client origin
- Check `Access-Control-Allow-Origin` header

**Authentication Failures:**
- Verify token is being sent in Authorization header
- Check token expiration
- Implement token refresh logic

**Slow Responses:**
- Implement pagination for large lists
- Add caching layer
- Optimize backend queries

## Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:4000/api

# Authentication
NEXT_PUBLIC_AUTH_DOMAIN=auth.example.com

# Feature Flags
NEXT_PUBLIC_ENABLE_REAL_TIME=true
```

---

**Next Steps:**
1. Set up backend API server
2. Implement authentication endpoints
3. Gradually migrate mock data to API calls
4. Add real-time features with WebSocket
5. Implement offline support with service workers
