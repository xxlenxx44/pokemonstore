let cartCount = 0;
let cart = [];

const cartCountDisplay = document.getElementById('cart-count');
const cartDongle = document.getElementById('cart-dongle');
const cartPanel = document.getElementById('cart-panel');
const overlay = document.getElementById('overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

// Add event listeners to all "Add to Cart" buttons
document.querySelectorAll('.card button').forEach(button => {
    button.addEventListener('click', e => {
        const card = e.target.closest('.card');
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        const img = card.dataset.img;

        addToCart({ name, price, img });
    });
});

// Cart panel toggle events
cartDongle.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
overlay.addEventListener('click', toggleCart);

// Toggle the cart panel visibility
function toggleCart() {
    cartPanel.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Add an item to the cart
function addToCart(item) {
    cart.push(item);
    cartCount++;
    cartCountDisplay.textContent = cartCount;

    renderCart();
    animateCart();
}

// Render the cart items and total
function renderCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <span>${item.name}</span>
            <span>$${item.price.toFixed(2)}</span>
        `;
        cartItemsContainer.appendChild(div);
        total += item.price;
    });

    cartTotal.textContent = total.toFixed(2);
}

// Simple animation when adding to cart
function animateCart() {
    cartDongle.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartDongle.style.transform = 'scale(1)';
    }, 150);
}

// Smooth scroll for navbar buttons
document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.dataset.target;
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
