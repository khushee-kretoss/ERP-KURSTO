# KURSTO Dashboard - Netlify Deployment Checklist

## Pre-Deployment ✅

- [ ] All pages built (Dashboard, Products, Orders, Emails)
- [ ] Mobile responsive tested on phone/tablet
- [ ] All environment variables set locally
- [ ] Git repository initialized
- [ ] All changes committed

## Netlify Setup Steps

### Step 1: Prepare Repository
```bash
# From your project root
git init
git add .
git commit -m "Initial KURSTO dashboard"
git remote add origin https://github.com/YOUR_USERNAME/kursto-dashboard.git
git branch -M main
git push -u origin main
```

### Step 2: Create Netlify Account
1. Go to https://netlify.com
2. Sign up with GitHub
3. Grant Netlify access to your GitHub account

### Step 3: Connect Repository
1. Click "New site from Git"
2. Select GitHub provider
3. Choose your `kursto-dashboard` repository
4. Netlify auto-detects Next.js build settings

### Step 4: Set Environment Variables
In Netlify dashboard → Site settings → Build & deploy → Environment:

```
DATABASE_URL = postgresql://...
NEXTAUTH_SECRET = your-random-secret-32-chars
NEXTAUTH_URL = https://your-site-name.netlify.app
```

**To generate NEXTAUTH_SECRET:**
```bash
# On Mac/Linux:
openssl rand -base64 32

# Or use this online generator:
# https://generate-secret.vercel.app/32
```

### Step 5: Deploy
1. Click "Deploy site"
2. Wait for build to complete (usually 2-3 minutes)
3. Check deploy logs if there are errors

### Step 6: Configure Database
**If using Supabase:**
1. Go to your Supabase project
2. Settings → Database → Connection string
3. Copy the connection string
4. Paste into Netlify `DATABASE_URL` environment variable

**Important:** Supabase free tier has IP restrictions. You may need to:
- Add Netlify's IP to Supabase whitelist, OR
- Use Supabase Postgres with public IP enabled

## Post-Deployment ✅

- [ ] Site loads at your Netlify URL
- [ ] Dashboard page loads
- [ ] Can view all pages (Products, Orders, Emails)
- [ ] Mobile menu works on phone
- [ ] No console errors

## Troubleshooting

### "Build failed" Error
- Check build logs in Netlify dashboard
- Verify all npm dependencies are listed in package.json
- Run `npm install` locally to test build

### "Cannot find module" Error
- Missing dependency - run `npm install package-name` and commit

### Database Connection Error
- Verify DATABASE_URL is set in Netlify environment
- Check database credentials are correct
- Ensure database accepts remote connections

### NEXTAUTH_SECRET Not Set
- Generate a secure random string: `openssl rand -base64 32`
- Add to Netlify environment variables
- Redeploy

## Useful Links

- Netlify Dashboard: https://app.netlify.com
- Site Settings: https://your-site.netlify.app/admin
- Build Logs: https://your-site.netlify.app/admin/deploys
- Next.js on Netlify: https://docs.netlify.com/frameworks/next-js/overview/

## Domain Setup (Optional)

To use a custom domain:
1. Netlify → Site settings → Domain management
2. Add custom domain
3. Update DNS records with your domain provider
4. Update `NEXTAUTH_URL` environment variable with custom domain

## Monitoring

After deployment, monitor:
- **Netlify Analytics**: Site settings → Analytics
- **Error Logs**: Netlify dashboard → Logs
- **Database Performance**: Supabase dashboard

---

**Questions?** Check the [Netlify Next.js documentation](https://docs.netlify.com/frameworks/next-js/overview/)
