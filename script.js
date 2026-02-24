// Data
const meals = [
    {
        id: 1,
        name: "Plov",
        category: "plov",
        price: 45000,
        image: "https://via.placeholder.com/300x200?text=Plov",
        rating: 4.8,
        reviews: 324,
        description: "Asaliy uzbek plov - osh, sabzi, go'sht va achchiq",
        ingredients: "Osh, sabzi, go'sht, piyoz, ziravorlar"
    },
    {
        id: 2,
        name: "Shu'rva",
        category: "shu'rva",
        price: 30000,
        image: "https://via.placeholder.com/300x200?text=Shurva",
        rating: 4.6,
        reviews: 215,
        description: "Mazali shu'rva - go'shtning hamda soybog'i bilan",
        ingredients: "Go'sht, soybog'i, piyoz, spiceslar"
    },
    {
        id: 3,
        name: "Kabob",
        category: "kabob",
        price: 40000,
        image: "https://via.placeholder.com/300x200?text=Kabob",
        rating: 4.9,
        reviews: 456,
        description: "Grilda pishirilgan go'shtni kabob",
        ingredients: "Go'sht, piyoz, spiceslar"
    },
    {
        id: 4,
        name: "Manti",
        category: "plov",
        price: 35000,
        image: "https://via.placeholder.com/300x200?text=Manti",
        rating: 4.7,
        reviews: 189,
        description: "Go'shtli pelmeni - manti",
        ingredients: "Un, go'sht, piyoz"
    },
    {
        id: 5,
        name: "Ayran",
        category: "ichimlik",
        price: 5000,
        image: "https://via.placeholder.com/300x200?text=Ayran",
        rating: 4.5,
        reviews: 312,
        description: "Tabiiy ayran - yaxshi quyadigan ichimlik",
        ingredients: "Yogurt, suv, tuz"
    },
    {
        id: 6,
        name: "Qahva",
        category: "ichimlik",
        price: 7000,
        image: "https://via.placeholder.com/300x200?text=Qahva",
        rating: 4.4,
        reviews: 267,
        description: "Issiq qahva - ertalab uchun eng yaxshi",
        ingredients: "Qahva tuzi, suv, shakar"
    }
];

// State
let cart = [];
let currentTheme = 'light';
let filteredMeals = meals;

// DOM Elements
const mealsGrid = document.getElementById('mealsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const themeToggle = document.getElementById('themeToggle');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const mealModal = document.getElementById('mealModal');
const closeModal = document.getElementById('closeModal');
const adminToggle = document.getElementById('adminToggle');
const adminPanel = document.getElementById('adminPanel');
const closeAdmin = document.getElementById('closeAdmin');
const adminTabBtns = document.querySelectorAll('.admin-tab-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMeals(meals);
    setupEventListeners();
    loadTheme();
});

