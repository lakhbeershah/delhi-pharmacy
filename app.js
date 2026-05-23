/* ==========================================================================
   DelhiRx Pharmacy - Application JavaScript Engine
   Features: Catalog engine, Cart state, Drag-drop, WhatsApp checkout & forms
   ========================================================================== */

// 1. Medicine & Wellness Products Database
const MEDICINE_DATABASE = [
    {
        id: "dolo650",
        name: "Dolo 650mg Tablets",
        manufacturer: "Micro Labs Ltd",
        category: "prescription",
        price: 30,
        oldPrice: 34,
        rxRequired: true,
        packSize: "Strip of 15 Tablets"
    },
    {
        id: "becadexamin",
        name: "Becadexamin Multivitamin Capsules",
        manufacturer: "GlaxoSmithKline",
        category: "wellness",
        price: 50,
        oldPrice: 55,
        rxRequired: false,
        packSize: "Bottle of 30 Capsules"
    },
    {
        id: "limcee500",
        name: "Limcee Vitamin C 500mg Chewable",
        manufacturer: "Abbott Healthcare",
        category: "wellness",
        price: 25,
        oldPrice: 28,
        rxRequired: false,
        packSize: "Strip of 15 Chewable Tablets"
    },
    {
        id: "omronbp",
        name: "Omron HEM-7120 Digital BP Monitor",
        manufacturer: "Omron Corporation",
        category: "devices",
        price: 1850,
        oldPrice: 2200,
        rxRequired: false,
        packSize: "1 Unit Box"
    },
    {
        id: "amox500",
        name: "Amoxycillin 500mg Capsules",
        manufacturer: "Alkem Laboratories Ltd",
        category: "prescription",
        price: 90,
        oldPrice: 104,
        rxRequired: true,
        packSize: "Strip of 10 Capsules"
    },
    {
        id: "lipitor10",
        name: "Atorvastatin 10mg (Lipitor)",
        manufacturer: "Pfizer India Ltd",
        category: "prescription",
        price: 75,
        oldPrice: 85,
        rxRequired: true,
        packSize: "Strip of 15 Tablets"
    },
    {
        id: "volinigel",
        name: "Volini Pain Relief Gel",
        manufacturer: "Sun Pharmaceutical Industries",
        category: "wellness",
        price: 135,
        oldPrice: 150,
        rxRequired: false,
        packSize: "75g Tube"
    },
    {
        id: "oximeter",
        name: "Dr. Trust Fingertip Pulse Oximeter",
        manufacturer: "Nureca Ltd",
        category: "devices",
        price: 999,
        oldPrice: 1499,
        rxRequired: false,
        packSize: "1 Unit Box"
    },
    {
        id: "accuchek",
        name: "Accu-Chek Active 50 Test Strips",
        manufacturer: "Roche Diagnostics",
        category: "devices",
        price: 890,
        oldPrice: 975,
        rxRequired: false,
        packSize: "Vial of 50 Strips"
    },
    {
        id: "alerid10",
        name: "Alerid 10mg Tablets (Cetirizine)",
        manufacturer: "Cipla Ltd",
        category: "dailycare",
        price: 18,
        oldPrice: 22,
        rxRequired: false,
        packSize: "Strip of 10 Tablets"
    },
    {
        id: "pantocid40",
        name: "Pantocid 40mg Tablets (Pantoprazole)",
        manufacturer: "Sun Pharmaceutical Industries",
        category: "prescription",
        price: 120,
        oldPrice: 135,
        rxRequired: true,
        packSize: "Strip of 15 Tablets"
    },
    {
        id: "orspowder",
        name: "ORS Orange Rehydration Powder",
        manufacturer: "FDC Ltd",
        category: "wellness",
        price: 20,
        oldPrice: 22,
        rxRequired: false,
        packSize: "21.8g Sachet"
    },
    {
        id: "babywipes",
        name: "Himalaya Herbal Baby Care Wipes",
        manufacturer: "The Himalaya Drug Company",
        category: "dailycare",
        price: 165,
        oldPrice: 190,
        rxRequired: false,
        packSize: "Pack of 72 Wipes"
    },
    {
        id: "koflet",
        name: "Himalaya Koflet Cough Syrup",
        manufacturer: "The Himalaya Drug Company",
        category: "wellness",
        price: 95,
        oldPrice: 110,
        rxRequired: false,
        packSize: "100ml Bottle"
    },
    {
        id: "vicks",
        name: "Vicks Vaporub Balm",
        manufacturer: "Procter & Gamble",
        category: "dailycare",
        price: 145,
        oldPrice: 160,
        rxRequired: false,
        packSize: "50g Tub"
    },
    {
        id: "sanitizer",
        name: "Dettol Instant Hand Sanitizer",
        manufacturer: "Reckitt Benckiser",
        category: "dailycare",
        price: 50,
        oldPrice: 50,
        rxRequired: false,
        packSize: "50ml Bottle"
    },
    {
        id: "azithral500",
        name: "Azithral 500mg Tablets (Azithromycin)",
        manufacturer: "Alembic Pharmaceuticals Ltd",
        category: "prescription",
        price: 115,
        oldPrice: 130,
        rxRequired: true,
        packSize: "Strip of 5 Tablets"
    }
];

