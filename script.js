// ==========================================
// USERS DATABASE
// ==========================================
const USERS = [
    { username: "admin",  password: "admin123",  displayName: "Admin",  role: "Administrator", avatar: "A" },
    { username: "user1",  password: "user1pass",  displayName: "User 1", role: "ສະມາຊິກ",       avatar: "U1" },
    { username: "user2",  password: "user2pass",  displayName: "User 2", role: "ສະມາຊິກ",       avatar: "U2" },
];

const PROMO_CODES = { "LAO2024": 0.05};

// ==========================================
// AUTH STATE  (persisted in sessionStorage)
// ==========================================
const _defaultUser = USERS.find(u => u.username === "admin");
let currentUser = JSON.parse(sessionStorage.getItem('xpdUser')) || _defaultUser;
if (!sessionStorage.getItem('xpdUser')) sessionStorage.setItem('xpdUser', JSON.stringify(_defaultUser));

function saveSession(user) {
    currentUser = user;
    sessionStorage.setItem('xpdUser', JSON.stringify(user));
}
function clearSession() {
    currentUser = null;
    sessionStorage.removeItem('xpdUser');
}

// ==========================================
// PRODUCTS
// ==========================================
const product = [
    { id:1,  img:'https://images.unsplash.com/photo-1605773527852-c546a8584ea3?q=80&w=774&auto=format&fit=crop',          name:"Mouse",            price:200000, type:"Mouse",      description:"High-precision ergonomic optical gaming mouse with customizable DPI tracking." },
    { id:2,  img:"https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=580&auto=format&fit=crop",          name:"Wireless Keyboard", price:280000, type:"Keyboard",   description:"Mechanical keyboard outfitted with durable tactile switches and custom backlighting." },
    { id:3,  img:"https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=870&auto=format&fit=crop",             name:"Speaker",           price:150000, type:"Speaker",    description:"Portable speaker with powerful bass and 360-degree surround sound technology." },
    { id:4,  img:"https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1028&auto=format&fit=crop",         name:"Wireless Mouse",    price:250000, type:"Mouse",      description:"Advanced pro-wireless gaming mouse built with ultralight architecture." },
    { id:5,  img:"https://images.unsplash.com/photo-1530308041326-e6969d6000f7?q=80&w=1170&auto=format&fit=crop",         name:"Mouse Pad",         price:50000,  type:"Mouse",      description:"Smooth friction-reducing tracking surface engineered with non-slip base." },
    { id:6,  img:"https://plus.unsplash.com/premium_photo-1683141496040-eeef9702269f?q=80&w=880&auto=format&fit=crop",    name:"Mini Speaker",      price:90000,  type:"Speaker",    description:"Ultra-portable travel speaker offering compact immersive heavy-bass resonance." },
    { id:7,  img:"https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=735&auto=format&fit=crop",             name:"Wireless Headphone",price:180000, type:"Headphone",  description:"Over-ear wireless headphones offering high fidelity acoustics and noise cancellation." },
    { id:8,  img:"https://images.unsplash.com/photo-1577174881658-0f30ed549adc?q=80&w=720&auto=format&fit=crop",          name:"Headphone",         price:150000, type:"Headphone",  description:"Studio-grade monitored wired headset featuring comfortable noise isolating cushions." },
    { id:9,  img:"https://images.unsplash.com/photo-1702141556604-c886b118d6c2?q=80&w=1334&auto=format&fit=crop",         name:"Flash Drive",       price:90000,  type:"ThumbDrive", description:"High-speed encrypted metal solid state storage expansion flash controller." },
    { id:10, img:"https://plus.unsplash.com/premium_photo-1664194583917-b0ba07c4ce2a?q=80&w=1170&auto=format&fit=crop",   name:"Keyboard",          price:300000, type:"Keyboard",   description:"Aluminium housing multi-device pairing professional mechanical keyboard." }
];

