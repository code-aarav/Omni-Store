// --- State Management ---
let state = {
    inventory: [
        { id: 1, name: 'Eco-Friendly Detergent', shelf: 'Shelf A (Grocery)', stock: 45, minStock: 10, costPrice: 450, price: 609, mfg: '2025-10-10', exp: '2027-10-10', defects: 0 },
        { id: 2, name: 'Organic Milk 1L', shelf: 'Shelf B (Dairy)', stock: 8, minStock: 15, costPrice: 40, price: 125, mfg: '2026-01-01', exp: '2026-01-07', defects: 1 },
        { id: 3, name: 'Whole Wheat Bread', shelf: 'Shelf A (Grocery)', stock: 25, minStock: 10, costPrice: 25, price: 105, mfg: '2026-01-02', exp: '2026-01-08', defects: 0 },
        { id: 4, name: 'Paracetamol 500mg', shelf: 'Shelf C (Pharmacy)', stock: 120, minStock: 50, costPrice: 15, price: 100, mfg: '2025-12-01', exp: '2028-12-01', defects: 0 },
        { id: 5, name: 'Greek Yogurt', shelf: 'Shelf B (Dairy)', stock: 5, minStock: 10, price: 240, costPrice: 150, mfg: '2025-12-25', exp: '2026-01-20', defects: 2 },
        { id: 6, name: 'Basmati Rice 5kg', shelf: 'Shelf A (Grocery)', stock: 30, minStock: 10, costPrice: 700, price: 910, mfg: '2025-11-01', exp: '2027-11-01', defects: 0 },
        { id: 16, name: 'Doms Drawing Pencils', shelf: 'Shelf D (Stationery)', stock: 50, minStock: 10, costPrice: 80, price: 150, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 17, name: 'Classmate Notebook A4', shelf: 'Shelf D (Stationery)', stock: 100, minStock: 20, costPrice: 45, price: 115, mfg: '2025-05-01', exp: '2030-01-01', defects: 0 },
        { id: 18, name: 'Nivea Soft Cream 200ml', shelf: 'Shelf E (Skincare)', stock: 25, minStock: 5, costPrice: 180, price: 340, mfg: '2025-08-01', exp: '2027-08-01', defects: 0 },
        { id: 19, name: 'Neutrogena Sunscreen', shelf: 'Shelf E (Skincare)', stock: 15, minStock: 5, costPrice: 450, price: 610, mfg: '2025-10-01', exp: '2027-10-01', defects: 0 },
        { id: 20, name: 'Fogg Deo Body Spray', shelf: 'Shelf F (Perfumes)', stock: 40, minStock: 10, costPrice: 120, price: 280, mfg: '2025-11-01', exp: '2028-11-01', defects: 0 },
        { id: 21, name: 'Wild Stone Perfume', shelf: 'Shelf F (Perfumes)', stock: 20, minStock: 5, costPrice: 350, price: 599, mfg: '2025-12-01', exp: '2028-12-01', defects: 0 },
        { id: 22, name: 'Vicks Vaporub 50g', shelf: 'Shelf C (Pharmacy)', stock: 60, minStock: 15, costPrice: 70, price: 155, mfg: '2025-06-01', exp: '2027-06-01', defects: 0 },
        { id: 23, name: 'Digene Tablets-10s', shelf: 'Shelf C (Pharmacy)', stock: 100, minStock: 30, costPrice: 12, price: 72, mfg: '2025-01-01', exp: '2028-01-01', defects: 0 },
        { id: 24, name: 'Bailley Water 1L', shelf: 'Shelf A (Grocery)', stock: 150, minStock: 50, costPrice: 10, price: 80, mfg: '2026-01-01', exp: '2026-12-01', defects: 0 },
        { id: 25, name: 'Colgate Toothpaste 100g', shelf: 'Shelf C (Pharmacy)', stock: 60, minStock: 15, costPrice: 45, price: 65, mfg: '2025-11-01', exp: '2027-11-01', defects: 0 },
        { id: 26, name: 'Oral-B Toothbrush', shelf: 'Shelf C (Pharmacy)', stock: 40, minStock: 10, costPrice: 20, price: 40, mfg: '2025-10-01', exp: '2030-10-01', defects: 0 },
        { id: 27, name: 'Hair Comb', shelf: 'Shelf E (Skincare)', stock: 30, minStock: 5, costPrice: 15, price: 35, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 28, name: 'Parachute Coconut Oil 200ml', shelf: 'Shelf E (Skincare)', stock: 25, minStock: 8, costPrice: 85, price: 110, mfg: '2025-09-01', exp: '2027-09-01', defects: 0 },
        { id: 29, name: 'Dove Soap Bar 3pk', shelf: 'Shelf E (Skincare)', stock: 50, minStock: 15, costPrice: 120, price: 160, mfg: '2025-12-01', exp: '2027-12-01', defects: 0 },
        { id: 30, name: 'Head & Shoulders Shampoo', shelf: 'Shelf E (Skincare)', stock: 35, minStock: 10, costPrice: 180, price: 240, mfg: '2025-11-15', exp: '2027-11-15', defects: 0 },
        { id: 31, name: 'Dove Conditioner 180ml', shelf: 'Shelf E (Skincare)', stock: 20, minStock: 5, costPrice: 160, price: 210, mfg: '2025-11-20', exp: '2027-11-20', defects: 0 },
        { id: 32, name: 'Coca Cola 2L', shelf: 'Shelf A (Grocery)', stock: 40, minStock: 12, costPrice: 65, price: 95, mfg: '2026-01-01', exp: '2026-07-01', defects: 0 },
        { id: 33, name: 'Cadbury Dairy Milk Silk', shelf: 'Shelf A (Grocery)', stock: 60, minStock: 20, costPrice: 50, price: 80, mfg: '2025-12-10', exp: '2026-12-10', defects: 0 },
        { id: 34, name: 'Britannia Good Day Biscuits', shelf: 'Shelf A (Grocery)', stock: 80, minStock: 25, costPrice: 20, price: 35, mfg: '2025-12-05', exp: '2026-06-05', defects: 0 },
        { id: 35, name: 'Sugar 1kg', shelf: 'Shelf A (Grocery)', stock: 100, minStock: 30, costPrice: 38, price: 48, mfg: '2026-01-02', exp: '2027-01-02', defects: 0 },
        { id: 36, name: 'Tata Salt 1kg', shelf: 'Shelf A (Grocery)', stock: 120, minStock: 40, costPrice: 18, price: 28, mfg: '2025-12-20', exp: '2027-12-20', defects: 0 },
        { id: 37, name: 'Everest Turmeric Powder', shelf: 'Shelf A (Grocery)', stock: 45, minStock: 10, costPrice: 30, price: 42, mfg: '2025-11-01', exp: '2026-11-01', defects: 0 },
        { id: 38, name: 'Red Label Tea 500g', shelf: 'Shelf A (Grocery)', stock: 35, minStock: 10, costPrice: 220, price: 280, mfg: '2025-10-01', exp: '2026-10-01', defects: 0 },
        { id: 39, name: 'Nescafe Classic Coffee 50g', shelf: 'Shelf A (Grocery)', stock: 30, minStock: 8, costPrice: 130, price: 170, mfg: '2025-09-01', exp: '2027-09-01', defects: 0 },
        { id: 40, name: 'Maggi Noodles 4-Pack', shelf: 'Shelf A (Grocery)', stock: 70, minStock: 20, costPrice: 45, price: 56, mfg: '2025-12-15', exp: '2026-09-15', defects: 0 },
        { id: 41, name: 'Kissan Tomato Ketchup', shelf: 'Shelf A (Grocery)', stock: 40, minStock: 10, costPrice: 95, price: 135, mfg: '2025-11-01', exp: '2026-11-01', defects: 0 },
        { id: 42, name: 'Amul Fresh Cream 250ml', shelf: 'Shelf B (Dairy)', stock: 15, minStock: 5, costPrice: 55, price: 72, mfg: '2026-01-03', exp: '2026-01-15', defects: 0 },
        { id: 43, name: 'Whisper Ultra Wings 15s', shelf: 'Shelf C (Pharmacy)', stock: 50, minStock: 15, costPrice: 180, price: 240, mfg: '2025-08-01', exp: '2028-08-01', defects: 0 },
        { id: 44, name: 'Kissan Mixed Fruit Jam', shelf: 'Shelf A (Grocery)', stock: 25, minStock: 8, costPrice: 110, price: 150, mfg: '2025-10-10', exp: '2026-10-10', defects: 0 },
        { id: 45, name: 'Plastic Storage Container Set', shelf: 'Shelf A (Grocery)', stock: 15, minStock: 5, costPrice: 250, price: 450, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 46, name: 'Steel Tiffin Box', shelf: 'Shelf A (Grocery)', stock: 10, minStock: 3, costPrice: 350, price: 599, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 47, name: 'Ball Pens Blue (Pack of 5)', shelf: 'Shelf D (Stationery)', stock: 100, minStock: 20, costPrice: 20, price: 50, mfg: '2025-06-01', exp: '2028-06-01', defects: 0 },
        { id: 48, name: 'A4 Printer Paper (500 sheets)', shelf: 'Shelf D (Stationery)', stock: 20, minStock: 5, costPrice: 220, price: 320, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 49, name: 'Stapler & Pins', shelf: 'Shelf D (Stationery)', stock: 15, minStock: 5, costPrice: 60, price: 110, mfg: '2025-01-01', exp: '2030-01-01', defects: 0 },
        { id: 50, name: 'Everest Garam Masala 100g', shelf: 'Shelf A (Grocery)', stock: 40, minStock: 10, costPrice: 45, price: 62, mfg: '2025-11-01', exp: '2026-11-01', defects: 0 },
    ],
    supplierCredits: [
        { id: 1, supplier: 'Reliance Wholesale', amount: 15400, lastUpdated: '2026-01-01' },
        { id: 2, supplier: 'Amul Dist', amount: 3200, lastUpdated: '2026-01-02' }
    ],
    staff: [
        { id: 1, name: 'John Doe', role: 'Store Manager', shift: 'Morning', contact: '+91 98765 43210', status: 'Active' },
        { id: 2, name: 'Sarah Smith', role: 'Cashier', shift: 'Evening', contact: '+91 98765 43211', status: 'Active' },
        { id: 3, name: 'Mike Ross', role: 'Inventory Clerk', shift: 'Morning', contact: '+91 98765 43212', status: 'On Leave' },
        { id: 4, name: 'Anita Verma', role: 'Sales Assistant', shift: 'Morning', contact: '+91 98765 43213', status: 'Active' },
        { id: 5, name: 'Rahul Khanna', role: 'Billing Clerk', shift: 'Night', contact: '+91 98765 43214', status: 'Active' },
        { id: 6, name: 'Priya Singh', role: 'Stock Supervisor', shift: 'Evening', contact: '+91 98765 43215', status: 'Active' },
        { id: 7, name: 'David Wilson', role: 'Security', shift: 'Night', contact: '+91 98765 43216', status: 'Active' }
    ],
    customers: [
        { id: 1, name: 'Alice Walker', phone: '9999900001', visits: 12, totalSpend: 14500, lastVisit: '2026-01-02' },
        { id: 2, name: 'Bob Johnson', phone: '9999900002', visits: 5, totalSpend: 3200, lastVisit: '2026-01-01' },
        { id: 3, name: 'Charlie Dean', phone: '9999900003', visits: 1, totalSpend: 450, lastVisit: '2026-01-03' }
    ],
    orders: [
        {
            id: 'INV-SAMPLE-001',
            date: new Date(Date.now() - 86400000).toISOString(),
            customer: 'Alice Walker',
            staff: 'John Doe',
            total: 1250,
            profit: 550,
            items: [{ name: 'Basmati Rice 5kg', price: 910, qty: 1 }]
        }
    ],
    cart: [],
    revenue: {
        today: 0,
        month: 1250,
        totalProfit: 550,
        lastReset: new Date().toISOString()
    },
    settings: { tax: 5, discount: 0 }
};

