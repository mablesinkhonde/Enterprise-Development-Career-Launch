# Complete Setup & Configuration Guide

## Initial Setup

### 1. Environment Preparation

```bash
# Verify Node.js version (18+ required)
node --version

# Verify pnpm is installed (9+ recommended)
pnpm --version

# If not installed, install pnpm
npm install -g pnpm
```

### 2. Project Installation

```bash
# Clone or download the project
cd v0-project

# Install dependencies
pnpm install

# Verify installation
pnpm list
```

### 3. Start Development Server

```bash
# Start the dev server
pnpm dev

# Server will run on http://localhost:3000
# HMR (Hot Module Replacement) enabled for instant updates
```

## Project Configuration Files

### `package.json`
Main project manifest with:
- Dependencies (React, Next.js, Tailwind, etc.)
- Dev dependencies (Testing, linting tools)
- Scripts for development, building, testing
- Project metadata

Key scripts:
```json
{
  "dev": "next dev",           // Development server
  "build": "next build",       // Production build
  "start": "next start",       // Production server
  "lint": "next lint",         // ESLint check
  "test": "jest",              // Run tests
  "test:watch": "jest --watch" // Watch mode testing
}
```

### `tsconfig.json`
TypeScript configuration with:
- Strict mode enabled for type safety
- JSX configuration for React
- Module resolution settings
- Path aliases (@/components, @/context, etc.)

### `next.config.mjs`
Next.js configuration including:
- Turbopack bundler settings
- Image optimization
- React compiler support
- API routes configuration

### `tailwind.config.ts`
Tailwind CSS configuration with:
- Custom color palette
- Extended spacing
- Custom font families
- Plugin configurations

### `globals.css`
Global styles including:
- CSS custom properties (design tokens)
- Dark mode variables
- Base element styles
- Tailwind directives

## Environment Variables

Create a `.env.local` file for environment-specific settings:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-ga-id

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

### Environment Variable Categories

**Public Variables (NEXT_PUBLIC_):**
- Accessible in browser
- Visible in client-side code
- Use for configuration that doesn't contain secrets

**Private Variables:**
- Server-side only
- Not exposed to browser
- Use for API keys, secrets, credentials

## Folder Structure Explanation

```
v0-project/
│
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout wrapper
│   ├── page.tsx            # Home page (/route)
│   ├── globals.css         # Global styles & theme
│   │
│   ├── profile/            # Profile route
│   │   └── page.tsx        # /profile page
│   │
│   ├── messages/           # Messages route
│   │   └── page.tsx        # /messages page
│   │
│   ├── notifications/      # Notifications route
│   │   └── page.tsx        # /notifications page
│   │
│   └── explore/            # Explore route
│       └── page.tsx        # /explore page
│
├── components/             # Reusable components
│   ├── Header.tsx          # Navigation header
│   ├── Sidebar.tsx         # Left sidebar nav
│   ├── PostCard.tsx        # Post display component
│   └── TrendsSidebar.tsx   # Trends sidebar
│
├── context/                # React Context
│   └── AppContext.tsx      # Global app state
│
├── hooks/                  # Custom hooks
│   ├── use-mobile.tsx      # Mobile detection
│   └── use-toast.ts        # Toast notifications
│
├── lib/                    # Utilities
│   └── utils.ts            # Helper functions
│
├── public/                 # Static assets
│   ├── icon.svg           # App icon
│   └── apple-icon.png     # Apple touch icon
│
├── __tests__/              # Test files
│   └── components/         # Component tests
│       └── PostCard.test.tsx
│
├── node_modules/           # Dependencies (generated)
├── .next/                  # Build output (generated)
│
├── package.json            # Project manifest
├── pnpm-lock.yaml         # Dependency lock file
├── tsconfig.json          # TypeScript config
├── next.config.mjs        # Next.js config
├── tailwind.config.ts     # Tailwind config
├── postcss.config.mjs     # PostCSS config
│
├── README.md              # Project documentation
├── SETUP.md               # This file
└── .gitignore             # Git ignore rules
```

## Component Structure

### Creating a New Component

1. **Create component file** in `components/` directory:
```typescript
// components/NewComponent.tsx
import React from 'react';

interface NewComponentProps {
  title: string;
  onAction?: () => void;
}

export const NewComponent: React.FC<NewComponentProps> = ({
  title,
  onAction,
}) => {
  return (
    <div className="p-4">
      <h2>{title}</h2>
      {onAction && (
        <button onClick={onAction} className="px-4 py-2 bg-primary text-white rounded">
          Action
        </button>
      )}
    </div>
  );
};
```

2. **Export in index file** (optional but recommended):
```typescript
// components/index.ts
export { NewComponent } from './NewComponent';
export { Header } from './Header';
// ... other exports
```

3. **Use in pages**:
```typescript
import { NewComponent } from '@/components';

export default function Page() {
  return <NewComponent title="My Component" />;
}
```

## Styling Guide

### Using Tailwind CSS

1. **Utility Classes:**
```typescript
<div className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition">
  Content
</div>
```

2. **Responsive Design:**
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Stack on mobile, 2 columns on tablet, 3 on desktop */}
</div>
```

3. **Dark Mode:**
```typescript
<div className="bg-white dark:bg-slate-900 text-black dark:text-white">
  Supports both light and dark modes
