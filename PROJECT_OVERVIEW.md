# 🎯 Vendex - Multi-Role E-Commerce Marketplace

## 📁 Project Structure

```
marketplace/
│
├── 🏠 index.html                    # Landing page with role selection
├── 📚 quick-start.html              # Interactive quick start guide
├── 📖 README.md                     # Complete documentation
│
├── 🎨 styles.css                    # All styling (dark theme, gradients, animations)
├── ⚙️ app.js                        # Core logic & LocalStorage management
│
├── 👨‍💼 ADMIN FILES
│   ├── admin-login.html             # Admin authentication
│   └── admin-dashboard.html         # Approve sellers/transports, view all data
│
├── 🏪 SELLER FILES
│   ├── seller-login.html            # Seller authentication
│   ├── seller-register.html         # Seller registration (requires approval)
│   └── seller-dashboard.html        # Add products, view orders, book transport
│
├── 🛍️ BUYER FILES
│   ├── buyer-login.html             # Buyer authentication
│   ├── buyer-register.html          # Buyer registration (instant access)
│   └── buyer-dashboard.html         # Browse products, place orders
│
└── 🚚 TRANSPORT FILES
    ├── transport-login.html         # Transport authentication
    ├── transport-register.html      # Transport registration (requires approval)
    └── transport-dashboard.html     # View delivery bookings
```

## 🔄 Complete Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        MARKETPLACE WORKFLOW                      │
└─────────────────────────────────────────────────────────────────┘

1️⃣ REGISTRATION PHASE
   ┌──────────────┐
   │   SELLER     │ ──Register──> [Pending Status]
   └──────────────┘                      │
                                         │
   ┌──────────────┐                      ▼
   │  TRANSPORT   │ ──Register──> [Pending Status]
   └──────────────┘                      │
                                         │
   ┌──────────────┐                      ▼
   │    ADMIN     │ ──Approves──> [Approved Status] ✅
   └──────────────┘

   ┌──────────────┐
   │    BUYER     │ ──Register──> [Instant Access] ✅
   └──────────────┘

2️⃣ PRODUCT PHASE
   ┌──────────────┐
   │   SELLER     │ ──Adds Products──> [Product Catalog]
   └──────────────┘                           │
                                              │
                                              ▼
   ┌──────────────┐                    [Visible to]
   │    BUYER     │ <──Browses Products──────┘
   └──────────────┘

3️⃣ ORDER PHASE
   ┌──────────────┐
   │    BUYER     │ ──Places Order──> [Order Created]
   └──────────────┘                         │
                                            │
                                            ▼
   ┌──────────────┐                  [Order Appears]
   │   SELLER     │ <──Receives Order──────┘
   └──────────────┘

4️⃣ DELIVERY PHASE
   ┌──────────────┐
   │   SELLER     │ ──Books Transport──> [Booking Created]
   └──────────────┘                            │
                                               │
                                               ▼
   ┌──────────────┐                     [Booking Appears]
   │  TRANSPORT   │ <──Receives Booking────────┘
   └──────────────┘

5️⃣ MONITORING PHASE
   ┌──────────────┐
   │    ADMIN     │ ──Views All──> [Complete Overview]
   └──────────────┘                 • All Products
                                    • All Orders
                                    • All Bookings
                                    • All Users