// Global Chart Instances
let salesChartInstance = null;
let categoryChartInstance = null;

// --- Real Database (IndexedDB) ---
const DB_CONFIG = { name: 'OmniStoreDB', version: 1, store: 'appState' };

function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version);
        request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(DB_CONFIG.store)) {
                db.createObjectStore(DB_CONFIG.store);
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// --- Initialization ---
async function init() {
    // Login Check
    const isLoggedIn = sessionStorage.getItem('omnistore_auth');
    if (isLoggedIn) {
        document.getElementById('login-screen').style.display = 'none';
    }

    // Load from DB
    let savedState = null;
    try {
        const db = await initDB();
        savedState = await new Promise((resolve) => {
            const tx = db.transaction(DB_CONFIG.store, 'readonly');
            const req = tx.objectStore(DB_CONFIG.store).get('latest');
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
        });
    } catch (e) {
        console.log("DB Load Error, falling back to defaults");
    }

    // Migration: Check LocalStorage if DB is empty to restore previous data
    if (!savedState) {
        const localData = localStorage.getItem('omnistore_state');
        if (localData) {
            try {
                savedState = JSON.parse(localData);
            } catch (e) { console.error("Migration failed", e); }
        }
    }

    if (savedState) {
        let loadedState = savedState;

        // SAFE MERGE: Add new fields/items without deleting old ones
        state.inventory.forEach(newItem => {
            const existing = loadedState.inventory.find(i => i.id === newItem.id || i.name === newItem.name);
            if (!existing) {
                loadedState.inventory.push(newItem);
            } else {
                // Fill missing fields (costPrice, mfg, etc.)
                if (existing.costPrice === undefined) existing.costPrice = newItem.costPrice || Math.floor(existing.price * 0.7);
                if (!existing.mfg) existing.mfg = newItem.mfg || '2025-01-01';
                if (!existing.exp) existing.exp = newItem.exp || '2026-06-01';
                if (existing.defects === undefined) existing.defects = 0;
            }
        });

        // Add missing staff
        state.staff.forEach(newS => {
            if (!loadedState.staff.find(s => s.name === newS.name)) loadedState.staff.push(newS);
        });

        if (!loadedState.supplierCredits) loadedState.supplierCredits = [...state.supplierCredits];

        // Ensure profit tracking exists
        if (!loadedState.revenue.totalProfit) {
            let p = 0;
            loadedState.orders.forEach(o => p += (o.profit || 0));
            loadedState.revenue.totalProfit = p;
        }

        if (!loadedState.settings) loadedState.settings = { tax: 5, discount: 0 };

        state = loadedState;
        saveState();
    } else {
        saveState();
    }

    checkRevenueReset();
    renderAll();
    loadSettingsUI();
    updateDateDisplay();
}

// --- Auth ---
function handleLogin() {
    const u = document.getElementById('login-user').value;
    const p = document.getElementById('login-pass').value;
    if (u === 'admin' && p === 'admin') {
        sessionStorage.setItem('omnistore_auth', 'true');
        document.getElementById('login-screen').style.display = 'none';
    } else {
        alert('Invalid Credentials (Try admin/admin)');
    }
}
function handleLogout() {
    sessionStorage.removeItem('omnistore_auth');
    location.reload();
}

async function resetToDefaults() {
    if (confirm("This will reset all inventory, staff, and revenue to default settings. History will be cleared. Continue?")) {
        localStorage.removeItem('omnistore_state');
        
        try {
            const db = await initDB();
            const tx = db.transaction(DB_CONFIG.store, 'readwrite');
            tx.objectStore(DB_CONFIG.store).clear();
            tx.oncomplete = () => location.reload();
        } catch (e) {
            console.error("DB Reset failed", e);
            location.reload();
        }
    }
}

async function saveState() {
    try {
        const db = await initDB();
        const tx = db.transaction(DB_CONFIG.store, 'readwrite');
        tx.objectStore(DB_CONFIG.store).put(JSON.parse(JSON.stringify(state)), 'latest');
    } catch (e) {
        console.error("Database Save Failed", e);
    }
}

// --- Date & Revenue Logic ---
function checkRevenueReset() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const lastResetStr = state.revenue.lastReset.split('T')[0];

    if (todayStr !== lastResetStr) {
        state.revenue.today = 0;
        const currentMonth = now.getMonth();
        const lastResetMonth = state.revenue.lastReset ? new Date(state.revenue.lastReset).getMonth() : -1;

        if (currentMonth !== lastResetMonth) {
            state.revenue.month = 0;
        }

        state.revenue.lastReset = now.toISOString();
        saveState();
    }
}

