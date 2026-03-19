/* ============================================
   LamiPak Claude UX-Enhanced - Core JS
   Personalized Dashboard | Notifications |
   Slide-out Cart | Hash Routing
   ============================================ */

// --- Product Data ---
const productsData = [
  {
    id: 1,
    name: "Beverage Packaging #DRK-2023",
    nameCn: "饮料包装设计 #DRK-2023",
    description: "Premium aseptic beverage packaging with vibrant full-color printing and superior barrier protection.",
    format: "200S",
    machine: "Tetra Pak A3",
    filling: "Fruit Juice",
    material: "PE-Al-Paper",
    productGroup: "10-Aseptic",
    series: "Sheet",
    certifications: ["PEFC"],
    price: 49.0,
    image: "images/customer_designs/OAT/FLOAT-1.jpg",
    images: ["images/customer_designs/OAT/FLOAT-1.jpg", "images/customer_designs/OAT/FLOAT-2.jpg", "images/customer_designs/OAT/FLOAT-3.jpg"],
  },
  {
    id: 2,
    name: "Dairy Packaging #DARY-2024",
    nameCn: "乳品包装设计 #DARY-2024",
    description: "High-performance dairy packaging designed for extended shelf life and brand visibility.",
    format: "LBA1000B",
    machine: "SIG CFA122",
    filling: "Dairy",
    material: "PET-Paper",
    productGroup: "20-Standard",
    series: "Roll",
    certifications: ["FSC"],
    price: 62.0,
    image: "images/customer_designs/RFG/RFG-1.jpg",
    images: ["images/customer_designs/RFG/RFG-1.jpg", "images/customer_designs/RFG/RFG-2.jpg", "images/customer_designs/RFG/RFG-3.jpg"],
  },
  {
    id: 3,
    name: "Custom Gift Box #GIFT-001",
    nameCn: "定制礼盒 #GIFT-001",
    description: "Luxury custom gift packaging with premium finishing and embossed branding elements.",
    format: "1000B",
    machine: "LamiPak LP200",
    filling: "Soup",
    material: "Paper",
    productGroup: "30-Custom",
    series: "Sheet",
    certifications: [],
    price: 88.0,
    image: "images/customer_designs/Unikai/UNIKAI-1.jpg",
    images: ["images/customer_designs/Unikai/UNIKAI-1.jpg", "images/customer_designs/Unikai/UNIKAI-2.jpg", "images/customer_designs/Unikai/UNIKAI-3.jpg"],
  },
  {
    id: 4,
    name: "UHT Milk Packaging #MILK-2024",
    nameCn: "牛奶包装设计 #MILK-2024",
    description: "Ultra-high temperature milk packaging with multi-layer barrier technology.",
    format: "200S",
    machine: "Tetra Pak A3",
    filling: "UHT Milk",
    material: "PE-Al-Paper",
    productGroup: "10-Aseptic",
    series: "Sheet",
    certifications: ["PEFC", "FSC"],
    price: 52.0,
    image: "images/customer_designs/OAT/FLOAT-4.jpg",
    images: ["images/customer_designs/OAT/FLOAT-4.jpg", "images/customer_designs/OAT/FLOAT-5.jpg", "images/customer_designs/OAT/FLOAT-6.jpg"],
  },
  {
    id: 5,
    name: "Soy Milk Packaging #SOY-2023",
    nameCn: "豆奶包装设计 #SOY-2023",
    description: "Eco-friendly soy milk packaging with recyclable materials and eye-catching design.",
    format: "LBA100B-H",
    machine: "SIG CFA122",
    filling: "Soy Milk",
    material: "PET-Paper",
    productGroup: "20-Standard",
    series: "Roll",
    certifications: ["FSC"],
    price: 45.0,
    image: "images/customer_designs/RFG/RFG-4.jpg",
    images: ["images/customer_designs/RFG/RFG-4.jpg", "images/customer_designs/RFG/RFG-5.jpg", "images/customer_designs/RFG/RFG-6.jpg"],
  },
  {
    id: 6,
    name: "Fruit Juice Premium #JUICE-2024",
    nameCn: "果汁包装设计 #JUICE-2024",
    description: "Vibrant fruit juice packaging with premium matte finish and UV-resistant inks.",
    format: "200S",
    machine: "Tetra Pak A3",
    filling: "Fruit Juice",
    material: "PE-Al-Paper",
    productGroup: "10-Aseptic",
    series: "Sheet",
    certifications: ["PEFC"],
    price: 55.0,
    image: "images/customer_designs/Unikai/UNIKAI-4.jpg",
    images: ["images/customer_designs/Unikai/UNIKAI-4.jpg", "images/customer_designs/Unikai/UNIKAI-5.jpg", "images/customer_designs/Unikai/UNIKAI-6.jpg"],
  },
  {
    id: 7,
    name: "Premium Oat Drink #OAT-2024",
    nameCn: "燕麦饮品包装 #OAT-2024",
    description: "Modern oat drink packaging with sustainable materials and minimalist aesthetic.",
    format: "LBA1000B",
    machine: "Tetra Pak A3",
    filling: "Soy Milk",
    material: "PE-Al-Paper",
    productGroup: "10-Aseptic",
    series: "Sheet",
    certifications: ["FSC", "PEFC"],
    price: 58.0,
    image: "images/customer_designs/OAT/FLOAT-7.jpg",
    images: ["images/customer_designs/OAT/FLOAT-7.jpg", "images/customer_designs/OAT/FLOAT-8.jpg", "images/customer_designs/OAT/FLOAT-9.jpg"],
  },
  {
    id: 8,
    name: "Special Edition Pack #SPE-2024",
    nameCn: "特别版包装 #SPE-2024",
    description: "Limited edition packaging with holographic accents and premium unboxing experience.",
    format: "1000B",
    machine: "LamiPak LP200",
    filling: "Dairy",
    material: "PP",
    productGroup: "40-Special",
    series: "Caps",
    certifications: [],
    price: 95.0,
    image: "images/customer_designs/RFG/RFG-7.jpg",
    images: ["images/customer_designs/RFG/RFG-7.jpg", "images/customer_designs/RFG/RFG-8.jpg", "images/customer_designs/RFG/RFG-9.jpg"],
  },
  {
    id: 9,
    name: "Eco Packaging Line #ECO-2024",
    nameCn: "环保包装系列 #ECO-2024",
    description: "Fully recyclable packaging line with plant-based inks and zero-waste design philosophy.",
    format: "LBA100B-H",
    machine: "SIG CFA122",
    filling: "UHT Milk",
    material: "Paper",
    productGroup: "20-Standard",
    series: "Roll",
    certifications: ["FSC", "PEFC"],
    price: 68.0,
    image: "images/customer_designs/Unikai/UNIKAI-7.jpg",
    images: ["images/customer_designs/Unikai/UNIKAI-7.jpg", "images/customer_designs/Unikai/UNIKAI-8.jpg", "images/customer_designs/Unikai/UNIKAI-9.jpg"],
  },
];

