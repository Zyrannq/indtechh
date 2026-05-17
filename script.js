// 🔥 DATA PRODUK DENGAN KATA KUNCI GAMBAR & KETERANGAN SPESIFIKASI
const products = {
    laptop: [
        { id: 1, name: "ASUS ROG Strix G15 RTX 4060", price: 18500000, imgKeyword: "gaming-laptop", rating: 4.8, desc: "Processor AMD Ryzen 7, RAM 16GB DDR5, Storage 512GB SSD NVMe, Kartu Grafis NVIDIA GeForce RTX 4060 8GB, Layar 15.6 FHD 144Hz, Windows 11 Original. Garansi Resmi ASUS Indonesia 2 Tahun." },
        { id: 2, name: "MSI Katana GF66 RTX 3050", price: 14500000, imgKeyword: "laptop-msi", rating: 4.6, desc: "Processor Intel Core i7 Gen 12, RAM 8GB DDR4, Storage 512GB SSD, Grafis RTX 3050 4GB, Layar IPS 144Hz. Cocok untuk gaming kasual dan editing video ringan." },
        { id: 3, name: "Lenovo Legion 5 i7 RTX 3060", price: 21500000, imgKeyword: "legion-laptop", rating: 4.9, desc: "Processor Intel Core i7, RAM 16GB (2x8GB) DDR5, 1TB SSD NVMe, NVIDIA RTX 3060 6GB TGP 130W, Layar 15.6 WQHD IPS 165Hz 100% sRGB. Sistem pendingin Coldfront 3.0 ultra dingin." },
        { id: 4, name: "Acer Predator Helios 300", price: 19800000, imgKeyword: "acer-predator", rating: 4.7, desc: "Intel Core i7 Gen 12, RAM 16GB DDR5, 512GB SSD, RTX 3060, Layar QHD 165Hz. Memiliki tombol turbo overclocking instan dan kipas logam AeroBlade 3D Generasi ke-5." },
        { id: 5, name: "HP Omen 16 RTX 4070", price: 26500000, imgKeyword: "hp-omen", rating: 4.9, desc: "Processor AMD Ryzen 9 Generasi Terbaru, RAM 32GB DDR5, 1TB SSD NVMe PCIe Gen4, NVIDIA GeForce RTX 4070 8GB. Performa kelas monster untuk game AAA settingan rata kanan." },
        { id: 6, name: "ASUS TUF Gaming A15", price: 16500000, imgKeyword: "asus-tuf", rating: 4.7, desc: "AMD Ryzen 7, 16GB RAM, 512GB SSD, RTX 4050, Layar 144Hz G-Sync. Sertifikasi ketahanan standar militer MIL-STD-810H, tahan benturan dan suhu ekstrem." },
        { id: 7, name: "Dell G15 5520 RTX 3060", price: 17200000, imgKeyword: "dell-laptop", rating: 4.6, desc: "Intel Core i5 Gen 12, 16GB RAM, 512GB SSD, RTX 3060. Desain termal terinspirasi dari Alienware, performa stabil tanpa thermal throttling." },
        { id: 8, name: "Gigabyte Aorus 15", price: 19500000, imgKeyword: "gaming-notebook", rating: 4.8, desc: "Intel Core i7, 16GB RAM, 1TB SSD, RTX 4060, Layar 165Hz. Desain tipis, elegan, namun dibekali performa komputasi gaming yang luar biasa cerdas." },
        { id: 9, name: "MacBook Air M2 16GB", price: 18500000, imgKeyword: "macbook-air", rating: 4.9, desc: "Apple M2 Chip (8-Core CPU, 10-Core GPU), Unified Memory 16GB, SSD 512GB, Layar Liquid Retina 13.6 inci. Desain super tipis tanpa kipas (silent), baterai tahan hingga 18 jam." },
        { id: 10, name: "MacBook Pro M2 Pro", price: 28500000, imgKeyword: "macbook-pro", rating: 4.9, desc: "Apple M2 Pro Chip (10-Core CPU, 16-Core GPU), 16GB RAM, 512GB SSD, Layar Liquid Retina XDR 14 inci. Ditujukan khusus untuk profesional programmer, desainer, dan editor film." }
    ],
    mouse: [
        { id: 101, name: "Logitech G Pro X Superlight", price: 850000, imgKeyword: "gaming-mouse", rating: 4.9, desc: "Mouse gaming wireless ultra ringan seberat kurang dari 63 gram. Menggunakan Sensor HERO 25K presisi tinggi. Pilihan utama para atlet Esports profesional internasional." },
        { id: 102, name: "Razer DeathAdder V2 Pro", price: 1250000, imgKeyword: "razer-mouse", rating: 4.8, desc: "Konektivitas Razer HyperSpeed Wireless super cepat. Switch Mouse Optikal Razer Gen-2 daya tahan 70 juta klik, sensor fokus + 20K DPI, desain ergonomis legendaris." }
    ],
    keyboard: [
        { id: 201, name: "Razer BlackWidow V4 Pro", price: 2250000, imgKeyword: "mechanical-keyboard", rating: 4.8, desc: "Keyboard mekanik premium dengan Switch Hijau (Clicky) / Kuning (Linear). Dilengkapi pencahayaan Razer Chroma RGB tiap tombol, dial multifungsi, dan sandaran pergelangan tangan empuk." },
        { id: 202, name: "Keychron K8 Pro QMK", price: 1450000, imgKeyword: "keychron", rating: 4.9, desc: "Wireless Mechanical Keyboard layout TKL 80% yang mendukung kustomisasi penuh via QMK/VIA. Hotswappable switch, foam peredam suara double, sangat empuk untuk mengetik." }
    ],
    pc: [
        { id: 301, name: "Intel Core i9-13900K Box", price: 9500000, imgKeyword: "intel-processor", rating: 4.9, desc: "Processor Desktop Flagship Generasi ke-13. 24 Cores (8 P-cores + 16 E-cores), 32 Threads, Max Turbo Frequency up to 5.8 GHz. Performa komputasi desktop terkencang dunia." },
        { id: 307, name: "ASUS ROG RTX 4090 24GB", price: 28500000, imgKeyword: "graphics-card", rating: 4.9, desc: "Kartu Grafis kasta tertinggi NVIDIA arsitektur Ada Lovelace. VRAM 24GB GDD6X, pendingin pipa uap masif ROG Strix. Sanggup melibas semua game resolusi 4K dan rendering 3D berat." }
    ]
};

