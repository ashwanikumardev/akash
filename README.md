# Live Film Production

A luxury, cinematic wedding photography and cinematography website built with Next.js 14.

## Features

- ✨ Cinematic design with dark + warm tones
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎬 Smooth animations and parallax effects
- 📸 Instagram integration for portfolio
- 💌 Contact form with WhatsApp integration
- 🎨 Premium typography and design system
- ⚡ Optimized performance
- 🔍 SEO-friendly with meta tags

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules + Global CSS
- **Fonts**: Google Fonts (Playfair Display, Inter)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd akash
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
akash/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles & design tokens
│   └── components/
│       ├── Header.tsx       # Navigation header
│       ├── Footer.tsx       # Footer component
│       ├── Button.tsx       # Reusable button
│       └── sections/        # Page sections
│           ├── HeroSection.tsx
│           ├── AboutSection.tsx
│           ├── ServicesSection.tsx
│           ├── PortfolioSection.tsx
│           ├── WhyChooseSection.tsx
│           ├── TestimonialsSection.tsx
│           └── ContactSection.tsx
├── public/                  # Static assets
├── package.json
├── tsconfig.json
└── next.config.js

```

## Customization

### Update Contact Information

Edit the contact details in:
- `src/components/Footer.tsx`
- `src/components/sections/ContactSection.tsx`

### Update Instagram Links

Update Instagram profile URLs in:
- `src/components/sections/PortfolioSection.tsx`
- `src/components/Footer.tsx`

### Modify Colors

Edit CSS custom properties in `src/app/globals.css`:
```css
:root {
  --color-primary: #d4a574;
  --color-background: #0f0d0b;
  /* ... more variables */
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms

Build the production bundle:
```bash
npm run build
```

The output will be in the `.next` folder.

## License

© 2026 Live Film Production. All rights reserved.

## Support

For support or inquiries, contact:
- Email: info@livefilmproduction.com
- Phone: +91 99999 99999
- Instagram: [@_akashh_y](https://www.instagram.com/_akashh_y)
- Instagram: [@live_film_production_](https://www.instagram.com/live_film_production_)
