# Deploy to Vercel - Quick Guide

## Prerequisites

Before deploying, you'll need:

1. **A Vercel account** - Sign up at https://vercel.com (free)
2. **A GitHub account** - Sign up at https://github.com (free)
3. **Sanity credentials** - Your Sanity project ID and API token

## Step-by-Step Deployment

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit - ready for Vercel deployment"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (name it `globalgroupusa`)
3. **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/globalgroupusa.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository (`globalgroupusa`)
4. Vercel will auto-detect Next.js settings
5. **Add Environment Variables** (click "Environment Variables"):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your_sanity_project_id
   - `NEXT_PUBLIC_SANITY_DATASET` = production
   - `SANITY_API_TOKEN` = your_sanity_api_token
   - `SITE_URL` = https://your-project.vercel.app (or your custom domain)
6. Click **Deploy**

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - Project name? globalgroupusa
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID
vercel env add NEXT_PUBLIC_SANITY_DATASET
vercel env add SANITY_API_TOKEN
vercel env add SITE_URL

# Deploy to production
vercel --prod
```

### Step 4: Get Your Sanity Credentials

If you don't have Sanity set up yet:

1. Go to https://www.sanity.io/manage
2. Create a new project or select existing one
3. Note your **Project ID**
4. Go to API settings and create an **API Token** with Editor permissions

### Step 5: Verify Deployment

1. Visit your Vercel URL (e.g., `https://globalgroupusa.vercel.app`)
2. Check that the site loads correctly
3. Access the Sanity Studio at `/studio`
4. Test the contact form

### Step 6: Set Up Custom Domain (Optional)

1. Go to your Vercel project dashboard
2. Click **Settings** > **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions
5. Update `SITE_URL` environment variable to your custom domain

## Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID | `abc123def` |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | `production` |
| `SANITY_API_TOKEN` | Sanity API token (Editor permissions) | `sk...` |
| `SITE_URL` | Your website URL | `https://globalgroupusa.com` |

## Post-Deployment

### 1. Deploy Sanity Studio (Optional)

To host your Sanity Studio separately:

```bash
npm run sanity:deploy
```

Your studio will be available at: `https://globalgroupusa.sanity.studio`

### 2. Set Up Continuous Deployment

- Every push to `main` branch automatically deploys to production
- Pull requests create preview deployments
- Check deployment status at https://vercel.com/dashboard

### 3. Monitor Performance

- **Vercel Analytics**: Already integrated in your project
- **Speed Insights**: Already integrated in your project
- View analytics at: https://vercel.com/dashboard

## Troubleshooting

### Build Fails

- Check build logs in Vercel dashboard
- Verify all environment variables are set
- Test build locally: `npm run build`

### Sanity Connection Issues

- Verify `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- Check that API token has proper permissions
- Add Vercel domain to CORS settings in Sanity dashboard

### Contact Form Not Working

- Current setup logs to console only
- To enable email: Follow instructions in `DEPLOYMENT.md` (Email Integration section)
- Add email service API key to environment variables

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Sanity Docs: https://www.sanity.io/docs

---

**Quick Deploy Button** (After pushing to GitHub):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/globalgroupusa)
