# 🚀 Deploy AKTU GALLERY to Vercel

## Quick Deployment Guide

Follow these steps to deploy your AKTU GALLERY website to Vercel:

---

## Prerequisites

1. **GitHub Account** - Create one at https://github.com if you don't have
2. **Vercel Account** - Sign up at https://vercel.com (use GitHub to sign in)
3. **Git Installed** - Download from https://git-scm.com if needed

---

## Step 1: Initialize Git Repository

Open terminal in your project folder (`c:\Users\abhis\Vibe Code`) and run:

```bash
git init
git add .
git commit -m "Initial commit - AKTU GALLERY with NotesGallery integration"
```

---

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `aktu-gallery`
3. Description: `AKTU GALLERY - Complete study resource platform for AKTU students`
4. Keep it **Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **Create repository**

---

## Step 3: Push to GitHub

Copy the commands from GitHub and run in terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/aktu-gallery.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 4: Deploy to Vercel

### Option A: Using Vercel Website (Recommended)

1. Go to https://vercel.com
2. Click **"Add New Project"**
3. Click **"Import Git Repository"**
4. Select your `aktu-gallery` repository
5. Configure project:
   - **Framework Preset**: Other
   - **Root Directory**: ./
   - **Build Command**: (leave empty)
   - **Output Directory**: (leave empty)
6. Click **"Deploy"**

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

---

## Step 5: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `aktugallery.com`)
4. Follow DNS configuration instructions
5. Wait for SSL certificate (automatic)

---

## 🎯 Your Site Will Be Live At:

- **Vercel URL**: `https://aktu-gallery.vercel.app`
- **Custom Domain**: `https://yourdomain.com` (if configured)

---

## 📁 Project Structure

```
Vibe Code/
├── index.html              # Homepage
├── blog.html               # Blog page
├── blog-post.html          # Individual blog post
├── mechanical.html         # Mechanical resources
├── cse.html               # CSE resources
├── pyqs.html              # PYQs page
├── resources.html         # Resources page
├── styles.css             # Main stylesheet
├── script.js              # Main JavaScript
├── cms.js                 # Content Management System
├── firebase-auth.js       # Authentication
├── vercel.json            # Vercel configuration
├── .gitignore             # Git ignore file
└── README.md              # Project documentation
```

---

## ⚙️ Environment Variables (If Needed)

If you're using Firebase or other services:

1. In Vercel dashboard → **Settings** → **Environment Variables**
2. Add your variables:
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - etc.

---

## 🔄 Automatic Deployments

Once connected to GitHub:
- **Every push to `main`** → Automatic production deployment
- **Pull requests** → Preview deployments
- **Branches** → Branch preview deployments

---

## 🛠️ Troubleshooting

### Issue: 404 on page refresh
**Solution**: Vercel.json is already configured to handle this.

### Issue: Images not loading
**Solution**: Ensure all image paths are relative (e.g., `./image.png` not `/image.png`)

### Issue: localStorage not working
**Solution**: This is normal - localStorage works in browser, not during build.

---

## 📊 Post-Deployment Checklist

- ✅ Homepage loads correctly
- ✅ All navigation links work
- ✅ Blog posts display
- ✅ Resource cards show NotesGallery links
- ✅ Mechanical/CSE pages work
- ✅ PYQs page displays all branches
- ✅ Theme toggle works
- ✅ Mobile responsive
- ✅ Search functionality works
- ✅ External links open in new tab

---

## 🎨 Custom Vercel Settings

Your `vercel.json` is configured for:
- Static site deployment
- All HTML, CSS, JS, and image files
- Proper routing for single-page navigation

---

## 📈 Analytics (Optional)

Enable Vercel Analytics:
1. Go to project → **Analytics**
2. Click **Enable**
3. Add analytics script to your HTML (Vercel provides it)

---

## 🔒 Security Headers (Optional)

Add to `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

---

## 🚀 You're Done!

Your AKTU GALLERY is now live on Vercel with:
- ✅ 60+ NotesGallery.com links
- ✅ Beautiful modern UI
- ✅ All resources working
- ✅ Blog system active
- ✅ Mobile responsive
- ✅ Fast global CDN
- ✅ Automatic HTTPS
- ✅ Free hosting!

**Share your site**: `https://aktu-gallery.vercel.app`

---

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- GitHub Issues: Create issue in your repo

---

**Congratulations! Your AKTU GALLERY is now live! 🎉**