function updateDateDisplay() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').innerText = now.toLocaleDateString(undefined, options);
}

// --- Navigation ---
function switchSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
        if (event && event.currentTarget) {
            event.currentTarget.classList.add('active');
        } else {
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                if (item.textContent.toLowerCase().includes(sectionId)) item.classList.add('active');
            });
        }
    }
}

// --- Rendering Logic ---
function renderAll() {
    renderStats();
    renderInventory();
    renderCart();
    renderStaff();
    renderCustomers();
    renderRecentOrders();
    renderOrderHistory();
    renderSupplierCredits();
    renderCharts();
    lucide.createIcons();
}

function renderStats() {
    const todayEl = document.getElementById('today-rev');
    const monthEl = document.getElementById('month-rev');
    const profitEl = document.getElementById('total-profit');

    const todayVal = state.revenue.today;
    const monthVal = state.revenue.month;
    const profitVal = state.revenue.totalProfit || 0;

    todayEl.innerText = `₹${todayVal.toLocaleString()}`;
    monthEl.innerText = `₹${monthVal.toLocaleString()}`;
    if (profitEl) profitEl.innerText = `₹${profitVal.toLocaleString()}`;

    // Color logic: Red for loss (<0), Green for profit (>=0)
    todayEl.style.color = todayVal < 0 ? 'var(--danger)' : 'var(--success)';
    monthEl.style.color = monthVal < 0 ? 'var(--danger)' : 'var(--success)';
    if (profitEl) profitEl.style.color = profitVal < 0 ? 'var(--danger)' : 'var(--success)';

    const lowStockCount = state.inventory.filter(item => item.stock < item.minStock).length;
    document.getElementById('stock-alerts').innerText = lowStockCount;

    const alertEl = document.getElementById('auto-order-count');
    alertEl.innerHTML = `${lowStockCount} Pending Auto-orders <span style="text-decoration: underline; cursor: pointer; margin-left:8px;" onclick="autoRestockAll()">(Restock All)</span>`;

    const customersEl = document.getElementById('total-customers');
    if (customersEl) customersEl.innerText = state.customers.length;
}

