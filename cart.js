const root = document.getElementById("cart-root");
const totalDiv = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  root.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    root.innerHTML = "<h2>Cart is empty</h2>";
    totalDiv.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    const box = document.createElement("div");
    box.classList.add("card");

    const img = document.createElement("img");
    img.src = item.thumbnail;

    const title = document.createElement("h3");
    title.innerText = item.title;

    const price = document.createElement("h3");
    price.innerText = `$${item.price}`;

    total += item.price;

    const removeBtn = document.createElement("button");
    removeBtn.innerText = "Remove";

    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
    });

    box.append(img, title, price, removeBtn);
    root.appendChild(box);
  });

  totalDiv.innerText = `Total: $${total}`;
}

displayCart();