// 2. Global State Variable
let cart = JSON.parse(localStorage.getItem('delhirx_cart')) || [];
let activeCategory = 'all';
let catalogSearchQuery = '';
let isPromoApplied = false;
const PROMO_CODE = 'DELHIRX50';
const PROMO_DISCOUNT_AMOUNT = 50;
const MIN_ORDER_FOR_PROMO = 400;
const FREE_DELIVERY_THRESHOLD = 500;
const DELIVERY_FEE = 40;

// 3. Elements Selection
const documentElements = {
    // Header Search
    globalSearch: document.getElementById('globalSearchInput'),
    searchClear: document.getElementById('searchClearBtn'),
    
    // Navigation
    mainHeader: document.getElementById('mainHeader'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileToggle: document.getElementById('mobileMenuToggleBtn'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    mobileNavOverlay: document.getElementById('mobileNavOverlay'),
    mobileNavClose: document.getElementById('mobileNavCloseBtn'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),

    // Hero Shortcuts
    heroSearchInput: document.getElementById('heroSearchInput'),
    heroSearchBtn: document.getElementById('heroSearchBtn'),
    popularTags: document.querySelectorAll('.popular-search-tag'),

    // Prescription Form
    dragDropZone: document.getElementById('dragDropZone'),
    fileInput: document.getElementById('prescriptionFileInput'),
    dropContent: document.getElementById('dropContent'),
    previewState: document.getElementById('filePreviewState'),
    previewFileName: document.getElementById('previewFileName'),
    previewFileSize: document.getElementById('previewFileSize'),
    removeFileBtn: document.getElementById('removeFileBtn'),
    uploadForm: document.getElementById('prescriptionUploadForm'),
    progressBar: document.getElementById('uploadProgressBar'),
    progressContainer: document.getElementById('uploadProgressContainer'),
    uploaderPhone: document.getElementById('uploaderPhone'),
    uploaderPincode: document.getElementById('uploaderPincode'),

    // Catalog Section
    catalogSearch: document.getElementById('catalogSearchInput'),
    categoryFilterContainer: document.getElementById('categoryFilterContainer'),
    medicineGrid: document.getElementById('medicineGrid'),
    noResultsState: document.getElementById('noResultsState'),
    searchedTerm: document.getElementById('searchedTerm'),
    activeFiltersRow: document.getElementById('activeFiltersRow'),
    activeFilterText: document.getElementById('activeFilterText'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),

    // Cart Elements
    cartCountBadge: document.getElementById('cartCountBadge'),
    cartTriggerBtn: document.getElementById('cartTriggerBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawerCloseBtn: document.getElementById('cartDrawerCloseBtn'),
    emptyCartState: document.getElementById('emptyCartState'),
    cartItemsList: document.getElementById('cartItemsList'),
    cartDrawerFooter: document.getElementById('cartDrawerFooter'),
    emptyCartCatalogBtn: document.getElementById('emptyCartCatalogBtn'),

    // Cart calculations
    promoCodeInput: document.getElementById('promoCodeInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoStatusMsg: document.getElementById('promoStatusMsg'),
    cartSubtotal: document.getElementById('cartSubtotalValue'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscountValue: document.getElementById('cartDiscountValue'),
    cartDeliveryCharges: document.getElementById('cartDeliveryCharges'),
    freeDeliveryTip: document.getElementById('freeDeliveryTip'),
    freeDeliveryLeft: document.getElementById('freeDeliveryLeft'),
    cartTotalValue: document.getElementById('cartTotalValue'),
    cartTotalItemsCount: document.getElementById('cartTotalItemsCount'),

    // Cart Drawer Actions
    checkoutBtn: document.getElementById('checkoutBtn'),
    whatsappCheckoutBtn: document.getElementById('whatsappCheckoutBtn'),

    // Checkout Modal
    checkoutModalBackdrop: document.getElementById('checkoutModalBackdrop'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutModalCloseBtn: document.getElementById('checkoutModalCloseBtn'),
    checkoutDetailsForm: document.getElementById('checkoutDetailsForm'),
    checkoutItemsCount: document.getElementById('checkoutItemsCount'),
    checkoutGrandTotal: document.getElementById('checkoutGrandTotal'),
    placeOrderSubmitBtn: document.getElementById('placeOrderSubmitBtn'),
    placeOrderAmount: document.getElementById('placeOrderAmount'),
    payCodCard: document.getElementById('payCodCard'),
    payOnlineCard: document.getElementById('payOnlineCard'),

    // Success State
    checkoutFormContainer: document.getElementById('checkoutFormContainer'),
    checkoutSuccessContainer: document.getElementById('checkoutSuccessContainer'),
    successOrderRef: document.getElementById('successOrderRef'),
    successName: document.getElementById('successName'),
    successPhone: document.getElementById('successPhone'),
    successAddress: document.getElementById('successAddress'),
    successAmount: document.getElementById('successAmount'),
    closeSuccessBtn: document.getElementById('closeSuccessBtn'),
    trackWhatsAppBtn: document.getElementById('trackWhatsAppBtn'),

    // Map Locations
    mapMarkers: document.querySelectorAll('.map-marker'),
};

// 4. Toast Notification Creator
function showToast(message, type = 'info') {
    const container = documentElements.toastContainer || document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'warning') iconClass = 'fa-triangle-exclamation';
    
    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Slide out after 3.2 seconds
    setTimeout(() => {
        toast.classList.add('slide-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3200);
}

// 5. Initialize Page Logic
document.addEventListener('DOMContentLoaded', () => {
    initScrollHeader();
    initMobileNav();
    initCatalogFilterCounters();
    renderCatalog();
    updateCartUI();
    initPrescriptionUploader();
    initCheckoutFlow();
    initMapWidget();
    initCatalogSearchLinkers();
});

// Sticky Header Scrolling Effect
function initScrollHeader() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            documentElements.mainHeader.classList.add('scrolled');
        } else {
            documentElements.mainHeader.classList.remove('scrolled');
        }
        
        // Active Nav link updates on scroll
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 120;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop;
            const sectionId = current.getAttribute('id');
            
            if (scrollPosition > sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                documentElements.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Manual Menu click handles
    documentElements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile Menu Navigation Drawer functions
function initMobileNav() {
    const toggleMenu = (open) => {
        documentElements.mobileNavDrawer.classList.toggle('active', open);
        documentElements.mobileNavOverlay.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    documentElements.mobileToggle.addEventListener('click', () => toggleMenu(true));
    documentElements.mobileNavClose.addEventListener('click', () => toggleMenu(false));
    documentElements.mobileNavOverlay.addEventListener('click', () => toggleMenu(false));
    
    documentElements.mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(false);
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                setTimeout(() => {
                    window.scrollTo({
                        top: targetSection.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }, 200);
            }
        });
    });
}

// 6. Medicine Catalog Rendering Engine
function initCatalogFilterCounters() {
    const countCategory = (cat) => MEDICINE_DATABASE.filter(p => cat === 'all' || p.category === cat).length;
    
    document.getElementById('count-all').innerText = MEDICINE_DATABASE.length;
    document.getElementById('count-prescription').innerText = countCategory('prescription');
    document.getElementById('count-wellness').innerText = countCategory('wellness');
    document.getElementById('count-dailycare').innerText = countCategory('dailycare');
    document.getElementById('count-devices').innerText = countCategory('devices');
    
    // Bind Sidebar Buttons
    const catButtons = documentElements.categoryFilterContainer.querySelectorAll('.category-btn');
    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-category');
            renderCatalog();
        });
    });
    
    // Clear Filter trigger
    documentElements.clearFiltersBtn.addEventListener('click', () => {
        activeCategory = 'all';
        catalogSearchQuery = '';
        documentElements.catalogSearch.value = '';
        documentElements.globalSearch.value = '';
        documentElements.searchClear.style.display = 'none';
        
        catButtons.forEach(b => b.classList.remove('active'));
        catButtons[0].classList.add('active');
        
        renderCatalog();
    });
}

function renderCatalog() {
    let filtered = MEDICINE_DATABASE.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(catalogSearchQuery.toLowerCase()) ||
                              item.manufacturer.toLowerCase().includes(catalogSearchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    // Toggle active filter feedback bar
    if (activeCategory !== 'all' || catalogSearchQuery !== '') {
        documentElements.activeFiltersRow.style.display = 'flex';
        let text = 'Showing: ';
        if (activeCategory !== 'all') {
            const catName = activeCategory === 'prescription' ? 'Prescription Required' :
                            activeCategory === 'wellness' ? 'Wellness & Vitamins' :
                            activeCategory === 'dailycare' ? 'Daily & Personal Care' : 'Medical Devices';
            text += `[${catName}]`;
        }
        if (catalogSearchQuery !== '') {
            text += ` matching "${catalogSearchQuery}"`;
        }
        documentElements.activeFilterText.innerText = text;
    } else {
        documentElements.activeFiltersRow.style.display = 'none';
    }

    // Render cards
    documentElements.medicineGrid.innerHTML = '';
    
    if (filtered.length === 0) {
        documentElements.medicineGrid.style.display = 'none';
        documentElements.noResultsState.style.display = 'block';
        documentElements.searchedTerm.innerText = catalogSearchQuery || activeCategory;
    } else {
        documentElements.medicineGrid.style.display = 'grid';
        documentElements.noResultsState.style.display = 'none';
        
        filtered.forEach(med => {
            const card = document.createElement('div');
            card.className = 'medicine-card';
            
            // Build badges
            let badgeHtml = '';
            if (med.rxRequired) {
                badgeHtml = `<span class="card-tag rx"><i class="fa-solid fa-file-prescription"></i> Rx</span>`;
            } else if (med.price < med.oldPrice) {
                const offPercent = Math.round(((med.oldPrice - med.price) / med.oldPrice) * 100);
                badgeHtml = `<span class="card-tag discount">${offPercent}% OFF</span>`;
            }
            
            // Quantity in cart check to show dynamic states
            const inCartItem = cart.find(i => i.id === med.id);
            const actionBtnText = inCartItem ? `<i class="fa-solid fa-check"></i> Added (${inCartItem.quantity})` : `<i class="fa-solid fa-cart-plus"></i> Add to Cart`;
            const actionBtnClass = inCartItem ? 'add-to-cart-btn btn-primary' : 'add-to-cart-btn';
            
            card.innerHTML = `
                ${badgeHtml}
                <div class="medicine-card-body">
                    <span class="med-manufacturer">${med.manufacturer}</span>
                    <strong class="med-name">${med.name}</strong>
                    <span class="med-pack">${med.packSize}</span>
                    <a href="#contact" class="med-info-btn"><i class="fa-solid fa-circle-info"></i> Consult Pharmacist</a>
                    <div class="med-price-row">
                        <span class="med-curr-price">₹${med.price}</span>
                        ${med.price < med.oldPrice ? `<span class="med-old-price">₹${med.oldPrice}</span>` : ''}
                    </div>
                </div>
                <button type="button" class="${actionBtnClass}" onclick="handleAddToCartClick('${med.id}')">${actionBtnText}</button>
            `;
            
            documentElements.medicineGrid.appendChild(card);
        });
    }
}

// Global hook to support onclick attribute
window.handleAddToCartClick = function(productId) {
    addToCart(productId);
};

// 7. Interactive Catalog Search linkers
function initCatalogSearchLinkers() {
    // Header search
    documentElements.globalSearch.addEventListener('input', (e) => {
        catalogSearchQuery = e.target.value;
        documentElements.catalogSearch.value = catalogSearchQuery;
        documentElements.searchClear.style.display = catalogSearchQuery ? 'block' : 'none';
        
        // Auto scroll to catalog if they start typing and aren't there
        const catalogSec = document.getElementById('catalog');
        if (window.scrollY < catalogSec.offsetTop - 300) {
            window.scrollTo({
                top: catalogSec.offsetTop - 70,
                behavior: 'smooth'
            });
        }
        renderCatalog();
    });

    documentElements.searchClear.addEventListener('click', () => {
        catalogSearchQuery = '';
        documentElements.globalSearch.value = '';
        documentElements.catalogSearch.value = '';
        documentElements.searchClear.style.display = 'none';
        renderCatalog();
    });

    // Catalog body search
    documentElements.catalogSearch.addEventListener('input', (e) => {
        catalogSearchQuery = e.target.value;
        documentElements.globalSearch.value = catalogSearchQuery;
        documentElements.searchClear.style.display = catalogSearchQuery ? 'block' : 'none';
        renderCatalog();
    });

    // Hero search
    documentElements.heroSearchBtn.addEventListener('click', () => {
        const val = documentElements.heroSearchInput.value;
        if (val) {
            triggerSearch(val);
        }
    });

    documentElements.heroSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            triggerSearch(documentElements.heroSearchInput.value);
        }
    });

    // Popular tags
    documentElements.popularTags.forEach(tag => {
        tag.addEventListener('click', () => {
            triggerSearch(tag.innerText);
        });
    });

    function triggerSearch(term) {
        catalogSearchQuery = term;
        documentElements.globalSearch.value = term;
        documentElements.catalogSearch.value = term;
        documentElements.searchClear.style.display = 'block';
        
        const catalogSec = document.getElementById('catalog');
        window.scrollTo({
            top: catalogSec.offsetTop - 70,
            behavior: 'smooth'
        });
        
        renderCatalog();
        showToast(`Filtered catalog for: "${term}"`, 'info');
    }
}

