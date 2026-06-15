# ARCH. - Premium Architecture Portfolio

A minimalist, high-performance, and interactive portfolio website built for high-end architectural and interior design firms.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Smooth Scrolling**: Lenis (via `@studio-freight/react-lenis` / `lenis`)
- **Typography**: Clash Display & Satoshi (via Fontshare)

## Features
- **Buttery Smooth Scrolling**: Integrated Lenis scroll wrapper for a premium, weighty feel.
- **Micro-Interactions**: Custom magnetic cursor, hover reveals, and smooth page transitions.
- **Frontend Filtering**: Instantly filter portfolio projects by category without page reloads using Framer Motion Layout animations.
- **CMS-Ready Components**: Dynamic components like `ProjectCard` built with standardized props.
- **Responsive Design**: Pixel-perfect layout across mobile, tablet, and desktop viewports.

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   *(Note: `--legacy-peer-deps` is used to resolve React 19 beta peer dependency warnings with Lenis)*

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## CMS Integration Guide (`ProjectCard` Props)

The `ProjectCard` component (`components/ProjectCard.jsx`) is designed to be fully dynamic and ready to consume data from your headless CMS (e.g., Sanity, Strapi, Contentful).

### Expected Props:
- `title` (String): The name of the project.
- `category` (String): e.g., "Residential", "Commercial", "Interior".
- `imageUrl` (String): The absolute URL to the high-resolution cover image.
- `shortDesc` (String): A brief 1-2 sentence description.
- `link` (String): The URL path to the detailed project page (default: `"#"`).

### Example Usage:
```jsx
<ProjectCard 
  title="The Glass Pavilion"
  category="Residential"
  imageUrl="https://cms-provider.com/assets/glass-pavilion.jpg"
  shortDesc="Minimalist living space with seamless nature integration."
  link="/work/glass-pavilion"
/>
```
