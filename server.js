require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'iqstreem-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/iqstreem'
    }),
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/iqstreem', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Customer Schema
const customerSchema = new mongoose.Schema({
    accountNumber: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zip: { type: String, required: true },
    installDate: { type: Date, required: true },
    monthlyCharge: { type: Number, required: true },
    servicePlan: { type: String, required: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Customer = mongoose.model('Customer', customerSchema);

// Admin Schema (for admin login)
const adminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Admin = mongoose.model('Admin', adminSchema);

// Helper Functions
function generateAccountNumber() {
    const prefix = 'IQS';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${timestamp}${random}`;
}

function generatePassword(phone, lastName) {
    const phoneLast4 = phone.replace(/\D/g, '').slice(-4);
    const nameFirst2 = lastName.substring(0, 2).toUpperCase();
    return `${nameFirst2}${phoneLast4}`;
}

// Middleware to check if admin is logged in
function isAdmin(req, res, next) {
    if (req.session.adminId) {
        next();
    } else {
        res.redirect('/admin/login');
    }
}

// Routes

// Home page
app.get('/', (req, res) => {
    res.render('home');
});

// Admin Login Page
app.get('/admin/login', (req, res) => {
    res.render('admin-login', { error: null });
});

// Admin Login POST
app.post('/admin/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = await Admin.findOne({ username });

        if (!admin) {
            return res.render('admin-login', { error: 'Invalid credentials' });
        }

        const validPassword = await bcrypt.compare(password, admin.password);
        if (!validPassword) {
            return res.render('admin-login', { error: 'Invalid credentials' });
        }

        req.session.adminId = admin._id;
        res.redirect('/admin/dashboard');
    } catch (error) {
        res.render('admin-login', { error: 'Login failed. Please try again.' });
    }
});

// Admin Dashboard
app.get('/admin/dashboard', isAdmin, async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.render('admin-dashboard', { customers, success: null, error: null });
    } catch (error) {
        res.render('admin-dashboard', { customers: [], success: null, error: 'Error loading customers' });
    }
});

// Add Customer POST
app.post('/admin/add-customer', isAdmin, async (req, res) => {
    try {
        const { firstName, lastName, email, phone, address, city, zip, installDate, monthlyCharge, servicePlan } = req.body;
        
        const accountNumber = generateAccountNumber();
        const plainPassword = generatePassword(phone, lastName);
        const hashedPassword = await bcrypt.hash(plainPassword, 10);

        const customer = new Customer({
            accountNumber,
            firstName,
            lastName,
            email,
            phone,
            address,
            city,
            zip,
            installDate,
            monthlyCharge: parseFloat(monthlyCharge),
            servicePlan,
            password: hashedPassword
        });

        await customer.save();

        const customers = await Customer.find().sort({ createdAt: -1 });
        res.render('admin-dashboard', { 
            customers, 
            success: `Customer added! Account: ${accountNumber} | Password: ${plainPassword}`,
            error: null 
        });
    } catch (error) {
        const customers = await Customer.find().sort({ createdAt: -1 });
        res.render('admin-dashboard', { 
            customers, 
            success: null, 
            error: 'Failed to add customer: ' + error.message 
        });
    }
});

// Delete Customer
app.post('/admin/delete-customer/:id', isAdmin, async (req, res) => {
    try {
        await Customer.findByIdAndDelete(req.params.id);
        res.redirect('/admin/dashboard');
    } catch (error) {
        res.redirect('/admin/dashboard');
    }
});

// Admin Logout
app.get('/admin/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login');
});

// Customer Portal Login Page
app.get('/portal', (req, res) => {
    res.render('portal-login', { error: null });
});

// Customer Portal Login POST
app.post('/portal/login', async (req, res) => {
    try {
        const { accountNumber, password } = req.body;
        const customer = await Customer.findOne({ accountNumber });

        if (!customer) {
            return res.render('portal-login', { error: 'Invalid account number or password' });
        }

        const validPassword = await bcrypt.compare(password, customer.password);
        if (!validPassword) {
            return res.render('portal-login', { error: 'Invalid account number or password' });
        }

        req.session.customerId = customer._id;
        res.redirect('/portal/profile');
    } catch (error) {
        res.render('portal-login', { error: 'Login failed. Please try again.' });
    }
});

// Customer Profile
app.get('/portal/profile', async (req, res) => {
    if (!req.session.customerId) {
        return res.redirect('/portal');
    }

    try {
        const customer = await Customer.findById(req.session.customerId);
        if (!customer) {
            return res.redirect('/portal');
        }
        res.render('portal-profile', { customer });
    } catch (error) {
        res.redirect('/portal');
    }
});

// Customer Logout
app.get('/portal/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/portal');
});

// API endpoint to get customer data (for future mobile app or integrations)
app.get('/api/customers', isAdmin, async (req, res) => {
    try {
        const customers = await Customer.find().select('-password');
        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch customers' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 iqstreem server running on http://localhost:${PORT}`);
    console.log(`📊 Admin Panel: http://localhost:${PORT}/admin/login`);
    console.log(`👤 Customer Portal: http://localhost:${PORT}/portal`);
});

// Create default admin account if none exists
async function createDefaultAdmin() {
    try {
        const adminExists = await Admin.findOne({ username: 'admin' });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            const admin = new Admin({
                username: 'admin',
                password: hashedPassword
            });
            await admin.save();
            console.log('✅ Default admin created - Username: admin, Password: admin123');
            console.log('⚠️  IMPORTANT: Change this password immediately!');
        }
    } catch (error) {
        console.error('Error creating default admin:', error);
    }
}

// Run after DB connection
mongoose.connection.once('open', () => {
    createDefaultAdmin();
});
