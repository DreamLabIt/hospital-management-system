# Hospital Management System - Frontend Project Structure

## 📁 Project Organization

```
hospital-frontend/
├── app/
│   ├── data.ts              # Centralized data with TypeScript types
│   ├── globals.css          # Tailwind CSS imports and global styles
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main homepage (imports all components)
│
├── components/
│   ├── Header.tsx           # Sticky navbar with logo, menu, login
│   ├── Footer.tsx           # Footer with links and contact info
│   ├── Slider.tsx           # Reusable horizontal slider component
│   └── home/                # Homepage-specific components
│       ├── HeroSection.tsx
│       ├── WelcomeSection.tsx
│       ├── WhyTrustSection.tsx
│       ├── DepartmentsSection.tsx
│       ├── SpecialistsSection.tsx
│       ├── NewsSection.tsx
│       ├── LifeGallerySection.tsx
│       └── CTASection.tsx
│
├── types/
│   └── index.ts             # Centralized TypeScript type definitions
│
├── public/                   # Static assets (images, logo)
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.mjs       # PostCSS configuration
└── tsconfig.json            # TypeScript config with path aliases

```

## 🎯 Key Features

### ✅ Centralized Types

All TypeScript types are defined in `/types/index.ts`:

- MenuItem
- Department
- Specialist
- NewsItem
- TrustFactor
- Stat
- AboutItem

### ✅ Component Architecture

Each section is a **separate, reusable component**:

- Easy to maintain and update
- Clean separation of concerns
- Fully typed with TypeScript

### ✅ Header Features

- **Sticky on scroll** (becomes fixed after scrolling 100px)
- **Responsive design** (mobile menu toggle)
- **Login button** added next to Emergency Call
- **Book Appointment** and **Emergency Call** buttons
- Dropdown menus for navigation

### ✅ Fully Responsive

- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- Flexible grid layouts
- Touch-friendly buttons and links

### ✅ Modern Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- React Icons

## 🎨 Design System

### Colors

- Primary: `#0f6b45` (Dark Green)
- Secondary: `#0d8a5f` (Green)
- Light: `#dceae4` (Light Green)
- Amber: `#d97706` (Emergency buttons)

### Typography

- Headings: Manrope font
- Body: Inter font

### Spacing

- Section padding: `px-5 md:px-20 lg:px-32 xl:px-40 py-14 md:py-20`
- Consistent gap values: `gap-3`, `gap-5`, `gap-7`

## 🚀 Usage

### Development

```bash
pnpm dev
# Server: http://localhost:3000
```

### Production Build

```bash
pnpm build
pnpm start
```

> **Package Manager:** Using **pnpm** for better performance and disk space efficiency.

## 📝 Adding New Sections

1. Create component in `components/home/YourSection.tsx`
2. Import in `app/page.tsx`
3. Add types in `types/index.ts` if needed
4. Add data in `app/data.ts`

Example:

```tsx
// types/index.ts
export type YourType = {
  title: string;
  description: string;
};

// app/data.ts
export const yourData: YourType[] = [{ title: "...", description: "..." }];

// components/home/YourSection.tsx
import { yourData } from "@/app/data";
export default function YourSection() {
  return <section>...</section>;
}

// app/page.tsx
import YourSection from "@/components/home/YourSection";
// Add <YourSection /> in the page
```

## 🔧 Configuration

### Path Aliases

Configured in `tsconfig.json`:

- `@/*` → Root directory

### Tailwind

Custom colors and responsive utilities configured in `tailwind.config.ts`

## 📱 Responsive Breakpoints

| Breakpoint | Min Width | Usage         |
| ---------- | --------- | ------------- |
| `sm`       | 640px     | Small tablets |
| `md`       | 768px     | Tablets       |
| `lg`       | 1024px    | Laptops       |
| `xl`       | 1280px    | Desktops      |

## ✨ Clean Code Principles

- ✅ No unused imports or variables
- ✅ Consistent naming conventions
- ✅ Type-safe with TypeScript
- ✅ Reusable components
- ✅ Separated concerns
- ✅ DRY (Don't Repeat Yourself)
