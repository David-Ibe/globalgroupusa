# Quick Start Guide - Global Group USA

Get your website running in 5 minutes! 🚀

## Step 1: Install Dependencies (1 min)

```bash
npm install
```

## Step 2: Environment Setup (1 min)

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token
SITE_URL=http://localhost:3000
```

> **Note**: You'll get these values when you set up Sanity in Step 3

## Step 3: Set Up Sanity CMS (2 min)

```bash
# Login to Sanity (opens browser)
npx sanity login

# Follow the prompts to create/select a project
# Copy the project ID to your .env.local file
```

## Step 4: Start Development (1 min)

```bash
# Terminal 1: Start Next.js
npm run dev

# Terminal 2: Start Sanity Studio
npm run sanity
```

Visit:
- **Website**: http://localhost:3000
- **CMS Studio**: http://localhost:3000/studio

## Step 5: Add Initial Content (Optional)

In Sanity Studio (http://localhost:3000/studio):

1. Click "Site Settings" → Add company info
2. Click "Service" → Add services (Management, Financial, Sector)
3. Click "Case Study" → Add case studies

## 🎉 You're Done!

Your website is now running with:
- ✅ 7 pages (Home, About, Services, Case Studies, Contact, Privacy, Terms)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Contact form with validation
- ✅ SEO optimization
- ✅ CMS for easy content updates

## Next Steps

### Customize Your Site

1. **Update Logo**: Replace SVG logo in `components/Header.tsx` and `components/Footer.tsx`
2. **Add Images**: Place images in `/public` directory
3. **Customize Colors**: Edit `tailwind.config.ts` if needed
4. **Content**: Update via Sanity Studio

### Deploy to Production

```bash
# Build locally to test
npm run build
npm run start
```

Then deploy to Vercel:
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy!

See `DEPLOYMENT.md` for detailed instructions.

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
```

### Sanity Connection Error
- Verify `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- Check you're logged in: `npx sanity login`
- Ensure dataset is "production"

## Need Help?

- 📖 Full Documentation: See `README.md`
- 🚀 Deployment Guide: See `DEPLOYMENT.md`
- 📋 Project Details: See `PROJECT_SUMMARY.md`

---

**Ready to build something amazing!** 🎯

