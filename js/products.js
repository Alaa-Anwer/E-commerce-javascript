const PRODUCTS_API_URL = "https://fakestoreapi.com/products";
class ProductsManager {
  constructor() {
    this.products = [];
    this.grid = document.getElementById("products-grid");
  }
  async fetch() {
    try {
      const res = await fetch(PRODUCTS_API_URL);
      this.products = await res.json();
      this.display();
    } catch (error) {
      this.grid.innerHTML = '<p class="error-load">Error loading products</p>';
    }
  }
  display() {
    this.grid.innerHTML = "";
    this.products.forEach((p) => this.grid.appendChild(this.createCard(p)));
  }
  createCard(p) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" class="product-image">
      <div class="product-info">
        <h3 class="product-title">${p.title}</h3>
        <p class="product-price">$${p.price.toFixed(2)}</p>
        <div class="product-buttons">
          <button class="btn btn-secondary" onclick="goToDetails(${
            p.id
          })">Details</button>
          <button class="btn btn-primary" onclick="addToCart(${p.id}, '${
      p.title
    }', ${p.price}, '${p.image}')">Add to Cart</button>
        </div>
      </div>
    `;
    return card;
  }
}

function goToDetails(id) {
  sessionStorage.setItem("selectedProductId", id);
  window.location.href = "product-detail.html";
}

function addToCart(id, title, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((i) => i.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id, title, price, image, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  Swal.fire({
    icon: "success",
    title: "Added to Cart",
    text: `${title} has been added to your cart!`,
    timer: 1500,
    showConfirmButton: false,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    const pm = new ProductsManager();
    pm.fetch();
  });
} else {
  const pm = new ProductsManager();
  pm.fetch();
}
