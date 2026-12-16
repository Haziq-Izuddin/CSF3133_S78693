document.addEventListener("DOMContentLoaded", () => {
    const cart = [];
    const cartBadge = document.getElementById("cartBadge");
    const cartItemsList = document.getElementById("cartItemsList");
    const cartTotal = document.getElementById("cartTotal");
    const deliveryNote = document.getElementById("deliveryNote");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const toastEl = document.getElementById("cartToast");
    const toastBody = document.getElementById("cartToastBody");
    const cartToast = new bootstrap.Toast(toastEl);

    // Update badge count, modal list, and total price
    function renderCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        cartBadge.textContent = totalItems;
        cartTotal.textContent = totalPrice.toFixed(2);

        if (cart.length === 0) {
            cartItemsList.innerHTML =
                '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
            deliveryNote.textContent = "Add RM 100.00 or more for free campus delivery!";
            deliveryNote.className = "small text-muted mt-2 mb-0";
            return;
        }

        cartItemsList.innerHTML = cart
            .map(
                (item) => `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-semibold">${item.name}</span>
                        <span class="text-muted small ms-1">x${item.qty}</span>
                    </div>
                    <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
                </li>`
            )
            .join("");

        if (totalPrice >= 100) {
            deliveryNote.textContent = "Eligible for FREE campus delivery!";
            deliveryNote.className = "small text-success fw-semibold mt-2 mb-0";
        } else {
            const remaining = (100 - totalPrice).toFixed(2);
            deliveryNote.textContent = `Add RM ${remaining} more for free campus delivery.`;
            deliveryNote.className = "small text-muted mt-2 mb-0";
        }
    }

    // Add to Cart button click handler + Toast trigger
    document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const name = button.getAttribute("data-name");
            const price = parseFloat(button.getAttribute("data-price"));

            const existingItem = cart.find((item) => item.name === name);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            renderCart();
            toastBody.textContent = `Added "${name}" to your cart!`;
            cartToast.show();
        });
    });

    // Clear Cart button inside modal
    clearCartBtn.addEventListener("click", () => {
        cart.length = 0;
        renderCart();
    });

    // Highlight active nav link when clicked & close mobile collapse menu
    const navLinks = document.querySelectorAll(".tz-navbar .nav-link");
    const menuCollapse = document.getElementById("menu");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((nav) => {
                nav.classList.remove("active");
                nav.removeAttribute("aria-current");
            });
            link.classList.add("active");
            link.setAttribute("aria-current", "page");

            if (menuCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // Bootstrap form validation for Contact Us
    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!contactForm.checkValidity()) {
            event.stopPropagation();
            contactForm.classList.add("was-validated");
            return;
        }

        contactForm.classList.remove("was-validated");
        contactForm.reset();
        contactSuccess.classList.remove("d-none");
    });
});
