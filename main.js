function loadProducts() {
  let products = JSON.parse(localStorage.getItem("products")) || [];

  const container = document.getElementById("shopProducts");

  container.innerHTML = products.map(p => `
    <div class="product">
      <h3>${p.name}</h3>
      <p>Price: $${p.price}</p>
    </div>
  `).join("");
}

loadProducts();