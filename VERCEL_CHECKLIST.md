# Vercel Deployment Checklist

Use this checklist to ensure a smooth deployment to Vercel.

## Pre-Deployment

- [ ] Code is committed and pushed to GitHub
- [ ] All environment variables are documented
- [ ] MongoDB Atlas account created
- [ ] Vercel account created

## MongoDB Atlas Setup

- [ ] Created a free cluster (M0)
- [ ] Created database user with username and password
- [ ] Enabled network access from anywhere (0.0.0.0/0)
- [ ] Got the connection string
- [ ] Replaced `<username>` and `<password>` in connection string
- [ ] Added database name to connection string (e.g., `/pinepin`)

## Vercel Deployment

- [ ] Imported project from GitHub
- [ ] Framework preset set to Vite
- [ ] Root directory set to `./`
- [ ] Build command: `npm run vercel-build`
- [ ] Output directory: `frontend/dist`
- [ ] Initial deployment successful

## Environment Variables (in Vercel Dashboard)

Add these in Project Settings → Environment Variables:

- [ ] `MONGODB_URI` - Your MongoDB Atlas connection string
- [ ] `JWT_SECRET` - Generated random string (32+ characters)
- [ ] `JWT_EXPIRE` - Set to `7d`
- [ ] `NODE_ENV` - Set to `production`
- [ ] `FRONTEND_URL` - Your Vercel app URL (e.g., https://pinepin.vercel.app)

All variables should be set for:
- [ ] Production
- [ ] Preview
- [ ] Development

## Post-Deployment

- [ ] Redeployed after adding environment variables
- [ ] Tested frontend at https://your-app.vercel.app
- [ ] Tested API at https://your-app.vercel.app/api
- [ ] Tested user registration
- [ ] Tested user login
- [ ] Tested product listing (may be empty initially)

## Optional Enhancements

- [ ] Added custom domain
- [ ] Seeded sample product data
- [ ] Set up Vercel Analytics
- [ ] Configured monitoring/error tracking
- [ ] Set up automated deployments from main branch

## Quick Commands

Generate JWT Secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Test API Endpoint:
```bash
curl https://your-app.vercel.app/api
```

Check Products:
```bash
curl https://your-app.vercel.app/api/products
```

---

## Troubleshooting Links

- Vercel Logs: Project Dashboard → Deployments → Click deployment → View Function Logs
- MongoDB Atlas: https://cloud.mongodb.com
- Vercel Docs: https://vercel.com/docs

## Success Criteria

✅ **Your deployment is successful when:**
1. Frontend loads without errors
2. API endpoint returns success message
3. You can register a new user
4. You can login with created user
5. No errors in Vercel function logs

---

**Need detailed help?** See DEPLOYMENT.md for full step-by-step instructions.