// State Aplikasi
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Daftar Gambar Placeholder kategori bawaan jika kata kunci spesifik tidak termuat
const categoryThumbnails = {
    laptop: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=500",
    mouse: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=500",
    keyboard: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500",
    pc: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=500"
};

document.addEventListener('DOMContentLoaded', function() {
    showHome(); 
    updateCartCount();
    checkLoginStatus();
    setupNavbar();
    setupSearch();
    setupCardExpiryFormatter();
});

function showHome() {
    document.getElementById('homeView').style.display = 'block';
    document.getElementById('categoryView').style.display = 'none';
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.getElementById('navHome').classList.add('active');
    renderBestSellers();
}

// 1. RENDER BERANDA (Klik pada gambar/judul memicu fungsi openProductDetail)
function renderBestSellers() {
    const bestGrid = document.getElementById('bestSellersGrid');
    let bestProducts = [];
    
    Object.keys(products).forEach(category => {
        products[category].forEach(product => {
            if (product.rating >= 4.8) {
                bestProducts.push({ ...product, category });
            }
        });
    });

    bestGrid.innerHTML = bestProducts.map(product => {
        const imgUrl = categoryThumbnails[product.category] + `&sig=${product.id}`;
        return `
            <div class="product-card">
                <div class="product-image" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">
                    <img src="${imgUrl}" alt="${product.name}" class="prod-img">
                    <div class="scan-line"></div>
                    <span class="hot-badge"><i class="fas fa-fire"></i> TERLARIS</span>
                </div>
                <div class="product-info">
                    <div class="product-title" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">${product.name}</div>
                    <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                    <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.category}')">
                        <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// 2. RENDER KATEGORI (Klik gambar/judul memicu detail keterangan)
function renderCategory(category) {
    document.getElementById('homeView').style.display = 'none';
    document.getElementById('categoryView').style.display = 'block';
    
    const categoryProducts = products[category];
    const grid = document.getElementById('productsGrid');
    const placeholderUrl = categoryThumbnails[category];

    grid.innerHTML = categoryProducts.map(product => `
        <div class="product-card">
            <div class="product-image" onclick="openProductDetail(${product.id}, '${category}')" style="cursor:pointer;">
                <img src="${placeholderUrl}&sig=${product.id}" alt="${product.name}" class="prod-img">
                <div class="scan-line"></div>
            </div>
            <div class="product-info">
                <div class="product-title" onclick="openProductDetail(${product.id}, '${category}')" style="cursor:pointer;">${product.name}</div>
                <div class="product-rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id}, '${category}')">
                    <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG
                </button>
            </div>
        </div>
    `).join('');
    
    const titles = { laptop: 'LAPTOP', mouse: 'MOUSE GAMING', keyboard: 'KEYBOARD MEKANIK', pc: 'KOMPONEN & HARDWARE PC' };
    document.getElementById('categoryTitle').textContent = `KATEGORI: ${titles[category]}`;
    updateNavbarActive(category);
}

// 🌟 FUNGSI BARU: MEMBUKA MODAL POP-UP KETERANGAN DETAIL PRODUK 🌟
function openProductDetail(productId, category) {
    const product = products[category].find(p => p.id === productId);
    if (!product) return;

    // Masukkan data produk ke elemen Modal Detail
    document.getElementById('detailProductName').textContent = product.name;
    document.getElementById('detailProductPrice').textContent = `Rp ${product.price.toLocaleString()}`;
    document.getElementById('detailProductRating').textContent = `${'★'.repeat(Math.floor(product.rating))} (${product.rating})`;
    document.getElementById('detailProductBadge').textContent = category.toUpperCase();
    document.getElementById('detailProductDesc').textContent = product.desc || "Belum ada keterangan spesifikasi tambahan untuk produk ini.";
    
    // Set gambar produk di dalam detail pop-up
    document.getElementById('detailProductImage').src = categoryThumbnails[category] + `&sig=${product.id}`;

    // Buat tombol beli dinamis di dalam pop-up detail
    const actionBox = document.getElementById('detailActionBox');
    actionBox.innerHTML = `
        <button class="confirm-btn" onclick="addToCart(${product.id}, '${category}'); closeModal('productDetailModal');" style="margin-top:1.5rem;">
            <i class="fas fa-cart-plus"></i> TAMBAH KE KERANJANG SEKARANG
        </button>
    `;

    // Tampilkan Modalnya
    document.getElementById('productDetailModal').style.display = 'block';
}

function setupNavbar() {
    document.querySelectorAll('.nav-link[data-category]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            renderCategory(category);
            scrollToContent();
        });
    });
}

function updateNavbarActive(category) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const targetLink = document.querySelector(`[data-category="${category}"]`);
    if(targetLink) targetLink.classList.add('active');
}

// Fitur Pencarian Real-time
function setupSearch() {
    document.getElementById('searchInput').addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length < 2) return; 
        
        document.getElementById('homeView').style.display = 'none';
        document.getElementById('categoryView').style.display = 'block';
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

        let searchResults = [];
        Object.keys(products).forEach(cat => {
            products[cat].forEach(product => {
                if (product.name.toLowerCase().includes(query)) {
                    searchResults.push({ ...product, category: cat });
                }
            });
        });
        
        const grid = document.getElementById('productsGrid');
        if (searchResults.length > 0) {
            grid.innerHTML = searchResults.map(product => `
                <div class="product-card">
                    <div class="product-image" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">
                        <img src="${categoryThumbnails[product.category]}&sig=${product.id}" class="prod-img">
                        <div class="scan-line"></div>
                    </div>
                    <div class="product-info">
                        <div class="product-title" onclick="openProductDetail(${product.id}, '${product.category}')" style="cursor:pointer;">${product.name}</div>
                        <div class="product-price">Rp ${product.price.toLocaleString()}</div>
                        <button class="add-to-cart" onclick="addToCart(${product.id}, '${product.category}')">
                            <i class="fas fa-cart-plus"></i> BELI
                        </button>
                    </div>
                </div>
            `).join('');
            document.getElementById('categoryTitle').textContent = `🔍 HASIL PENCARIAN: "${query.toUpperCase()}"`;
        } else {
            grid.innerHTML = '<p style="text-align:center; width:100%; grid-column:1/-1; padding:3rem;">Produk tidak ditemukan.</p>';
        }
    });
}

function searchProducts() {
    document.getElementById('searchInput').dispatchEvent(new Event('input'));
}

function addToCart(productId, category) {
    const product = products[category].find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, category, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`✅ Berhasil menambahkan ${product.name} ke keranjang.`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function showCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 3rem; font-family: \'Orbitron\', sans-serif; color: var(--neon-cyan);">[ KERANJANG BELANJA KOSONG ]</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-thumb">
                    <img src="${categoryThumbnails[item.category]}&sig=${item.id}" style="width:60px; height:60px; object-fit:cover; border:1px solid var(--neon-cyan);">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Harga: Rp ${item.price.toLocaleString()} × ${item.quantity}</p>
                    <p><strong style="color: var(--neon-purple);">Subtotal: Rp ${(item.price * item.quantity).toLocaleString()}</strong></p>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: center;">
                    <div style="display: flex; gap: 5px;">
                        <button onclick="updateQuantity(${item.id}, -1)" class="cyber-qty-btn">-</button>
                        <span style="font-weight: bold; width: 25px; text-align:center; line-height:28px;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="cyber-qty-btn">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">HAPUS</button>
                </div>
            </div>
        `).join('');
    }
    document.getElementById('cartTotal').textContent = `Rp ${total.toLocaleString()}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

function togglePaymentInputs(type) {
    const cardInputSection = document.getElementById('cardFormInput');
    const ewalletInputSection = document.getElementById('ewalletFormInput');
    
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');
    const ewalletPhone = document.getElementById('ewalletPhone');
    
    cardNumber.required = false; cardExpiry.required = false; cardCvv.required = false; ewalletPhone.required = false;
    cardInputSection.style.display = 'none'; ewalletInputSection.style.display = 'none';
    
    if (type === 'card') {
        cardInputSection.style.display = 'block';
        cardNumber.required = true; cardExpiry.required = true; cardCvv.required = true;
    } else if (type === 'ewallet') {
        ewalletInputSection.style.display = 'block';
        ewalletPhone.required = true;
    }
}

function setupCardExpiryFormatter() {
    const expiryInput = document.getElementById('cardExpiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 2) value = value.substring(0, 2) + '/' + value.substring(2, 4);
            e.target.value = value;
        });
    }
}

function showLoginModal() { document.getElementById('loginModal').style.display = 'block'; }
function showPaymentModal() { 
    if (cart.length === 0) { alert('Keranjang belanja Anda masih kosong!'); return; }
    closeModal('cartModal'); document.getElementById('paymentModal').style.display = 'block'; 
}
function showAccount() { document.getElementById('accountModal').style.display = 'block'; renderAccount(); }
function closeModal(modalId) { document.getElementById(modalId).style.display = 'none'; }

function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById(tabName + 'Tab').classList.add('active');
}

function scrollToContent() { document.getElementById('mainContent').scrollIntoView({ behavior: 'smooth' }); }

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    currentUser = { email, name: email.split('@')[0].toUpperCase() };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    closeModal('loginModal'); checkLoginStatus();
    showNotification('🔒 Login Berhasil! Selamat datang kembali.');
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    currentUser = { name: name.toUpperCase(), email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    closeModal('loginModal'); checkLoginStatus();
    showNotification('🔒 Registrasi akun baru Anda telah sukses.');
});

function checkLoginStatus() {
    const loginBtn = document.getElementById('loginBtn');
    if (currentUser) { loginBtn.innerHTML = `<i class="fas fa-user-check"></i> ${currentUser.name}`; loginBtn.onclick = showAccount; } 
    else { loginBtn.innerHTML = `<i class="fas fa-user"></i> LOGIN`; loginBtn.onclick = showLoginModal; }
}

function renderAccount() {
    const accountInfo = document.getElementById('accountInfo');
    if (currentUser) {
        accountInfo.innerHTML = `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 4rem; color: var(--neon-cyan); margin-bottom: 1rem; filter: drop-shadow(0 0 10px var(--neon-cyan));">
                    <i class="fas fa-user-circle"></i>
                </div>
                <h3>NAMA: ${currentUser.name}</h3>
                <p style="color: #aaa; margin: 0.5rem 0;">EMAIL: ${currentUser.email}</p>
                <div style="margin-top: 2rem;">
                    <button onclick="showCart()" class="cyber-btn-accent">BUKA KERANJANG</button><br>
                    <button onclick="logout()" class="cyber-btn-danger" style="margin-top: 1rem;">LOGOUT (KELUAR AKUN)</button>
                </div>
            </div>
        `;
    }
}

function logout() {
    currentUser = null; localStorage.removeItem('currentUser'); checkLoginStatus();
    closeModal('accountModal'); showNotification('👋 Anda telah logout dari sistem.');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart(); updateCartCount();
    showNotification('🗑️ Produk berhasil dihapus dari keranjang.');
}

function confirmPayment() {
    const address = document.getElementById('shippingAddress').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (!address.trim()) { alert('Mohon isi alamat pengiriman barang terlebih dahulu!'); return; }

    let successMessage = `🚀 Pesanan diproses! Dikirim ke: ${address.substring(0, 25)}...`;
    if (paymentMethod === 'card') {
        const cardNum = document.getElementById('cardNumber').value;
        if(cardNum.length < 16) { alert('Gagal: Nomor kartu ATM harus 16 digit!'); return; }
        successMessage += ` [Debit Berhasil]`;
    } else if (paymentMethod === 'ewallet') {
        const phoneNum = document.getElementById('ewalletPhone').value;
        if(phoneNum.length < 10) { alert('Gagal: Nomor HP E-Wallet tidak valid!'); return; }
        successMessage += ` [OTP Terkirim]`;
    }
    
    showNotification(successMessage);
    document.getElementById('shippingAddress').value = '';
    togglePaymentInputs('none');
    cart = []; localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); closeModal('paymentModal'); renderCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; bottom: 30px; left: 30px; background: rgba(10, 25, 47, 0.95);
        color: var(--neon-cyan); border: 2px solid var(--neon-cyan); padding: 20px 30px;
        border-radius: 4px; z-index: 9999; font-family: 'Orbitron', sans-serif; font-size: 13px;
        box-shadow: 0 0 20px rgba(0, 243, 255, 0.4);
    `;
    notification.textContent = message; document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 5000);
}

window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => { if (event.target === modal) modal.style.display = 'none'; });
};