// 8. Shopping Cart Management Logic
function addToCart(productId) {
    const product = MEDICINE_DATABASE.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
        showToast(`Increased quantity of ${product.name} in cart`, 'success');
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            packSize: product.packSize,
            quantity: 1,
            rxRequired: product.rxRequired
        });
        showToast(`${product.name} added to cart`, 'success');
        
        // Cart bounce animation
        documentElements.cartTriggerBtn.classList.add('btn-hover-effect');
        setTimeout(() => documentElements.cartTriggerBtn.classList.remove('btn-hover-effect'), 400);
    }
    
    saveCart();
    updateCartUI();
    renderCatalog(); // update catalog add buttons
}

function updateCartQuantity(productId, newQty) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    
    if (newQty <= 0) {
        cart = cart.filter(i => i.id !== productId);
        showToast(`${item.name} removed from cart`, 'info');
    } else {
        item.quantity = newQty;
    }
    
    saveCart();
    updateCartUI();
    renderCatalog();
}

function saveCart() {
    localStorage.setItem('delhirx_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    documentElements.cartCountBadge.innerText = totalItems;
    documentElements.cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    documentElements.cartTotalItemsCount.innerText = totalItems;
    
    if (totalItems === 0) {
        documentElements.emptyCartState.style.display = 'block';
        documentElements.cartItemsList.style.display = 'none';
        documentElements.cartDrawerFooter.style.display = 'none';
    } else {
        documentElements.emptyCartState.style.display = 'none';
        documentElements.cartItemsList.style.display = 'flex';
        documentElements.cartDrawerFooter.style.display = 'block';
        
        // Render drawer rows
        documentElements.cartItemsList.innerHTML = '';
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-item';
            
            row.innerHTML = `
                <div class="cart-item-info">
                    <strong class="cart-item-name">${item.name} ${item.rxRequired ? '<span class="text-teal">(Rx)</span>' : ''}</strong>
                    <span class="cart-item-pack">${item.packSize}</span>
                    <div class="cart-item-controls-row">
                        <div class="quantity-selector">
                            <button type="button" class="qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button type="button" class="qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                        <button type="button" class="cart-item-remove-btn" onclick="updateCartQuantity('${item.id}', 0)">Remove</button>
                    </div>
                </div>
                <div class="cart-item-price-block">
                    <span class="cart-item-price">₹${item.price * item.quantity}</span>
                </div>
            `;
            documentElements.cartItemsList.appendChild(row);
        });
        
        calculateTotals();
    }
}

