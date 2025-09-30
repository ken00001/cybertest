# PopyLi Admin Dashboard

A modern, responsive admin dashboard built with React, TypeScript, Tailwind CSS, and Lucide React icons.

## Features

- 📊 **Analytics Dashboard** - Comprehensive overview with charts and metrics
- 👥 **User Management** - View, search, and manage users
- ⭐ **Rating System** - Monitor and analyze ratings
- 🏫 **School Management** - Manage schools and degrees
- 📈 **Advanced Analytics** - Detailed reports and insights
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS
- 📱 **Mobile Responsive** - Works perfectly on all devices

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **Recharts** - Composable charting library
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Layout components (Sidebar, Header)
│   ├── charts/       # Chart components
│   └── dashboard/    # Dashboard-specific components
├── pages/           # Page components
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── App.tsx          # Main app component
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## Features Overview

### Dashboard
- Real-time statistics
- User growth charts
- Rating distribution
- Top schools analytics
- Recent activity feed

### User Management
- User listing with search and filters
- User status management
- Detailed user profiles
- Bulk actions

### Analytics
- Interactive charts and graphs
- Export capabilities
- Custom date ranges
- Performance metrics

## Customization

The dashboard is built with modularity in mind. You can easily:

- Add new pages by creating components in `src/pages/`
- Customize the sidebar navigation in `src/components/layout/Sidebar.tsx`
- Modify the color scheme in `tailwind.config.js`
- Add new chart types in `src/components/charts/`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.