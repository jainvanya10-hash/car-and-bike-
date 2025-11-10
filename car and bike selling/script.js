// --- Product Data ---
const cars = [
  { name: "Maruti Swift", price: 600000, img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg" },
  { name: "Hyundai Creta", price: 1200000, img: "https://spn-sta.spinny.com/blog/20220228144639/Spinny-Assured-2021-Hyundai-Creta.jpg" },
  { name: "Tata Nexon", price: 950000, img: "https://imgd-ct.aeplcdn.com/664x415/n/cw/ec/141867/nexon-exterior-right-front-three-quarter-79.png?isig=0&q=80" },
  { name: "Kia Seltos", price: 1100000, img: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Seltos/8709/1761907385450/front-left-side-47.jpg?imwidth=420&impolicy=resize" },
  { name: "Honda City", price: 1300000, img: "https://img.autocarindia.com/ExtraImages/20170216121521_Cityz.jpg" },
  { name: "Mahindra Thar", price: 1600000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7itryPb41iM2uXJUAX1H_0jsYGI1Xx_meSw&s" },
  { name: "Toyota Fortuner", price: 4000000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1sElpyZulhvM4Y2uWafALl2qB756ntfr8Dw&s" },
  { name: "MG Hector", price: 1800000, img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/130583/hector-exterior-right-front-three-quarter-73.jpeg?isig=0&q=80" }
  ,
];

const bikes = [
  { name: "Royal Enfield Classic 350", price: 220000, img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/183389/classic-350-right-front-three-quarter-2.jpeg?isig=0&q=80" },
  { name: "Yamaha R15", price: 190000, img: "https://imgd.aeplcdn.com/1056x594/n/92hvehb_1868379.jpg?q=80" },
  { name: "TVS Apache", price: 130000, img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/tvs-apache-160-rm-drum-black-edition1732629216165.jpg?q=80" },
  { name: "KTM Duke 250", price: 250000, img: "https://cdn.bikedekho.com/processedimages/ktm/2024-250-duke/source/2024-250-duke68ce501b2f5b7.jpg?imwidth=412&impolicy=resize" },
  { name: "Royal Enfield Bullet", price: 180000, img: "https://cdn.bikedekho.com/upload/userfiles/images/685be3465b495.jpg?tr=w-420" },
  { name: "Yamaha MT15", price: 190000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStbeBIj4y8nfCmxquiRY6iqbj6V3s9TqT-vQ&s" },
 
];

// --- Display Products ---
function displayProducts() {
  const carContainer = document.getElementById("cars");
  const bikeContainer = document.getElementById("bikes");
  if (!carContainer || !bikeContainer) return;

  cars.forEach((c, i) => {
    carContainer.innerHTML += `
      <div class="product">
        <img src="${c.img}" alt="${c.name}">
        <h3>${c.name}</h3>
        <p>₹${c.price.toLocaleString()}</p>
        <button onclick="addToCart('${c.name}', ${c.price}, '${c.img}')">Add to Cart</button>
      </div>`;
  });

  bikes.forEach((b, i) => {
    bikeContainer.innerHTML += `
      <div class="product">
        <img src="${b.img}" alt="${b.name}">
        <h3>${b.name}</h3>
        <p>₹${b.price.toLocaleString()}</p>
        <button onclick="addToCart('${b.name}', ${b.price}, '${b.img}')">Add to Cart</button>
      </div>`;
  });
}
displayProducts();

// --- Cart Logic ---
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price, img });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("total");
  if (!cartItems || !total) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    total.innerText = "Total: ₹0";
    return;
  }

  let sum = 0;
  cartItems.innerHTML = "";
  cart.forEach((item, i) => {
    sum += item.price;
    cartItems.innerHTML += `
      <div class="product">
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>₹${item.price.toLocaleString()}</p>
        <button onclick="removeFromCart(${i})">Remove</button>
      </div>`;
  });
  total.innerText = `Total: ₹${sum.toLocaleString()}`;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();

// --- Login Logic ---
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user === "admin" && pass === "1234") {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password");
  }
});