// Subtotal & Math configurations
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    documentElements.cartSubtotal.innerText = `₹${subtotal}`;
    
    // Promo Code check
    let discount = 0;
    if (isPromoApplied && subtotal >= MIN_ORDER_FOR_PROMO) {
        discount = PROMO_DISCOUNT_AMOUNT;
        documentElements.cartDiscountRow.style.display = 'flex';
        documentElements.cartDiscountValue.innerText = `-₹${discount}`;
        documentElements.promoStatusMsg.className = 'promo-status-msg success';
        documentElements.promoStatusMsg.innerText = `Code ${PROMO_CODE} applied! Saved ₹${discount}`;
    } else {
        isPromoApplied = false;
        documentElements.cartDiscountRow.style.display = 'none';
        if (documentElements.promoCodeInput.value.toUpperCase() === PROMO_CODE && subtotal < MIN_ORDER_FOR_PROMO) {
            documentElements.promoStatusMsg.className = 'promo-status-msg error';
            documentElements.promoStatusMsg.innerText = `Add ₹${MIN_ORDER_FOR_PROMO - subtotal} more to apply code.`;
        } else {
            documentElements.promoStatusMsg.innerText = '';
        }
    }
    
    // Delivery check
    let delivery = DELIVERY_FEE;
    if (subtotal >= FREE_DELIVERY_THRESHOLD) {
        delivery = 0;
        documentElements.cartDeliveryCharges.innerText = 'FREE';
        documentElements.cartDeliveryCharges.className = 'text-green font-bold';
        documentElements.freeDeliveryTip.style.display = 'none';
    } else {
        documentElements.cartDeliveryCharges.innerText = `₹${delivery}`;
        documentElements.cartDeliveryCharges.className = '';
        documentElements.freeDeliveryTip.style.display = 'flex';
        documentElements.freeDeliveryLeft.innerText = FREE_DELIVERY_THRESHOLD - subtotal;
    }
    
    const finalTotal = subtotal - discount + delivery;
    documentElements.cartTotalValue.innerText = `₹${finalTotal}`;
    
    // Sync with checkout numbers
    documentElements.checkoutItemsCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    documentElements.checkoutGrandTotal.innerText = `₹${finalTotal}`;
    documentElements.placeOrderAmount.innerText = finalTotal;
}

