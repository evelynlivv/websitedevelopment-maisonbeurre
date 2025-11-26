/* 
    Maison Beurre - Complete Logic
    Fixed: All images use LOCAL filenames (no links)
*/

// --- 1. DATA: Product Catalogue (UPDATED TO LOCAL FILES) ---
// Pastikan file-file gambar ini ada di folder Anda, atau sesuaikan namanya.
// --- 1. DATA: Product Catalogue ---
const products = [
    // === KATEGORI BREAD (Menggunakan gambar bread yang Anda punya) ===
    { id: 1, name: "Sourdough Country", category: "bread", price: 12.00, img: "assets/sourdoughcountry.jpg", desc: "Naturally fermented, crispy crust." },
    { id: 2, name: "Parisian Baguette", category: "bread", price: 9.00, img: "assets/parisianbaquette.jpg", desc: "Traditional French recipe." },
    { id: 3, name: "Rustic Loaf", category: "bread", price: 10.50, img: "assets/rusticloaf.jfif", desc: "Packed with grains and flavor." },
    { id: 4, name: "Ciabatta", category: "bread", price: 8.00, img: "assets/ciabatta.jfif", desc: "Italian white bread, perfect for panini." }, 
    { id: 5, name: "Rye Bread", category: "bread", price: 11.00, img: "assets/ryebread.jfif", desc: "Dense, dark and flavorful." },
    { id: 6, name: "Artisan Sourdough", category: "bread", price: 11.00, img: "assets/artisansourdough.jfif", desc: "Dense, dark and flavorful." },

    // === KATEGORI PASTRY ===
    // (Saya pasang 'bread1.png' sementara agar gambar MUNCUL. Silakan ganti dengan nama file pastry asli Anda nanti)
    { id: 7, name: "Butter Croissant", category: "pastry", price: 4.50, img: "assets/buttercroissant.jpg", desc: "Classic flaky butter croissant." },
    { id: 8, name: "Pain au Chocolat", category: "pastry", price: 5.50, img: "assets/painchocolate.jpg", desc: "Filled with dark Belgian chocolate." },
    { id: 9, name: "Almond Croissant", category: "pastry", price: 6.00, img: "assets/almondcroissant.jfif", desc: "Topped with almond cream and slices." },
    { id: 10, name: "Danish Pastry", category: "pastry", price: 5.00, img: "assets/danish.jfif", desc: "Fruit filled sweet pastry." },
    { id: 11, name: "Cinnamon Roll", category: "pastry", price: 4.00, img: "assets/cinamon.jfif", desc: "Spiced cinnamon swirl with glaze." },

    // === KATEGORI CAKE ===
    // (Saya pasang 'bread.png' sementara agar gambar MUNCUL. Silakan ganti dengan nama file cake asli Anda nanti)
    { id: 12, name: "Berry Cheesecake", category: "cake", price: 62.00, img: "assets/berrycake.jfif", desc: "Cream cheese with fresh berries." },
    { id: 13, name: "Chocolate Layer", category: "cake", price: 58.00, img: "assets/chococake.jfif", desc: "Decadent dark chocolate layers." },
    { id: 14, name: "Raspberry Tart", category: "cake", price: 40.00, img: "assets/rasberrytart.jfif", desc: "Fresh raspberries on custard." },
    { id: 15, name: "Tiramisu", category: "cake", price: 45.00, img: "assets/tiramisu.jfif", desc: "Coffee flavoured Italian dessert." },
    { id: 16, name: "Lemon Meringue", category: "cake", price: 38.00, img: "assets/lemonpie.jfif", desc: "Zesty lemon with fluffy meringue." }
];

// Slider (Home Header)
let slideIndex = 0;
let slideInterval;

// Carousel (3D Bestsellers)
let carouselIndex = 2; // Start at center item
let carouselInterval;  // Timer for auto-play

// --- 3. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // A. Check Login Status
    const loginSection = document.getElementById('login-section');
    if (loginSection) {
        if (localStorage.getItem('isLoggedIn') === 'true') {
            loginSection.style.display = 'none';
            document.getElementById('main-content').style.display = 'block';
            
            // Start Home Animations
            initSlider();       // Top Header Slider
            initCarousel();     // 3D Carousel Auto-Play
        }
    }

    // B. Load Catalogue (if on catalogue page)
    const grid = document.getElementById('product-grid');
    if (grid) {
        renderProducts(products);
    }

    // C. Load Checkout (if on checkout page)
    const orderContainer = document.getElementById('order-items-container');
    if (orderContainer) {
        renderCheckout();
    }
});

