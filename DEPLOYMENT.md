# Deployment Guide - Global Group USA

## Prerequisites

1. **Node.js**: Version 18.17 or later
2. **npm or yarn**: Latest version
3. **Sanity Account**: Sign up at https://www.sanity.io
4. **Vercel Account** (recommended): Sign up at https://vercel.com

## Initial Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Sanity

```bash
# Login to Sanity
npx sanity login

# Initialize Sanity project
npx sanity init --project-id YOUR_PROJECT_ID --dataset production

# Update .env.local with your Sanity credentials
```

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token
SITE_URL=https://globalgroupusa.com
```

### 3. Start Sanity Studio

```bash
npm run sanity
```

Access the studio at `http://localhost:3000/studio`

### 4. Add Initial Content

In Sanity Studio, create:
- Site Settings (company info, contact details)
- Services (3 main service categories)
- Case Studies (4 example case studies)

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## Production Deployment

### Option 1: Vercel (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Import project to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `SANITY_API_TOKEN`
   - `SITE_URL`
4. Deploy!

### Option 2: Manual Build

```bash
# Build the project
npm run build

# Start production server
npm run start
```

## Post-Deployment Tasks

### 1. Deploy Sanity Studio

```bash
npm run sanity:deploy
```

Your studio will be available at: `https://globalgroupusa.sanity.studio`

### 2. Configure Domain

- Point your domain to Vercel/hosting provider
- Update `SITE_URL` environment variable
- Regenerate sitemap

### 3. SEO Setup

- Submit sitemap to Google Search Console: `https://globalgroupusa.com/sitemap.xml`
- Verify domain in Google Search Console
- Add Google Analytics tracking ID (if needed)

### 4. Email Integration

To enable contact form email notifications:

1. Sign up for an email service:
   - Resend: https://resend.com (recommended)
   - SendGrid: https://sendgrid.com
   - Nodemailer with SMTP

2. Update `app/api/contact/route.ts`:

```typescript
// Example with Resend
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'contact@globalgroupusa.com',
  to: 'info@globalgroupusa.com',
  subject: `New Contact Form Submission from ${validatedData.name}`,
  html: `...email template...`,
})
```

3. Add environment variable: `RESEND_API_KEY`

## Performance Optimization

### Image Optimization

- Add logo and hero images to `/public` directory
- Use Next.js Image component for all images
- Ensure images are optimized (WebP/AVIF)

### Lighthouse Targets

Run Lighthouse audit:

```bash
npm run build
npm run start
# Visit http://localhost:3000 in Chrome
# Open DevTools > Lighthouse > Run audit
```

Targets:
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

### Caching Strategy

Vercel automatically handles:
- Static asset caching
- Incremental Static Regeneration
- Edge caching

## Monitoring

### Analytics

1. **Vercel Analytics** (included): Automatic performance monitoring
2. **Google Analytics**: Add tracking code to `app/layout.tsx`
3. **Sanity Analytics**: Monitor CMS usage

### Error Tracking

Consider adding:
- Sentry: https://sentry.io
- LogRocket: https://logrocket.com

## Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix automatically when possible
npm audit fix
```

### Content Updates

- Use Sanity Studio for content management
- Changes publish instantly (no rebuild needed)
- Preview drafts before publishing

### Backup Strategy

- Sanity automatically backs up content
- Version control handles code
- Export Sanity data periodically:

```bash
npx sanity dataset export production backup.tar.gz
```

## Troubleshooting

### Build Errors

1. Clear cache: `rm -rf .next node_modules && npm install`
2. Check Node.js version: `node --version` (should be 18.17+)
3. Verify environment variables are set

### Sanity Connection Issues

1. Verify project ID and dataset name
2. Check API token has correct permissions
3. Ensure CORS is configured in Sanity settings

### Contact Form Not Working

1. Check API route logs in Vercel
2. Verify email service credentials
3. Test locally with `console.log` first

## Support

For issues or questions:
- Documentation: https://nextjs.org/docs
- Sanity Docs: https://www.sanity.io/docs
- Contact: info@globalgroupusa.com

---

**Last Updated**: December 8, 2025

