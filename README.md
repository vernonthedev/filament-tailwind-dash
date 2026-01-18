```text
                                            
   __| | ___ __   __ _ __   ___ __   __ __ _ 
  / _` |/ _ \\ \ / /| '_ \ / _ \\ \ / // _` |
 | (_| |  __/ \ V / | | | | (_) |\ V /| (_| |
  \__,_|\___|  \_/  |_| |_|\___/  \_/  \__,_|

```

# DevNova

A modern, responsive admin dashboard built with React, TypeScript, and Tailwind CSS. Features a clean, professional design with comprehensive admin functionality.

## Features

- **Modern UI**: Clean, responsive design with dark mode support
- **User Management**: Complete user administration with roles and permissions
- **Analytics Dashboard**: Comprehensive analytics with charts and insights
- **Reports System**: Generate and manage detailed reports
- **Component Library**: Reusable UI components and design elements
- **System Monitoring**: Logs, notifications, and system health monitoring
- **Expandable Navigation**: Organized sidebar with collapsible sections

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Heroicons and Lucide React
- **Charts**: Recharts for data visualization
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Package Manager**: pnpm

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vernonthedev/devnova.git
   cd devnova
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
<!-- - `pnpm lint` - Run ESLint -->

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Modal, etc.)
│   ├── forms/          # Form components
│   ├── layout/         # Layout components
│   └── charts/         # Chart components
├── pages/              # Page components
├── ui/                 # Legacy UI components (being refactored)
├── utils/              # Utility functions
├── layout/             # Layout components
├── theme/              # Theme configuration
└── types/              # TypeScript type definitions
```

## Component Architecture

The dashboard follows a component-based architecture with:

- **Reusable Components**: Modular UI components for consistency
- **Custom Hooks**: Business logic extraction
- **TypeScript**: Full type safety
- **Responsive Design**: Mobile-first approach

## Authentication

The dashboard includes a complete authentication system with:
- Login/Register pages
- Password reset functionality
- Protected routes
- User roles and permissions

## Dashboard Features

### User Management
- User CRUD operations
- Role-based access control
- User activity tracking
- Profile management

### Analytics & Reporting
- Real-time analytics dashboard
- Interactive charts and graphs
- Custom report generation
- Data export capabilities

### System Monitoring
- Application logs
- System notifications
- Performance metrics
- Error tracking

## Customization

The dashboard is highly customizable:

- **Theme**: Light/dark mode support
- **Components**: Modular component system
- **Styling**: Tailwind CSS with custom utilities
- **Layout**: Responsive grid system