// Bind Coupon apply
documentElements.applyPromoBtn.addEventListener('click', () => {
    const code = documentElements.promoCodeInput.value.trim().toUpperCase();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (code === PROMO_CODE) {
        if (subtotal >= MIN_ORDER_FOR_PROMO) {
            isPromoApplied = true;
            calculateTotals();
            showToast('Discount promo code applied!', 'success');
        } else {
            documentElements.promoStatusMsg.className = 'promo-status-msg error';
            documentElements.promoStatusMsg.innerText = `Code requires minimum order of ₹${MIN_ORDER_FOR_PROMO}.`;
            showToast('Order value too low for this promo code', 'warning');
        }
    } else {
        documentElements.promoStatusMsg.className = 'promo-status-msg error';
        documentElements.promoStatusMsg.innerText = 'Invalid coupon code.';
        showToast('Invalid Coupon Code', 'warning');
    }
});

// Shopping Cart Drawer show/hide triggers
const toggleCartDrawer = (open) => {
    documentElements.cartDrawer.classList.toggle('active', open);
    documentElements.cartBackdrop.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
};

documentElements.cartTriggerBtn.addEventListener('click', () => toggleCartDrawer(true));
documentElements.cartDrawerCloseBtn.addEventListener('click', () => toggleCartDrawer(false));
documentElements.cartBackdrop.addEventListener('click', () => toggleCartDrawer(false));
documentElements.emptyCartCatalogBtn.addEventListener('click', () => toggleCartDrawer(false));