// --- 4. LOGIN LOGIC ---
function validateLogin() {
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    
    let valid = true;

    // Validate Name
    if (name.length < 2) {
        errName.textContent = "Name is required.";
        errName.style.display = "block";
        valid = false;
    } else {
        errName.style.display = "none";
    }

    // Validate Email
    if (!email.includes('@')) {
        errEmail.textContent = "Valid email is required.";
        errEmail.style.display = "block";
        valid = false;
    } else {
        errEmail.style.display = "none";
    }

    // Success Logic
    if (valid) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        initSlider();
        // Prevent default form submission just in case
        return false;
    }
}

// --- 5. HEADER SLIDER LOGIC ---
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    // Clear existing to avoid duplicates
    if (slideInterval) clearInterval(slideInterval);

    slideInterval = setInterval(() => {
        setSlide((slideIndex + 1) % slides.length);
    }, 4000); // 4 Seconds for main header
}

function setSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if(slides.length === 0) return;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slideIndex = index;
    slides[slideIndex].classList.add('active');
    if(dots[slideIndex]) dots[slideIndex].classList.add('active');
}

// --- 6. 3D CAROUSEL LOGIC (AUTO-PLAY) ---
function initCarousel() {
    // 1. Set initial positions
    updateCarousel3D();

    // 2. Start Auto-Play (2 seconds)
    startCarouselAutoPlay();

    // 3. Pause on Hover
    const container = document.querySelector('.carousel-section');
    if (container) {
        container.addEventListener('mouseenter', stopCarouselAutoPlay);
        container.addEventListener('mouseleave', startCarouselAutoPlay);
    }
}

function startCarouselAutoPlay() {
    if (carouselInterval) clearInterval(carouselInterval);
    carouselInterval = setInterval(() => {
        moveCarousel(1);
    }, 2000); // 2 Seconds speed
}

function stopCarouselAutoPlay() {
    if (carouselInterval) clearInterval(carouselInterval);
}

function moveCarousel(direction) {
    const items = document.querySelectorAll('.c-item');
    if(items.length === 0) return;
    
    const total = items.length;
    carouselIndex += direction;

    // Loop Logic
    if (carouselIndex < 0) carouselIndex = total - 1;
    if (carouselIndex >= total) carouselIndex = 0;

    updateCarousel3D();
}

function jumpCarousel(index) {
    carouselIndex = index;
    updateCarousel3D();
    // Reset timer to avoid immediate double-jump
    stopCarouselAutoPlay();
    startCarouselAutoPlay();
}

function updateCarousel3D() {
    const items = document.querySelectorAll('.c-item');
    const dots = document.querySelectorAll('.c-dot');
    
    if(items.length === 0) return;

    // Reset basics
    items.forEach(item => item.className = 'c-item');
    dots.forEach(d => d.classList.remove('active'));

    // Set Active Dot
    if(dots[carouselIndex]) dots[carouselIndex].classList.add('active');

    // 3D Logic
    const total = items.length;
    const center = carouselIndex;
    const right = (center + 1) % total;
    const farRight = (center + 2) % total;
    const left = (center - 1 + total) % total;
    const farLeft = (center - 2 + total) % total;

    // Add classes
    items[center].classList.add('center');
    items[left].classList.add('left');
    items[right].classList.add('right');
    items[farLeft].classList.add('far-left');
    items[farRight].classList.add('far-right');
    
    // Hide others
    items.forEach((item, idx) => {
        if (![center, left, right, farLeft, farRight].includes(idx)) {
            item.classList.add('hidden');
        }
    });
}

// --- 7. CATALOGUE & CART LOGIC ---
function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = "";
    
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${item.img}" class="prod-img" alt="${item.name}">
            <div class="prod-title">${item.name}</div>
            <div class="prod-desc">${item.desc}</div>
            <div class="prod-footer">
                <span>RM ${item.price.toFixed(2)}</span>
                <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(cat, btn) {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');

    if (cat === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === cat);
        renderProducts(filtered);
    }
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const badges = document.querySelectorAll('#cart-count');
    badges.forEach(b => b.textContent = count);
}

function addToCart(id) {
    let cart = getCart();
    const product = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(product.name + " added to cart!");
}

