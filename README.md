# 🏥 DreamLab Hospital - Frontend

[![pnpm](https://img.shields.io/badge/maintained%20with-pnpm-cc00ff.svg?style=flat-square)](https://pnpm.io/)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

Modern, responsive hospital management system frontend built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**.

## 🚀 Quick Start

```bash
# Install dependencies (using pnpm)
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

**DEV Server:** http://localhost:3000

**Live Server:** https://hospital-management-rho-rust.vercel.app/

> **Note:** This project uses **pnpm** as the package manager for better performance and disk space efficiency.

## ✨ Features

### 🎯 Core Features

- ✅ **Fully Responsive** - Mobile, tablet, desktop optimized
- ✅ **Sticky Navigation** - Fixed header on scroll
- ✅ **TypeScript** - Full type safety
- ✅ **Component-Based** - Modular and reusable
- ✅ **Clean Code** - No unnecessary code
- ✅ **Fast Performance** - Optimized with Turbopack

### 🏗️ Architecture

- **Centralized Types** - All types in `/types/index.ts`
- **Modular Components** - Each section is a separate component
- **Clean Data Layer** - Centralized data in `/app/data.ts`
- **Path Aliases** - `@/` for clean imports

## 📦 Components

### Layout Components

- `Header.tsx` - Sticky navbar with login button
- `Footer.tsx` - Footer with contact info
- `Slider.tsx` - Reusable horizontal slider

### Home Page Sections

1. `HeroSection.tsx` - Main banner with stats
2. `WelcomeSection.tsx` - About hospital info
3. `WhyTrustSection.tsx` - Trust factors slider
4. `DepartmentsSection.tsx` - Medical departments grid
5. `SpecialistsSection.tsx` - Specialist list
6. `NewsSection.tsx` - News/blog slider
7. `LifeGallerySection.tsx` - Hospital photos
8. `CTASection.tsx` - Call to action

## 🎨 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** React Icons
- **Fonts:** Inter, Manrope (Google Fonts)

## 📂 Project Structure

```
hospital-frontend/
├── app/
│   ├── data.ts           # Data with types
│   ├── globals.css       # Tailwind imports
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Homepage
├── components/
│   ├── Header.tsx        # Header component
│   ├── Footer.tsx        # Footer component
│   ├── Slider.tsx        # Slider component
│   └── home/             # Home sections
│       ├── HeroSection.tsx
│       ├── WelcomeSection.tsx
│       ├── WhyTrustSection.tsx
│       ├── DepartmentsSection.tsx
│       ├── SpecialistsSection.tsx
│       ├── NewsSection.tsx
│       ├── LifeGallerySection.tsx
│       └── CTASection.tsx
└── types/
    └── index.ts          # Type definitions
```

## 🎨 Design System

### Colors

```css
Primary:   #0f6b45 (Dark Green)
Secondary: #0d8a5f (Green)
Light:     #dceae4 (Light Green)
Amber:     #d97706 (Emergency)
```

### Responsive Breakpoints

- `sm`: 640px (Mobile landscape)
- `md`: 768px (Tablet)
- `lg`: 1024px (Laptop)
- `xl`: 1280px (Desktop)

## 📝 Adding New Components

1. **Create Component:**

```tsx
// components/home/NewSection.tsx
export default function NewSection() {
  return <section>Content</section>;
}
```

2. **Add Type (if needed):**

```tsx
// types/index.ts
export type NewType = {
  title: string;
};
```

3. **Add Data:**

```tsx
// app/data.ts
export const newData: NewType[] = [...];
```

4. **Import in Page:**

```tsx
// app/page.tsx
import NewSection from "@/components/home/NewSection";
```

## 🔧 Configuration Files

- `tailwind.config.ts` - Tailwind configuration
- `postcss.config.mjs` - PostCSS setup
- `tsconfig.json` - TypeScript config with path aliases
- `next.config.js` - Next.js configuration (optional)

## 📱 Responsive Design

All components are fully responsive:

- **Mobile First** - Base styles for mobile
- **Breakpoint Specific** - Tailwind responsive classes
- **Touch Friendly** - Large tap targets
- **Flexible Layouts** - Grid and Flexbox

## 🚦 Header Features

- **Sticky on Scroll** - Fixed position after 100px
- **Login Button** - User authentication
- **Emergency Call** - Quick access
- **Book Appointment** - Direct booking
- **Responsive Menu** - Mobile hamburger menu
- **Dropdown Navigation** - Hover/focus menus

## 🎯 Best Practices

✅ **TypeScript** - Full type coverage
✅ **Component Isolation** - Single responsibility
✅ **Reusability** - DRY principle
✅ **Performance** - Optimized images and code
✅ **Accessibility** - ARIA labels and semantic HTML
✅ **SEO Ready** - Proper meta tags (via layout)

## 📄 Documentation

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed documentation.

## 🌐 Live Preview

Development: http://localhost:3000
Network: http://192.168.10.133:3000

## 📞 Support

For questions or issues, contact the development team.

---

**Built with ❤️ by DreamLab IT**

## 🆕 Latest Updates

### New Sections Added (Dec 29, 2024)

#### 1. **Gallery Section** 🖼️
- Interactive photo gallery with 8 images
- Lightbox modal for full-size viewing
- Hover effects with image zoom
- Categories: Facility, Department, Services, Technology
- Responsive grid: 2/3/4 columns

#### 2. **Testimonial Section** 💬
- Patient reviews carousel
- 5-star rating display
- Navigation arrows & pagination dots
- Featured testimonials from 5 patients
- Statistics: 10K+ patients, 4.9/5 rating, 98% satisfaction

#### 3. **CTA Section Update** 🎯
- Redesigned to full-width centered layout
- Removed image for cleaner focus
- Larger, more prominent buttons
- Enhanced mobile responsiveness

