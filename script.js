// ============================================
// PURE JAVASCRIPT - NO FRAMEWORKS
// ============================================
// Product Data
const products = [
    {
        id: 'p1',
        title: 'Hand-Painted Cobalt Vase',
        price: '₹1,499',
        category: 'Pottery',
        location: 'Jaipur, India',
        image: 'https://images.meesho.com/images/products/413210378/5fnis_512.avif?width=512',
        material: 'Local Clay',
        artisan: 'Meera Bai',
        rating: 4.8,
        story: 'Meera resides in the outskirts of Jaipur. She started at age 12, watching her grandfather mix cobalt pigments. Today, she is one of the few who still uses natural vegetable dyes.'
    },
    {
        id: 'p2',
        title: 'Lotus Silk Scarf',
        price: '₹2,100',
        category: 'Textiles',
        location: 'Vietnam',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp4E-8GL11PbgGmEU3wJ060uHw7_qO7Bk5xQ&s',
        artisan: 'Nguyen Thanh',
        rating: 4.5,
        story: 'Fine lotus silk weaving practiced by village women. Each scarf takes multiple hours to refine and soften.'
    },
    {
        id: 'p3',
        title: 'Handwoven Bamboo Basket',
        price: '₹799',
        category: 'Handicraft',
        location: 'Assam',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnXw2QO9NYwyq9jFEepzS7KrPL6FsCtooweA&s',
        artisan: 'Anika Devi',
        rating: 4.2,
        story: 'Hand-woven bamboo basket made in Assam. Lightweight and durable; ideal for storage and decor.'
    },
    {
        id: 'p4',
        title: 'Block-Printed Cotton Kurta',
        price: '₹1,199',
        category: 'Textiles',
        location: 'Rajasthan',
        image: 'https://www.ethnicrajasthan.com/cdn/shop/files/campchildren552_d3feec8a-a85d-4c0f-b927-6467fd14d17c.jpg?v=1730722598&width=2048',
        artisan: 'Suresh Patel',
        rating: 4.6,
        story: 'Traditional block printing techniques using natural dyes passed down through generations.'
    },
    {
        id: 'p5',
        title: 'Copper Engraved Tea Set',
        price: '₹2,799',
        category: 'Metalwork',
        location: 'Pratapgarh',
        image: 'https://www.amalfieeceramics.com/cdn/shop/files/KansaBrassTeapot-3_e4478eaf-6744-4f46-9ad5-b8634597e82d_1800x1800.jpg?v=1719650901',
        artisan: 'Ramesh Kulkarni',
        rating: 4.9,
        story: 'Hand-etched patterns inspired by local temple motifs. Each piece is polished by hand.'
    },
    {
        id: 'p6',
        title: 'Terracotta Table Lamp',
        price: '₹1,350',
        category: 'Ceramics',
        location: 'Kolkata',
        image: 'https://rukminim2.flixcart.com/image/832/832/l44hyfk0/table-lamp/o/5/c/traditional-terracotta-table-lamp-foziqtl-06202241-foziq-original-imagf3kgyuvvsngg.jpeg?q=70&crop=false',
        artisan: 'Sabitri Sen',
        rating: 4.3,
        story: 'Hand-sculpted motifs before firing. The warm light brings a homely touch to modern interiors.'
    },
    {
        id: 'p7',
        title: 'Wooden Toy Set',
        price: '₹649',
        category: 'Woodcraft',
        location: 'Karnataka',
        image: 'https://storeassets.im-cdn.com/media-manager/channapatnatoysin/280eU8ASIK3BTw3yHkER_channapatna%20toys%20banner%2015_1210x731_webp.jpg',
        artisan: 'Raghu Kumar',
        rating: 4.4,
        story: 'Lacquered wooden toys using vegetable dyes. Safe for children and built to last.'
    },
    {
        id: 'p8',
        title: 'Banarasi Brocade Potli',
        price: '₹1,299',
        category: 'Textiles',
        location: 'Varanasi',
        image: 'https://utsarees.in/cdn/shop/files/WhatsAppImage2024-02-19at12.26.35_f9886def.jpg?v=1766146629&width=1080',
        artisan: 'Farzana Banu',
        rating: 4.7,
        story: 'Intricate zari patterns onto brocade. Each potli is a small celebration of heritage weaving.'
    }
];

// State
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let currentProductId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    attachEventListeners();
    updateCartUI();
});

