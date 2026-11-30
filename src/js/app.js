
// ============================================
// MENU CATEGORY FILTER
// ============================================

// Get all filter buttons and menu cards
const menuFilters = document.querySelectorAll(".menu-filter");
const menuCards = document.querySelectorAll(".menu-card");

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
const orderItems = document.getElementById("order-items");
const totalItemsElement = document.getElementById("total-items");
const orderTotalElement = document.getElementById("order-total");

function formatRupiah(amount) {
    return "Rp " + amount.toLocaleString("id-ID");
}

// Add menu item to cart
addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".menu-card");

        const name = card.dataset.name;
        const price = Number(card.dataset.price);

        if (cart[name]) {
            cart[name].quantity++;
        } else {
            cart[name] = {
                name: name,
                price: price,
                quantity: 1
            };
        }

        renderCart();
    });
});

// Display cart items
function renderCart() {
    orderItems.innerHTML = "";

    const items = Object.values(cart);

    if (items.length === 0) {
        orderItems.innerHTML = `
            <p class="py-8 text-center text-gray-400">
                Belum ada pesanan.
            </p>
        `;
    }

    let totalItems = 0;
    let totalPrice = 0;

    items.forEach((item) => {
        const subtotal = item.price * item.quantity;

        totalItems += item.quantity;
        totalPrice += subtotal;

        const itemElement = document.createElement("div");

        itemElement.className =
            "flex items-center justify-between gap-3 border-b border-[#D9D9D9] pb-3";

        itemElement.innerHTML = `
            <div class="min-w-0">
                <p class="font-semibold text-[#38251D]">
                    ${item.name}
                </p>
                <p class="mt-1 text-gray-500">
                    ${formatRupiah(item.price)} × ${item.quantity}
                </p>
            </div>

            <div class="flex shrink-0 items-center gap-2">
                <button
                    type="button"
                    data-action="decrease"
                    data-name="${item.name}"
                    class="rounded bg-gray-200 px-2 py-1 font-bold">
                    −
                </button>

                <span class="font-semibold">${item.quantity}</span>

                <button
                    type="button"
                    data-action="increase"
                    data-name="${item.name}"
                    class="rounded bg-gray-200 px-2 py-1 font-bold">
                    +
                </button>

                <button
                    type="button"
                    data-action="remove"
                    data-name="${item.name}"
                    class="ml-1 text-red-600">
                    ✕
                </button>
            </div>

            <span class="font-semibold text-[#B66B00]">
                ${formatRupiah(subtotal)}
            </span>
        `;

        orderItems.appendChild(itemElement);
    });

    totalItemsElement.textContent = totalItems;
    orderTotalElement.textContent = formatRupiah(totalPrice);
}

// Handle quantity and remove buttons
orderItems.addEventListener("click", (event) => {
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
