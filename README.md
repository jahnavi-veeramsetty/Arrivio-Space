# Arrivo Community Platform

A modern, production-ready community website built with Vite + React.

## Features

- **Landing Page** - Hero section with interactive globe visualization showing global communities
- **Clubs** - Browse, search, and join communities based on interests
- **Events** - Discover upcoming workshops, meetups, and experiences
- **Chat** - Real-time messaging UI with conversations
- **Blogs** - Community articles with comments functionality
- **User Profile** - View joined clubs, attended events, and activity stats
- **Payment** - Membership plan selection with mock checkout flow
- **Chatbot Guide** - Floating AI assistant to help navigate the platform

## Tech Stack

- **Vite** - Fast build tool and development server
- **React 18** - UI library with functional components and hooks
- **React Router v6** - Client-side routing
- **Plain CSS** - Custom styling with CSS variables

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
community-platform/
├── public/
│   └── vite.svg
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── BlogCard/
│   │   ├── ChatbotGuide/
│   │   ├── ClubCard/
│   │   ├── EventCard/
│   │   ├── Footer/
│   │   ├── Globe/
│   │   └── Navbar/
│   ├── data/             # Mock data files
│   │   ├── blogs.js
│   │   ├── chatbotResponses.js
│   │   ├── clubs.js
│   │   ├── events.js
│   │   ├── plans.js
│   │   └── user.js
│   ├── pages/            # Page components
│   │   ├── BlogDetail/
│   │   ├── Blogs/
│   │   ├── Chat/
│   │   ├── ClubDetail/
│   │   ├── Clubs/
│   │   ├── Events/
│   │   ├── Home/
│   │   ├── Payment/
│   │   └── Profile/
│   ├── styles/           # Global styles
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx           # Main app with routing
│   └── main.jsx          # Entry point
├── index.html
└── package.json
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Landing page with globe and featured content |
| `/clubs` | Browse all clubs |
| `/clubs/:id` | Club detail page |
| `/events` | Upcoming events |
| `/chat` | Direct messaging |
| `/blogs` | Community blog posts |
| `/blogs/:id` | Blog article with comments |
| `/profile` | User profile |
| `/payment` | Membership plans |

## Design System

### Colors

- **Primary**: `#544349` (Cocoa)
- **Background**: `#F3E7D9` (Warm neutral)
- **White**: `#FDFBF8`
- **Text Primary**: `#2D2426`
- **Text Secondary**: `#5C4E51`

### Typography

- Font: Inter (Google Fonts)
- Responsive scaling from mobile to desktop

## Customization

### Updating Data

All mock data is located in `src/data/`. Update these files to change:
- Clubs and their details
- Events and schedules
- Blog posts and content
- User profile information
- Chatbot responses
- Payment plans

### Styling

- Global CSS variables are in `src/styles/variables.css`
- Component-specific styles are co-located with each component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
