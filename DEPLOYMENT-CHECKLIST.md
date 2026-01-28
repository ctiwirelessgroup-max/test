# ✅ iqstreem Deployment Checklist

Use this checklist to ensure a smooth deployment of your iqstreem customer management system.

## Pre-Deployment (Planning)

- [ ] Choose hosting platform (Render, Heroku, VPS, etc.)
- [ ] Decide on database provider (MongoDB Atlas recommended)
- [ ] Choose domain name (optional but professional)
- [ ] Review budget ($0 for free tier, ~$16/mo for paid)

## Database Setup

- [ ] Create MongoDB Atlas account (or install local MongoDB)
- [ ] Create new cluster (M0 FREE tier is fine to start)
- [ ] Configure network access (allow 0.0.0.0/0 or specific IPs)
- [ ] Create database user with password
- [ ] Copy connection string
- [ ] Add `/iqstreem` to end of connection string

## Application Deployment

### Option A: Render.com (Easiest - FREE)
- [ ] Create Render account
- [ ] Upload code to GitHub
- [ ] Create new Web Service on Render
- [ ] Connect GitHub repository
- [ ] Set build command: `npm install`
- [ ] Set start command: `npm start`
- [ ] Add environment variables:
  - [ ] MONGODB_URI
  - [ ] SESSION_SECRET (random string)
  - [ ] NODE_ENV=production
- [ ] Click "Create Web Service"
- [ ] Wait for deployment (2-3 minutes)
- [ ] Test the deployment URL

### Option B: Your Own VPS
- [ ] Set up server (Ubuntu 20.04+ recommended)
- [ ] Install Node.js (v14+)
- [ ] Install MongoDB
- [ ] Clone repository to server
- [ ] Run `npm install`
- [ ] Create `.env` file with variables
- [ ] Install PM2: `npm install -g pm2`
- [ ] Start app: `pm2 start server.js --name iqstreem`
- [ ] Set up PM2 startup: `pm2 startup` and `pm2 save`
- [ ] Install and configure Nginx
- [ ] Set up SSL with Let's Encrypt

## Post-Deployment Security

- [ ] Change default admin password (admin/admin123)
- [ ] Verify SESSION_SECRET is strong and random
- [ ] Enable HTTPS/SSL
- [ ] Test both admin and customer logins
- [ ] Set up database backups
- [ ] Configure firewall if using VPS
- [ ] Review MongoDB security settings

## Domain Setup (Optional)

- [ ] Purchase domain name
- [ ] Configure DNS records:
  - [ ] A record pointing to server IP (VPS)
  - [ ] CNAME record pointing to Render URL
- [ ] Wait for DNS propagation (5-60 minutes)
- [ ] Update Render custom domain settings
- [ ] Verify SSL certificate is active
- [ ] Test domain access

## Testing

- [ ] Access home page
- [ ] Test admin login with default credentials
- [ ] Change admin password
- [ ] Add test customer
- [ ] Note customer account number and password
- [ ] Log out of admin panel
- [ ] Test customer portal login
- [ ] Verify customer can see their profile
- [ ] Check all customer information displays correctly
- [ ] Test responsive design (mobile view)
- [ ] Test on different browsers (Chrome, Firefox, Safari)

## Go Live

- [ ] Add your first real customer
- [ ] Document customer credentials securely
- [ ] Create backup admin account (optional)
- [ ] Set up monitoring (UptimeRobot for free pings)
- [ ] Create user documentation for staff
- [ ] Train staff on how to use the system

## Maintenance

- [ ] Schedule regular database backups
- [ ] Monitor server resources
- [ ] Keep dependencies updated: `npm update`
- [ ] Review error logs weekly
- [ ] Test customer portal monthly
- [ ] Check SSL certificate expiration

## Emergency Contacts

- [ ] Document your MongoDB Atlas login
- [ ] Document your hosting provider login
- [ ] Document your domain registrar login
- [ ] Create emergency admin access procedure
- [ ] Keep database backup location documented

## Future Enhancements (Roadmap)

- [ ] Add payment processing integration
- [ ] Implement email notifications
- [ ] Add SMS notifications
- [ ] Create invoice generation
- [ ] Add customer support ticketing
- [ ] Implement usage analytics
- [ ] Add password reset functionality
- [ ] Create mobile app
- [ ] Multi-admin support with roles
- [ ] Customer self-service features

---

## Quick Reference Links

**Documentation**: See README.md and QUICK-START.md
**MongoDB Atlas**: https://cloud.mongodb.com
**Render Dashboard**: https://dashboard.render.com
**SSL Checker**: https://www.sslshopper.com/ssl-checker.html
**DNS Checker**: https://dnschecker.org

---

## Support Resources

- MongoDB Docs: https://docs.mongodb.com
- Node.js Docs: https://nodejs.org/docs
- Express Docs: https://expressjs.com
- Render Docs: https://render.com/docs

---

**Date Started**: _______________
**Date Deployed**: _______________
**Production URL**: _______________
**Admin Email**: _______________