// 9. Prescription Upload Simulator
function initPrescriptionUploader() {
    const dropZone = documentElements.dragDropZone;
    const fileInput = documentElements.fileInput;
    
    // Open picker on click
    dropZone.addEventListener('click', (e) => {
        // Prevent trigger loop when clicking buttons inside preview
        if (e.target.closest('#removeFileBtn')) return;
        fileInput.click();
    });
    
    // Drag-drop states
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        }, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
        }, false);
    });
    
    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length) {
            handleFileSelect(files[0]);
        }
    });
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelect(e.target.files[0]);
        }
    });

    function handleFileSelect(file) {
        if (file.size > 5 * 1024 * 1024) {
            showToast('File size exceeds 5MB limit', 'warning');
            return;
        }
        
        // UI updates
        documentElements.dropContent.style.display = 'none';
        documentElements.previewState.style.display = 'block';
        documentElements.previewFileName.innerText = file.name;
        documentElements.previewFileSize.innerText = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        
        // Select custom icon based on type
        const previewIcon = document.getElementById('previewIcon');
        if (file.type.includes('pdf')) {
            previewIcon.className = 'fa-solid fa-file-pdf text-teal';
        } else {
            previewIcon.className = 'fa-solid fa-file-image text-teal';
        }
        
        // Trigger mock progress animation
        simulateUpload();
    }

    function simulateUpload() {
        documentElements.progressContainer.style.display = 'block';
        documentElements.progressBar.style.width = '0%';
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            documentElements.progressBar.style.width = `${progress}%`;
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    documentElements.progressContainer.style.display = 'none';
                    showToast('Prescription uploaded and scanned successfully!', 'success');
                }, 200);
            }
        }, 120);
    }
    
    // Remove selected file
    documentElements.removeFileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.value = '';
        documentElements.previewState.style.display = 'none';
        documentElements.dropContent.style.display = 'flex';
        showToast('Prescription removed', 'info');
    });

    // Form Submission
    documentElements.uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Pincode local verify: Starts with 110 for Delhi
        const pin = documentElements.uploaderPincode.value.trim();
        if (!pin.startsWith('110') || pin.length !== 6) {
            showToast('Prescription delivery is restricted to Delhi NCR PIN codes (110xxx)', 'warning');
            documentElements.uploaderPincode.focus();
            return;
        }

        // Must have uploaded prescription file
        if (!fileInput.files.length) {
            showToast('Please upload a clear copy of your prescription first', 'warning');
            return;
        }

        // Form success dispatch
        const name = document.getElementById('uploaderName').value;
        const phone = documentElements.uploaderPhone.value;
        
        showToast('Prescription Order Submitted!', 'success');
        
        // Success feedback modal simulated
        const orderRef = '#PRE-' + Math.floor(100000 + Math.random() * 90000);
        
        documentElements.checkoutFormContainer.style.display = 'none';
        documentElements.checkoutSuccessContainer.style.display = 'block';
        
        documentElements.successOrderRef.innerText = orderRef;
        documentElements.successName.innerText = name;
        documentElements.successPhone.innerText = `+91 ${phone}`;
        documentElements.successAddress.innerText = document.getElementById('uploaderAddress').value + `, Delhi - ${pin}`;
        documentElements.successAmount.innerText = 'Pharmacist Will Quote on Call';
        
        // Format WhatsApp tracking link
        const waText = `Hi DelhiRx! I just uploaded my prescription on your website. Order reference: ${orderRef}. Please verify and call me back at +91${phone}.`;
        documentElements.trackWhatsAppBtn.setAttribute('href', `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`);
        
        // Reset prescription uploader form
        documentElements.uploadForm.reset();
        fileInput.value = '';
        documentElements.previewState.style.display = 'none';
        documentElements.dropContent.style.display = 'flex';
        
        // Show success modal overlay
        documentElements.checkoutModal.classList.add('active');
        documentElements.checkoutModalBackdrop.classList.add('active');
    });
}

