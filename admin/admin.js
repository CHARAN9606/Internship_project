if (localStorage.getItem("isAdminLoggedIn") !== "true") {
  window.location.href = "admin-login.html";
}

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

let products = JSON.parse(localStorage.getItem("products")) || [];

// Save to storage
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Render products
function renderProducts() {
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = "<p>No products available.</p>";
    return;
  }

  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-item";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/80'" />
      <div>
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
      </div>
      <div class="actions">
        <button class="btn btn-secondary" onclick="editProduct(${index})">Edit</button>
        <button class="btn btn-primary" onclick="deleteProduct(${index})">Delete</button>
      </div>
    `;

    productList.appendChild(card);
  });
}

// Add / Update product
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const productId = document.getElementById("productId").value;
  const name = document.getElementById("name").value.trim();
  const price = Number(document.getElementById("price").value);
  const image = document.getElementById("image").value.trim();

  const product = { name, price, image };

  if (productId === "") {
    products.push(product);
  } else {
    products[Number(productId)] = product;
  }

  saveProducts();
  renderProducts();
  form.reset();
  document.getElementById("productId").value = "";
});

// Edit product
function editProduct(index) {
  const product = products[index];

  document.getElementById("productId").value = index;
  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("image").value = product.image;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete product
function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
  }
}

// Logout (IMPORTANT FIX)
window.logout = function () {
  localStorage.removeItem("isAdminLoggedIn");
  window.location.href = "../HomePage/index.html";
};

renderProducts();