// ==========================================
// DOM REFS
// ==========================================
const sidebar_links     = document.querySelectorAll(".sidebar-items");
const product_container = document.getElementById("product-container");
const search_input      = document.querySelector(".search");
const cart_count_badge  = document.querySelector(".cart-count");
const modals            = document.querySelectorAll(".modal");
const detailModal       = document.getElementById("detail-modal");
const cartModal         = document.getElementById("cart-modal");
const checkoutModal     = document.getElementById("checkout-modal");
const loginModal        = document.getElementById("login-modal");

// ==========================================
// STATE
// ==========================================
let shoppingCart     = [];
let appliedDiscount  = 0;
let appliedPromoCode = "";
let currentCategory  = "all";

// ==========================================
// AUTH UI
// ==========================================

function openhint() {
    const devHint = document.getElementById('dev-accounts-hint');
    if (!devHint) return;
    devHint.classList.toggle('open');

    // Close when clicking outside
    if (devHint.classList.contains('open')) {
        setTimeout(() => {
            document.addEventListener('click', closeHintOutside);
        }, 0);
    }
}

function closeHintOutside(e) {
    const wrapper = document.querySelector('.dev-hint-wrapper');
    if (!wrapper.contains(e.target)) {
        document.getElementById('dev-accounts-hint').classList.remove('open');
        document.removeEventListener('click', closeHintOutside);
    }
}

function updateNavUser() {
    const avatarEl   = document.getElementById('nav-user-avatar');
    const nameEl     = document.getElementById('nav-user-name');
    const headerEl   = document.getElementById('user-box-header');
    const loggedArea = document.getElementById('user-logged-menu');
    const guestArea  = document.getElementById('user-guest-menu');

    if (currentUser) {
        avatarEl.textContent   = currentUser.avatar;
        nameEl.textContent     = currentUser.displayName;
        headerEl.innerHTML     = `
            <div class="user-avatar-lg">${currentUser.avatar}</div>
            <div>
                <p class="user-box-name">${currentUser.displayName}</p>
                <p class="user-box-role">${currentUser.role}</p>
            </div>`;
        loggedArea.style.display = 'flex';
        guestArea.style.display  = 'none';
    } else {
        avatarEl.textContent   = '?';
        nameEl.textContent     = 'ເຂົ້າສູ່ລະບົບ';
        headerEl.innerHTML     = `
            <div class="user-avatar-lg guest-avatar"><i class="fa-solid fa-user"></i></div>
            <div>
                <p class="user-box-name">guest</p>
                <p class="user-box-role">ຍັງບໍ່ໄດ້ Login</p>
            </div>`;
        loggedArea.style.display = 'none';
        guestArea.style.display  = 'flex';
    }
}

function doLogin() {
    const uInput = document.getElementById('login-username');
    const pInput = document.getElementById('login-password');
    const errEl  = document.getElementById('login-error');
    const u = uInput.value.trim();
    const p = pInput.value;

    const found = USERS.find(x => x.username === u && x.password === p);
    if (found) {
        saveSession(found);
        updateNavUser();
        closeLoginModal();
        uInput.value = '';
        pInput.value = '';
        errEl.textContent = '';
        // If there was a pending cart action, replay it
        if (pendingCartId !== null) {
            addToCart(pendingCartId);
            pendingCartId = null;
        }
    } else {
        errEl.textContent = '✗ ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ';
        pInput.value = '';
        pInput.focus();
    }
}

function doLogout() {
    clearSession();
    shoppingCart     = [];
    appliedDiscount  = 0;
    appliedPromoCode = "";
    updateCartUI();
    updateNavUser();
    closeAllModals();
}

function openLoginModal() {
    document.getElementById('login-error').textContent = '';
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    loginModal.style.display = 'flex';
}
function closeLoginModal() {
    loginModal.style.display = 'none';
}

// ==========================================
// PRODUCTS DISPLAY
// ==========================================
function displayProducts(list) {
    product_container.innerHTML = "";
    if (!list.length) {
        product_container.innerHTML = `<div class="product-items-unavailable"><p>ບໍ່ພົບສິນຄ້າທີ່ຄົ້ນຫາ</p></div>`;
        return;
    }
    list.forEach(p => {
        product_container.innerHTML += `
            <div class="product-items fade-in" onclick="openDetailModal(${p.id},event)">
                <img src="${p.img}" alt="${p.name}">
                <p class="product-name">${p.name}</p>
                <p class="product-price">${p.price.toLocaleString()} ກີບ</p>
                <button class="btn-cart" onclick="addToCart(${p.id},event)">
                    <i class="fas fa-cart-plus"></i> ເພີ່ມລົງກະຕ່າ
                </button>
            </div>`;
    });
}