// 10. Checkout & Place Order Flow
function initCheckoutFlow() {
    // Show checkout modal
    documentElements.checkoutBtn.addEventListener('click', () => {
        // Double check prescription requirements for items
        const hasRxItems = cart.some(item => item.rxRequired);
        if (hasRxItems) {
            showToast('Warning: Your cart contains prescription medicines. Please ensure you have a valid prescription for pharmacist verification.', 'warning');
        }

        toggleCartDrawer(false);
        documentElements.checkoutFormContainer.style.display = 'block';
        documentElements.checkoutSuccessContainer.style.display = 'none';
        
        documentElements.checkoutModal.classList.add('active');
        documentElements.checkoutModalBackdrop.classList.add('active');
    });

    // Close buttons
    const closeCheckout = () => {
        documentElements.checkoutModal.classList.remove('active');
        documentElements.checkoutModalBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    };

    documentElements.checkoutModalCloseBtn.addEventListener('click', closeCheckout);
    documentElements.checkoutModalBackdrop.addEventListener('click', closeCheckout);
    documentElements.closeSuccessBtn.addEventListener('click', closeCheckout);

    // Payment Option selector visuals
    const cards = [documentElements.payCodCard, documentElements.payOnlineCard];
    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const radio = card.querySelector('input[type="radio"]');
            radio.checked = true;
        });
    });

    // Checkout Details Form Submission
    documentElements.checkoutDetailsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const pin = documentElements.checkoutPincode.value.trim();
        if (!pin.startsWith('110') || pin.length !== 6) {
            showToast('Deliveries are restricted to Delhi NCR PIN codes (110xxx)', 'warning');
            documentElements.checkoutPincode.focus();
            return;
        }

        const name = documentElements.checkoutName.value;
        const phone = documentElements.checkoutPhone.value;
        const addr = documentElements.checkoutAddress.value;
        const payment = document.querySelector('input[name="paymentMethod"]:checked').value;
        const orderRef = '#DRX-' + Math.floor(100000 + Math.random() * 90000);
        const finalPriceText = documentElements.checkoutGrandTotal.innerText;

        showToast('Processing your order...', 'info');

        setTimeout(() => {
            // Success switch
            documentElements.checkoutFormContainer.style.display = 'none';
            documentElements.checkoutSuccessContainer.style.display = 'block';
            
            documentElements.successOrderRef.innerText = orderRef;
            documentElements.successName.innerText = name;
            documentElements.successPhone.innerText = `+91 ${phone}`;
            documentElements.successAddress.innerText = `${addr}, Delhi - ${pin}`;
            documentElements.successAmount.innerText = `${finalPriceText} (${payment})`;
            
            // Format WhatsApp tracking text
            const orderList = cart.map(i => `- ${i.name} (Qty: ${i.quantity})`).join('\n');
            const waText = `Hi DelhiRx! I placed an order on your website. \n\n*Order Ref:* ${orderRef}\n*Name:* ${name}\n*Total:* ${finalPriceText}\n\n*Medicines:*\n${orderList}\n\nCan you please confirm the dispatch?`;
            documentElements.trackWhatsAppBtn.setAttribute('href', `https://wa.me/919876543210?text=${encodeURIComponent(waText)}`);
            
            // Clear cart & variables
            cart = [];
            isPromoApplied = false;
            documentElements.promoCodeInput.value = '';
            saveCart();
            updateCartUI();
            renderCatalog();
            
            showToast('Order Placed Successfully!', 'success');
        }, 1200);
    });

    // WhatsApp Direct Checkout from Cart Drawer
    documentElements.whatsappCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        let discount = isPromoApplied ? PROMO_DISCOUNT_AMOUNT : 0;
        let delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
        const total = subtotal - discount + delivery;
        
        const orderList = cart.map(i => `- ${i.name} (Qty: ${i.quantity} @ ₹${i.price})`).join('\n');
        
        let msg = `Hi DelhiRx Pharmacy! I want to place a quick order via WhatsApp. \n\n`;
        msg += `*My Shopping Basket:*\n${orderList}\n\n`;
        msg += `*Subtotal:* ₹${subtotal}\n`;
        if (discount > 0) msg += `*Promo Discount:* -₹${discount}\n`;
        msg += `*Delivery Fee:* ₹${delivery === 0 ? 'FREE' : '₹' + delivery}\n`;
        msg += `*Grand Total:* ₹${total}\n\n`;
        msg += `Please verify and confirm my order. I will share my address and prescription copy next.`;
        
        const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
        showToast('Opening WhatsApp with your cart details!', 'info');
    });
}

