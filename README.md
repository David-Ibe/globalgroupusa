# Global Group USA - Corporate Website

A premium, BCG-caliber corporate website for Global Group USA, built with Next.js 15, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4+ with custom design system
- **CMS:** Sanity.io (Headless CMS)
- **Forms:** React Hook Form + Zod validation
- **Analytics:** Vercel Analytics & Speed Insights
- **Image Optimization:** Sharp (AVIF/WebP)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Sanity credentials:

```bash
cp .env.example .env.local
```

### 3. Set Up Sanity CMS

```bash
# Login to Sanity
npx sanity login

# Initialize Sanity project (if not already done)
npx sanity init

# Start Sanity Studio
npm run sanity
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
globalgroupusa/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── case-studies/      # Case studies page
│   ├── contact/           # Contact page
│   └── api/               # API routes
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   └── ui/                # Reusable UI components
├── sanity/                # Sanity CMS configuration
│   ├── schemas/           # Content schemas
│   └── lib/               # Sanity client & queries
└── public/                # Static assets
```

## Design System

### Color Palette
- **Blue Primary:** #0f172a, #1e3a8a, #172554 (trust & professionalism)
- **Gold Accent:** #d97706, #f59e0b (prestige & luxury)

### Typography
- **Headings:** Merriweather (serif)
- **Body:** Inter (sans-serif)

### Layout
- Max container width: 1280px
- Generous padding and whitespace
- Mobile-first responsive design

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Deploy to Vercel

The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub/GitLab/Bitbucket
2. Import repository to Vercel
3. Add environment variables
4. Deploy!

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run sanity` - Start Sanity Studio
- `npm run sanity:deploy` - Deploy Sanity Studio

## Contact

**Global Group USA**  
Email: info@globalgroupusa.com  
Phone: +1 (803) 481-5935  
Address: 595 Rainbow Drive, Sumter, South Carolina, USA

---

Built with ❤️ for Global Group USA - Management and Financial Engineering Consultants