function directOrder(name, price, img) {
    let cart = getCart();
    let product = products.find(p => p.name === name);
    
    if (!product) {
        product = { id: Date.now(), name: name, price: price, img: img, qty: 1 };
        cart.push(product);
    } else {
        const existing = cart.find(c => c.id === product.id);
        if (existing) existing.qty++;
        else cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    window.location.href = "checkout.html";
}

// --- 8. CHECKOUT LOGIC ---
function renderCheckout() {
    const cart = getCart();
    const container = document.getElementById('order-items-container');
    if (!container) return;
    container.innerHTML = "";
    
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p style='color:#666'>Your cart is empty.</p>";
    } else {
        cart.forEach((item, index) => {
            subtotal += item.price * item.qty;
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <img src="${item.img}" class="cart-thumb">
                <div class="cart-details">
                    <span class="cart-name">${item.name}</span>
                    <span class="cart-price">RM ${item.price.toFixed(2)}</span>
                </div>
                <div class="qty-ctrl">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>
            `;
            container.appendChild(row);
        });
    }

    const shipping = cart.length > 0 ? 5.00 : 0;
    const total = subtotal + shipping;

    document.getElementById('sum-subtotal').textContent = "RM " + subtotal.toFixed(2);
    document.getElementById('sum-total').textContent = "RM " + total.toFixed(2);
}

function updateQty(index, change) {
    let cart = getCart();
    cart[index].qty += change;
    
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCheckout();
    updateCartCount();
}

/* --- FR006: CHECKOUT DYNAMIC UI --- */

function setFulfillment(type, btn) {
    // Update Button Active State
    if (btn) {
        const btns = document.querySelectorAll('#fulfill-toggles .toggle-btn');
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    const content = document.getElementById('fulfillment-content');
    if (!content) return;

    if (type === 'delivery') {
        content.innerHTML = `
            <div class="row">
                <input type="text" placeholder="Street, Building, Number" class="input-dark full-width">
            </div>
            <div class="row">
                <div class="col"><input type="text" placeholder="State / Province" class="input-dark"></div>
                <div class="col"><input type="text" placeholder="Postal Code" class="input-dark"></div>
            </div>`;
    } else if (type === 'pickup') {
        // Dropdown Mall Jakarta
        content.innerHTML = `
            <p style="margin-bottom:10px; color:#aaa; font-size: 0.8rem;">SELECT PICKUP LOCATION:</p>
            <select class="input-dark full-width" style="margin-bottom:15px;">
                <option value="" disabled selected>Select Outlet</option>
                <option>Senopati Store (HQ), Jakarta Selatan</option>
                <option>Grand Indonesia, Jakarta Pusat</option>
                <option>Plaza Senayan, Jakarta Selatan</option>
                <option>Pacific Place, Jakarta Selatan</option>
                <option>Pondok Indah Mall 3, Jakarta Selatan</option>
            </select>
            <p style="margin-bottom:10px; color:#aaa; font-size: 0.8rem;">PICKUP TIME:</p>
            <input type="time" class="input-dark full-width">
`;
    } else {
        content.innerHTML = `
            <p style="margin-bottom:10px; color:#aaa; font-size: 0.8rem;">PRE-ORDER DATE:</p>
            <input type="date" class="input-dark full-width">
        `;
    }
}

function setPayment(type, btn) {
    // Update Button Active State
    if (btn) {
        const btns = document.querySelectorAll('#payment-toggles .toggle-btn');
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    const content = document.getElementById('payment-content');
    if (!content) return;

    if (type === 'wallet') {
        // Dropdown E-Wallet
        content.innerHTML = `
            <p style="margin-bottom:10px; color:#aaa; font-size: 0.8rem;">SELECT E-WALLET:</p>
            <select class="input-dark full-width">
                <option value="gopay">GoPay</option>
                <option value="shopeepay">ShopeePay</option>
                <option value="ovo">OVO</option>
                <option value="dana">DANA</option>
            </select>
        `;
    } else if (type === 'bank') {
        // Dropdown Virtual Account
        content.innerHTML = `
            <p style="margin-bottom:10px; color:#aaa; font-size: 0.8rem;">SELECT BANK:</p>
            <select class="input-dark full-width">
                <option>BCA VIRTUAL ACCOUNT 08792293992</option>
                <option>MANDIRI VIRTUAL ACCOUNT 082038737</option>
            </select>
        `;
    } else if (type === 'cod') {
        content.innerHTML = `
            <p style="font-size: 0.9em; color: #d4af37; margin-top: 10px;">
                Please ensure you have the exact amount upon delivery.
            </p>`;
    }
}

// Panggil default payment saat halaman load
document.addEventListener('DOMContentLoaded', () => {
    // ... kode inisialisasi lainnya ...
    
    // Inisialisasi awal payment form (Default: E-Wallet)
    const paymentContent = document.getElementById('payment-content');
    if(paymentContent) setPayment('wallet', null);
});