// --- Sample Orders ---
const sampleOrders = [
  {
    id: "ORD-20260115-001",
    date: "2026-01-15",
    status: "completed",
    statusLabel: "Completed",
    statusStep: 5,
    total: 4900.0,
    items: [{ ...productsData[0], quantity: 100 }],
    deliveryDate: "2026-01-28",
    address: "369 Xinnan West Road, Kunshan",
    notes: "",
  },
  {
    id: "ORD-20260120-002",
    date: "2026-01-20",
    status: "confirmed",
    statusLabel: "Confirmed",
    statusStep: 4,
    total: 6200.0,
    items: [{ ...productsData[1], quantity: 100 }],
    deliveryDate: "2026-02-05",
    address: "369 Xinnan West Road, Kunshan",
    notes: "Priority shipping",
  },
  {
    id: "ORD-20260125-003",
    date: "2026-01-25",
    status: "processing",
    statusLabel: "Under Review",
    statusStep: 2,
    total: 8800.0,
    items: [{ ...productsData[2], quantity: 100 }],
    deliveryDate: "2026-02-15",
    address: "369 Xinnan West Road, Kunshan",
    notes: "Custom embossing",
  },
  {
    id: "ORD-20260201-004",
    date: "2026-02-01",
    status: "pending",
    statusLabel: "Pending Review",
    statusStep: 1,
    total: 7950.0,
    items: [
      { ...productsData[3], quantity: 100 },
      { ...productsData[5], quantity: 50 },
    ],
    deliveryDate: "2026-02-20",
    address: "369 Xinnan West Road, Kunshan",
    notes: "",
  },
  {
    id: "ORD-20260205-005",
    date: "2026-02-05",
    status: "pending",
    statusLabel: "Pending Review",
    statusStep: 1,
    total: 9500.0,
    items: [{ ...productsData[7], quantity: 100 }],
    deliveryDate: "2026-02-25",
    address: "369 Xinnan West Road, Kunshan",
    notes: "Limited edition",
  },
];

