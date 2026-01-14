# Deployment Guide

This guide will help you deploy the Food Product Explorer to both Vercel and Render.

## 🚀 Quick Deployment (Recommended - Web Interface)

### Deploy to Vercel (5 minutes)

1. **Go to Vercel**: https://vercel.com/new
2. **Sign in** with your GitHub account
3. **Import Repository**:
   - Click "Import Project"
   - Select `theaaryaas/food-product-explorer`
   - Vercel will auto-detect:
     - Framework: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
4. **Deploy**:
   - Click "Deploy" button
   - Wait 1-2 minutes
   - Your app will be live! 🎉

**Your Vercel URL will be**: `https://food-product-explorer-xxxxx.vercel.app`

---

### Deploy to Render (5 minutes)

1. **Go to Render**: https://dashboard.render.com
2. **Sign in** with your GitHub account
3. **Create Static Site**:
   - Click "New +" → "Static Site"
   - Connect repository: `theaaryaas/food-product-explorer`
4. **Configure**:
   - **Name**: `food-product-explorer` (or your choice)
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. **Deploy**:
   - Click "Create Static Site"
   - Wait 2-3 minutes
   - Your app will be live! 🎉

**Your Render URL will be**: `https://food-product-explorer.onrender.com` (or custom domain)

---

## 🔄 Automatic Deployment (GitHub Actions)

If you want automatic deployments on every push, you can set up GitHub Actions:

### For Vercel:
1. Get your Vercel tokens:
   - Install Vercel CLI: `npm i -g vercel`
   - Run: `vercel login`
   - Run: `vercel link` (to link project)
   - Get tokens from: https://vercel.com/account/tokens
2. Add GitHub Secrets:
   - Go to: https://github.com/theaaryaas/food-product-explorer/settings/secrets/actions
   - Add:
     - `VERCEL_TOKEN`: Your Vercel token
     - `VERCEL_ORG_ID`: From `vercel link` output
     - `VERCEL_PROJECT_ID`: From `vercel link` output

### For Render:
1. Get your Render API key:
   - Go to: https://dashboard.render.com/account/api-keys
   - Create a new API key
2. Get your Service ID:
   - After creating the static site on Render, find the Service ID in the URL or settings
3. Add GitHub Secrets:
   - Go to: https://github.com/theaaryaas/food-product-explorer/settings/secrets/actions
   - Add:
     - `RENDER_API_KEY`: Your Render API key
     - `RENDER_SERVICE_ID`: Your Render service ID

---

## ✅ Verification

After deployment, verify:
- ✅ Homepage loads correctly
- ✅ Product search works
- ✅ Barcode search works
- ✅ Category filter works
- ✅ Sorting works
- ✅ Product detail pages load
- ✅ All routes work (no 404 errors)

---

## 🔗 Share Your Deployed Apps

Once deployed, you'll have two live URLs:
- **Vercel**: `https://your-app.vercel.app`
- **Render**: `https://your-app.onrender.com`

Both will automatically update when you push to the `main` branch (if using web interface integration).

---

## 📝 Notes

- Both platforms offer free tiers perfect for this project
- Vercel typically deploys faster (1-2 min)
- Render may take 2-3 minutes for first deployment
- Both support custom domains if needed
- The `vercel.json` and `render.yaml` files are already configured
