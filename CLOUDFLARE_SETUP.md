# Cloudflare Pages Setup Guide

## Current Issue: 404 Error on pradeepan.dev

The build is working correctly, but the domain is showing a 404. This is likely a configuration issue.

## Step-by-Step Fix

### 1. Verify Build Output Directory

In Cloudflare Pages dashboard:
- Go to your project settings
- Navigate to **Builds & deployments** → **Build configuration**
- **Build output directory** MUST be: `out`
- NOT `.next` or `/` or empty

### 2. Verify Domain Connection

In Cloudflare Pages dashboard:
- Go to **Custom domains**
- Check that `pradeepan.dev` is listed
- Status should be "Active" (green checkmark)
- If not connected:
  1. Click "Set up a custom domain"
  2. Enter `pradeepan.dev`
  3. Follow DNS setup instructions

### 3. Check DNS Records

If your domain is managed by Cloudflare:
- DNS should be automatic
- Check DNS tab in Cloudflare dashboard
- Should see a CNAME record pointing to your Pages deployment

If your domain is NOT managed by Cloudflare:
- You need to add a CNAME record:
  - Name: `@` (or root domain)
  - Target: `portfolio-5dx.pages.dev` (or your Pages subdomain)
  - TTL: Auto

### 4. Verify Latest Deployment

- Go to **Deployments** tab in Cloudflare Pages
- Check that the latest deployment shows:
  - Status: ✅ **Success**
  - Build output directory: `out`
  - If failed, check build logs

### 5. Force a New Deployment

If settings are correct but still 404:
1. Go to **Deployments**
2. Click on the latest successful deployment
3. Click "Retry deployment" or "Redeploy"
4. Wait for build to complete

## Current Build Configuration

Your project should have these settings in Cloudflare Pages:

```
Framework preset: Next.js (or None)
Build command: npm ci && npm run build
Build output directory: out
Root directory: /
Node version: 18.x or higher
```

## Verification Checklist

- [ ] Build output directory is set to `out`
- [ ] Custom domain `pradeepan.dev` is connected and Active
- [ ] Latest deployment shows Success status
- [ ] DNS records are correct (if domain not in Cloudflare)
- [ ] Build logs show successful static export

## If Still Not Working

1. **Check build logs** - Look for any errors in the deployment logs
2. **Test Pages subdomain** - Try accessing `portfolio-5dx.pages.dev` directly
   - If this works, the issue is with domain configuration
   - If this also 404s, the issue is with the build
3. **Clear Cloudflare cache** - In Cloudflare dashboard → Caching → Purge Everything
4. **Wait for DNS propagation** - Can take up to 24 hours (usually much faster)

## Quick Test

After updating settings, the build should:
1. Generate files in `out/` directory
2. Deploy those files to Cloudflare Pages
3. Serve them at `pradeepan.dev`

You can verify by checking the deployment logs - they should show files being uploaded from the `out` directory.

