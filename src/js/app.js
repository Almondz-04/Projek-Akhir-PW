
// ============================================
// MENU CATEGORY FILTER
// ============================================

// Get all filter buttons and menu cards
const menuFilters = document.querySelectorAll(".menu-filter");
const menuCards = document.querySelectorAll(".menu-card");

// ============================================
// MENU FOOD AND DRINK IMAGES
// ============================================

const menuImageMap = {
    // FOODS
    "indomie goreng": "Indomie_Mie_Goreng_Iga_Penyet_1.JPG",
    "indomie rebus": "indomie_kuah.jpg",
    "kentang goreng": "kentang goreng.jpg",
    "emping": "Emping.jpg",
    "kerupuk": "kerupuk.webp",

    // DRINKS
    "kopi o": "Kopi_O.jpg",
    "kopi susu": "kopi_susu.jpeg",
    "kopi milo susu": "kopi susu milo.webp",
    "teh o": "teh o.jpg",
    "teh susu": "teh susu.jpg",
    "teh obeng": "teh obeng.jpg",
    "teh tarik panas": "teh tarik panas.jpeg",
    "teh tarik es": "teh tarik dingin.webp",
    "sirup abc": "sirup abc.jpg",
    "milo panas": "milo panas.jpg",
    "milo es": "milo es.jpg",
    "extra joss": "ekstra joss.jpeg",
    "kuku bima": "kuku bima.webp",
    "jeruk panas": "jeruk panas.jpg",
    "jeruk es": "es jeruk.jpg",
    "susu putih panas": "susu putih.webp",
    "susu putih es": "susu es.jpg"
};

menuCards.forEach((card) => {
    const imageContainer = card.querySelector(".h-40");

    if (!imageContainer) return;

    const menuName = card.dataset.name.trim().toLowerCase();
    const imageFile = menuImageMap[menuName];

    if (!imageFile) {
        console.warn("Menu image not found:", menuName);
        return;
    }

    imageContainer.className =
        "h-40 w-full overflow-hidden bg-[#D9D9D9]";

    imageContainer.innerHTML = `
        <img
            src="${encodeURI(`src/assets/${imageFile}`)}"
            alt="${card.dataset.name}"
            class="h-full w-full object-cover"
        >
    `;
});


// Apply filter when a button is clicked
menuFilters.forEach((button) => {
    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Update active button appearance
        menuFilters.forEach((filter) => {
            filter.classList.remove("bg-[#38251D]", "text-white");

            filter.classList.add(
                "bg-white",
                "text-[#38251D]",
                "border",
                "border-[#38251D]"
            );
        });

        // Highlight the selected button
        button.classList.remove(
            "bg-white",
            "text-[#38251D]",
            "border",
            "border-[#38251D]"
        );

        button.classList.add("bg-[#38251D]", "text-white");

        // Show or hide menu cards
        menuCards.forEach((card) => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });
});

// ============================================
// SHOPPING CART
// ============================================

const cart = {};

const addButtons = document.querySelectorAll(".add-to-cart");

// Checkout summary elements
const orderItems = document.getElementById("order-items");
const totalItemsElement = document.getElementById("total-items");
const orderTotalElement = document.getElementById("order-total");

// Navbar cart elements
const cartToggle = document.getElementById("cart-toggle");
const cartDropdown = document.getElementById("cart-dropdown");
const cartClose = document.getElementById("cart-close");
const cartPopupItems = document.getElementById("cart-popup-items");
const cartBadge = document.getElementById("cart-badge");
const cartCheckoutLink = document.getElementById("cart-checkout-link");

function formatRupiah(amount) {
    return "Rp " + amount.toLocaleString("id-ID");
}

// ============================================
// OPEN AND CLOSE CART POPUP
// ============================================

function openCart() {
    cartDropdown.classList.remove("hidden");
    cartDropdown.classList.add("flex");
    cartToggle.setAttribute("aria-expanded", "true");
}

function closeCart() {
    cartDropdown.classList.add("hidden");
    cartDropdown.classList.remove("flex");
    cartToggle.setAttribute("aria-expanded", "false");
}