function renderInventory() {
    const tbody = document.querySelector('#inventory-table tbody');
    tbody.innerHTML = '';

    // Filter & Sort
    const searchVal = document.getElementById('inv-search')?.value.toLowerCase() || '';
    const shelfVal = document.getElementById('inv-filter-shelf')?.value || '';
    const sortVal = document.getElementById('inv-sort')?.value || 'name';

    let filtered = state.inventory.filter(item => {
        return item.name.toLowerCase().includes(searchVal) && (shelfVal === '' || item.shelf === shelfVal);
    });

    filtered.sort((a, b) => {
        if (sortVal === 'price-low') return a.price - b.price;
        if (sortVal === 'price-high') return b.price - a.price;
        if (sortVal === 'stock-low') return a.stock - b.stock;
        if (sortVal === 'expiry') return new Date(a.exp) - new Date(b.exp);
        return a.name.localeCompare(b.name);
    });

    filtered.forEach(item => {
        const isLow = item.stock < item.minStock;
        const profit = item.price - item.costPrice;
        const margin = ((profit / item.price) * 100).toFixed(1);

        const expDate = new Date(item.exp);
        const isExpired = expDate < new Date();

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight:600;">${item.name}</div>
                <div style="font-size:0.7rem; opacity:0.6;">MFG: ${item.mfg} | EXP: ${item.exp}</div>
            </td>
            <td><span class="badge btn-outline">${item.shelf}</span></td>
            <td>
                ${item.stock} units
                ${item.defects > 0 ? `<div style="font-size:0.7rem; color:var(--danger)">Return: ${item.defects} Defect</div>` : ''}
            </td>
            <td>
                <div>₹${item.price.toLocaleString()}</div>
                <div style="font-size:0.7rem; color:var(--success)">Profit: ₹${profit} (${margin}%)</div>
            </td>
            <td>
                <span class="badge ${isExpired ? 'badge-danger' : isLow ? 'badge-warning' : 'badge-success'}">
                    ${isExpired ? 'Expired' : isLow ? 'Low Stock' : 'Good'}
                </span>
            </td>
            <td style="display: flex; gap: 0.5rem;">
                <button class="btn btn-primary" style="padding: 4px 8px;" onclick="quickAddToCart(${item.id})">
                    <i data-lucide="shopping-cart" style="width: 14px;"></i>
                </button>
                <button class="btn btn-outline" style="padding: 4px 8px;" onclick="editInventory(${item.id})"><i data-lucide="edit" style="width: 14px;"></i></button>
                <button class="btn btn-outline" style="padding: 4px 8px; color: var(--danger); border-color: var(--danger);" onclick="deleteInventory(${item.id})"><i data-lucide="trash-2" style="width: 14px;"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    lucide.createIcons();
}

function renderCharts() {
    const ctxSales = document.getElementById('salesChart');
    const ctxCategory = document.getElementById('categoryChart');

    if (!ctxSales || !ctxCategory) return;

    // 1. Prepare Sales Data (Last 7 Days)
    const last7Days = [];
    const salesData = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        last7Days.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
        
        // Sum orders for this date
        const dayTotal = state.orders
            .filter(o => o.date.startsWith(dateStr))
            .reduce((sum, o) => sum + o.total, 0);
        salesData.push(dayTotal);
    }

    // 2. Prepare Category Data (By Shelf Value)
    const shelves = {};
    state.inventory.forEach(item => {
        const shelfName = item.shelf.split('(')[0].trim(); // "Shelf A"
        if (!shelves[shelfName]) shelves[shelfName] = 0;
        shelves[shelfName] += (item.price * item.stock);
    });
    
    const categoryLabels = Object.keys(shelves);
    const categoryData = Object.values(shelves);

    // Destroy existing charts to prevent overlay
    if (salesChartInstance) salesChartInstance.destroy();
    if (categoryChartInstance) categoryChartInstance.destroy();

    // Create Sales Chart
    salesChartInstance = new Chart(ctxSales, {
        type: 'line',
        data: {
            labels: last7Days,
            datasets: [{
                label: 'Revenue (₹)',
                data: salesData,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(150, 150, 150, 0.1)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Create Category Chart
    categoryChartInstance = new Chart(ctxCategory, {
        type: 'doughnut',
        data: {
            labels: categoryLabels,
            datasets: [{
                data: categoryData,
                backgroundColor: ['#6366f1', '#ec4899', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { 
                legend: { position: 'bottom', labels: { color: '#94a3b8' } } 
            }
        }
    });
}

function renderRecentOrders() {
    const tbody = document.querySelector('#recent-orders-table tbody');
    tbody.innerHTML = '';

    state.orders.slice().reverse().slice(0, 5).forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${order.id.slice(-4)}</td>
            <td>${new Date(order.date).toLocaleTimeString()}</td>
            <td>${order.customer}</td>
            <td>₹${order.total.toLocaleString()}</td>
            <td><span class="badge badge-success">Paid</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderStaff() {
    const tbody = document.getElementById('staff-table-body');
    const mini = document.getElementById('staff-mini-list');
    const posStaffSelect = document.getElementById('pos-staff');

    if (!tbody) return;

    tbody.innerHTML = '';
    mini.innerHTML = '';
    if (posStaffSelect) posStaffSelect.innerHTML = '<option value="">Select Staff...</option>';

    state.staff.forEach(person => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${person.name}</td>
            <td>${person.role}</td>
            <td>${person.shift}</td>
            <td>${person.contact}</td>
            <td><span class="badge ${person.status === 'Active' ? 'badge-success' : 'badge-warning'}">${person.status}</span></td>
            <td style="display: flex; gap: 0.5rem;">
                <button class="btn btn-outline" style="padding: 4px;" onclick="editStaff(${person.id})"><i data-lucide="edit" style="width: 14px;"></i></button>
                <button class="btn btn-outline" style="padding: 4px; color: var(--danger);" onclick="deleteStaff(${person.id})"><i data-lucide="trash-2" style="width: 14px;"></i></button>
            </td>
        `;
        tbody.appendChild(tr);

        const div = document.createElement('div');
        div.className = 'glass';
        div.style.padding = '10px';
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.innerHTML = `<span>${person.name}</span> <span style="font-size: 0.8rem; opacity: 0.6;">${person.role}</span>`;
        mini.appendChild(div);

        if (posStaffSelect && person.status === 'Active') {
            const opt = document.createElement('option');
            opt.value = person.name;
            opt.innerText = person.name;
            posStaffSelect.appendChild(opt);
        }
    });
}

function renderCustomers() {
    const tbody = document.getElementById('customer-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    state.customers.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.visits}</td>
            <td>₹${c.totalSpend.toLocaleString()}</td>
            <td>${c.lastVisit}</td>
            <td style="display: flex; gap: 0.5rem;">
                <button class="btn btn-outline" style="padding: 4px;" onclick="editCustomer(${c.id})"><i data-lucide="edit" style="width: 14px;"></i></button>
                <button class="btn btn-outline" style="padding: 4px; color: var(--danger);" onclick="deleteCustomer(${c.id})"><i data-lucide="trash-2" style="width: 14px;"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderOrderHistory() {
    const tbody = document.getElementById('history-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    state.orders.slice().reverse().forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${order.id}</td>
            <td>${new Date(order.date).toLocaleString()}</td>
            <td>${order.customer}</td>
            <td>${order.staff}</td>
            <td>₹${order.total.toLocaleString()}</td>
            <td><span class="badge badge-success">Paid</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderSupplierCredits() {
    const container = document.getElementById('supplier-credit-list');
    if (!container) return;
    container.innerHTML = '';

    state.supplierCredits.forEach(sc => {
        const div = document.createElement('div');
        div.className = 'glass';
        div.style.padding = '15px';
        div.style.marginBottom = '10px';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items: center;">
                <div>
                    <strong>${sc.supplier}</strong>
                    <div style="font-size:0.8rem; opacity:0.6; margin-top:5px;">Last Update: ${sc.lastUpdated}</div>
                </div>
                <div style="text-align: right;">
                    <div style="color:var(--danger); font-weight: 700;">₹${sc.amount.toLocaleString()} Cr.</div>
                    <button class="btn btn-outline" style="padding: 2px 8px; font-size: 0.7rem; margin-top: 5px;" onclick="paySupplierCredit(${sc.id})">Pay Debt</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// --- Settings Logic ---
function loadSettingsUI() {
    if (document.getElementById('setting-tax')) document.getElementById('setting-tax').value = state.settings.tax;
    if (document.getElementById('setting-discount')) document.getElementById('setting-discount').value = state.settings.discount;
    if (document.getElementById('pos-tax')) document.getElementById('pos-tax').value = state.settings.tax;
    if (document.getElementById('pos-discount')) document.getElementById('pos-discount').value = state.settings.discount;
}

function saveSettings() {
    const tax = parseFloat(document.getElementById('setting-tax').value) || 0;
    const discount = parseFloat(document.getElementById('setting-discount').value) || 0;
    state.settings = { tax, discount };
    saveState();
    
    // Update POS inputs
    if (document.getElementById('pos-tax')) document.getElementById('pos-tax').value = tax;
    if (document.getElementById('pos-discount')) document.getElementById('pos-discount').value = discount;
    renderCart();
    alert("Settings Saved!");
}

// --- POS / Cart Logic ---
function handlePOSSearch(val) {
    const results = document.getElementById('search-results');
    if (!val) { results.style.display = 'none'; return; }

    const matches = state.inventory.filter(item => item.name.toLowerCase().includes(val.toLowerCase()));
    results.innerHTML = '';
    matches.forEach(item => {
        const div = document.createElement('div');
        div.style.padding = '10px';
        div.style.cursor = 'pointer';
        div.style.borderBottom = '1px solid var(--border)';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between;">
                <span>${item.name}</span>
                <span>₹${item.price.toLocaleString()}</span>
            </div>
            <small style="color: var(--text-muted)">Stock: ${item.stock} | EXP: ${item.exp}</small>
        `;
        div.onclick = () => addToCart(item);
        results.appendChild(div);
    });
    results.style.display = matches.length ? 'block' : 'none';
}

function addToCart(item) {
    if (item.stock <= 0) { alert("Out of stock!"); return; }
    const existing = state.cart.find(c => c.id === item.id);
    if (existing) {
        if (existing.qty < item.stock) existing.qty++;
        else alert("Stock limit reached");
    } else {
        state.cart.push({ ...item, qty: 1 });
    }
    renderCart();
}

function renderCart() {
    const tbody = document.getElementById('cart-items');
    if (!tbody) return;
    tbody.innerHTML = '';
    let subtotal = 0;

    state.cart.forEach(item => {
        const total = item.price * item.qty;
        subtotal += total;
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.name}</td><td>₹${item.price.toLocaleString()}</td><td>${item.qty}</td><td>₹${total.toLocaleString()}</td><td><i data-lucide="trash" onclick="removeFromCart(${item.id})"></i></td>`;
        tbody.appendChild(tr);
    });

    // Calculate Totals based on inputs
    const taxRate = parseFloat(document.getElementById('pos-tax')?.value) || 0;
    const discountRate = parseFloat(document.getElementById('pos-discount')?.value) || 0;

    const discountAmount = subtotal * (discountRate / 100);
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * (taxRate / 100);
    const finalTotal = taxableAmount + taxAmount;

    document.getElementById('summary-subtotal').innerText = `₹${subtotal.toLocaleString()}`;
    document.getElementById('summary-total').innerText = `₹${finalTotal.toLocaleString()}`;
    lucide.createIcons();
}

function removeFromCart(id) {
    state.cart = state.cart.filter(c => c.id !== id);
    renderCart();
}

// --- Payment Logic ---
function togglePaymentMode() {
    const mode = document.querySelector('input[name="pay-mode"]:checked').value;
    const onlineDiv = document.getElementById('online-payment-options');
    const hiddenInput = document.getElementById('selected-payment-method');
    
    if (mode === 'Online') {
        onlineDiv.style.display = 'block';
        hiddenInput.value = 'Online (Select Wallet)';
    } else {
        onlineDiv.style.display = 'none';
        hiddenInput.value = 'Cash';
    }
}

function selectWallet(wallet) {
    document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('selected-payment-method').value = `Online - ${wallet}`;
}

// --- Business Actions ---
function processOrder() {
    if (state.cart.length === 0) { alert("Cart is empty!"); return; }
    const staffName = document.getElementById('pos-staff').value;
    if (!staffName) { alert("Select handling staff!"); return; }

    const customerName = document.getElementById('invoice-customer').value;
    const paymentMethod = document.getElementById('selected-payment-method').value;
    
    if (paymentMethod.includes('Select Wallet')) {
        alert("Please select a specific wallet (UPI, Paytm, etc.)");
        return;
    }

    const totalText = document.getElementById('summary-total').innerText;
    const total = parseFloat(totalText.replace('₹', '').replace(/,/g, ''));
    const taxRate = parseFloat(document.getElementById('pos-tax').value) || 0;
    const discountRate = parseFloat(document.getElementById('pos-discount').value) || 0;

    let orderProfit = 0;
    state.cart.forEach(cartItem => {
        const invItem = state.inventory.find(i => i.id === cartItem.id);
        if (invItem) {
            invItem.stock -= cartItem.qty;
            orderProfit += (invItem.price - invItem.costPrice) * cartItem.qty;
        }
    });

    // Adjust profit for discount
    let subtotal = 0;
    state.cart.forEach(i => subtotal += (i.price * i.qty));
    const discountAmount = subtotal * (discountRate / 100);
    orderProfit -= discountAmount;

    state.revenue.today += total;
    state.revenue.month += total;
    state.revenue.totalProfit = (state.revenue.totalProfit || 0) + orderProfit;

    const newOrder = {
        id: 'INV-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toISOString(),
        customer: customerName,
        staff: staffName,
        total: total,
        profit: orderProfit,
        items: [...state.cart],
        taxRate: taxRate,
        discountRate: discountRate,
        paymentMethod: paymentMethod
    };
    state.orders.push(newOrder);

    state.cart = [];
    saveState();
    renderAll();
    printInvoice(newOrder);
    alert("Order Processed!");
}

function openRestockModal(id) {
    const item = state.inventory.find(i => i.id === id);
    if (item) {
        const qty = prompt(`Enter new stock quantity for ${item.name}:`, "50");
        if (qty) {
            item.stock += parseInt(qty);
            item.mfg = prompt(`New Manufacturing Date:`, new Date().toISOString().split('T')[0]);
            item.exp = prompt(`New Expiry Date:`, item.exp);
            saveState();
            renderAll();
        }
    }
}

function quickAddToCart(id) {
    const item = state.inventory.find(i => i.id === id);
    if (item) { addToCart(item); switchSection('pos'); }
}

function autoRestockAll() {
    state.inventory.filter(i => i.stock < i.minStock).forEach(i => i.stock += 50);
    saveState(); renderAll(); alert("Auto-restocked all low items.");
}

function paySupplierCredit(id) {
    const credit = state.supplierCredits.find(c => c.id === id);
    if (!credit) return;

    const amountStr = prompt(`Enter amount to pay ${credit.supplier}:\n(Current Debt: ₹${credit.amount.toLocaleString()})`, credit.amount);
    const amount = parseFloat(amountStr);

    if (amount > 0 && !isNaN(amount)) {
        if (amount > credit.amount) {
            alert("Pay amount cannot be higher than debt!");
            return;
        }

        // Subtract from Debt
        credit.amount -= amount;
        credit.lastUpdated = new Date().toISOString().split('T')[0];

        // "Minus with my sales" - Subtract from Revenue (Expense)
        state.revenue.today -= amount;
        state.revenue.month -= amount;

        saveState();
        renderAll();

        alert(`Successfully Paid ₹${amount.toLocaleString()} to ${credit.supplier}.\nThis expense has been deducted from today's sales balance.`);
    }
}

// --- CRUD Operations ---

// Inventory
function handleAddItem(e) {
    e.preventDefault();
    const id = document.getElementById('inv-edit-id').value;
    const name = document.getElementById('new-item-name').value;
    const shelf = document.getElementById('new-item-shelf').value;
    const stock = parseInt(document.getElementById('new-item-stock').value);
    const price = parseFloat(document.getElementById('new-item-price').value);
    const min = parseInt(document.getElementById('new-item-min').value);

    if (id) {
        // Update
        const item = state.inventory.find(i => i.id == id);
        if (item) {
            item.name = name; item.shelf = shelf; item.stock = stock; item.price = price; item.minStock = min;
        }
    } else {
        // Create
        const newItem = {
            id: Date.now(), name, shelf, stock, minStock: min, price, costPrice: price * 0.7, mfg: '2025-01-01', exp: '2026-01-01', defects: 0
        };
        state.inventory.push(newItem);
    }
    saveState(); renderAll(); closeModal('addItemModal');
    e.target.reset(); document.getElementById('inv-edit-id').value = '';
}

function editInventory(id) {
    const item = state.inventory.find(i => i.id === id);
    if (!item) return;
    document.getElementById('inv-edit-id').value = item.id;
    document.getElementById('new-item-name').value = item.name;
    document.getElementById('new-item-shelf').value = item.shelf;
    document.getElementById('new-item-stock').value = item.stock;
    document.getElementById('new-item-price').value = item.price;
    document.getElementById('new-item-min').value = item.minStock;
    openModal('addItemModal');
}

function deleteInventory(id) {
    if (confirm('Delete this item?')) {
        state.inventory = state.inventory.filter(i => i.id !== id);
        saveState(); renderAll();
    }
}

// Staff
function handleAddStaff(e) {
    e.preventDefault();
    const id = document.getElementById('staff-edit-id').value;
    const name = document.getElementById('staff-name').value;
    const role = document.getElementById('staff-role').value;
    const shift = document.getElementById('staff-shift').value;
    const contact = document.getElementById('staff-contact').value;

    if (id) {
        const s = state.staff.find(x => x.id == id);
        if (s) { s.name = name; s.role = role; s.shift = shift; s.contact = contact; }
    } else {
        state.staff.push({ id: Date.now(), name, role, shift, contact, status: 'Active' });
    }
    saveState(); renderAll(); closeModal('addStaffModal');
    e.target.reset(); document.getElementById('staff-edit-id').value = '';
}

function editStaff(id) {
    const s = state.staff.find(x => x.id === id);
    if (!s) return;
    document.getElementById('staff-edit-id').value = s.id;
    document.getElementById('staff-name').value = s.name;
    document.getElementById('staff-role').value = s.role;
    document.getElementById('staff-shift').value = s.shift;
    document.getElementById('staff-contact').value = s.contact;
    openModal('addStaffModal');
}

function deleteStaff(id) {
    if (confirm('Remove this staff member?')) {
        state.staff = state.staff.filter(x => x.id !== id);
        saveState(); renderAll();
    }
}

// Customer
function handleAddCustomer(e) {
    e.preventDefault();
    const id = document.getElementById('cust-edit-id').value;
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;

    if (id) {
        const c = state.customers.find(x => x.id == id);
        if (c) { c.name = name; c.phone = phone; }
    } else {
        state.customers.push({ id: Date.now(), name, phone, visits: 0, totalSpend: 0, lastVisit: '-' });
    }
    saveState(); renderAll(); closeModal('addCustomerModal');
    e.target.reset(); document.getElementById('cust-edit-id').value = '';
}

function editCustomer(id) {
    const c = state.customers.find(x => x.id === id);
    if (!c) return;
    document.getElementById('cust-edit-id').value = c.id;
    document.getElementById('cust-name').value = c.name;
    document.getElementById('cust-phone').value = c.phone;
    openModal('addCustomerModal');
}

function deleteCustomer(id) {
    if (confirm('Delete customer record?')) {
        state.customers = state.customers.filter(x => x.id !== id);
        saveState(); renderAll();
    }
}

// --- Excel Export ---
function exportTableToCSV(tableId, filename) {
    let csv = [];
    let rows;
    
    if (tableId === 'history-table-body') {
        // Special case for history to include headers manually since we passed tbody ID
        csv.push(['Invoice ID', 'Date', 'Customer', 'Staff', 'Total', 'Status'].join(","));
        rows = document.querySelectorAll(`#${tableId} tr`);
    } else {
        rows = document.querySelectorAll(`#${tableId} tr`);
    }
    
    for (let i = 0; i < rows.length; i++) {
        let row = [], cols = rows[i].querySelectorAll("td, th");
        for (let j = 0; j < cols.length; j++) 
            row.push(cols[j].innerText.replace(/,/g, "")); // Escape commas
        csv.push(row.join(","));
    }

    downloadCSV(csv.join("\n"), filename);
}

function downloadCSV(csv, filename) {
    let csvFile = new Blob([csv], { type: "text/csv" });
    let downloadLink = document.createElement("a");
    downloadLink.download = filename + ".csv";
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
    downloadLink.click();
}

// --- Printing ---
function printInvoice(order) {
    const printArea = document.getElementById('receipt-print-area');
    printArea.innerHTML = `
        <div style="text-align:center; font-family: monospace;">
            <h2>OmniStore</h2>
            <p>Invoice #${order.id}<br>${new Date(order.date).toLocaleString()}</p>
            <hr>
            <div style="text-align:left;">
                ${order.items.map(i => `<div>${i.name} x${i.qty} - ${i.price * i.qty}</div>`).join('')}
            </div>
            <hr>
            <div style="margin: 10px 0;">Payment: <strong>${order.paymentMethod}</strong></div>
            <div style="display:flex; justify-content:space-between;"><strong>Total:</strong> <strong>${order.total}</strong></div>
            <p>Thank you for shopping!</p>
        </div>
    `;
    window.print();
}

window.onload = init;
