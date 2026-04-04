# SocialHub - Modern Social Media Dashboard

A professional, enterprise-ready social media dashboard built with React, TypeScript, and Next.js. This project demonstrates modern frontend development practices including component architecture, state management, and responsive design.

## Project Overview

SocialHub is a full-featured social media platform that showcases professional development practices for Month 2 of the internship program (React.js & Modern Frontend). The application includes features like post feeds, user profiles, messaging, notifications, and a trending sidebar.

**Live Demo:** [Deploy to Vercel](#deployment)

## Features

### Core Features
- **Post Feed** - View, create, like, and comment on posts with real-time interactions
- **User Profiles** - Comprehensive user profiles with bio, follower count, and post history
- **Messaging System** - Direct messaging between users with conversation history
- **Notifications** - Real-time notification center for likes, follows, comments, and messages
- **Explore Page** - Discover trending topics and suggested content
- **Dark/Light Theme** - Toggle between light and dark modes with persistent state
- **Responsive Design** - Mobile-first design that works perfectly on all devices

### Technical Features
- TypeScript for type safety and better developer experience
- React Context API for state management
- Custom hooks for reusable logic
- React Router for client-side navigation
- Tailwind CSS for styling
- Date formatting with date-fns
- Icons from lucide-react
- Comprehensive component structure

## Tech Stack

### Frontend
- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite (via Next.js)
- **Styling:** Tailwind CSS
- **State Management:** React Context API + Hooks
- **Routing:** React Router v7
- **Date Handling:** date-fns
- **Icons:** lucide-react
- **HTTP Client:** axios

### Development
- **Testing:** Jest + React Testing Library
- **Package Manager:** pnpm
- **Code Quality:** TypeScript strict mode

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home feed page
│   ├── globals.css             # Global styles and theme tokens
│   ├── profile/
│   │   └── page.tsx            # User profile page
│   ├── messages/
│   │   └── page.tsx            # Messaging page
│   ├── notifications/
│   │   └── page.tsx            # Notifications center
│   └── explore/
│       └── page.tsx            # Explore/discover page
├── components/
│   ├── Header.tsx              # Top navigation bar
│   ├── Sidebar.tsx             # Left navigation sidebar
│   ├── PostCard.tsx            # Individual post component
│   └── TrendsSidebar.tsx       # Right sidebar with trends
├── context/
│   └── AppContext.tsx          # Global app state and types
├── hooks/                      # Custom React hooks
├── lib/
│   └── utils.ts                # Utility functions
├── __tests__/                  # Test files
├── public/                     # Static assets
└── package.json                # Dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js 18+ (preferably 20+)
- pnpm 9+ (or npm/yarn)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd v0-project
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Start the development server**
```bash
pnpm dev
```

4. **Open in browser**
Navigate to `http://localhost:3000`

### Build for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## Usage Guide

### Navigation
- **Home** - View your main feed with all posts
- **Explore** - Browse trending topics and suggested content
- **Messages** - Access direct messages with other users
- **Notifications** - Check all your notifications (likes, follows, replies)
- **Profile** - View and edit your user profile
- **Likes** - See posts you've liked
- **Bookmarks** - Access saved posts

### Creating Posts
1. Click on "What's happening?!" in the compose box
2. Type your post content
3. Optionally add images or media
4. Click "Post" to publish

### Interacting with Posts
- **Like** - Click the heart icon to like a post
- **Reply** - Click the message icon to reply to a post
- **Share** - Click share to share the post
- **More** - Click the three dots for additional options

### Theme Toggle
Click the moon/sun icon in the header to switch between dark and light modes. Your preference is saved.

## Code Architecture

### App Context (State Management)

The `AppContext` provides global state for the entire application:

```typescript
interface AppContextType {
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

### Component Hierarchy

```
App
├── Header (sticky navigation)
├── Sidebar (left navigation)
├── Main Content
│   ├── Compose Box (post creation)
│   ├── Post Feed
│   │   └── PostCard (individual posts)
│   └── TrendsSidebar (right sidebar)
```

## Key Components

### PostCard
Displays individual posts with interactions:
- Author information with avatar and verification badge
- Post content and images
- Engagement metrics (likes, replies, shares)
- Like/comment/share buttons
- Inline comment composition

### Header
Top navigation with:
- Logo and branding
- Search functionality
- Notification bell with unread count
- Dark mode toggle
- User avatar

### Sidebar
Left navigation menu with:
- Navigation links (Home, Explore, etc.)
- Active route highlighting
- Compose button
- Settings and logout options

### TrendsSidebar
Right sidebar featuring:
- Trending hashtags and topics
- Post counts for trends
- Who to follow suggestions

## Styling & Design System

### Color Palette
- **Primary:** Blue (#4F46E5) - Main brand color
- **Accent:** Light Blue (#60A5FA) - Secondary accent
- **Background:** White (#F9FAFB) - Light mode background
- **Foreground:** Dark Gray (#1F2937) - Text color

### Design Tokens
All colors are defined as CSS custom properties in `globals.css`:
```css
--primary: oklch(0.55 0.18 263);
--accent: oklch(0.72 0.18 263);
--background: oklch(0.99 0.01 263);
--foreground: oklch(0.18 0.01 263);
```

### Typography
- **Font:** Geist (sans-serif)
- **Headings:** Font weights 600-700
- **Body:** Font weight 400-500
- **Line height:** 1.5 for readability

## Testing

### Running Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

### Test Coverage Target
- Aim for 85%+ code coverage
- All components should have unit tests
- User interactions should be tested
- State changes should be verified

### Example Test
```typescript
it('calls onLike when like button is clicked', () => {
  render(<PostCard post={mockPost} onLike={mockOnLike} />);
  
  const likeButton = screen.getByText('Like');
  fireEvent.click(likeButton);
  
  expect(mockOnLike).toHaveBeenCalledWith('post-id');
});
```

## Performance Optimizations

1. **Component Memoization** - PostCard and other heavy components are optimized
2. **Lazy Loading** - Route-based code splitting via Next.js
3. **Image Optimization** - Using Next.js Image component for assets
4. **Context Splitting** - Global state organized by domain
5. **CSS-in-JS** - Tailwind CSS for efficient styling

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Best Practices

### Code Organization
- One component per file
- Keep components small and focused (< 300 lines)
- Extract logic into custom hooks
- Use meaningful variable names

### Naming Conventions
- Components: PascalCase (e.g., `PostCard.tsx`)
- Files: lowercase with hyphens (e.g., `post-card.tsx`)
- Hooks: camelCase with 'use' prefix (e.g., `usePost`)
- Context: camelCase (e.g., `appContext`)

### Git Workflow
```bash
# Create feature branch
git checkout -b feat/feature-name

# Make changes and commit
git add .
git commit -m "feat: description of changes"

# Push to remote
git push origin feat/feature-name

# Create pull request
```

## Deployment

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
The app can be deployed to any Node.js hosting:
- Netlify
- AWS Amplify
- Heroku
- Railway.app

## Future Enhancements

### Planned Features
- [ ] Real-time messaging with WebSockets
- [ ] Image upload to cloud storage
- [ ] Advanced search with filters
- [ ] User following system
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Video support
- [ ] Hashtag search and trending

### Technical Improvements
- [ ] Migrate to Redux Toolkit for complex state
- [ ] Add E2E tests with Cypress
- [ ] Implement error boundary
- [ ] Add loading skeletons
- [ ] Optimize bundle size
- [ ] Add service worker for offline support

## Accessibility

The application follows WCAG 2.1 AA standards:
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios >= 4.5:1
- Focus management for modals
- Screen reader testing

### Keyboard Navigation
- `Tab` - Navigate through interactive elements
- `Enter` - Activate buttons and links
- `Escape` - Close modals and dropdowns
- `Space` - Toggle checkboxes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feat/AmazingFeature`)
5. Open a Pull Request