cartToggle.addEventListener("click", () => {
    if (cartDropdown.classList.contains("hidden")) {
        openCart();
    } else {
        closeCart();
    }
});

cartClose.addEventListener("click", closeCart);

// ============================================
// ADD MENU ITEMS TO CART
// ============================================

addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".menu-card");

        const name = card.dataset.name;
        const price = Number(card.dataset.price);
        // The current menu cards use emoji placeholders; reuse them as cart thumbnails.
        const image = card.querySelector(".h-40 img")?.getAttribute("src") || "";

        if (cart[name]) {
            cart[name].quantity++;
        } else {
            cart[name] = {
                name: name,
                price: price,
                image: image,
                quantity: 1
            };
        }

        renderCart();
    });
});

// ============================================
// RENDER CART AND CHECKOUT SUMMARY
// ============================================

function renderCart() {
    const items = Object.values(cart);

    let totalItems = 0;
    let totalPrice = 0;

    items.forEach((item) => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    // Update navbar badge and totals
    cartBadge.textContent = totalItems;
    totalItemsElement.textContent = totalItems;
    orderTotalElement.textContent = formatRupiah(totalPrice);

    // ========================================
    // NAVBAR CART POPUP (WITH EDITING BUTTONS)
    // ========================================

    cartPopupItems.innerHTML = "";

    if (items.length === 0) {
        cartPopupItems.innerHTML = `
            <p class="py-8 text-center text-gray-400">
                Belum ada pesanan.
            </p>
        `;
    }

    items.forEach((item) => {
        const itemElement = document.createElement("div");

        itemElement.className =
            "grid w-full grid-cols-[52px_minmax(0,1fr)_104px_28px] items-center gap-3 border-b border-[#D9D9D9] pb-4";

        itemElement.innerHTML = `
            <!-- Food / Drink Thumbnail -->
            <div class="size-[52px] shrink-0 overflow-hidden rounded-xl bg-[#F0F0F0]">
                <img
                        src="${item.image}"
                        alt="${item.name}"
                        class="h-full w-full object-cover"
                    >
            </div>

            <!-- Name and Price -->
            <div class="min-w-0">
                <p class="truncate font-semibold text-[#38251D]">
                    ${item.name}
                </p>

                <p class="mt-1 text-gray-500">
                    ${formatRupiah(item.price)}
                </p>
            </div>

            <!-- Fixed Quantity Controls -->
            <div class="flex w-[104px] shrink-0 items-center justify-between">
                <button
                    type="button"
                    data-action="decrease"
                    data-name="${item.name}"
                    aria-label="Kurangi ${item.name}"
                    class="grid size-8 shrink-0 place-items-center rounded-full border border-[#B8A99F] bg-white font-bold text-[#38251D] hover:bg-[#F0F0F0]"
                >
                    −
                </button>

                <span class="w-7 shrink-0 text-center font-semibold tabular-nums">
                    ${item.quantity}
                </span>

                <button
                    type="button"
                    data-action="increase"
                    data-name="${item.name}"
                    aria-label="Tambah ${item.name}"
                    class="grid size-8 shrink-0 place-items-center rounded-full border border-[#B66B00] bg-[#B66B00] font-bold text-white hover:bg-[#965700]"
                >
                    +
                </button>
            </div>

            <!-- Fixed Remove Button -->
            <button
                type="button"
                data-action="remove"
                data-name="${item.name}"
                aria-label="Hapus ${item.name}"
                class="grid size-7 shrink-0 place-items-center rounded-full text-red-600 hover:bg-red-50"
            >
                ×
            </button>
        `;

        cartPopupItems.appendChild(itemElement);
    });

    // ========================================
    // CHECKOUT SUMMARY (READ ONLY)
    // ========================================

    orderItems.innerHTML = "";

    if (items.length === 0) {
        orderItems.innerHTML = `
            <p class="py-8 text-center text-gray-400">
                Belum ada pesanan.
            </p>
        `;
    }

    items.forEach((item) => {
        const subtotal = item.price * item.quantity;

        const itemElement = document.createElement("div");

        itemElement.className =
            "flex items-center justify-between gap-3 border-b border-[#D9D9D9] pb-3";

        itemElement.innerHTML = `
            <div class="flex min-w-0 items-center gap-3">

                <!-- Food / Drink Image -->
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="size-12 shrink-0 rounded-lg object-cover"
                >

                <!-- Item Details -->
                <div class="min-w-0">
                    <p class="truncate font-semibold text-[#38251D]">
                        ${item.name}
                    </p>

                    <p class="mt-1 text-gray-500">
                        ${formatRupiah(item.price)} × ${item.quantity}
                    </p>
                </div>

            </div>

            <span class="shrink-0 font-semibold text-[#B66B00]">
                ${formatRupiah(subtotal)}
            </span>
        `;

        orderItems.appendChild(itemElement);
    });
}

// ============================================
// HANDLE CART QUANTITY AND REMOVE BUTTONS
// ============================================

cartPopupItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const name = button.dataset.name;
    const action = button.dataset.action;

    if (!cart[name]) return;

    if (action === "increase") {
        cart[name].quantity++;
    }

    if (action === "decrease") {
        cart[name].quantity--;

        if (cart[name].quantity <= 0) {
            delete cart[name];
        }
    }

    if (action === "remove") {
        delete cart[name];
    }

    renderCart();
});

