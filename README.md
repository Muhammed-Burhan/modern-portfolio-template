# Portfolio Dashboard

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features smooth animations, dark mode support, and a clean UI design.

## Features

- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Dark Mode** - Toggle between light and dark themes with persistence
- **Smooth Animations** - Powered by Framer Motion for fluid transitions
- **Modern UI** - Glass morphism effects, gradient accents, and clean typography
- **Component-Based** - Modular architecture for easy customization
- **TypeScript** - Full type safety throughout the codebase

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd noice_ui_dashbaord
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Update Your Information

Edit the `src/data/portfolio.json` file to update:

- Personal information (name, title, location, contact)
- Social media links
- About section content
- Work experience
- Skills and proficiency levels
- Projects showcase
- Contact form settings

### Modify Styling

- **Colors**: Edit `tailwind.config.js` to change the color palette
- **Fonts**: Update the font imports in `index.html` and `tailwind.config.js`
- **Components**: Modify individual components in `src/components/`

## Project Structure

```
src/
├── components/       # React components
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── hooks/           # Custom React hooks
│   └── useTheme.ts  # Dark mode hook
├── types/           # TypeScript interfaces
│   └── portfolio.ts
├── data/            # Static data
│   └── portfolio.json
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles + Tailwind
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## License

MIT License - feel free to use this template for your own portfolio!