// Render meals
function renderMeals(mealsToRender) {
    mealsGrid.innerHTML = mealsToRender.map(meal => `
        <div class="meal-card" onclick="openMealModal(${meal.id})">
            <div class="meal-card-img">
                <img src="${meal.image}" alt="${meal.name}">
                <div class="meal-badge">⭐ ${meal.rating}</div>
            </div>
            <div class="meal-card-body">
                <h3 class="meal-name">${meal.name}</h3>
                <div class="meal-rating">
                    <div class="stars">
                        ${'★'.repeat(Math.round(meal.rating))}${'☆'.repeat(5 - Math.round(meal.rating))}
                    </div>
                    <span class="rating-text">(${meal.reviews})</span>
                </div>
                <p class="meal-description">${meal.description}</p>
                <div class="meal-footer">
                    <span class="meal-price">${meal.price.toLocaleString()} so'm</span>
                    <button class="add-to-cart-btn" onclick="addToCart(event, ${meal.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(event, mealId) {
    event.stopPropagation();
    const meal = meals.find(m => m.id === mealId);
    const existingItem = cart.find(item => item.id === mealId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...meal, quantity: 1});
    }

    updateCart();
    showNotification(`${meal.name} savat'ga qo'shildi!`);
}

// Remove from cart
function removeFromCart(mealId) {
    cart = cart.filter(item => item.id !== mealId);
    updateCart();
}

// Update quantity
function updateQuantity(mealId, change) {
    const item = cart.find(item => item.id === mealId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(mealId);
        } else {
            updateCart();
        }
    }
}

// Update cart display
function updateCart() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = cart.length;
    cartTotal.textContent = `${total.toLocaleString()} so'm`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Savat bo\'sh</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} so'm</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="cart-remove" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Open meal modal
function openMealModal(mealId) {
    const meal = meals.find(m => m.id === mealId);
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <img src="${meal.image}" alt="${meal.name}" class="modal-meal-img">
        <h2 class="modal-meal-name">${meal.name}</h2>
        <div class="modal-meal-rating">
            <div class="stars">
                ${'★'.repeat(Math.round(meal.rating))}${'☆'.repeat(5 - Math.round(meal.rating))}
            </div>
            <span>(${meal.reviews} sharh)</span>
        </div>
        <p class="modal-meal-description">${meal.description}</p>
        <div class="modal-meal-info">
            <div class="info-item">
                <h4>Narx</h4>
                <p>${meal.price.toLocaleString()} so'm</p>
            </div>
            <div class="info-item">
                <h4>Reyting</h4>
                <p>${meal.rating}/5</p>
            </div>
        </div>
        <p><strong>Asosiylari:</strong> ${meal.ingredients}</p>
        <div class="modal-footer">
            <button class="modal-add-btn" onclick="addToCart(event, ${meal.id}); closeModalFunc()">
                <i class="fas fa-shopping-cart"></i> Savat'ga qo'sh
            </button>
            <button class="modal-close-btn" onclick="closeModalFunc()">Yopish</button>
        </div>
    `;
    
    mealModal.classList.add('active');
}

function closeModalFunc() {
    mealModal.classList.remove('active');
}

// Theme toggle
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    themeToggle.innerHTML = currentTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

// Filter meals
function filterMeals(category) {
    if (category === 'all') {
        filteredMeals = meals;
    } else {
        filteredMeals = meals.filter(meal => meal.category === category);
    }
    renderMeals(filteredMeals);
}

// Sort meals
function sortMeals(sortBy) {
    let sorted = [...filteredMeals];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            sorted.sort((a, b) => b.reviews - a.reviews);
    }
    
    renderMeals(sorted);
}

// Search meals
function searchMeals(query) {
    if (!query.trim()) {
        renderMeals(meals);
        return;
    }
    
    const results = meals.filter(meal =>
        meal.name.toLowerCase().includes(query.toLowerCase()) ||
        meal.description.toLowerCase().includes(query.toLowerCase())
    );
    
    renderMeals(results);
}

// Admin panel
function toggleAdminPanel() {
    adminPanel.classList.toggle('active');
}

function switchAdminTab(tabName) {
    document.querySelectorAll('.admin-tab-content').forEach(tab => {
        tab.style.display = 'none';
    });
    document.getElementById(tabName + 'Tab').style.display = 'block';
}

function addProduct() {
    const name = document.getElementById('productName').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const rating = parseFloat(document.getElementById('productRating').value);
    
    if (name && price && rating) {
        const newMeal = {
            id: meals.length + 1,
            name: name,
            category: 'custom',
            price: price,
            image: 'https://via.placeholder.com/300x200?text=' + name,
            rating: rating,
            reviews: 0,
            description: 'Custom taom',
            ingredients: 'Custom'
        };
        
        meals.push(newMeal);
        renderMeals(meals);
        showNotification('Taom qo\'shildi!');
        
        document.getElementById('productName').value = '';
        document.getElementById('productPrice').value = '';
        document.getElementById('productRating').value = '';
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Event listeners
function setupEventListeners() {
    // Cart
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    cartOverlay.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Theme
    themeToggle.addEventListener('click', toggleTheme);

    // Search
    searchInput.addEventListener('input', (e) => {
        searchMeals(e.target.value);
    });

    // Filter
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterMeals(e.target.dataset.filter);
        });
    });

    // Sort
    sortSelect.addEventListener('change', (e) => {
        sortMeals(e.target.value);
    });

    // Modal
    closeModal.addEventListener('click', closeModalFunc);
    mealModal.addEventListener('click', (e) => {
        if (e.target === mealModal) closeModalFunc();
    });

    // Admin
    adminToggle.addEventListener('click', toggleAdminPanel);
    closeAdmin.addEventListener('click', () => {
        adminPanel.classList.remove('active');
    });

    // Admin tabs
    adminTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            adminTabBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            switchAdminTab(e.target.dataset.tab);
        });
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModalFunc();
            cartSidebar.classList.remove('active');
            cartOverlay.classList.remove('active');
            adminPanel.classList.remove('active');
        }
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});