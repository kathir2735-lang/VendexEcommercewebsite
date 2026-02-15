# Multi-Role E-Commerce Marketplace Simulation

A complete frontend-only marketplace simulation built with HTML, CSS, and JavaScript using LocalStorage as a database.

## 🌟 Features

### Four User Roles
1. **Admin** - Approve sellers and transport providers, oversee marketplace
2. **Seller** - Add products, manage orders, book transport
3. **Buyer** - Browse products, place orders
4. **Transport** - View and manage delivery bookings

### Complete Workflow Simulation
- Seller/Transport registration with admin approval workflow
- Product listing and management
- Order placement and tracking
- Transport booking system
- All data persisted in LocalStorage

## 🚀 Getting Started

### Opening the Application
Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).

### Default Admin Credentials
- **Email:** admin@vendex.com
- **Password:** admin123

## 📋 Complete Workflow Guide

### Step 1: Register a Seller
1. Click on "Seller" card on the landing page
2. Click "Register as Seller"
3. Fill in the registration form:
   - Full Name: John Seller
   - Email: seller@example.com
   - Password: seller123
   - Business Name: John's Store
   - Phone: +91 9876543210
   - Business Address: 123 Market Street
4. Click "Register"
5. You'll see: "Registration successful! Please wait for admin approval."

### Step 2: Register a Transport Provider
1. Go back to home and click "Transport"
2. Click "Register as Transport"
3. Fill in the registration form:
   - Full Name: Mike Driver
   - Email: transport@example.com
   - Password: transport123
   - Company Name: Fast Delivery Co.
   - Phone: +91 9876543211
   - Vehicle Type: Van
   - Vehicle Number: MH-01-AB-1234
4. Click "Register"
5. You'll see: "Registration successful! Please wait for admin approval."

### Step 3: Admin Approves Registrations
1. Go back to home and click "Admin"
2. Login with admin credentials
3. You'll see pending seller and transport registrations
4. Click "Approve" for both the seller and transport provider
5. You'll see success messages

### Step 4: Seller Adds Products
1. Logout from admin (click Logout button)
2. Go to Seller login and login with:
   - Email: seller@example.com
   - Password: seller123
3. Click "+ Add New Product"
4. Fill in product details:
   - Product Name: Premium Headphones
   - Price: 2999
   - Description: High-quality wireless headphones with noise cancellation
   - Image: Upload an image or leave blank for placeholder
5. Click "Save Product"
6. Add more products if desired

### Step 5: Register and Login as Buyer
1. Logout from seller dashboard
2. Go to Buyer login
3. Click "Register as Buyer"
4. Fill in registration form:
   - Full Name: Sarah Buyer
   - Email: buyer@example.com
   - Password: buyer123
   - Phone: +91 9876543212
   - Delivery Address: 456 Customer Lane, City
5. Click "Register"
6. Login with the buyer credentials

### Step 6: Buyer Places an Order
1. In the buyer dashboard, you'll see all available products
2. Click "Order Now" on any product
3. Set the quantity (default is 1)
4. Click "Place Order"
5. You'll see: "Order placed successfully!"
6. The order will appear in "My Orders" section

### Step 7: Seller Books Transport
1. Logout and login as seller again
2. In the "Orders Received" section, you'll see the new order
3. Click "Book Transport" for the order
4. Select the approved transport provider from dropdown
5. Click "Book Transport"
6. You'll see: "Transport booked successfully!"

### Step 8: Transport Views Bookings
1. Logout and login as transport provider:
   - Email: transport@example.com
   - Password: transport123
2. You'll see all delivery bookings assigned to you
3. View order details, buyer address, and delivery information

## 🎨 Design Features

- **Modern Dark Theme** with vibrant gradients
- **Glassmorphism Effects** for premium look
- **Smooth Animations** and transitions
- **Responsive Design** works on all devices
- **Interactive Cards** with hover effects
- **Clean Typography** using Inter font family

## 📊 Data Storage

All data is stored in browser's LocalStorage with these keys:
- `sellers` - All seller accounts
- `buyers` - All buyer accounts
- `transports` - All transport provider accounts
- `products` - All products in marketplace
- `orders` - All orders placed
- `bookings` - All transport bookings
- `adminCredentials` - Admin login credentials
- `currentUser` - Currently logged-in user session

## 🔄 Testing the Complete Flow

### Quick Test Scenario
1. **Admin Login** → Approve pending registrations
2. **Seller Login** → Add 3-4 products
3. **Buyer Login** → Place 2-3 orders
4. **Seller Login** → Book transport for orders
5. **Transport Login** → View all bookings
6. **Admin Login** → See overview of all activities

### Verification Points
- ✅ Sellers can't login before admin approval
- ✅ Transport providers can't login before admin approval
- ✅ Buyers can register and login immediately
- ✅ Only approved sellers' products appear for buyers
- ✅ Orders appear in both buyer and seller dashboards
- ✅ Transport bookings appear in transport dashboard
- ✅ All stats update in real-time

## 🎯 Key Features Demonstrated

### Role-Based Access Control
- Each role has dedicated login/registration pages
- Different dashboards based on user role
- Approval workflow for sellers and transport

### Complete Marketplace Workflow
- Product lifecycle (add, edit, delete)
- Order management
- Transport booking system
- Real-time statistics

### LocalStorage Database Simulation
- CRUD operations on all entities
- Relationships between entities (orders → products → sellers)
- Status management (pending, approved, rejected)
- Session management

## 🌐 File Structure

```
marketplace/
├── index.html                    # Landing page
├── styles.css                    # All styles
├── app.js                        # Core JavaScript logic
├── admin-login.html             # Admin login
├── admin-dashboard.html         # Admin dashboard
├── seller-login.html            # Seller login
├── seller-register.html         # Seller registration
├── seller-dashboard.html        # Seller dashboard
├── buyer-login.html             # Buyer login
├── buyer-register.html          # Buyer registration
├── buyer-dashboard.html         # Buyer dashboard
├── transport-login.html         # Transport login
├── transport-register.html      # Transport registration
└── transport-dashboard.html     # Transport dashboard
```

## 💡 Tips

1. **Clear Data**: Open browser console and run `localStorage.clear()` to reset all data
2. **View Data**: Open browser console and run `console.log(localStorage)` to see all stored data
3. **Multiple Users**: Use different browser profiles or incognito windows to test multiple users simultaneously
4. **Image Upload**: Product images are converted to base64 and stored in LocalStorage

## 🎨 Customization

### Change Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    /* ... more variables */
}
```

### Change Admin Credentials
Edit the initialization in `app.js`:
```javascript
localStorage.setItem('adminCredentials', JSON.stringify({
    email: 'your-admin@email.com',
    password: 'your-password'
}));
```

## 🔒 Security Note

This is a **frontend simulation** for demonstration purposes only. In a real application:
- Never store passwords in plain text
- Use proper backend authentication
- Implement server-side validation
- Use secure database instead of LocalStorage
- Add encryption for sensitive data

## 🎉 Enjoy!

This project demonstrates a complete multi-role marketplace system using only frontend technologies. Perfect for learning purposes and understanding role-based workflows!

---

**Built with ❤️ using HTML, CSS, and JavaScript**
