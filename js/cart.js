let render;

document.addEventListener("DOMContentLoaded", () => {
  const contentDiv = document.getElementById("cart-content");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  render = function () {
    cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      contentDiv.innerHTML = `
        <div class="cart-empty">
          <p>Your cart is empty</p>
          <a href="index.html" class="continue-shopping">Continue Shopping</a>
        </div>
      `;
      return;
    }

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    contentDiv.innerHTML = `
      <div class="cart-container">
        <div class="cart-items" id="cart-items-list"></div>
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span>Tax (10%):</span>
            <span>$${tax.toFixed(2)}</span>
          </div>
          <div class="summary-row total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
          </div>
          <button class="checkout-btn">Proceed to Checkout</button>
        </div>
      </div>
    `;

    const list = document.getElementById("cart-items-list");
    cart.forEach((item, i) => {
      const html = `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" class="cart-item-image">
          <div class="cart-item-details">
            <h3>${item.title}</h3>
            <p>$${item.price.toFixed(2)}</p>
            <p class="subtotal-text">Subtotal: $${(
              item.price * item.qty
            ).toFixed(2)}</p>
          </div>
          <div class="cart-item-controls">
            <div class="quantity-adjuster">
              <button class="qty-btn" onclick="updateQty(${i}, -1)">-</button>
              <span class="qty-display">${item.qty}</span>
              <button class="qty-btn" onclick="updateQty(${i}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${i})">Remove</button>
          </div>
        </div>
      `;
      list.innerHTML += html;
    });

    document.querySelector(".checkout-btn").onclick = () => {
      Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: "Thank you for your purchase!",
        confirmButtonText: "Continue Shopping",
      }).then(() => {
        localStorage.setItem("cart", JSON.stringify([]));
        updateCartCount();
        window.location.href = "index.html";
      });
    };
  };

  render();

  const btn = document.getElementById("scroll-to-top");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 300);
  });
  btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].qty + change > 0) {
    cart[index].qty += change;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    render();
    Swal.fire({
      icon: "info",
      title: "Quantity Updated",
      text: `Quantity changed to ${cart[index].qty}`,
      timer: 1000,
      showConfirmButton: false,
    });
  }
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const itemTitle = cart[index].title;
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  render();
  Swal.fire({
    icon: "warning",
    title: "Item Removed",
    text: `${itemTitle} has been removed from your cart`,
    timer: 1500,
    showConfirmButton: false,
  });
}
