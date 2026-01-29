const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');
const shoppingCartBtn = document.querySelector('#shopping-cart');
const shoppingCartModal = document.getElementById('shopping-cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartItemCountElement = document.getElementById('cart-item-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Login Modal Elements
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const loginModal = document.getElementById('login-modal');
const closeLoginBtn = document.getElementById('close-login');
const loginForm = document.getElementById('login-form');
const menuDropdown = document.getElementById('menu-dropdown');
const userInfo = document.getElementById('user-info');
const username = document.getElementById('username');

let cart = [];
let currentUser = null;

function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price: parseInt(price), quantity: 1 });
    }
    updateCart();
    showCart();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
    if (cart.length === 0) closeCart();
}

function updateQuantity(name, change) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-container">
                <p class="empty-cart">Keranjang Anda Kosong</p>
                <p class="empty-cart-desc">Belum ada item yang ditambahkan. Silakan pilih menu untuk memulai pesanan.</p>
            </div>
        `;
        updateCartBadge();
        return;
    }

    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="item-info">
                    <p class="item-name">${item.name}</p>
                    <p class="item-price">${formatCurrency(item.price)}</p>
                    <div class="item-controls">
                        <button onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                </div>
                <button class="btn-remove" onclick="removeFromCart('${item.name}')">✕</button>
            </div>
        `;
    });

    cartTotalElement.textContent = formatCurrency(total);
    updateCartBadge();
    
    // Update item count in header
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItemCountElement.textContent = totalItems + ' item' + (totalItems !== 1 ? '' : '');
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    let badge = document.querySelector('.cart-badge');
    
    if (totalItems > 0) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            shoppingCartBtn.appendChild(badge);
        }
        badge.textContent = totalItems;
    } else {
        if (badge) badge.remove();
    }
}

function showCart() {
    shoppingCartModal.classList.add('active');
}

function closeCart() {
    shoppingCartModal.classList.remove('active');
}

// Login Functions
function showLoginModal() {
    loginModal.classList.add('active');
    menuDropdown.classList.remove('active');
}

function closeLoginModal() {
    loginModal.classList.remove('active');
}

function showLoginMenu() {
    if (currentUser) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'flex';
        userInfo.style.display = 'flex';
        username.textContent = currentUser;
    } else {
        loginBtn.style.display = 'flex';
        logoutBtn.style.display = 'none';
        userInfo.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('user');
    showLoginMenu();
    menuDropdown.classList.remove('active');
    alert('Anda telah logout!');
}

// Hamburger menu toggle
hamburger.addEventListener('click', (e) => {
    e.preventDefault();
    menuDropdown.classList.toggle('active');
});

// Login button click
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showLoginModal();
});

// Close login modal
closeLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeLoginModal();
});

// Login form submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Validation
    if (!email) {
        alert('Email tidak boleh kosong!');
        return;
    }
    if (!password) {
        alert('Password tidak boleh kosong!');
        return;
    }
    if (!email.includes('@')) {
        alert('Email tidak valid!');
        return;
    }
    
    currentUser = email.split('@')[0]; // Ambil username dari email
    localStorage.setItem('user', currentUser);
    alert(`Login berhasil! Selamat datang ${currentUser}`);
    closeLoginModal();
    loginForm.reset();
    showLoginMenu();
});

// Logout button click
logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logout();
});

// Close login modal when clicking outside
loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeLoginModal();
    }
});

// Close menu dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !menuDropdown.contains(e.target)) {
        menuDropdown.classList.remove('active');
    }
});

// Load user from localStorage on page load
window.addEventListener('load', () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        currentUser = savedUser;
        showLoginMenu();
    }
});

shoppingCartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showCart();
});

closeCartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeCart();
});

shoppingCartModal.addEventListener('click', (e) => {
    if (e.target === shoppingCartModal) closeCart();
});

document.addEventListener('click', (e) => {
    if (!navbarNav.contains(e.target) && !hamburger.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
});

document.querySelectorAll('.navbar-nav a').forEach(link => {
    link.addEventListener('click', () => {
        navbarNav.classList.remove('active');
    });
});

window.addEventListener('scroll', () => {
    navbarNav.classList.remove('active');
});

document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        addToCart(name, price);
    });
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang kosong! Silakan tambahkan item terlebih dahulu.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const items = cart.map(item => `${item.name} x${item.quantity}`).join('\n');
    
    const message = `RINGKASAN PESANAN\n\n${items}\n\n---\nJumlah Item: ${itemCount}\nTotal: ${formatCurrency(total)}\n\nTerima kasih telah memesan!`;
    
    alert(message);
    
    cart = [];
    updateCart();
    closeCart();
});