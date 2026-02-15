// Initialize LocalStorage with default data
function initializeStorage() {
    if (!localStorage.getItem('sellers')) {
        localStorage.setItem('sellers', JSON.stringify([]));
    }
    if (!localStorage.getItem('buyers')) {
        localStorage.setItem('buyers', JSON.stringify([]));
    }
    if (!localStorage.getItem('transports')) {
        localStorage.setItem('transports', JSON.stringify([]));
    }
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify([]));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }
    if (!localStorage.getItem('bookings')) {
        localStorage.setItem('bookings', JSON.stringify([]));
    }
    
    // Initialize admin credentials if not exists (SECURE - only set once)
    // Initialize or Update admin credentials
    // forcing update to user's requested credentials
    localStorage.setItem('adminCredentials', JSON.stringify({
        email: 'kathir2735@gmail.com',
        password: '27032005iamkr27@'
    }));
    
    // Initialize session check
    if (!localStorage.getItem('sessionActive')) {
        localStorage.setItem('sessionActive', 'false');
    }
}

// Call initialization
initializeStorage();

// Utility Functions
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('sessionActive', 'true');
    localStorage.setItem('lastActivity', new Date().toISOString());
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
    localStorage.setItem('sessionActive', 'false');
    localStorage.removeItem('lastActivity');
}

// Check if user session is active and redirect accordingly
function checkAndRedirectSession() {
    const sessionActive = localStorage.getItem('sessionActive') === 'true';
    const currentUser = getCurrentUser();
    
    if (sessionActive && currentUser) {
        const currentPage = window.location.pathname.split('/').pop();
        
        // Don't redirect if already on the correct dashboard
        const dashboardPages = ['admin-dashboard.html', 'seller-dashboard.html', 'buyer-dashboard.html', 'transport-dashboard.html'];
        if (dashboardPages.includes(currentPage)) {
            return;
        }
        
        // Redirect to appropriate dashboard based on role
        switch(currentUser.role) {
            case 'admin':
                if (currentPage !== 'admin-dashboard.html') {
                    window.location.href = 'admin-dashboard.html';
                }
                break;
            case 'seller':
                if (currentPage !== 'seller-dashboard.html') {
                    window.location.href = 'seller-dashboard.html';
                }
                break;
            case 'buyer':
                if (currentPage !== 'buyer-dashboard.html') {
                    window.location.href = 'buyer-dashboard.html';
                }
                break;
            case 'transport':
                if (currentPage !== 'transport-dashboard.html') {
                    window.location.href = 'transport-dashboard.html';
                }
                break;
        }
    }
}

// Update last activity timestamp
function updateActivity() {
    if (localStorage.getItem('sessionActive') === 'true') {
        localStorage.setItem('lastActivity', new Date().toISOString());
    }
}

function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.auth-box') || document.querySelector('.dashboard-content');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        setTimeout(() => alertDiv.remove(), 3000);
    }
}