// --- Sample Notifications ---
const sampleNotifications = [
  { id: 1, type: "warning", icon: "&#9888;", title: "Overdue Payment", message: "¥8,200 payment overdue since Jan 28", time: "2 hours ago", link: "#", read: false },
  { id: 2, type: "info", icon: "&#128230;", title: "Order Pending Confirmation", message: "ORD-20260125-003 needs your review", time: "5 hours ago", link: "order-detail.html?id=ORD-20260125-003", read: false },
  { id: 3, type: "success", icon: "&#127912;", title: "Artwork Analysis Complete", message: "2 artworks ready for your review", time: "1 day ago", link: "#", read: false },
  { id: 4, type: "info", icon: "&#128666;", title: "Shipment Update", message: "ORD-20260120-002 shipped via express", time: "2 days ago", link: "order-detail.html?id=ORD-20260120-002", read: true },
  { id: 5, type: "success", icon: "&#10003;", title: "Order Completed", message: "ORD-20260115-001 delivered successfully", time: "1 week ago", link: "order-detail.html?id=ORD-20260115-001", read: true },
];

// --- Sample Financial Data ---
const financialData = {
  orderedAmount: 86520.0,
  rebateAmount: 3450.0,
  paymentDueSoon: 12500.0,
  overduePayment: 8200.0,
  totalOrders: 12,
};

// --- Sample Artwork Pipeline ---
const artworkPipeline = {
  uploaded: 2,
  aiProcessing: 1,
  review: 3,
  production: 1,
};

const sampleArtworks = [
  { id: 1, name: "OAT Milk Brand Design v3", image: "images/customer_designs/OAT/FLOAT-1.jpg", status: "approved", uploadDate: "2026-01-10", productType: "Beverage", format: "200S", notes: "Final approved version" },
  { id: 2, name: "OAT Premium Label", image: "images/customer_designs/OAT/FLOAT-2.jpg", status: "approved", uploadDate: "2026-01-12", productType: "Beverage", format: "200S", notes: "" },
  { id: 3, name: "RFG Dairy Fresh Pack", image: "images/customer_designs/RFG/RFG-1.jpg", status: "approved", uploadDate: "2026-01-15", productType: "Dairy", format: "LBA1000B", notes: "Color calibrated" },
  { id: 4, name: "RFG Milk Carton Design", image: "images/customer_designs/RFG/RFG-2.jpg", status: "pending", uploadDate: "2026-01-20", productType: "Dairy", format: "LBA1000B", notes: "Awaiting color proof" },
  { id: 5, name: "Unikai Juice Line Art", image: "images/customer_designs/Unikai/UNIKAI-1.jpg", status: "approved", uploadDate: "2026-01-08", productType: "Fruit Juice", format: "1000B", notes: "" },
  { id: 6, name: "Unikai Premium v2", image: "images/customer_designs/Unikai/UNIKAI-2.jpg", status: "rejected", uploadDate: "2026-01-22", productType: "Fruit Juice", format: "1000B", notes: "Resolution too low - resubmit at 300dpi" },
  { id: 7, name: "OAT Organic Series", image: "images/customer_designs/OAT/FLOAT-4.jpg", status: "approved", uploadDate: "2025-12-20", productType: "Beverage", format: "200S", notes: "Organic badge added" },
  { id: 8, name: "RFG Spring Limited Edition", image: "images/customer_designs/RFG/RFG-5.jpg", status: "pending", uploadDate: "2026-02-01", productType: "Dairy", format: "LBA100B-H", notes: "New spring design" },
  { id: 9, name: "Unikai Water Pack Design", image: "images/customer_designs/Unikai/UNIKAI-5.jpg", status: "approved", uploadDate: "2025-12-15", productType: "Water", format: "200S", notes: "" },
  { id: 10, name: "OAT Export Market Design", image: "images/customer_designs/OAT/FLOAT-7.jpg", status: "approved", uploadDate: "2026-01-28", productType: "Beverage", format: "LBA1000B", notes: "Export market version" },
];

