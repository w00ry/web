// --- 1. TÜM ÜRÜN VERİTABANI (Global Liste) ---
const products = [
    // --- TELEFONLAR ---
    // Apple
    { name: "iPhone 15 Pro Max", price: "89.999 ₺", image: "img/iphone-15-pro-300.png" },
    { name: "iPhone 15 128GB", price: "58.499 ₺", image: "img/iphone-15-300.png" },
    { name: "iPhone 13 128GB", price: "39.999 ₺", image: "img/iphone-13-300.png" },
    { name: "iPhone SE (3. Nesil)", price: "26.999 ₺", image: "img/iphone-se-300.png" },
    
    // Samsung
    { name: "Samsung Galaxy S24 Ultra", price: "73.999 ₺", image: "img/s24-ultra-300.png" },
    { name: "Samsung Galaxy S24", price: "45.999 ₺", image: "img/galaxy-a55-300.png" },
    { name: "Samsung Galaxy A55", price: "19.499 ₺", image: "img/galaxy-a55-300.png" },
    { name: "Samsung Galaxy Z Flip 5", price: "44.999 ₺", image: "img/zflip5-300.png" },
    { name: "Samsung Galaxy S23 FE", price: "24.999 ₺", image: "img/s23-fe-300.png" },

    // Xiaomi & POCO
    { name: "Xiaomi Redmi Note 13 Pro", price: "18.499 ₺", image: "img/xiaomi-14-300.png" },
    { name: "Xiaomi 14 512GB", price: "49.999 ₺", image: "img/xiaomi-14-300.png" },
    { name: "POCO X6 Pro 5G", price: "18.999 ₺", image: "img/poco-x6-300.png" },

    // Diğer Markalar
    { name: "Oppo Reno 11 F 5G", price: "18.999 ₺", image: "img/poco-x6-300.png" },
    { name: "Oppo A98 5G", price: "14.499 ₺", image: "img/Oppo A98 5G.png" },
    { name: "Oppo A78", price: "9.999 ₺", image: "img/Oppo A78.png" },
    { name: "Vivo V29 5G", price: "21.999 ₺", image: "img/Vivo V29 5G.png" },
    { name: "Vivo Y36", price: "10.999 ₺", image: "img/Vivo Y36.png" },
    { name: "Vivo Y22s", price: "7.499 ₺", image: "img/Vivo Y22s.png" },
    { name: "Huawei Pura 70", price: "34.999 ₺", image: "img/Huawei Pura 70.png" },
    { name: "General Mobile GM 24 Pro", price: "9.999 ₺", image: "img/gm24pro.png" },

    // --- BİLGİSAYARLAR ---
    // MacBook
    { name: "MacBook Air M3", price: "42.999 ₺", image: "img/macbook-pro-300.png" },
    { name: "MacBook Pro 14 M3", price: "62.999 ₺", image: "img/macbook-pro-300.png" },
    { name: "MacBook Air M1", price: "25.999 ₺", image: "img/macbook-pro-300.png" },

    // Asus
    { name: "Asus TUF Gaming F15", price: "32.999 ₺", image: "img/Asus TUF Gaming F15.png" },
    { name: "Asus ZenBook 14 OLED", price: "38.499 ₺", image: "img/Asus ZenBook 14 OLED.png" },
    { name: "Asus ROG Strix G16", price: "74.999 ₺", image: "img/Asus ROG Strix G16.png" },

    // MSI
    { name: "MSI Cyborg 15", price: "38.999 ₺", image: "img/MSI Cyborg 15.png" },
    { name: "MSI Katana 17", price: "54.999 ₺", image: "img/MSI Katana 17.png" },
    { name: "MSI Thin GF63", price: "29.999 ₺", image: "img/MSI Thin GF63.png" },

    // Lenovo
    { name: "Lenovo LOQ 15IAX9", price: "27.999 ₺", image: "img/lenovo-loq-15i.png" },
    { name: "Lenovo Legion Pro 5", price: "79.999 ₺", image: "img/lenovo-legion-pro-5.png" },
    { name: "Lenovo IdeaPad Slim 3", price: "16.499 ₺", image: "img/lenovo-ideapad-slim-3.png" },

    // HP
    { name: "HP Victus 16", price: "34.999 ₺", image: "img/hp-victus-16.png" },
    { name: "HP Omen 17", price: "89.999 ₺", image: "img/hp-omen-17.png" },
    { name: "HP 15-FC0059NT", price: "13.999 ₺", image: "img/hp-15-fc0059nt.png" },

    // Casper
    { name: "Casper Excalibur G870", price: "34.999 ₺", image: "img/casper-excalibur-g870.png" },
    { name: "Casper Nirvana C550", price: "14.999 ₺", image: "img/casper-nirvana-c550.png" },

    // --- AKSESUARLAR ---
    { name: "Apple Watch Ultra 2", price: "39.499 ₺", image: "img/Apple Watch Ultra 2.webp" },
    { name: "AirPods Pro 2", price: "8.499 ₺", image: "img/AirPods Pro (2. Nesil).webp" },
    { name: "iPad Air 5. Nesil", price: "21.999 ₺", image: "img/ipad-air-5.png" }
];