// Render products
function renderProducts(items = products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(p => `
        <div class="product-card" onclick="openProductModal('${p.id}')">
            <img src="${p.image}" alt="${p.title}" class="product-image" loading="lazy">
            <div class="product-details">
                <div class="product-category">${p.category}</div>
                <div class="product-title">${p.title}</div>
                <div class="product-artisan">By ${p.artisan}</div>
                <div class="product-price">${p.price}</div>
                <div class="product-rating">⭐ ${p.rating}/5</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart('${p.id}')">Add</button>
                    <button class="btn btn-success" onclick="event.stopPropagation(); checkout('${p.id}')">Buy</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Modal Functions
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    currentProductId = id;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.title;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalRating').textContent = `By ${product.artisan} | ⭐ ${product.rating}/5`;
    document.getElementById('modalStory').textContent = product.story;
    
    document.getElementById('productModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function closeCart() {
    document.getElementById('cartModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Cart Functions
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    alert('Added to cart!');
    closeProductModal();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function renderCart() {
    const container = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #999;">Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '₹0';
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map(item => {
        const price = parseInt(item.price.replace(/[^0-9]/g, ''));
        const subtotal = price * item.quantity;
        total += subtotal;
        
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price}</div>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateQty('${item.id}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQty('${item.id}', 1)">+</button>
                </div>
                <button class="btn btn-secondary" style="padding: 0.4rem 0.75rem;" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
        `;
    }).join('');
    
    document.getElementById('cartTotal').textContent = '₹' + total;
}

function openCart() {
    renderCart();
    document.getElementById('cartModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    closeCart();
    
    const total = cart.reduce((sum, item) => {
        const price = parseInt(item.price.replace(/[^0-9]/g, ''));
        return sum + (price * item.quantity);
    }, 0);
    
    document.getElementById('checkoutTotal').textContent = '₹' + total;
    document.getElementById('checkoutModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function checkout(id) {
    // Quick checkout
    const product = products.find(p => p.id === id);
    const price = parseInt(product.price.replace(/[^0-9]/g, ''));
    document.getElementById('checkoutTotal').textContent = product.price;
    document.getElementById('checkoutModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeProductModal();
}

// Event Handlers
function handleLogin(event) {
    event.preventDefault();
    alert('Login feature (demo only - no backend)');
    closeLoginModal();
}

function handleCheckout(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const order = {
        id: 'ORD' + Date.now(),
        customer: formData.get('name'),
        email: formData.get('email'),
        items: cart.length > 0 ? cart : [{ title: 'Item', price: document.getElementById('checkoutTotal').textContent }],
        total: document.getElementById('checkoutTotal').textContent,
        payment: formData.get('payment'),
        date: new Date().toLocaleString()
    };
    
    console.log('Order placed:', order);
    alert(`Order placed successfully!\nOrder ID: ${order.id}\n\nThank you for your purchase!`);
    
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
}

// Search functionality
function filterProducts(query) {
    const q = query.toLowerCase();
    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.artisan.toLowerCase().includes(q) ||
        p.story.toLowerCase().includes(q)
    );
    renderProducts(filtered);
}

// Sort functionality
function sortProducts(type) {
    const sorted = [...products];
    
    switch(type) {
        case 'price-asc':
            sorted.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
                const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
                return priceA - priceB;
            });
            break;
        case 'price-desc':
            sorted.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
                const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
                return priceB - priceA;
            });
            break;
        case 'featured':
        default:
            break;
    }
    
    renderProducts(sorted);
}

// Attach event listeners
function attachEventListeners() {
    // Search
    const navSearch = document.getElementById('navSearch');
    const navSearchBtn = document.getElementById('navSearchBtn');
    
    if (navSearch) {
        navSearch.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') filterProducts(navSearch.value);
        });
    }
    
    if (navSearchBtn) {
        navSearchBtn.addEventListener('click', () => {
            filterProducts(navSearch.value);
        });
    }
    
    // Sort
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            sortProducts(e.target.value);
        });
    }
    
    // Buttons
    const cartBtn = document.getElementById('cartBtn');
    const loginBtn = document.getElementById('loginBtn');
    const sellBtn = document.getElementById('sellBtn');
    
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (loginBtn) loginBtn.addEventListener('click', () => {
        document.getElementById('loginModal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
    if (sellBtn) sellBtn.addEventListener('click', () => {
        alert('Seller feature coming soon!');
    });
    
    // Language selector
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            console.log('Language changed to:', e.target.value);
        });
    }
}

// Voice Search (basic)
const voiceBtn = document.getElementById('voiceBtn');
if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
        try {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SpeechRecognition) {
                alert('Voice search not supported in this browser');
                return;
            }
            
            const recognition = new SpeechRecognition();
            recognition.lang = 'en-US';
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('navSearch').value = transcript;
                filterProducts(transcript);
            };
            recognition.start();
        } catch (e) {
            console.error('Voice search error:', e);
        }
    });
}

// Image Search (basic)
const imageBtn = document.getElementById('imageBtn');
const imageInput = document.createElement('input');
imageInput.type = 'file';
imageInput.accept = 'image/*';

if (imageBtn) {
    imageBtn.addEventListener('click', () => {
        imageInput.click();
    });
    
    imageInput.addEventListener('change', () => {
        // Simple image search - just search for first product as demo
        if (imageInput.files.length > 0) {
            filterProducts(products[0].category);
        }
    });
}