// ============================================
// AUTH
// ============================================
function isLoggedIn() {
  return localStorage.getItem("LamiPak_auth") === "true";
}

function login(username, password) {
  if (username && password) {
    localStorage.setItem("LamiPak_auth", "true");
    localStorage.setItem(
      "LamiPak_user",
      JSON.stringify({
        name: username,
        company: "Zhang San Packaging Co., Ltd.",
        email: username.includes("@") ? username : username + "@company.com",
      }),
    );
    return true;
  }
  return false;
}

function logout() {
  localStorage.removeItem("LamiPak_auth");
  localStorage.removeItem("LamiPak_user");
  window.location.href = "index.html";
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("LamiPak_user")) || { name: "User", company: "Company", email: "" };
  } catch {
    return { name: "User", company: "Company", email: "" };
  }
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

// ============================================
// CART
// ============================================
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("LamiPak_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("LamiPak_cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity = 1, artworkId) {
  const cart = getCart();
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
    if (artworkId) existing.artworkId = artworkId;
  } else {
    const item = { id: product.id, name: product.name, nameCn: product.nameCn, image: product.image, format: product.format, material: product.material, machine: product.machine, filling: product.filling, price: product.price, quantity };
    if (artworkId) item.artworkId = artworkId;
    cart.push(item);
  }
  saveCart(cart);
  showToast("Added to Cart", `${product.name} x${quantity}`, "success");
  renderSlideoutCart();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  renderSlideoutCart();
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
  renderSlideoutCart();
}

function getCartTotal() {
  return getCart().reduce((s, i) => s + i.price * i.quantity, 0);
}
function getCartCount() {
  return getCart().reduce((s, i) => s + i.quantity, 0);
}
function clearCart() {
  saveCart([]);
  renderSlideoutCart();
}

function updateCartBadge() {
  const count = getCartCount();
  const total = getCartTotal();
  document.querySelectorAll(".cart-badge").forEach((b) => {
    b.textContent = count;
    b.style.display = count > 0 ? "flex" : "none";
  });
  document.querySelectorAll(".cart-total-display").forEach((el) => {
    el.textContent = count > 0 ? `${count} | ${formatPrice(total)}` : "";
  });
}

// ============================================
// ORDERS
// ============================================
function getOrders() {
  try {
    const s = JSON.parse(localStorage.getItem("LamiPak_orders"));
    if (s && s.length) return s;
  } catch {}
  localStorage.setItem("LamiPak_orders", JSON.stringify(sampleOrders));
  return sampleOrders;
}

function saveOrders(orders) {
  localStorage.setItem("LamiPak_orders", JSON.stringify(orders));
}