```

## 💾 LocalStorage Database Schema

```javascript
// sellers: Array of seller objects
{
  id: "unique_id",
  name: "John Seller",
  email: "seller@example.com",
  password: "seller123",
  businessName: "John's Store",
  phone: "+91 9876543210",
  address: "123 Market Street",
  status: "pending" | "approved" | "rejected",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// buyers: Array of buyer objects
{
  id: "unique_id",
  name: "Sarah Buyer",
  email: "buyer@example.com",
  password: "buyer123",
  phone: "+91 9876543212",
  address: "456 Customer Lane",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// transports: Array of transport objects
{
  id: "unique_id",
  name: "Mike Driver",
  email: "transport@example.com",
  password: "transport123",
  companyName: "Fast Delivery Co.",
  phone: "+91 9876543211",
  vehicleType: "Van",
  vehicleNumber: "MH-01-AB-1234",
  status: "pending" | "approved" | "rejected",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// products: Array of product objects
{
  id: "unique_id",
  sellerId: "seller_id",
  name: "Premium Headphones",
  price: 2999,
  description: "High-quality wireless headphones",
  image: "base64_or_url",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// orders: Array of order objects
{
  id: "unique_id",
  productId: "product_id",
  buyerId: "buyer_id",
  sellerId: "seller_id",
  quantity: 1,
  totalPrice: 2999,
  status: "pending",
  transportBooked: false,
  createdAt: "2024-01-01T00:00:00.000Z"
}

// bookings: Array of booking objects
{
  id: "unique_id",
  orderId: "order_id",
  transportId: "transport_id",
  sellerId: "seller_id",
  status: "pending",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// adminCredentials: Admin login object
{
  email: "admin@vendex.com",
  password: "admin123"
}

// currentUser: Current session object
{
  id: "user_id",
  role: "admin" | "seller" | "buyer" | "transport",
  ...other_user_fields
}
```

## 🎨 Design System

### Color Palette
```css
Primary Gradient:   #667eea → #764ba2 (Purple)
Secondary Gradient: #f093fb → #f5576c (Pink)
Success Gradient:   #4facfe → #00f2fe (Blue)
Warning Gradient:   #fa709a → #fee140 (Yellow)

Dark Background:    #0f0f23
Card Background:    #1a1a2e
Border Color:       #2d2d44
Text Primary:       #ffffff
Text Secondary:     #b8b8d1
```

### Typography
- Font Family: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700

### Key Features
- ✨ Glassmorphism effects
- 🌊 Smooth animations & transitions
- 📱 Fully responsive design
- 🎯 Hover effects on all interactive elements
- 🌈 Gradient backgrounds & text
- 💫 Floating animations

## 🔐 Access Control Matrix

| Feature                  | Admin | Seller | Buyer | Transport |
|-------------------------|-------|--------|-------|-----------|
| Approve Sellers         | ✅    | ❌     | ❌    | ❌        |
| Approve Transports      | ✅    | ❌     | ❌    | ❌        |
| View All Products       | ✅    | Own    | All   | ❌        |
| View All Orders         | ✅    | Own    | Own   | ❌        |
| Add Products            | ❌    | ✅     | ❌    | ❌        |
| Edit Products           | ❌    | ✅     | ❌    | ❌        |
| Delete Products         | ❌    | ✅     | ❌    | ❌        |
| Place Orders            | ❌    | ❌     | ✅    | ❌        |
| Book Transport          | ❌    | ✅     | ❌    | ❌        |
| View Bookings           | ❌    | ❌     | ❌    | ✅        |
| Instant Registration    | N/A   | ❌     | ✅    | ❌        |

## 📊 Dashboard Features

### 👨‍💼 Admin Dashboard
- 📈 Statistics: Pending sellers, pending transports, total products, total orders
- 📋 Pending seller registrations table with approve/reject actions
- 📋 Pending transport registrations table with approve/reject actions
- 📦 All products in marketplace
- 🛒 All orders with full details

### 🏪 Seller Dashboard
- 📈 Statistics: My products, orders received, total revenue, transports booked
- 📦 Product grid with add/edit/delete functionality
- 🛒 Orders received table
- 🚚 Book transport for orders

### 🛍️ Buyer Dashboard
- 📈 Statistics: Available products, my orders, total spent, in transit
- 🛍️ Product catalog with order functionality
- 📋 My orders table with status tracking

### 🚚 Transport Dashboard
- 📈 Statistics: Total bookings, pending deliveries, vehicle info
- 📦 All delivery bookings with order details
- 📍 Buyer delivery addresses
- 🏢 Company information display

## 🚀 Quick Test Commands

### Reset Everything
```javascript
localStorage.clear()
location.reload()
```

### View All Data
```javascript
console.log('Sellers:', JSON.parse(localStorage.getItem('sellers')))
console.log('Buyers:', JSON.parse(localStorage.getItem('buyers')))
console.log('Transports:', JSON.parse(localStorage.getItem('transports')))
console.log('Products:', JSON.parse(localStorage.getItem('products')))
console.log('Orders:', JSON.parse(localStorage.getItem('orders')))
console.log('Bookings:', JSON.parse(localStorage.getItem('bookings')))
```

### Add Sample Data Programmatically
```javascript
// Run in browser console after opening index.html
registerSeller({
  name: "Test Seller",
  email: "test@seller.com",
  password: "test123",
  businessName: "Test Store",
  phone: "+91 1234567890",
  address: "Test Address"
})
```

## 🎯 Testing Checklist

- [ ] Admin can login with default credentials
- [ ] Seller registration creates pending status
- [ ] Transport registration creates pending status
- [ ] Buyer registration allows instant login
- [ ] Admin can approve/reject sellers
- [ ] Admin can approve/reject transports
- [ ] Approved seller can login
- [ ] Approved transport can login
- [ ] Seller can add products
- [ ] Seller can edit products
- [ ] Seller can delete products
- [ ] Buyer can see all approved products
- [ ] Buyer can place orders
- [ ] Orders appear in seller dashboard
- [ ] Seller can book transport for orders
- [ ] Bookings appear in transport dashboard
- [ ] All statistics update correctly
- [ ] Data persists after page reload
- [ ] Logout works for all roles
- [ ] Responsive design works on mobile

## 🌟 Highlights

1. **No Backend Required** - Pure frontend simulation
2. **Complete CRUD Operations** - Create, Read, Update, Delete
3. **Role-Based Access** - Different views for different users
4. **Approval Workflow** - Admin approval for sellers/transports
5. **Real-Time Updates** - Statistics update immediately
6. **Data Persistence** - LocalStorage maintains state
7. **Modern UI/UX** - Beautiful dark theme with animations
8. **Fully Responsive** - Works on all screen sizes
9. **Image Upload** - Base64 encoding for product images
10. **Complete Workflow** - From registration to delivery

---

**🎉 Ready to use! Open `index.html` or `quick-start.html` to begin!**
