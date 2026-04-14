const checkoutItemsEl = document.getElementById("checkoutItems");
const checkoutTotalEl = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

function loadCheckoutItems() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  if (cartItems.length === 0) {
    checkoutItemsEl.innerHTML = "<p>Your cart is empty.</p>";
    checkoutTotalEl.textContent = "$0";
    return;
  }

  let total = 0;
  let html = "";

  cartItems.forEach(function (item) {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    html += `
      <div class="checkout-item">
        <p><strong>${item.name}</strong></p>
        <p>Price: $${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Subtotal: $${subtotal}</p>
      </div>
    `;
  });

  checkoutItemsEl.innerHTML = html;
  checkoutTotalEl.textContent = "$" + total;
}

loadCheckoutItems();

checkoutForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !email || !address) {
    alert("Please fill all fields.");
    return;
  }

  alert("Order placed successfully!");

  localStorage.removeItem("cart");
  window.location.href = "index.html";
});