function filterProducts() {
    const q = search_input.value.toLowerCase().trim();
    const filtered = product.filter(p => {
        const catOk = currentCategory === "all" || p.type.toLowerCase() === currentCategory;
        const txtOk = p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
        return catOk && txtOk;
    });
    displayProducts(filtered);
}

sidebar_links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        sidebar_links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        const t = link.textContent.trim().toLowerCase();
        currentCategory = (t === "ສິນຄ້າທັງໝົດ") ? "all" : t;
        filterProducts();
    });
});

search_input.addEventListener("input", filterProducts);

// ==========================================
// DETAIL MODAL
// ==========================================
function openDetailModal(id, event) {
    if (event && event.target.classList.contains('btn-cart')) return;
    const item = product.find(p => p.id === id);
    if (!item) return;
    detailModal.querySelector(".modal-img").src = item.img;
    detailModal.querySelector(".detail h2").textContent = item.name;
    detailModal.querySelector(".detail p:nth-of-type(1)").textContent = item.description;
    detailModal.querySelector(".detail p:nth-of-type(2)").innerHTML = `ລາຄາ: <strong>${item.price.toLocaleString()} ກີບ</strong>`;
    detailModal.querySelector(".btn-add-cart").onclick = () => {
        addToCart(item.id);
        if (currentUser) closeAllModals();
    };
    detailModal.style.display = "flex";
}



// ==========================================
// CART OPERATIONS  (login-gated)
// ==========================================
let pendingCartId = null;

function addToCart(id, event) {
    if (event) event.stopPropagation();
    if (!currentUser) {
        pendingCartId = id;
        closeAllModals();
        openLoginModal();
        showLoginPrompt();
        return;
    }
    const idx = shoppingCart.findIndex(i => i.product.id === id);
    if (idx > -1) { shoppingCart[idx].quantity += 1; }
    else { shoppingCart.push({ product: product.find(p => p.id === id), quantity: 1 }); }
    updateCartUI();
    showAddFeedback();
}

function showLoginPrompt() {
    const hint = document.getElementById('login-hint');
    if (hint) {
        hint.textContent = '🔒 ກະລຸນາ Login ກ່ອນ';
        hint.style.display = 'block';
    }
}

function adjustQuantity(id, amount) {
    const idx = shoppingCart.findIndex(i => i.product.id === id);
    if (idx === -1) return;
    shoppingCart[idx].quantity += amount;
    if (shoppingCart[idx].quantity <= 0) shoppingCart.splice(idx, 1);
    updateCartUI();
}

function removeItem(id) {
    shoppingCart = shoppingCart.filter(i => i.product.id !== id);
    updateCartUI();
}

function clearCart() {
    if (!confirm('ທ່ານຕ້ອງການລ້າງກະຕ່າທັງໝົດບໍ?')) return;
    shoppingCart     = [];
    appliedDiscount  = 0;
    appliedPromoCode = "";
    updateCartUI();
}

function showAddFeedback() {
    cart_count_badge.style.transform = "scale(1.5)";
    cart_count_badge.style.background = "#28a745";
    setTimeout(() => {
        cart_count_badge.style.transform = "scale(1)";
        cart_count_badge.style.background = "#f96d00";
    }, 300);
}

