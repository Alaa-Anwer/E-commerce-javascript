// Product details page

const API_URL = "https://fakestoreapi.com/products";

document.addEventListener("DOMContentLoaded", async () => {
  const detailDiv = document.getElementById("product-detail");
  const productId = sessionStorage.getItem("selectedProductId");

  if (!productId) {
    window.location.href = "index.html";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${productId}`);
    const p = await res.json();
    let qty = 1;

    detailDiv.innerHTML = `
      <div class="display-contents">
        <div>
          <img src="${p.image}" alt="${p.title}" class="product-detail-image">
        </div>
        <div class="product-detail-info">
          <h1>${p.title}</h1>
          <span class="product-category">${p.category}</span>
          <p class="product-detail-price">$${p.price.toFixed(2)}</p>
          <p class="product-description">${p.description}</p>
          <div class="quantity-control">
            <label for="quantity">Quantity:</label>
            <div class="quantity-input">
              <button type="button" class="quantity-btn" id="decrease-qty">-</button>
              <input type="number" id="quantity" value="1" min="1">
              <button type="button" class="quantity-btn" id="increase-qty">+</button>
            </div>
          </div>
          <button class="add-to-cart-detail" id="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    `;

    const qtyInput = document.getElementById("quantity");
    document.getElementById("decrease-qty").onclick = () => {
      qty = Math.max(1, qty - 1);
      qtyInput.value = qty;
    };
    document.getElementById("increase-qty").onclick = () => {
      qty++;
      qtyInput.value = qty;
    };
    qtyInput.onchange = () => {
      qty = Math.max(1, parseInt(qtyInput.value) || 1);
      qtyInput.value = qty;
    };

    document.getElementById("add-to-cart-btn").onclick = () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const item = cart.find((i) => i.id === p.id);

      if (item) {
        item.qty += qty;
      } else {
        cart.push({
          id: p.id,
          title: p.title,
          price: p.price,
          image: p.image,
          qty,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: `${qty} item(s) added successfully!`,
        timer: 1500,
        showConfirmButton: false,
      });
      qty = 1;
      qtyInput.value = 1;
    };
  } catch (error) {
    detailDiv.innerHTML = "<p>Error loading product details</p>";
  }

  // Scroll to top button
  const btn = document.getElementById("scroll-to-top");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 300);
  });
  btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
});