// Initial cart display
renderCart();



// ============================================
// DINE IN / TAKEAWAY TABLE NUMBER
// ============================================

const orderTypeInputs = document.querySelectorAll(
    'input[name="order-type"]'
);

const tableNumberField = document.getElementById(
    "table-number-field"
);

const tableNumberInput = document.getElementById(
    "table-number"
);

function updateTableNumberField() {
    const selectedOrderType = document.querySelector(
        'input[name="order-type"]:checked'
    );

    if (!selectedOrderType) return;

    if (selectedOrderType.value === "Takeaway") {
        tableNumberField.classList.add("hidden");
        tableNumberInput.value = "";
    } else {
        tableNumberField.classList.remove("hidden");
    }
}

orderTypeInputs.forEach((input) => {
    input.addEventListener("change", updateTableNumberField);
});

// Set the initial appearance
updateTableNumberField();


// ============================================
// NAVBAR ACTIVE SECTION HIGHLIGHT
// ============================================

const navbar = document.getElementById("main-navbar");

const sections = document.querySelectorAll(
    "#home, #fasilitas, #menu, #kontak"
);

const navLinks = document.querySelectorAll(
    "#main-navbar .nav-link"
);

function updateActiveNavbar() {
    if (!navbar || sections.length === 0) return;

    const scrollPosition =
        window.scrollY + navbar.offsetHeight + 120;

    let currentSection = "home";

    sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("bg-[#38251D]", isActive);
        link.classList.toggle("text-white", isActive);
        link.classList.toggle("text-[#38251D]", !isActive);
    });
}

window.addEventListener("scroll", updateActiveNavbar);
window.addEventListener("resize", updateActiveNavbar);

updateActiveNavbar();


// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================

const heroSection = document.querySelector("#home");

function updateNavbarBackground() {
    if (!navbar || !heroSection) return;

    const heroBottom = heroSection.getBoundingClientRect().bottom;

    if (heroBottom > navbar.offsetHeight) {
        // NAVBAR INSIDE HERO
        navbar.classList.remove(
            "bg-white/50",
            "backdrop-blur-md",
            "shadow-sm"
        );

        navbar.classList.add("bg-transparent");
    } else {
        // NAVBAR OUTSIDE HERO
        navbar.classList.remove("bg-transparent");

        navbar.classList.add(
            "bg-white/50",
            "backdrop-blur-md",
            "shadow-sm"
        );
    }
}

window.addEventListener("scroll", updateNavbarBackground, {
    passive: true
});

window.addEventListener("load", updateNavbarBackground);

updateNavbarBackground();