function applyPromoCode() {
    const input    = cartModal.querySelector(".promo-input-field");
    const feedback = cartModal.querySelector(".promo-feedback");
    const code     = input.value.trim().toUpperCase();
    if (PROMO_CODES[code] !== undefined) {
        appliedDiscount  = PROMO_CODES[code];
        appliedPromoCode = code;
        feedback.textContent = `✓ ລະຫັດ "${code}" ໃຊ້ໄດ້ — ຫຼຸດ ${appliedDiscount * 100}%!`;
        feedback.style.color = "#28a745";
    } else {
        appliedDiscount  = 0;
        appliedPromoCode = "";
        feedback.textContent = code ? `✗ ລະຫັດ "${code}" ບໍ່ຖືກຕ້ອງ` : "ກະລຸນາປ້ອນລະຫັດສ່ວນຫຼຸດ";
        feedback.style.color = "#d9534f";
    }
    const sub = shoppingCart.reduce((s, i) => s + i.product.price * i.quantity, 0);
    renderCartTotalBlock(sub);
}

function updateCartUI() {
    const total = shoppingCart.reduce((s, i) => s + i.quantity, 0);
    cart_count_badge.textContent = total;

    const cartList = cartModal.querySelector(".cart-list");
    cartList.innerHTML = "";

    if (!shoppingCart.length) {
        cartList.innerHTML = `<p style="text-align:center;padding:30px;color:#aaa;">ກະຕ່າຂອງທ່ານຍັງຫວ່າງ</p>`;
        renderCartTotalBlock(0);
        return;
    }

    shoppingCart.forEach(item => {
        cartList.innerHTML += `
            <div class="cart-list-items fade-in">
                <div class="cart-list-left">
                    <img src="${item.product.img}" alt="${item.product.name}">
                    <div class="cart-list-detail">
                        <p class="cart-item-name">${item.product.name}</p>
                        <p class="cart-item-price">${item.product.price.toLocaleString()} ກີບ</p>
                    </div>
                </div>
                <div class="cart-list-right">
                    <p class="btnc" onclick="adjustQuantity(${item.product.id},-1)">−</p>
                    <p class="qty-display">${item.quantity}</p>
                    <p class="btnc" onclick="adjustQuantity(${item.product.id},1)">+</p>
                    <p class="btnc btn-remove" onclick="removeItem(${item.product.id})" title="ລຶບ">
                        <i class="fa-solid fa-trash"></i>
                    </p>
                </div>
            </div>`;
    });

    const sub = shoppingCart.reduce((s, i) => s + i.product.price * i.quantity, 0);
    renderCartTotalBlock(sub);
}

function renderCartTotalBlock(subtotal) {
    let block = cartModal.querySelector(".cart-total-summary-block");
    if (!block) {
        block = document.createElement("div");
        block.className = "cart-total-summary-block";
        cartModal.querySelector(".cart-list").after(block);
    }
    const savings    = subtotal * appliedDiscount;
    const grandTotal = subtotal - savings;

    block.innerHTML = `
        <div class="summary-row">
            <span>ລວມສິນຄ້າ</span>
            <span>${subtotal.toLocaleString()} ກີບ</span>
        </div>
        <div class="promo-row">
            <div class="promo-input-group">
                <input type="text" class="promo-input-field" placeholder="ໃສ່ລະຫັດສ່ວນຫຼຸດ" value="${appliedPromoCode}">
                <button class="promo-apply-btn" onclick="applyPromoCode()">submit</button>
            </div>
            <span class="promo-feedback" style="color:${appliedPromoCode?'#28a745':'#aaa'}">
                ${appliedPromoCode ? `✓ "${appliedPromoCode}" — ຫຼຸດ ${appliedDiscount*100}%!` : 'Promotion Code: LAO2024'}
            </span>
        </div>
        ${savings > 0 ? `<div class="summary-row discount-row"><span>ສ່ວນຫຼຸດ (${appliedDiscount*100}%)</span><span>-${savings.toLocaleString()} ກີບ</span></div>` : ''}
        <div class="summary-row total-row">
            <span>ຍອດລວມ</span>
            <span>${grandTotal.toLocaleString()} ກີບ</span>
        </div>`;

    block.querySelector(".promo-input-field").addEventListener("keydown", e => { if (e.key === "Enter") applyPromoCode(); });
}

