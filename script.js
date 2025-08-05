const buttons = document.querySelectorAll(
  ".position__waffle, .position__brulle, .position__macaron, .position__myss, .position__mochi, .position__cheesecake"
);
const cart = document.querySelector(".cart");
const imageTort = document.querySelector(".cart__content--img");
const contentParagraph = document.querySelector(".cart__content--paragraph");
const cartPositionsContainer = document.querySelector(".cart__positions");
const totalPriceSection = document.querySelector(".total__price");
const carbonNatural = document.querySelector(".carbon__natural");
const orderBtn = document.querySelector(".order__btn");

cartPositionsContainer.style.display = "flex";
totalPriceSection.style.display = "flex";
carbonNatural.style.display = "flex";
orderBtn.style.display = "block";

// скрываем корзину
document.querySelectorAll(".cart__position, .cart__posison").forEach(item => {
  item.style.display = "none";
});
totalPriceSection.style.display = "none";
carbonNatural.style.display = "none";
orderBtn.style.display = "none";

// для хранения товара
const cartItems = {};

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // скрываем
    imageTort.style.display = "none";
    contentParagraph.style.display = "none";

    // показываем корзину
    cart.style.backgroundColor = "antiquewhite";
    totalPriceSection.style.display = "flex";
    carbonNatural.style.display = "flex";
    orderBtn.style.display = "block";

    // товар
    let productTitle, productPrice;
    if (button.classList.contains("position__waffle")) {
      productTitle = "Waffle with Berries";
      productPrice = "$6.50";
    } else if (button.classList.contains("position__brulle")) {
      productTitle = "Vanilla Bean creme Brulle";
      productPrice = "$7.00";
    } else if (button.classList.contains("position__macaron")) {
      productTitle = "Macaron Mix of Five";
      productPrice = "$8.00";
    } else if (button.classList.contains("position__myss")) {
      productTitle = "Сream-Mousse with a delicate texture";
      productPrice = "$8.50";
    } else if (button.classList.contains("position__mochi")) {
      productTitle = "Mochi with Filling";
      productPrice = "$7.50";
    } else if (button.classList.contains("position__cheesecake")) {
      productTitle = "Сheesecake containing Сheese";
      productPrice = "$8.00";
    }

    // товар в коризну
    if (cartItems[productTitle]) {
      cartItems[productTitle].quantity += 1;
      updateCartItemQuantity(productTitle, cartItems[productTitle].quantity);
    } else {
      cartItems[productTitle] = { price: productPrice, quantity: 1 };
      addToCart(productTitle, productPrice);
    }

    updateTotalPrice();
  });
});

function addToCart(title, price) {
  const cartItem = document.createElement("div");
  cartItem.className = "cart__position";
  cartItem.style.display = "flex";
  cartItem.innerHTML = `
    <div class="cart__position--info">
      <h3 class="cart__position--title">${title}</h3>
      <p class="cart__position--price">${price}</p>
      <div class="line"></div>
    </div>
    <span class="cart__position--close">&times;</span>
  `;
  cartPositionsContainer.appendChild(cartItem);

  // удаление товара
  const closeBtn = cartItem.querySelector(".cart__position--close");
  closeBtn.addEventListener("click", () => {
    cartItem.remove();
    delete cartItems[title];
    updateTotalPrice();
    
    // если в коризе ничегон нету
    if (Object.keys(cartItems).length === 0) {
      imageTort.style.display = "block";
      contentParagraph.style.display = "block";
      totalPriceSection.style.display = "none";
      carbonNatural.style.display = "none";
      orderBtn.style.display = "none";
    }
  });
}

function updateCartItemQuantity(title, quantity) {
  const items = document.querySelectorAll(".cart__position");
  items.forEach(item => {
    if (item.querySelector(".cart__position--title").textContent === title) {
      const priceElement = item.querySelector(".cart__position--price");
      const basePrice = parseFloat(cartItems[title].price.replace("$", ""));
      const totalPrice = (basePrice * quantity).toFixed(2);
      priceElement.textContent = `$${totalPrice} (${quantity}x)`;
    }
  });
}

function updateTotalPrice() {
  const totalElement = document.querySelector(".total__price p:last-child");
  let total = 0;
  Object.keys(cartItems).forEach(title => {
    const basePrice = parseFloat(cartItems[title].price.replace("$", ""));
    total += basePrice * cartItems[title].quantity;
  });
  totalElement.textContent = `$${total.toFixed(2)}`;
}