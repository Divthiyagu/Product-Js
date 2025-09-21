// Sample product data
const products = [
  {
    id: 1,
    name: "Elegant Ceramic Vase",
    description: "Hand-painted ceramic vase for living rooms.",
    price: 29.99,
    image: "https://nestasia.in/cdn/shop/files/DecorVase_4_528c17ad-3475-47b0-b537-7b66fd589cc8.jpg?v=1695208755&width=600"
  },
  {
    id: 2,
    name: "Rustic Wooden Coffee Table",
    description: "Sturdy table crafted for modern homes.",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Modern Floor Lamp",
    description: "Minimalist adjustable lamp.",
    price: 75.50,
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Comfy Throw Blanket",
    description: "Warm and super-soft throw blanket.",
    price: 45.00,
    image: "https://images-cdn.ubuy.co.in/66cef60e9a387e2c5a247c22-decorative-ultra-soft-fluffy-faux-fur.jpg"
  },
  {
    id: 5,
    name: "Decorative Wall Clock",
    description: "Stylish clock with wooden accents.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Classic Table Lamp",
    description: "A timeless lamp for bedside tables.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Designer Cushion Set",
    description: "Set of 3 geometric print cushions.",
    price: 27.00,
    image: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Plant Pot - Minimalist",
    description: "Ceramic pot for indoor plants.",
    price: 22.50,
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Abstract Canvas Painting",
    description: "Modern wall art for your home.",
    price: 60.00,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Vintage Metal Lantern",
    description: "Decorative lantern for ambient lighting.",
    price: 31.99,
    image: "https://images.unsplash.com/photo-1449247613801-ab06418e2861?auto=format&fit=crop&w=600&q=80"
  }
];


// Cart state
let cart = {};

// DOM Elements
const productsContainer = document.getElementById('products');
const cartSidebar = document.getElementById('cart-sidebar');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeCartBtn = document.getElementById('close-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');

const productModal = document.getElementById('product-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalPrice = document.getElementById('modal-price');
const addToCartBtn = document.getElementById('add-to-cart-btn');

let selectedProduct = null;

// Helper functions
function formatPrice(price) {
  return price.toFixed(2);
}

function renderProducts() {
  productsContainer.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.tabIndex = 0;
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-info">
        <h4>${product.name}</h4>
        <p class="price">$${formatPrice(product.price)}</p>
      </div>
    `;
    card.addEventListener('click', () => openProductModal(product.id));
    card.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') openProductModal(product.id);
    });
    productsContainer.appendChild(card);
  });
}

function openProductModal(productId) {
  selectedProduct = products.find(p => p.id === productId);
  if (!selectedProduct) return;
  modalImg.src = selectedProduct.image;
  modalImg.alt = selectedProduct.name;
  modalTitle.textContent = selectedProduct.name;
  modalDescription.textContent = selectedProduct.description;
  modalPrice.textContent = `$${formatPrice(selectedProduct.price)}`;
  productModal.classList.add('show');
  productModal.setAttribute('aria-hidden', 'false');
}

function closeProductModal() {
  productModal.classList.remove('show');
  productModal.setAttribute('aria-hidden', 'true');
}

function updateCartCount() {
  const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = count;
}

function renderCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;
  for (const id in cart) {
    const item = cart[id];
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <div class="item-name">${item.name}</div>
      <div class="item-qty">
        <button aria-label="Decrease quantity" class="decrease" data-id="${id}">-</button>
        <span>${item.qty}</span>
        <button aria-label="Increase quantity" class="increase" data-id="${id}">+</button>
      </div>
      <div class="item-price">$${formatPrice(item.price * item.qty)}</div>
      <div><button aria-label="Remove item" class="remove" data-id="${id}">x</button></div>
    `;
    cartItemsContainer.appendChild(cartItem);
    total += item.price * item.qty;
  }
  cartTotal.textContent = formatPrice(total);

  // Add event listeners for cart buttons
  cartItemsContainer.querySelectorAll('.decrease').forEach(btn =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (cart[id].qty > 1) {
        cart[id].qty--;
      } else {
        delete cart[id];
      }
      renderCart();
      updateCartCount();
    })
  );
  cartItemsContainer.querySelectorAll('.increase').forEach(btn =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      cart[id].qty++;
      renderCart();
      updateCartCount();
    })
  );
  cartItemsContainer.querySelectorAll('.remove').forEach(btn =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      delete cart[id];
      renderCart();
      updateCartCount();
    })
  );
}

function addToCart(product) {
  if (cart[product.id]) {
    cart[product.id].qty++;
  } else {
    cart[product.id] = { ...product, qty: 1 };
  }
  updateCartCount();
}

function toggleCartSidebar(open) {
  if (open) {
    cartSidebar.classList.add('open');
  } else {
    cartSidebar.classList.remove('open');
  }
}

// Event Listeners
cartIcon.addEventListener('click', () => toggleCartSidebar(true));
closeCartBtn.addEventListener('click', () => toggleCartSidebar(false));
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) {
    closeProductModal();
  }
});
closeModalBtn.addEventListener('click', closeProductModal);
addToCartBtn.addEventListener('click', () => {
  if (selectedProduct) {
    addToCart(selectedProduct);
    closeProductModal();
  }
});
checkoutBtn.addEventListener('click', () => {
  alert('Thank you for your purchase! (Demo - no real checkout)');
  cart = {};
  renderCart();
  updateCartCount();
  toggleCartSidebar(false);
});

// Initialize
renderProducts();
renderCart();
updateCartCount();