function placeOrder(deliveryDate, notes) {
  const cart = getCart();
  if (!cart.length) return null;
  const orders = getOrders();
  const now = new Date();
  const ds = now.toISOString().slice(0, 10).replace(/-/g, "");
  const seq = String(orders.length + 1).padStart(3, "0");
  const order = {
    id: `ORD-${ds}-${seq}`,
    date: now.toISOString().slice(0, 10),
    status: "pending",
    statusLabel: "Pending Review",
    statusStep: 1,
    total: getCartTotal(),
    items: cart.map((i) => ({ ...i })),
    deliveryDate: deliveryDate || "",
    address: "369 Xinnan West Road, Kunshan",
    notes: notes || "",
  };
  orders.unshift(order);
  saveOrders(orders);
  clearCart();
  return order;
}

function getOrderById(id) {
  return getOrders().find((o) => o.id === id);
}

// ============================================
// ARTWORKS
// ============================================
function getArtworks() {
  try {
    const s = JSON.parse(localStorage.getItem("LamiPak_artworks"));
    if (s && s.length) return s;
  } catch {}
  localStorage.setItem("LamiPak_artworks", JSON.stringify(sampleArtworks));
  return sampleArtworks;
}
function saveArtworks(artworks) {
  localStorage.setItem("LamiPak_artworks", JSON.stringify(artworks));
}
function addArtwork(artwork) {
  const artworks = getArtworks();
  artwork.id = artworks.length ? Math.max(...artworks.map((a) => a.id)) + 1 : 1;
  artwork.uploadDate = new Date().toISOString().slice(0, 10);
  artwork.status = "pending";
  artworks.unshift(artwork);
  saveArtworks(artworks);
  return artwork;
}
function deleteArtwork(id) {
  let artworks = getArtworks();
  artworks = artworks.filter((a) => a.id !== id);
  saveArtworks(artworks);
}
function getApprovedArtworks() {
  return getArtworks().filter((a) => a.status === "approved");
}

// ============================================
// NOTIFICATIONS
// ============================================
function getNotifications() {
  try {
    const s = JSON.parse(localStorage.getItem("LamiPak_notifs"));
    if (s) return s;
  } catch {}
  localStorage.setItem("LamiPak_notifs", JSON.stringify(sampleNotifications));
  return sampleNotifications;
}

function saveNotifications(notifs) {
  localStorage.setItem("LamiPak_notifs", JSON.stringify(notifs));
}

function getUnreadCount() {
  return getNotifications().filter((n) => !n.read).length;
}

function markNotificationRead(id) {
  const notifs = getNotifications();
  const n = notifs.find((x) => x.id === id);
  if (n) n.read = true;
  saveNotifications(notifs);
  updateNotifBadge();
}

function markAllRead() {
  const notifs = getNotifications();
  notifs.forEach((n) => (n.read = true));
  saveNotifications(notifs);
  updateNotifBadge();
  renderNotifPanel();
}

function updateNotifBadge() {
  const count = getUnreadCount();
  document.querySelectorAll(".notif-badge").forEach((b) => {
    b.textContent = count;
    b.style.display = count > 0 ? "flex" : "none";
  });
}

function renderNotifPanel() {
  const panel = document.getElementById("notifPanel");
  if (!panel) return;
  const notifs = getNotifications();
  const colors = { warning: "var(--warning)", info: "var(--accent)", success: "var(--success)" };

  panel.querySelector(".notif-list").innerHTML = notifs
    .map(
      (n) => `
    <a href="${n.link}" class="notif-item ${n.read ? "read" : ""}" onclick="markNotificationRead(${n.id})">
      <span class="notif-icon" style="color: ${colors[n.type] || "var(--accent)"}">${n.icon}</span>
      <div class="notif-content">
        <div class="notif-title">${n.title}</div>
        <div class="notif-msg">${n.message}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      ${!n.read ? '<span class="notif-dot"></span>' : ""}
    </a>
  `,
    )
    .join("");
}

function toggleNotifPanel() {
  const panel = document.getElementById("notifPanel");
  if (!panel) return;
  panel.classList.toggle("show");
  if (panel.classList.contains("show")) renderNotifPanel();
}