## Learning Resources

### React Concepts Used
- [React Documentation](https://react.dev)
- [Context API Guide](https://react.dev/reference/react/useContext)
- [Custom Hooks Pattern](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [TypeScript with React](https://www.typescriptlang.org/docs/handbook/react.html)

### Tools & Libraries
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)

## Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Use a different port
pnpm dev -- -p 3001
```

**Module not found errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Styling issues:**
```bash
# Rebuild Tailwind CSS
pnpm run build
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact & Support

For questions or support:
- Open an issue on GitHub
- Check existing documentation
- Review code comments

## Metrics & Performance

### Lighthouse Scores (Target)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

### Bundle Size
- Main bundle: < 100KB (gzipped)
- CSS: < 50KB
- JavaScript: < 80KB

## Internship Program Context

This project is built as part of Month 2 of the React.js & Modern Frontend development internship, focusing on:

- Component-based architecture
- State management with Context API
- React Router for navigation
- Advanced styling with Tailwind CSS
- TypeScript for type safety
- Testing best practices
- Professional code organization

## Version History

- **v1.0.0** (Current)
  - Initial release with core features
  - Post feed, messaging, notifications
  - User profiles and explore page
  - Dark/light theme support
  - Responsive mobile design

---

**Last Updated:** May 2026
**Maintainer:** Development Team
