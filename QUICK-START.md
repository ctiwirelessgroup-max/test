# 🚀 Quick Start Guide - iqstreem

This guide will help you get iqstreem running in 5 minutes!

## Fastest Way: Use Render.com (100% FREE)

### Step 1: Get a MongoDB Database (2 minutes)

1. Go to **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas/register
2. Create a **FREE account**
3. Click **"Build a Database"** → Choose **"M0 FREE"** tier
4. Choose a cloud provider (AWS recommended)
5. Click **"Create Cluster"**
6. Wait 1-3 minutes for cluster to deploy
7. Click **"Connect"** → **"Connect your application"**
8. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
9. Replace `<password>` with your database password
10. Add `/iqstreem` at the end: `mongodb+srv://username:password@cluster.mongodb.net/iqstreem`

### Step 2: Deploy to Render (3 minutes)

1. **Upload your code to GitHub**:
   - Create a new repository on GitHub
   - Upload the `iqstreem-app` folder

2. **Go to Render**: https://render.com (sign up with GitHub)

3. **Create New Web Service**:
   - Click **"New +"** → **"Web Service"**
   - Connect your GitHub repository
   - Choose the repository with iqstreem-app

4. **Configure the service**:
   - **Name**: iqstreem
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. **Add Environment Variables**:
   Click **"Advanced"** → **"Add Environment Variable"**:
   
   ```
   MONGODB_URI = your_mongodb_connection_string_from_step1
   SESSION_SECRET = make_up_a_random_long_string_here
   NODE_ENV = production
   ```

6. **Click "Create Web Service"**

7. **Wait 2-3 minutes** for deployment

8. **Done!** Your app will be live at: `https://iqstreem.onrender.com`

---

## Alternative: Run Locally (For Testing)

### Requirements
- Node.js installed
- MongoDB installed locally

### Quick Commands

```bash
# 1. Install dependencies
cd iqstreem-app
npm install

# 2. Create .env file
echo "MONGODB_URI=mongodb://localhost:27017/iqstreem" > .env
echo "SESSION_SECRET=your-secret-key" >> .env
echo "PORT=3000" >> .env

# 3. Start MongoDB (if not running)
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Windows: net start MongoDB

# 4. Run the app
npm start
```

**Open browser**: http://localhost:3000

---

## First Login

### Admin Panel
- URL: `/admin/login`
- Username: `admin`
- Password: `admin123`

**⚠️ Change this password immediately!**

### Add Your First Customer
1. Log in to admin panel
2. Click "Add Customer"
3. Fill in customer details
4. Click "Add Customer"
5. **Save the account number and password** shown on screen
6. Give these credentials to your customer

### Customer Login
- URL: `/portal`
- Account Number: (shown after adding customer)
- Password: (shown after adding customer)

---

## Custom Domain (Optional)

### After deploying to Render:

1. **Buy a domain**: Namecheap, GoDaddy, Google Domains (~$10/year)

2. **In Render Dashboard**:
   - Go to your service
   - Click **"Settings"** → **"Custom Domains"**
   - Click **"Add Custom Domain"**
   - Enter your domain: `iqstreem.com`

3. **In your domain registrar** (Namecheap, etc.):
   - Add CNAME record:
     - Type: `CNAME`
     - Host: `@` or `www`
     - Value: `your-app.onrender.com`

4. **Wait 5-10 minutes** for DNS to propagate

5. **Done!** Your app is now at `https://iqstreem.com`

---

## Cost Breakdown

### FREE Option (Recommended for Starting):
- **MongoDB Atlas**: FREE (M0 tier - 512MB storage)
- **Render**: FREE (with 750 hours/month)
- **Total**: $0/month

### Paid Option (For Growth):
- **MongoDB Atlas**: $9/month (10GB storage)
- **Render**: $7/month (always-on service)
- **Domain**: $10-15/year
- **Total**: ~$16/month + domain

---

## Need Help?

### Common Issues:

**"Cannot connect to MongoDB"**
- Check your MongoDB connection string in environment variables
- Make sure you replaced `<password>` with actual password
- Verify network access in MongoDB Atlas (allow all IPs: 0.0.0.0/0)

**"App keeps sleeping"**
- Free tier apps sleep after 15 min of inactivity
- Upgrade to paid plan ($7/mo) for always-on
- Or use a service like UptimeRobot to ping your app every 5 minutes

**"Session not working"**
- Make sure SESSION_SECRET is set in environment variables
- Clear browser cookies and try again

---

## What's Next?

1. ✅ Deploy your app
2. ✅ Add a custom domain
3. ✅ Change admin password
4. ✅ Add your first customer
5. 📧 Set up email notifications (future enhancement)
6. 💳 Add payment processing (future enhancement)

---

## Quick Reference

**Admin Panel**: `https://your-app.com/admin/login`
**Customer Portal**: `https://your-app.com/portal`
**Home Page**: `https://your-app.com`

**Default Admin**:
- Username: `admin`
- Password: `admin123` (CHANGE THIS!)

---

**You're all set! 🎉**

Your internet service business now has a professional customer management system.
