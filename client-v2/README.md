# Ranking App

A modern React application for tracking rankings and leaderboards, built with Vite, Tailwind CSS, and Supabase.

## Features

- 🔐 **Authentication** - Login/Signup with Supabase Auth
- 📊 **Dashboard** - View rankings and statistics
- 👤 **Profile** - Manage your user profile
- 🎨 **Modern UI** - Beautiful dark theme with Tailwind CSS
- ⚡ **Fast** - Built with Vite for lightning-fast development

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Supabase** - Backend (Auth & Database)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase project

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── layout/     # Layout components (Header, Footer, Sidebar)
│   └── ui/         # Reusable UI components (Button, Card, Input, Modal)
├── context/        # React contexts (Auth, Theme)
├── hooks/          # Custom React hooks
├── pages/          # Page components
├── routes/         # Routing configuration
├── services/       # API and Supabase services
├── types/          # Type definitions
└── utils/          # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

MIT