// ============================================
// SLIDE-OUT CART
// ============================================
function toggleSlideoutCart() {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  drawer.classList.toggle("open");
  document.body.classList.toggle("cart-open");
  if (drawer.classList.contains("open")) renderSlideoutCart();
}

function closeSlideoutCart() {
  const drawer = document.getElementById("cartDrawer");
  if (drawer) {
    drawer.classList.remove("open");
    document.body.classList.remove("cart-open");
  }
}

function renderSlideoutCart() {
  const container = document.getElementById("cartDrawerItems");
  const summaryEl = document.getElementById("cartDrawerSummary");
  if (!container) return;
  const cart = getCart();
  updateCartBadge();

  if (!cart.length) {
    container.innerHTML = '<div class="empty-state" style="padding: 40px 20px;"><div class="icon">&#128722;</div><h3>Cart is Empty</h3><p>Add products to get started</p></div>';
    if (summaryEl) summaryEl.innerHTML = "";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="drawer-cart-item">
      <img src="${item.image}" alt="" class="drawer-cart-img">
      <div class="drawer-cart-info">
        <div class="drawer-cart-name">${item.name}</div>
        <div class="drawer-cart-meta">${item.format} &middot; ${item.material}</div>
        <div class="drawer-cart-bottom">
          <div class="qty-sm">
            <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1}); renderSlideoutCart();">-</button>
            <span>${item.quantity}</span>
            <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1}); renderSlideoutCart();">+</button>
          </div>
          <span class="drawer-cart-price">${formatPrice(item.price * item.quantity)}</span>
          <button class="drawer-cart-remove" onclick="removeFromCart(${item.id})">&#10005;</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");

  const total = getCartTotal();
  const tax = total * 0.06;
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="drawer-summary-row"><span>Subtotal</span><span>${formatPrice(total)}</span></div>
      <div class="drawer-summary-row"><span>Tax (6%)</span><span>${formatPrice(tax)}</span></div>
      <div class="drawer-summary-total"><span>Total</span><span>${formatPrice(total + tax)}</span></div>
      <a href="cart.html" class="btn btn-primary btn-full" style="margin-top: 12px;">Checkout</a>
      <button class="btn btn-ghost btn-sm btn-full" style="margin-top: 6px;" onclick="if(confirm('Clear cart?')){clearCart();}">Clear Cart</button>
    `;
  }
}

// ============================================
// TOAST
// ============================================
function showToast(title, message, type = "success") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const colors = { success: "var(--success)", error: "var(--error)", info: "var(--accent)", warning: "var(--warning)" };
  const icons = { success: "&#10003;", error: "&#10007;", info: "&#8505;", warning: "&#9888;" };
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.style.borderLeftColor = colors[type] || colors.success;
  toast.innerHTML = `
    <span class="toast-icon" style="color:${colors[type] || colors.success}">${icons[type] || icons.success}</span>
    <div class="toast-body"><div class="toast-title">${title}</div><div class="toast-msg">${message}</div></div>
    <button class="toast-close" onclick="this.parentElement.classList.add('toast-out');setTimeout(()=>this.parentElement.remove(),300)">&times;</button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// HEADER
