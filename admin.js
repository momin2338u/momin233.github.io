const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser || currentUser.role !== "admin") {
  alert("Access denied!");
  window.location.href = "login.html";
}
function addProduct() {
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;

  let products = JSON.parse(localStorage.getItem("products")) || [];

  products.push({
    name: name,
    price: price
  });

  localStorage.setItem("products", JSON.stringify(products));

  displayProducts();
}
function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem("products")) || [];

  products.splice(index, 1);

  localStorage.setItem("products", JSON.stringify(products));

  displayProducts();
}