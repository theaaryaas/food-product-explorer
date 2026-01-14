# 📋 Step-by-Step Deployment Guide

Follow these instructions carefully, one step at a time.

---

## 🚀 PART 1: Deploy to Vercel

### Step 1: Open Vercel Website
1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Go to: **https://vercel.com/new**
3. You'll see a page asking you to sign in

### Step 2: Sign In to Vercel
1. Click the **"Sign Up"** or **"Log In"** button
2. Choose **"Continue with GitHub"** (recommended)
3. Authorize Vercel to access your GitHub account
4. You'll be redirected back to Vercel

### Step 3: Import Your Repository
1. After signing in, you'll see a page titled **"Import Git Repository"**
2. You'll see a list of your GitHub repositories
3. **Look for**: `theaaryaas/food-product-explorer`
4. **Click on** `food-product-explorer` repository
5. Click the **"Import"** button

### Step 4: Configure Project Settings
Vercel will auto-detect everything, but verify these settings:

**Framework Preset**: Should show **"Vite"** (auto-detected)
- If not, select "Vite" from dropdown

**Root Directory**: Leave as **"./"** (default)

**Build and Output Settings**:
- **Build Command**: Should show `npm run build` (auto-filled)
- **Output Directory**: Should show `dist` (auto-filled)
- **Install Command**: Should show `npm install` (auto-filled)

**Environment Variables**: Leave empty (not needed for this project)

### Step 5: Deploy
1. Scroll down and click the big **"Deploy"** button
2. Wait 1-2 minutes while Vercel builds your app
3. You'll see a progress bar showing:
   - Installing dependencies
   - Building project
   - Deploying

### Step 6: Get Your Live URL
1. Once deployment completes, you'll see a success message
2. You'll see a URL like: `https://food-product-explorer-xxxxx.vercel.app`
3. **Click on the URL** or the **"Visit"** button
4. Your app is now live! 🎉

**✅ Vercel Deployment Complete!**

---

## 🌐 PART 2: Deploy to Render

### Step 1: Open Render Website
1. Keep your browser open
2. Go to: **https://dashboard.render.com**
3. You'll see a sign-in page

### Step 2: Sign In to Render
1. Click **"Get Started for Free"** or **"Log In"**
2. Choose **"Continue with GitHub"**
3. Authorize Render to access your GitHub account
4. You'll be redirected to Render dashboard

### Step 3: Create New Static Site
1. In the Render dashboard, look for a button that says **"New +"** (usually at the top)
2. Click **"New +"**
3. A dropdown menu will appear
4. Click on **"Static Site"** from the menu

### Step 4: Connect Your Repository
1. You'll see a page titled **"Create a new Static Site"**
2. Under **"Connect a repository"**, you'll see your GitHub repositories
3. **Look for**: `theaaryaas/food-product-explorer`
4. **Click on** `food-product-explorer`
5. If you don't see it, click **"Configure account"** and make sure all repositories are accessible

### Step 5: Configure Build Settings
Fill in these fields exactly:

**Name**: 
- Type: `food-product-explorer` (or any name you like)

**Branch**: 
- Should show `main` (auto-filled)
- If not, type: `main`

**Root Directory**: 
- Leave empty (default) or type: `.`

**Build Command**: 
- Type exactly: `npm install && npm run build`

**Publish Directory**: 
- Type exactly: `dist`

**Environment**: 
- Leave as **"Docker"** (default) - this is fine for static sites

### Step 6: Deploy
1. Scroll down to the bottom
2. Click the **"Create Static Site"** button
3. Wait 2-3 minutes while Render builds your app
4. You'll see a progress log showing:
   - Cloning repository
   - Installing dependencies
   - Building project
   - Deploying

### Step 7: Get Your Live URL
1. Once deployment completes, you'll see "Live" status
2. You'll see a URL like: `https://food-product-explorer.onrender.com`
3. **Click on the URL** or copy it
4. Your app is now live! 🎉

**✅ Render Deployment Complete!**

---

## ✅ Verification Checklist

After both deployments, test your apps:

### Test on Vercel URL:
- [ ] Homepage loads correctly
- [ ] Can see product cards
- [ ] Search by name works
- [ ] Search by barcode works (try: 737628064502)
- [ ] Category filter works
- [ ] Sorting works
- [ ] Clicking a product shows detail page
- [ ] All pages load without errors

### Test on Render URL:
- [ ] Same tests as above
- [ ] App works the same as Vercel version

---

## 🎯 What You'll Have

After completing both deployments:

1. **Vercel URL**: `https://food-product-explorer-xxxxx.vercel.app`
   - Fast deployment (1-2 min)
   - Auto-updates on git push

2. **Render URL**: `https://food-product-explorer.onrender.com`
   - Reliable hosting
   - Auto-updates on git push

Both URLs will work and show your Food Product Explorer app!

---

## 🆘 Troubleshooting

### If Vercel deployment fails:
- Check that all settings match Step 4
- Make sure "Output Directory" is `dist` (not `build`)
- Try deploying again

### If Render deployment fails:
- Check that "Publish Directory" is exactly `dist`
- Check that "Build Command" is exactly `npm install && npm run build`
- Make sure branch is `main`

### If app doesn't load:
- Wait a few more minutes (first deployment can take time)
- Check the deployment logs for errors
- Make sure the build completed successfully

---

## 📝 Notes

- Both platforms are **FREE** for this project
- Both will **auto-update** when you push code to GitHub
- You can share either URL with your evaluators
- Both URLs will work the same way

---

**Ready? Start with Step 1 of Part 1 (Vercel)!** 🚀
