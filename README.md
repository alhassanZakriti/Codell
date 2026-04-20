# Codell - Healthcare Consultancy Website

A modern, premium consultancy website built for Codell, specializing in healthcare quality management and strategic consultancy in the Netherlands.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel (recommended)

## 📋 Features

- ✅ Modern, premium design inspired by top consultancy firms
- ✅ Fully responsive (mobile-first approach)
- ✅ SEO optimized with metadata
- ✅ Smooth animations and transitions
- ✅ WhatsApp floating contact button
- ✅ Sticky navigation bar
- ✅ Contact form with validation
- ✅ Multiple service pages with detailed information
- ✅ Performance optimized

## 🏗️ Project Structure

```
codell-consultancy/
├── app/
│   ├── contact/
│   ├── diensten/
│   ├── management-toezicht/
│   ├── privacy/
│   ├── terms/
│   ├── werkwijze/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── CorePillarsSection.tsx
│   │   ├── CTASection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProcessSection.tsx
│   │   └── ValuePropositionSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── IconBox.tsx
│       ├── Section.tsx
│       ├── SectionHeader.tsx
│       └── WhatsAppButton.tsx
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Color Palette

- **Primary**: `#0B1F3A` (Dark Blue)
- **Accent**: `#C8A96A` (Gold)
- **Background**: `#FFFFFF` (White) / `#F8F9FA` (Light Grey)

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Update Contact Information

Update the following files with actual contact details:

1. **WhatsApp Button** (`components/ui/WhatsAppButton.tsx`):
   ```typescript
   const whatsappNumber = '31612345678'; // Replace with actual number
   ```

2. **Footer** (`components/layout/Footer.tsx`):
   - Update phone, email, and address

3. **Contact Page** (`app/contact/page.tsx`):
   - Update contact information

### Form Submission

The contact form currently logs to console. Integrate with your backend:

**File**: `app/contact/page.tsx`

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Replace with your API endpoint
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  
  // Handle response...
};
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy

### Other Platforms

```bash
npm run build
npm start
```

## 📄 Pages Overview

- **Homepage** (`/`): Hero, About, Core Pillars, Value Proposition, Process, CTA
- **Management & Toezicht** (`/management-toezicht`): Governance services
- **Diensten & Pakketten** (`/diensten`): Service packages and pricing
- **Werkwijze** (`/werkwijze`): 3-step process visualization
- **Contact** (`/contact`): Contact form and information
- **Privacy** (`/privacy`): Privacy policy
- **Terms** (`/terms`): Terms and conditions

## 🎯 Key Components

### Reusable UI Components

- **Button**: 3 variants (primary, secondary, outline)
- **Card**: Hover effects and customizable
- **Section**: Background variants for page sections
- **SectionHeader**: Consistent section titles
- **IconBox**: Icon containers with sizing options

### Layout Components

- **Navbar**: Sticky navigation with mobile menu
- **Footer**: 4-column footer with links
- **WhatsAppButton**: Floating contact button

## 🔍 SEO

Each page includes:
- Unique meta titles
- Meta descriptions
- OpenGraph tags
- Structured data (can be added)

## 🚀 Performance

- Server-side rendering with Next.js
- Optimized images (use Next.js Image component)
- Code splitting
- Font optimization with next/font

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Tested on various devices

## 🎨 Customization

### Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#0B1F3A",
    // ...
  },
  accent: {
    DEFAULT: "#C8A96A",
    // ...
  },
}
```

### Typography

Default font: Inter

To change, update `app/layout.tsx`:

```typescript
import { YourFont } from "next/font/google";
const yourFont = YourFont({ subsets: ["latin"] });
```

## 📞 Support

For questions or issues:
- Email: info@codell.nl
- Phone: +31 6 1234 5678

## 📝 License

© 2026 Codell. All rights reserved.

---

**Built with ❤️ for Codell Healthcare Consultancy**
