# PinePin - Vercel Deployment Guide

This guide will help you deploy PinePin to Vercel with all the necessary configurations.

## 📋 Prerequisites

Before deploying, you'll need:

1. **Vercel Account** - Sign up at [vercel.com](https://vercel.com)
2. **MongoDB Atlas Account** - Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
3. **GitHub Repository** - Your code should be pushed to GitHub

## 🗄️ Step 1: Set Up MongoDB Atlas

Since Vercel uses serverless functions, you need a cloud database.

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account

2. **Create a New Cluster**
   - Click "Build a Database"
   - Choose the FREE tier (M0)
   - Select your preferred region
   - Click "Create Cluster"

3. **Configure Database Access**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Create a username and password (save these!)
   - Set permissions to "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - This is required for Vercel's serverless functions
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<username>` and `<password>` with your credentials
   - Add your database name: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pinepin?retryWrites=true&w=majority`

## 🚀 Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Push Your Code to GitHub**
   ```bash
   git push origin claude/initial-setup-011CUrYH7KwtFJd5Fn51MkhG
   ```

2. **Import Project to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Git Repository"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (leave as root)
   - **Build Command**: `npm run vercel-build` (should auto-detect)
   - **Output Directory**: `frontend/dist` (should auto-detect)
   - Click "Deploy"

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Set up and deploy? Yes
   - Which scope? Select your account
   - Link to existing project? No
   - What's your project's name? pinepin
   - In which directory is your code located? ./
   - Want to override the settings? No

## ⚙️ Step 3: Configure Environment Variables

After deployment, you need to add environment variables:

1. **Go to Your Project on Vercel**
   - Visit your project dashboard
   - Click on "Settings" tab
   - Click on "Environment Variables"

2. **Add the Following Variables**

### Required Variables:

| Variable Name | Value | Description |
|--------------|-------|-------------|
| `MONGODB_URI` | `mongodb+srv://...` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | `your-random-secret-key` | Generate a strong random string |
| `JWT_EXPIRE` | `7d` | Token expiration time |
| `NODE_ENV` | `production` | Environment mode |
| `FRONTEND_URL` | `https://your-app.vercel.app` | Your Vercel app URL |

### Generate JWT Secret

Use this command to generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Example Configuration:

```
MONGODB_URI=mongodb+srv://pinepin:MySecurePassword123@cluster0.abc123.mongodb.net/pinepin?retryWrites=true&w=majority
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
JWT_EXPIRE=7d
NODE_ENV=production
FRONTEND_URL=https://pinepin.vercel.app
```

3. **Apply Variables to All Environments**
   - Make sure to check: Production, Preview, and Development
   - Click "Save"

## 🔄 Step 4: Redeploy

After adding environment variables:

1. Go to "Deployments" tab
2. Click on the three dots menu on your latest deployment
3. Click "Redeploy"
4. Wait for deployment to complete

## ✅ Step 5: Verify Deployment

1. **Test Frontend**
   - Visit your Vercel URL: `https://your-app.vercel.app`
   - Check if the homepage loads correctly
   - Browse products page

2. **Test API**
   - Visit: `https://your-app.vercel.app/api`
   - Should see: `{"success":true,"message":"PinePin API Server","version":"1.0.0"}`

3. **Test Authentication**
   - Try to register a new account
   - Try to login
   - Check if JWT tokens work

4. **Test Products**
   - Visit: `https://your-app.vercel.app/api/products`
   - Should return an empty array or products if you've seeded data

## 📊 Step 6: Seed Sample Data (Optional)

To add sample products to your database:

1. **Connect to MongoDB Atlas**
   - Use MongoDB Compass or Atlas web interface
   - Connect using your connection string

2. **Add Sample Products**
   - Go to your database → Collections → products
   - Insert sample documents (see sample-data.json if provided)

Or create a seed script and run it locally:

```bash
cd backend
npm run seed
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to database"

**Solution:**
- Check if MongoDB Atlas IP whitelist includes 0.0.0.0/0
- Verify MONGODB_URI is correct
- Check username and password in connection string

### Issue: "API routes return 404"

**Solution:**
- Make sure vercel.json is in the root directory
- Check that the API rewrite rules are correct
- Redeploy after making changes

### Issue: "JWT authentication fails"

**Solution:**
- Verify JWT_SECRET is set in environment variables
- Make sure FRONTEND_URL matches your actual Vercel URL
- Check CORS settings in api/index.ts

### Issue: "Build fails"

**Solution:**
- Check build logs in Vercel dashboard
- Make sure all dependencies are in package.json
- Try building locally first: `npm run build`

### Issue: "Frontend shows but API doesn't work"

**Solution:**
- Check browser console for errors
- Verify API URL is correct (should be relative `/api` in production)
- Check Network tab to see if API calls are being made

## 📱 Custom Domain (Optional)

To add a custom domain:

1. Go to your project on Vercel
2. Click "Settings" → "Domains"
3. Add your domain
4. Update DNS records as instructed
5. Wait for DNS propagation (can take up to 48 hours)
6. Update FRONTEND_URL environment variable with your custom domain

## 🔒 Security Checklist

Before going live:

- [ ] Change JWT_SECRET to a strong random string
- [ ] Set up MongoDB Atlas with proper authentication
- [ ] Enable MongoDB Atlas IP whitelist
- [ ] Review CORS settings
- [ ] Set up rate limiting (for production)
- [ ] Enable HTTPS only (Vercel does this by default)
- [ ] Review and update security headers
- [ ] Set up monitoring and error tracking

## 📈 Performance Optimization

After deployment:

- [ ] Enable Vercel Analytics
- [ ] Set up caching strategies
- [ ] Optimize images
- [ ] Enable compression
- [ ] Monitor function execution times
- [ ] Set up CDN for static assets

## 🎉 You're Done!

Your PinePin e-commerce platform is now live on Vercel!

**Next Steps:**
1. Add real products to your database
2. Set up email notifications
3. Integrate a real crypto payment gateway
4. Set up monitoring and analytics
5. Add more features!

## 📞 Need Help?

- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- MongoDB Atlas Documentation: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- GitHub Issues: Create an issue in your repository

---

Happy Deploying! 🚀