// --- 2. SİTE GENELİ YÜKLEMELER VE OLAYLAR ---
document.addEventListener('DOMContentLoaded', function() {
    
    updateCartCount(); // Sepet ikonunu güncelle
    
    // Sepet sayfasındaysak ürünleri listele
    if (window.location.pathname.includes('sepet.html')) {
        renderCartItems();
    }
    
    // Ödeme sayfasındaysak tutarı getir
    if (window.location.pathname.includes('odeme.html')) {
        loadCheckoutTotal();
    }

    // Mobil Menü (Burger Menu) Aktifleştirme
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.style.display = (navLinks.style.display === 'flex') ? 'none' : 'flex';
            if(navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.right = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#fff';
                navLinks.style.zIndex = '999';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }

    // Smooth Scroll (Yumuşak Kaydırma)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});


// --- 3. ARAMA KUTUSU VE FİLTRELEME ---
function toggleSearch() {
    const searchBox = document.getElementById("searchBox");
    const searchInput = document.getElementById("searchInput");
    
    if (searchBox) {
        searchBox.classList.toggle("active");
        if (searchBox.classList.contains("active")) {
            searchInput.focus();
            searchInput.value = ""; 
            const results = document.getElementById("searchResults");
            if(results) results.innerHTML = "";
        }
    }
}

function filterProducts() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultsContainer = document.getElementById("searchResults");
    
    // Sonuçları temizle
    resultsContainer.innerHTML = "";
    
    if (input === "") return;

    // YUKARIDAKİ 'products' LİSTESİNDE ARAMA YAP
    const filtered = products.filter(p => p.name.toLowerCase().includes(input));
    
    if(filtered.length > 0){
        filtered.forEach(p => {
            const div = document.createElement("div");
            div.className = "result-item";
            
            // Fiyatı string'den sayıya çevirip addToCart'a göndermek için temizle
            // Örn: "89.999 ₺" -> 89999
            const rawPrice = parseFloat(p.price.replace(/\./g, '').replace(' ₺', ''));

            div.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <div class="result-info">
                    <h4>${p.name}</h4>
                    <span>${p.price}</span>
                </div>
            `;
            
            // Tıklayınca sepete eklesin
            div.onclick = () => {
                addToCart(p.name, rawPrice, p.image);
                // Arama kutusunu kapat
                document.getElementById("searchBox").classList.remove('active');
            };
            resultsContainer.appendChild(div);
        });
    } else {
        resultsContainer.innerHTML = "<div class='no-result'>Ürün bulunamadı.</div>";
    }
}

// Arama kutusu dışına tıklayınca kapatma
document.addEventListener('click', function(event) {
    const searchContainer = document.querySelector('.search-container');
    const searchBox = document.getElementById('searchBox');
    if (searchContainer && searchBox && !searchContainer.contains(event.target)) {
        searchBox.classList.remove('active');
    }
});


// --- 4. KATEGORİ FİLTRELEME (Telefon Sayfası İçin) ---
function filterSelection(category, clickedBtn) {
    const pageProducts = document.querySelectorAll('.product-card');
    
    pageProducts.forEach(product => {
        const productBrand = product.getAttribute('data-brand');
        
        if (category === 'all') {
            product.style.display = 'block';
        } else {
            if (productBrand === category) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        }
    });

    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');
}


// --- 5. SEPET İŞLEMLERİ ---
function addToCart(productName, productPrice, productImage) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    let existingProduct = cart.find(item => item.name === productName);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    alert(productName + " sepete eklendi!");
    updateCartCount();
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const countElement = document.getElementById('cart-count');
    if(countElement) countElement.innerText = totalCount;
}

function renderCartItems() {
    const container = document.querySelector('.cart-items');
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    
    if(container) {
        container.innerHTML = '';
        
        if (cart.length === 0) {
            container.innerHTML = '<div style="padding:20px; text-align:center;">Sepetiniz boş.</div>';
            updateCartTotal();
            return;
        }

        cart.forEach((item, index) => {
            let html = `
            <div class="cart-item">
                <div class="item-img"><img src="${item.image}" style="width:50px;"></div>
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <div class="quantity-selector">
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <input type="number" value="${item.quantity}" readonly>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                    <div class="remove-btn" onclick="removeFromCart(${index})">Sil</div>
                </div>
                <div class="item-price">${(item.price * item.quantity).toLocaleString('tr-TR')} ₺</div>
            </div>`;
            container.innerHTML += html;
        });
        updateCartTotal();
    }
}

function changeQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        renderCartItems();
        updateCartCount();
    }
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    renderCartItems();
    updateCartCount();
}

function updateCartTotal() {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalEl = document.getElementById('grand-total');
    const subTotalEl = document.getElementById('subtotal');
    
    const formatted = total.toLocaleString('tr-TR') + ' ₺';
    if(totalEl) totalEl.innerText = formatted;
    if(subTotalEl) subTotalEl.innerText = formatted;
}

function saveAndGoToCheckout() {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    if(cart.length === 0) { alert("Sepet boş!"); return; }
    
    const totalText = document.getElementById('grand-total').innerText;
    localStorage.setItem('odemeTutari', totalText);
    window.location.href = 'odeme.html';
}

function loadCheckoutTotal() {
    const amount = localStorage.getItem('odemeTutari');
    if(amount) {
        const totalEl = document.getElementById('checkout-total');
        const subTotalEl = document.getElementById('checkout-subtotal');
        if(totalEl) totalEl.innerText = amount;
        if(subTotalEl) subTotalEl.innerText = amount;
    }
}

// --- 6. ÖDEME ONAYLAMA ---
function finishOrder() {
    const btn = document.querySelector('.pay-btn');
    if(btn) {
        btn.innerText = "İşleniyor...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        setTimeout(() => {
            const popup = document.getElementById('successPopup');
            if(popup) popup.style.display = 'flex';
            
            // Sepeti Temizle
            localStorage.removeItem('shoppingCart');
            updateCartCount();

            setTimeout(() => {
                window.location.href = "index.html";
            }, 3000);
            
        }, 2000);
    }
}