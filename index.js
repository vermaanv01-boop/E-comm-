const root = document.getElementById("root");
const searchInput = document.getElementById("search-input");
const pagination = document.getElementById("pagination");

let allProducts = [];
let filteredProducts = [];

let currentPage = 1;
const limit = 10;

// Fetch ALL products once
function fetchAllProducts() {
  root.innerHTML = "<h2>Loading...</h2>";

  fetch("https://dummyjson.com/products?limit=100")
    .then(res => res.json())
    .then(data => {
      allProducts = data.products;
      filteredProducts = [...allProducts];
      setupPagination();
      displayPage(currentPage);
    })
    .catch(() => {
      root.innerHTML = "<h2>Error loading data</h2>";
    });
}

// Show products page-wise
function displayPage(page) {
  root.innerHTML = "";

  const start = (page - 1) * limit;
  const end = start + limit;

  const paginated = filteredProducts.slice(start, end);

  displayProducts(paginated);
}

// Display cards
function displayProducts(arr) {
  arr.forEach(el => {
    const box = document.createElement("div");
    box.classList.add("card");

    const img = document.createElement("img");
    img.src = el.thumbnail;

    const title = document.createElement("h3");
    title.innerText = el.title.slice(0, 40);

    const price = document.createElement("p");
    price.innerText = `$${el.price}`;

    const rating = document.createElement("p");
    rating.innerText = `⭐ ${el.rating}`;

    box.append(img, title, price, rating);
    root.appendChild(box);
  });
}

// Pagination buttons
function setupPagination() {
  pagination.innerHTML = "";

  const totalPages = Math.ceil(filteredProducts.length / limit);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;

    if (i === currentPage) {
      btn.style.background = "black";
      btn.style.color = "white";
    }

    btn.addEventListener("click", () => {
      currentPage = i;
      displayPage(currentPage);
      setupPagination();
    });

    pagination.appendChild(btn);
  }
}

// Global search
searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();

  filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(text)
  );

  currentPage = 1;
  setupPagination();
  displayPage(currentPage);
});

// Start app
fetchAllProducts();