</div>
```

### Design Tokens

Use CSS custom properties for consistent styling:

```typescript
<div className="bg-primary text-primary-foreground">
  Uses primary color from design system
</div>
```

Available tokens:
- Colors: `primary`, `secondary`, `accent`, `muted`, `destructive`
- Backgrounds: `background`, `card`, `muted`
- Text: `foreground`, `muted-foreground`

## State Management Setup

### Using AppContext

1. **Wrap your app** with the provider:
```typescript
import { AppProvider } from '@/context/AppContext';

export default function App() {
  return (
    <AppProvider>
      <YourApp />
    </AppProvider>
  );
}
```

2. **Use in components**:
```typescript
import { useApp } from '@/context/AppContext';

export function MyComponent() {
  const { currentUser, posts, likePost } = useApp();
  
  return (
    // Use state and actions
  );
}
```

### Context Structure

```typescript
interface AppContextType {
  // State
  currentUser: User | null;
  posts: Post[];
  notifications: Notification[];
  messages: Message[];
  unreadCount: number;
  darkMode: boolean;
  
  // Actions
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: string) => void;
  toggleFollowUser: (userId: string) => void;
  toggleDarkMode: () => void;
  markNotificationAsRead: (notificationId: string) => void;
  markMessageAsRead: (messageId: string) => void;
}
```

## Routing Setup

### Page-Based Routing (Next.js App Router)

Routes are defined by file structure:

```
app/page.tsx              → /
app/profile/page.tsx      → /profile
app/messages/page.tsx     → /messages
app/explore/page.tsx      → /explore
app/notifications/page.tsx → /notifications
```

### Dynamic Routes

Create dynamic segments with `[param]`:

```typescript
// app/profile/[id]/page.tsx
export default function UserProfile({ params }: { params: { id: string } }) {
  return <div>User {params.id}</div>;
}
```

### Linking Between Pages

```typescript
import Link from 'next/link';

<Link href="/profile">
  <a>Go to Profile</a>
</Link>
```

## Testing Setup

### Configure Jest

```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};
```

### Write Tests

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { PostCard } from '@/components/PostCard';

describe('PostCard', () => {
  it('renders post content', () => {
    render(<PostCard post={mockPost} onLike={jest.fn()} />);
    expect(screen.getByText('Post content')).toBeInTheDocument();
  });

  it('calls onLike when clicked', () => {
    const mockOnLike = jest.fn();
    render(<PostCard post={mockPost} onLike={mockOnLike} />);
    
    fireEvent.click(screen.getByText('Like'));
    expect(mockOnLike).toHaveBeenCalled();
  });
});
```

## Performance Tips

### 1. Code Splitting
Next.js automatically code splits at the route level:
```typescript
// Automatically loaded only when route is accessed
export default function ProfilePage() { }
```

### 2. Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/post-image.jpg"
  alt="Post"
  width={600}
  height={400}
  priority // Load immediately
/>
```

### 3. Component Memoization
```typescript
import { memo } from 'react';

const PostCard = memo(function PostCard({ post }) {
  return <div>{post.content}</div>;
});
```

### 4. Lazy Loading
```typescript
import dynamic from 'next/dynamic';

const TrendsSidebar = dynamic(() => import('@/components/TrendsSidebar'));
```

## Build & Deployment

### Build for Production

```bash
# Create optimized production build
pnpm build

# Preview production build locally
pnpm start
```

### Production Checklist
- [ ] All environment variables set
- [ ] Tests passing (pnpm test)
- [ ] No TypeScript errors (pnpm tsc --noEmit)
- [ ] Linting passing (pnpm lint)
- [ ] Security dependencies updated
- [ ] Performance optimized
- [ ] SEO metadata configured

### Deploy to Vercel

```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Debugging

### Enable Debug Logging

```typescript
// In components or pages
console.log('[Debug]', 'Message', variable);

// In AppContext
if (typeof window !== 'undefined') {
  console.log('[AppContext]', 'State updated', state);
}
```

### Browser DevTools

1. **React DevTools Extension**
   - Inspect component props
   - Track state changes
   - Profile performance

2. **Network Tab**
   - Monitor API calls
   - Check response times
   - Debug CORS issues

3. **Console**
   - Check for errors
   - Debug logging
   - Test functions

### Common Errors

**Module not found:**
- Check import paths use @ aliases
- Verify files exist
- Clear .next folder

**Hydration mismatch:**
- Ensure server and client render same content
- Use useEffect for client-only features
- Check for date/time usage

## IDE Configuration

### VS Code Settings

Create `.vscode/settings.json`:
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### Recommended Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- Thunder Client or REST Client

## Troubleshooting

### Dev Server Issues

**Port already in use:**
```bash
# Use different port
pnpm dev -- -p 3001

# Or kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

**Module resolution errors:**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
pnpm install
```

**Memory issues:**
```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 pnpm dev
```

## Next Steps

1. **Understand Component Structure** - Review existing components
2. **Explore AppContext** - Understand state management
3. **Review Styling** - Learn Tailwind CSS patterns used
4. **Create a New Feature** - Add a simple component
5. **Write Tests** - Test your new feature
6. **Submit PR** - Follow contributing guidelines

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/)

---

**Setup Complete!** You're ready to start developing. Run `pnpm dev` and begin building amazing features.
