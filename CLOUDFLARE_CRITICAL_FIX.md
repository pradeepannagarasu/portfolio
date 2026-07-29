# CRITICAL: Cloudflare Pages 404 Fix

## The Problem

Both `portfolio-5dx.pages.dev` and `pradeepan.dev` are showing 404 errors. This means **the build output directory is wrong in Cloudflare Pages settings**.

## The Solution (MUST DO THIS)

### Step 1: Go to Cloudflare Pages Dashboard

1. Log into [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Workers & Pages** → **Pages**
3. Click on your **portfolio** project

### Step 2: Update Build Output Directory

1. Click **Settings** (gear icon)
2. Scroll down to **Builds & deployments**
3. Click **Edit configuration** under **Build configuration**
4. Find **Build output directory**
5. **CHANGE IT TO:** `out`
   - Currently it's probably set to `.next` or empty
   - It MUST be exactly: `out` (lowercase, no quotes)
6. Click **Save**

### Step 3: Verify Build Command

Make sure it says:
```
npm ci && npm run build
```

### Step 4: Trigger New Deployment

1. Go to **Deployments** tab
2. Find the latest deployment
3. Click the **three dots (⋯)** menu
4. Click **Retry deployment**
5. Wait for build to complete (2-3 minutes)

### Step 5: Check Deployment Logs

After the build completes, check the logs. You should see:
- ✅ Build successful
- Files being uploaded from `out/` directory
- `index.html` listed in the files

## Why This Is Happening

- Your code is correct ✅
- Build works locally ✅
- Files are generated in `out/` directory ✅
- **BUT:** Cloudflare Pages is looking in the wrong directory (probably `.next`)

## Verification

After updating the build output directory to `out` and redeploying:

1. **Test Pages subdomain:** `https://portfolio-5dx.pages.dev`
   - Should work immediately after deployment

2. **Test custom domain:** `https://pradeepan.dev`
   - Should work if domain is properly connected

## If Still Not Working

1. **Check deployment logs** - Look for errors
2. **Verify files in deployment** - Should see `index.html`, `404.html`, etc.
3. **Clear Cloudflare cache** - Dashboard → Caching → Purge Everything
4. **Check DNS** - Make sure domain points to Pages deployment

## Current Configuration Should Be:

```
Framework preset: Next.js (or None)
Build command: npm ci && npm run build
Build output directory: out  ← THIS IS CRITICAL
Root directory: /
Node version: 18.x or 22.x
```

**The build output directory MUST be `out` - this is the only thing that needs to be changed in Cloudflare Pages settings.**