// ==========================================
// CHECKOUT FLOW
// ==========================================
function openCheckoutModal() {
    if (!currentUser) {
        cartModal.style.display = "none";
        openLoginModal();
        showLoginPrompt();
        return;
    }
    if (!shoppingCart.length) { alert("ກະຕ່າຂອງທ່ານຍັງຫວ່າງ!"); return; }
    cartModal.style.display = "none";
    checkoutModal.style.display = "flex";
    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const sub     = shoppingCart.reduce((s,i) => s + i.product.price * i.quantity, 0);
    const savings = sub * appliedDiscount;
    const grand   = sub - savings;
    const el      = document.getElementById("checkout-summary");
    el.innerHTML = `
        <div class="checkout-items">
            ${shoppingCart.map(i => `
                <div class="checkout-item-row">
                    <span>${i.product.name} × ${i.quantity}</span>
                    <span>${(i.product.price * i.quantity).toLocaleString()} ກີບ</span>
                </div>`).join('')}
        </div>
        ${savings > 0 ? `<div class="checkout-item-row discount-row"><span>ສ່ວນຫຼຸດ (${appliedPromoCode})</span><span>-${savings.toLocaleString()} ກີບ</span></div>` : ''}
        <div class="checkout-grand-total">
            <span>ຍອດລວມທັງໝົດ</span>
            <span>${grand.toLocaleString()} ກີບ</span>
        </div>`;
}

function confirmOrder() {
    const name = document.getElementById("input-name").value.trim();
    const tel  = document.getElementById("input-tel").value.trim();
    const loc  = document.getElementById("input-loc").value.trim();
    if (!name || !tel || !loc) { alert("ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນ"); return; }

    const sub     = shoppingCart.reduce((s,i) => s + i.product.price * i.quantity, 0);
    const grand   = sub - (sub * appliedDiscount);
    const now     = new Date();
    const dateStr = `${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()} ${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;

    const orderData = {
        date: dateStr, name, tel, loc,
        orderedBy: currentUser ? currentUser.displayName : 'Guest',
        items: shoppingCart.map(i => ({ name: i.product.name, price: i.product.price * i.quantity, qty: i.quantity })),
        subtotal: sub,
        discount: sub * appliedDiscount,
        promoCode: appliedPromoCode,
        total: grand.toLocaleString() + " ກີບ",
        totalRaw: grand
    };

    localStorage.setItem('myOrder', JSON.stringify(orderData));
    shoppingCart = []; appliedDiscount = 0; appliedPromoCode = "";
    updateCartUI();
    window.location.href = "bill.html";
}

// ==========================================
// MODAL TRIGGERS & CLOSE
// ==========================================
document.getElementById("cart-trigger").addEventListener("click", () => {
    if (!currentUser) {
        alert("ກະລຸນາ Login ກ່ອນ");
        openLoginModal();
        return;
    }
    cartModal.style.display = "flex";
});
document.getElementById("btn-open-checkout").addEventListener("click", openCheckoutModal);
document.getElementById("btn-back-to-cart").addEventListener("click", () => {
    checkoutModal.style.display = "none";
    cartModal.style.display = "flex";
});
document.getElementById("btn-confirm-order").addEventListener("click", confirmOrder);

// Login modal form submit
document.getElementById('login-form-btn').addEventListener('click', doLogin);
document.getElementById('login-password').addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
document.getElementById('login-username').addEventListener('keydown', e => { if(e.key==='Enter') document.getElementById('login-password').focus(); });

// Toggle password visibility
document.getElementById('toggle-pw').addEventListener('click', function() {
    const pw = document.getElementById('login-password');
    const ic = this.querySelector('i');
    if (pw.type === 'password') { pw.type = 'text'; ic.className = 'fa-solid fa-eye-slash'; }
    else                        { pw.type = 'password'; ic.className = 'fa-solid fa-eye'; }
});

function closeAllModals() { modals.forEach(m => m.style.display = "none"); }

document.querySelectorAll(".close-btn, .modal-bg").forEach(el => {
    el.addEventListener("click", closeAllModals);
});
checkoutModal.querySelector(".modal-bg").addEventListener("click", closeAllModals);

// ==========================================
// INIT
// ==========================================
if (sidebar_links[0]) sidebar_links[0].classList.add("active");
displayProducts(product);
updateCartUI();
updateNavUser();