// Seller Functions
function registerSeller(data) {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    
    // Check if email already exists
    if (sellers.some(s => s.email === data.email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    const seller = {
        id: generateId(),
        name: data.name,
        email: data.email,
        password: data.password,
        businessName: data.businessName,
        phone: data.phone,
        address: data.address,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    sellers.push(seller);
    localStorage.setItem('sellers', JSON.stringify(sellers));
    
    return { success: true, message: 'Registration successful! Admin will verify your registration, then you can login.' };
}

function loginSeller(email, password) {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    const seller = sellers.find(s => s.email === email && s.password === password);
    
    if (!seller) {
        return { success: false, message: 'Invalid credentials' };
    }
    
    if (seller.status !== 'approved') {
        return { success: false, message: 'Your account is pending admin approval' };
    }
    
    setCurrentUser({ ...seller, role: 'seller' });
    return { success: true, message: 'Login successful' };
}

function getSellerById(id) {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    return sellers.find(s => s.id === id);
}

function getAllSellers() {
    return JSON.parse(localStorage.getItem('sellers'));
}

function deleteSeller(id) {
    let sellers = JSON.parse(localStorage.getItem('sellers'));
    const initialLength = sellers.length;
    sellers = sellers.filter(s => s.id !== id);
    
    if (sellers.length !== initialLength) {
        localStorage.setItem('sellers', JSON.stringify(sellers));
        return { success: true, message: 'Seller deleted successfully' };
    }
    return { success: false, message: 'Seller not found' };
}

// Buyer Functions
function registerBuyer(data) {
    const buyers = JSON.parse(localStorage.getItem('buyers'));
    
    // Check if email already exists
    if (buyers.some(b => b.email === data.email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    const buyer = {
        id: generateId(),
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        address: data.address,
        createdAt: new Date().toISOString()
    };
    
    buyers.push(buyer);
    localStorage.setItem('buyers', JSON.stringify(buyers));
    
    return { success: true, message: 'Registration successful! You can now login.' };
}

function loginBuyer(email, password) {
    const buyers = JSON.parse(localStorage.getItem('buyers'));
    const buyer = buyers.find(b => b.email === email && b.password === password);
    
    if (!buyer) {
        return { success: false, message: 'Invalid credentials' };
    }
    
    setCurrentUser({ ...buyer, role: 'buyer' });
    return { success: true, message: 'Login successful' };
}

// Transport Functions
function registerTransport(data) {
    const transports = JSON.parse(localStorage.getItem('transports'));
    
    // Check if email already exists
    if (transports.some(t => t.email === data.email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    const transport = {
        id: generateId(),
        name: data.name,
        email: data.email,
        password: data.password,
        companyName: data.companyName,
        phone: data.phone,
        vehicleType: data.vehicleType,
        vehicleNumber: data.vehicleNumber,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    transports.push(transport);
    localStorage.setItem('transports', JSON.stringify(transports));
    
    return { success: true, message: 'Registration successful! Admin will verify your registration, then you can login.' };
}

function loginTransport(email, password) {
    const transports = JSON.parse(localStorage.getItem('transports'));
    const transport = transports.find(t => t.email === email && t.password === password);
    
    if (!transport) {
        return { success: false, message: 'Invalid credentials' };
    }
    
    if (transport.status !== 'approved') {
        return { success: false, message: 'Your account is pending admin approval' };
    }
    
    setCurrentUser({ ...transport, role: 'transport' });
    return { success: true, message: 'Login successful' };
}

function getTransportById(id) {
    const transports = JSON.parse(localStorage.getItem('transports'));
    return transports.find(t => t.id === id);
}

function getAllTransports() {
    return JSON.parse(localStorage.getItem('transports'));
}

function deleteTransport(id) {
    let transports = JSON.parse(localStorage.getItem('transports'));
    const initialLength = transports.length;
    transports = transports.filter(t => t.id !== id);
    
    if (transports.length !== initialLength) {
        localStorage.setItem('transports', JSON.stringify(transports));
        return { success: true, message: 'Transport provider deleted successfully' };
    }
    return { success: false, message: 'Transport provider not found' };
}

// Admin Functions
function loginAdmin(email, password) {
    const adminCreds = JSON.parse(localStorage.getItem('adminCredentials'));
    
    if (email === adminCreds.email && password === adminCreds.password) {
        setCurrentUser({ email, role: 'admin' });
        return { success: true, message: 'Login successful' };
    }
    
    return { success: false, message: 'Invalid admin credentials' };
}

function getPendingSellers() {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    return sellers.filter(s => s.status === 'pending');
}

function getPendingTransports() {
    const transports = JSON.parse(localStorage.getItem('transports'));
    return transports.filter(t => t.status === 'pending');
}

function approveSeller(id) {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    const seller = sellers.find(s => s.id === id);
    if (seller) {
        seller.status = 'approved';
        localStorage.setItem('sellers', JSON.stringify(sellers));
        return true;
    }
    return false;
}

function rejectSeller(id) {
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    const seller = sellers.find(s => s.id === id);
    if (seller) {
        seller.status = 'rejected';
        localStorage.setItem('sellers', JSON.stringify(sellers));
        return true;
    }
    return false;
}

function approveTransport(id) {
    const transports = JSON.parse(localStorage.getItem('transports'));
    const transport = transports.find(t => t.id === id);
    if (transport) {
        transport.status = 'approved';
        localStorage.setItem('transports', JSON.stringify(transports));
        return true;
    }
    return false;
}

function rejectTransport(id) {
    const transports = JSON.parse(localStorage.getItem('transports'));
    const transport = transports.find(t => t.id === id);
    if (transport) {
        transport.status = 'rejected';
        localStorage.setItem('transports', JSON.stringify(transports));
        return true;
    }
    return false;
}

function getAllProducts() {
    return JSON.parse(localStorage.getItem('products'));
}

function getAllOrders() {
    return JSON.parse(localStorage.getItem('orders'));
}

// Product Functions
function addProduct(data, sellerId) {
    const products = JSON.parse(localStorage.getItem('products'));
    
    const product = {
        id: generateId(),
        sellerId: sellerId,
        name: data.name,
        price: parseFloat(data.price),
        description: data.description,
        image: data.image,
        createdAt: new Date().toISOString()
    };
    
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
    
    return { success: true, message: 'Product added successfully', product };
}

function updateProduct(productId, data) {
    const products = JSON.parse(localStorage.getItem('products'));
    const index = products.findIndex(p => p.id === productId);
    
    if (index !== -1) {
        products[index] = {
            ...products[index],
            name: data.name,
            price: parseFloat(data.price),
            description: data.description,
            image: data.image || products[index].image
        };
        localStorage.setItem('products', JSON.stringify(products));
        return { success: true, message: 'Product updated successfully' };
    }
    
    return { success: false, message: 'Product not found' };
}

function deleteProduct(productId) {
    const products = JSON.parse(localStorage.getItem('products'));
    const filtered = products.filter(p => p.id !== productId);
    localStorage.setItem('products', JSON.stringify(filtered));
    return { success: true, message: 'Product deleted successfully' };
}

function getProductsBySeller(sellerId) {
    const products = JSON.parse(localStorage.getItem('products'));
    return products.filter(p => p.sellerId === sellerId);
}

function getApprovedProducts() {
    const products = JSON.parse(localStorage.getItem('products'));
    const sellers = JSON.parse(localStorage.getItem('sellers'));
    
    // Only return products from approved sellers
    return products.filter(product => {
        const seller = sellers.find(s => s.id === product.sellerId);
        return seller && seller.status === 'approved';
    });
}

function getProductById(id) {
    const products = JSON.parse(localStorage.getItem('products'));
    return products.find(p => p.id === id);
}

// Order Functions
function placeOrder(productId, buyerId, quantity = 1) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    const product = getProductById(productId);
    
    if (!product) {
        return { success: false, message: 'Product not found' };
    }
    
    const order = {
        id: generateId(),
        productId: productId,
        buyerId: buyerId,
        sellerId: product.sellerId,
        quantity: quantity,
        totalPrice: product.price * quantity,
        status: 'pending',
        transportBooked: false,
        createdAt: new Date().toISOString()
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    return { success: true, message: 'Order placed successfully', order };
}

function getOrdersBySeller(sellerId) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    return orders.filter(o => o.sellerId === sellerId);
}

function getOrdersByBuyer(buyerId) {
    const orders = JSON.parse(localStorage.getItem('orders'));
    return orders.filter(o => o.buyerId === buyerId);
}

// Booking Functions
function bookTransport(orderId, transportId, sellerId) {
    const bookings = JSON.parse(localStorage.getItem('bookings'));
    const orders = JSON.parse(localStorage.getItem('orders'));
    
    const order = orders.find(o => o.id === orderId);
    if (!order) {
        return { success: false, message: 'Order not found' };
    }
    
    if (order.transportBooked) {
        return { success: false, message: 'Transport already booked for this order' };
    }
    
    const booking = {
        id: generateId(),
        orderId: orderId,
        transportId: transportId,
        sellerId: sellerId,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Update order status
    order.transportBooked = true;
    localStorage.setItem('orders', JSON.stringify(orders));
    
    return { success: true, message: 'Transport booked successfully', booking };
}

function getBookingsByTransport(transportId) {
    const bookings = JSON.parse(localStorage.getItem('bookings'));
    return bookings.filter(b => b.transportId === transportId);
}

function getApprovedTransports() {
    const transports = JSON.parse(localStorage.getItem('transports'));
    return transports.filter(t => t.status === 'approved');
}

// Image handling
function handleImageUpload(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve('https://via.placeholder.com/400x300?text=Product+Image');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Logout function
function logout() {
    clearCurrentUser();
    window.location.href = 'index.html';
}

// Premium Toast Notification System
function showToast(message, type = 'success') {
    // Create toast container if it doesn't exist
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    // Icon mapping
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

// Backward compatibility with showAlert
function showAlert(message, type = 'success') {
    showToast(message, type);
}

// Loading Spinner Functions
function showLoading() {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.id = 'globalSpinner';
    spinner.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(spinner);
}

function hideLoading() {
    const spinner = document.getElementById('globalSpinner');
    if (spinner) {
        spinner.remove();
    }
}

// Search and Filter Functions
function searchInTable(searchTerm, tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const rows = table.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    searchTerm = searchTerm.toLowerCase();
    
    for (let row of rows) {
        let text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    }
}

function filterProducts(criteria, products) {
    if (!criteria || criteria === 'all') return products;
    
    return products.filter(product => {
        switch(criteria) {
            case 'low-price':
                return product.price < 1000;
            case 'mid-price':
                return product.price >= 1000 && product.price < 5000;
            case 'high-price':
                return product.price >= 5000;
            default:
                return true;
        }
    });
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