// 11. Custom Interactive Stylized Map Pin toggling
function initMapWidget() {
    documentElements.mapMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            // Reset active state
            documentElements.mapMarkers.forEach(m => {
                m.classList.remove('active');
                // Remove pulse animation div if it exists in other markers
                const pulse = m.querySelector('.marker-pulse');
                if (pulse) pulse.remove();
            });
            
            marker.classList.add('active');
            
            // Add pulse div to active marker
            const pulseDiv = document.createElement('div');
            pulseDiv.className = 'marker-pulse';
            marker.appendChild(pulseDiv);
            
            // Get label text
            const label = marker.querySelector('.marker-label').innerText;
            showToast(`Selected Location: ${label}`, 'info');
            
            // Update Coverage address text in card based on marker
            const floatCard = document.querySelector('.map-floating-card');
            const deliveryStat = floatCard.querySelector('.delivery-stat');
            
            if (marker.classList.contains('cp')) {
                deliveryStat.innerHTML = `<i class="fa-solid fa-clock"></i> Avg Delivery Time: <b>45 Mins (Same-Hour)</b>`;
            } else if (marker.classList.contains('saket')) {
                deliveryStat.innerHTML = `<i class="fa-solid fa-clock"></i> Avg Delivery Time: <b>1.5 Hours</b>`;
            } else if (marker.classList.contains('dwarka')) {
                deliveryStat.innerHTML = `<i class="fa-solid fa-clock"></i> Avg Delivery Time: <b>2 Hours</b>`;
            } else {
                deliveryStat.innerHTML = `<i class="fa-solid fa-clock"></i> Avg Delivery Time: <b>2.5 Hours</b>`;
            }
        });
    });
}