// ============================================
function renderHeader(activePage) {
  const user = getUser();
  const initials = user.name.charAt(0).toUpperCase();
  const unread = getUnreadCount();

  const el = document.getElementById("site-header");
  if (!el) return;
  el.innerHTML = `
    <div class="site-header-bar">
      <div class="container header-inner">
        <a href="home.html" class="header-brand">
          <span class="brand-icon">LP</span>
          <span>LamiPak</span>
        </a>
        <nav class="header-nav">
          <a href="home.html" class="${activePage === "home" ? "active" : ""}">Dashboard</a>
          <a href="products.html" class="${activePage === "products" ? "active" : ""}">Products</a>
          <a href="artworks.html" class="${activePage === "artworks" ? "active" : ""}">My Artworks</a>
          <a href="orders.html" class="${activePage === "orders" ? "active" : ""}">My Orders</a>
          <a href="contact.html" class="${activePage === "contact" ? "active" : ""}">Contact</a>
        </nav>
        <div class="header-actions">
          <button class="header-icon-btn" onclick="toggleNotifPanel()" title="Notifications">
            &#128276;
            <span class="notif-badge" style="display:${unread > 0 ? "flex" : "none"}">${unread}</span>
          </button>
          <button class="header-icon-btn" onclick="toggleSlideoutCart()" title="Cart">
            &#128722;
            <span class="cart-badge" style="display:${getCartCount() > 0 ? "flex" : "none"}">${getCartCount()}</span>
          </button>
          <span class="cart-total-display">${getCartCount() > 0 ? getCartCount() + " | " + formatPrice(getCartTotal()) : ""}</span>
          <div class="user-dropdown-wrap">
            <button class="user-avatar-btn" onclick="this.parentElement.querySelector('.dropdown-menu').classList.toggle('show')">
              <span class="avatar">${initials}</span>
              <span class="user-name">${user.name}</span>
            </button>
            <div class="dropdown-menu">
              <div class="dropdown-header">${user.company}</div>
              <a href="orders.html">&#128230; My Orders</a>
              <a href="cart.html">&#128722; Cart</a>
              <div class="dropdown-divider"></div>
              <a href="#" onclick="logout();return false;">&#128682; Sign Out</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Notification Panel -->
    <div class="notif-panel" id="notifPanel">
      <div class="notif-panel-header">
        <span>Notifications</span>
        <button class="btn-link" onclick="markAllRead()">Mark all read</button>
      </div>
      <div class="notif-list"></div>
    </div>
    <!-- Cart Drawer -->
    <div class="cart-drawer-backdrop" onclick="closeSlideoutCart()"></div>
    <div class="cart-drawer" id="cartDrawer">
      <div class="cart-drawer-header">
        <h3>Shopping Cart</h3>
        <button class="cart-drawer-close" onclick="closeSlideoutCart()">&times;</button>
      </div>
      <div class="cart-drawer-items" id="cartDrawerItems"></div>
      <div class="cart-drawer-summary" id="cartDrawerSummary"></div>
    </div>
  `;

  updateCartBadge();
  updateNotifBadge();

  // Close panels on outside click
  document.addEventListener("click", (e) => {
    const notifPanel = document.getElementById("notifPanel");
    if (notifPanel && notifPanel.classList.contains("show") && !e.target.closest(".notif-panel") && !e.target.closest('[onclick*="toggleNotifPanel"]')) {
      notifPanel.classList.remove("show");
    }
    if (!e.target.closest(".user-dropdown-wrap")) {
      document.querySelectorAll(".dropdown-menu.show").forEach((m) => m.classList.remove("show"));
    }
  });
}

// ============================================
// FOOTER
// ============================================
function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">LP LamiPak Packaging</div>
          <p class="footer-desc">Leading provider of premium packaging solutions. Quality, innovation, and sustainability.</p>
        </div>
        <div class="footer-col"><h4>Quick Links</h4><a href="home.html">Dashboard</a><a href="products.html">Products</a><a href="orders.html">My Orders</a><a href="contact.html">Contact</a></div>
        <div class="footer-col"><h4>Products</h4><a href="products.html">Beverage</a><a href="products.html">Dairy</a><a href="products.html">Custom</a><a href="products.html">Eco-Friendly</a></div>
        <div class="footer-col"><h4>Contact</h4><a href="#">369 Xinnan West Rd, Kunshan</a><a href="#">+86 21 8888 6666</a><a href="#">service@lamipak.com</a><a href="#">Mon-Fri 9:00-18:00</a></div>
      </div>
      <div class="footer-bottom">&copy; 2026 LamiPak Packaging Co., Ltd. All rights reserved.</div>
    </div>
  `;
}

// ============================================
// UTILITIES
// ============================================
function formatPrice(n) {
  return "¥" + Number(n).toFixed(2);
}
function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

// ============================================
// INIT
// ============================================
function initCommon(activePage) {
  renderHeader(activePage);
  renderFooter();
}
