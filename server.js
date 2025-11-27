const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from current dir

// Mock Data
const products = [
    {
        id: 1,
        name: "Midnight Silk Shirt",
        price: 899,
        category: "Shirts",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=2940&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 2,
        name: "Obsidian Trousers",
        price: 999,
        category: "Pants",
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2787&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 3,
        name: "Velvet Blazer",
        price: 999,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2942&auto=format&fit=crop",
        stock: "Low Stock"
    },
    {
        id: 4,
        name: "Leather Chelsea Boots",
        price: 999,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=2940&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 5,
        name: "Cashmere Scarf",
        price: 599,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=2787&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 6,
        name: "Noir Sunglasses",
        price: 799,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2880&auto=format&fit=crop",
        stock: "Out of Stock"
    },
    {
        id: 7,
        name: "Charcoal Wool Coat",
        price: 1299,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=2787&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 8,
        name: "Oxford Cotton Shirt",
        price: 699,
        category: "Shirts",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=2788&auto=format&fit=crop",
        stock: "In Stock"
    },
    {
        id: 9,
        name: "Slim Fit Chinos",
        price: 799,
        category: "Pants",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=2787&auto=format&fit=crop",
        stock: "Low Stock"
    },
    {
        id: 10,
        name: "Leather Belt",
        price: 299,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=2940&auto=format&fit=crop",
        stock: "In Stock"
    }
];

const orders = [
    { id: "#ORD-7829", customer: "Daksh Sachdeva", product: "Midnight Silk Shirt", amount: "₹899", status: "Completed", date: "Oct 24, 2023" },
    { id: "#ORD-7830", customer: "Aarav Patel", product: "Obsidian Trousers", amount: "₹999", status: "Pending", date: "Oct 24, 2023" },
    { id: "#ORD-7831", customer: "Zara Khan", product: "Velvet Blazer", amount: "₹999", status: "Completed", date: "Oct 23, 2023" },
    { id: "#ORD-7832", customer: "Rohan Gupta", product: "Leather Chelsea Boots", amount: "₹999", status: "Cancelled", date: "Oct 23, 2023" },
    { id: "#ORD-7833", customer: "Ishita Sharma", product: "Cashmere Scarf", amount: "₹599", status: "Completed", date: "Oct 22, 2023" },
    { id: "#ORD-7834", customer: "Meera Reddy", product: "Noir Sunglasses", amount: "₹799", status: "Shipped", date: "Oct 22, 2023" },
    { id: "#ORD-7835", customer: "Kabir Singh", product: "Charcoal Wool Coat", amount: "₹1299", status: "Processing", date: "Oct 21, 2023" },
    { id: "#ORD-7836", customer: "Ananya Das", product: "Oxford Cotton Shirt", amount: "₹699", status: "Completed", date: "Oct 21, 2023" },
    { id: "#ORD-7837", customer: "Vihaan Malhotra", product: "Slim Fit Chinos", amount: "₹799", status: "Pending", date: "Oct 20, 2023" },
    { id: "#ORD-7838", customer: "Sana Mir", product: "Leather Belt", amount: "₹299", status: "Completed", date: "Oct 20, 2023" }
];

const stats = {
    revenue: 24500,
    activeOrders: 145,
    totalProducts: 1204,
    dailyVisitors: 8500
};

let adminProfile = {
    name: "admin",
    email: "admin@luxethreads.com",
    password: "admin" // In a real app, this would be hashed!
};

// API Routes
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/orders', (req, res) => {
    res.json(orders);
});

app.get('/api/stats', (req, res) => {
    res.json(stats);
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === adminProfile.name && password === adminProfile.password) {
        res.json({ success: true, token: "mock-jwt-token", user: adminProfile });
    } else {
        res.status(401).json({ success: false, message: "Invalid credentials" });
    }
});

app.get('/api/admin/profile', (req, res) => {
    res.json(adminProfile);
});

app.post('/api/admin/profile', (req, res) => {
    const { name, password } = req.body;
    if (name) adminProfile.name = name;
    if (password) adminProfile.password = password;
    res.json({ success: true, user: adminProfile });
});

// Start Server
// Start Server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

module.exports = app;
