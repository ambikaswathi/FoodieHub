
const foods = [
 {name:"Cheese Burger",price:149,cat:"Burger",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"},
 {name:"Chicken Burger",price:179,cat:"Burger",img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500"},
 {name:"Veg Burger",price:119,cat:"Burger",img:"https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"},
 {name:"Cheese Pizza",price:249,cat:"Pizza",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"},
 {name:"Farmhouse Pizza",price:299,cat:"Pizza",img:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"},
 {name:"Chicken Pizza",price:329,cat:"Pizza",img:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500"},
 {name:"French Fries",price:99,cat:"Snacks",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"},
 {name:"Chicken Nuggets",price:159,cat:"Snacks",img:"https://images.unsplash.com/photo-1562967914-608f82629710?w=500"},
 {name:"Garlic Bread",price:129,cat:"Snacks",img:"https://images.unsplash.com/photo-1619531040576-f9416740661b?w=500"},
 {name:"White Sauce Pasta",price:199,cat:"Pasta",img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"},
 {name:"Red Sauce Pasta",price:189,cat:"Pasta",img:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500"},
 {name:"Chicken Noodles",price:179,cat:"Pasta",img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"},
 {name:"Chicken Biriyani",price:220,cat:"Chicken",img:"https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"},
 {name:"Grilled Chicken",price:299,cat:"Chicken",img:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"},
 {name:"Chicken 65",price:180,cat:"Chicken",img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"},
 {name:"Club Sandwich",price:159,cat:"Sandwich",img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"},
 {name:"Veg Sandwich",price:99,cat:"Sandwich",img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"},
 {name:"Chocolate Cake",price:149,cat:"Desserts",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"},
 {name:"Ice Cream",price:89,cat:"Desserts",img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"},
 {name:"Donut",price:79,cat:"Desserts",img:"https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"},
 {name:"Cold Coffee",price:119,cat:"Drinks",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"},
 {name:"Orange Juice",price:89,cat:"Drinks",img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"},
 {name:"Chocolate Milkshake",price:139,cat:"Drinks",img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"}
];

let cart = JSON.parse(localStorage.getItem("foodieCart") || "[]");

function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
}

function addToCart(name, price) {
    const item = cart.find(x => x.name === name);

    if(item) {
        item.qty++;
    } else {
        cart.push({name, price, qty:1});
    }

    saveCart();
}

function removeFromCart(name) {
    cart = cart.filter(x => x.name !== name);
    saveCart();
    renderCart();
}

function changeQty(name, amount) {
    const item = cart.find(x => x.name === name);
    if(!item) return;

    item.qty += amount;

    if(item.qty <= 0) {
        removeFromCart(name);
    } else {
        saveCart();
        renderCart();
    }
}

function renderFoods(list = foods) {
    const container = document.getElementById("food-list");
    if(!container) return;

    container.innerHTML = list.map(f => `
      <div class="food-card">
        <img src="${f.img}" alt="${f.name}">
        <h3>${f.name}</h3>
        <p>⭐⭐⭐⭐⭐</p>
        <h3>₹${f.price}</h3>
        <button onclick="addToCart('${f.name}',${f.price})">
          Add to Cart +
        </button>
      </div>
    `).join("");
}


function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if(!container) return;

    if(cart.length === 0) {
        container.innerHTML = '<p class="empty">Your cart is empty.</p>';
    } else {
        container.innerHTML = cart.map(item => {
            const food = foods.find(f => f.name === item.name);

            return `
              <div class="cart-row">
                <img 
                  src="${food ? food.img : ''}" 
                  alt="${item.name}"
                  style="width:110px; height:100px; object-fit:cover; border-radius:10px;"
                >

                <div style="flex:1;">
                  <h3>${item.name}</h3>
                  <p>₹${item.price} × ${item.qty}</p>

                  <button onclick="changeQty('${item.name}',-1)">−</button>
                  ${item.qty}
                  <button onclick="changeQty('${item.name}',1)">+</button>
                  <button onclick="removeFromCart('${item.name}')">×</button>
                </div>
              </div>
            `;
        }).join("");
    }

    if(totalElement) {
        totalElement.textContent = cart.reduce(
            (sum,x) => sum + x.price*x.qty, 0
        );
    }
}


function scrollToFoods() {
    document.getElementById("foods")?.scrollIntoView({behavior:"smooth"});
}

function checkout() {
    if(cart.length === 0) return;

    location.href = "checkout.html";
}

function searchFoods() {
    const search = document.getElementById("search");
    if(!search) return;

    search.addEventListener("input", () => {
        renderFoods(
            foods.filter(f =>
                f.name.toLowerCase().includes(search.value.toLowerCase())
            )
        );
    });
}

function renderMenu() {
    const container = document.getElementById("menu-list");
    if(!container) return;

    renderFoods();
}

function placeOrder() {
    if(cart.length === 0) return;

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if(!name || !phone || !address) return;

    const order = {
        name,
        phone,
        address,
        items: [...cart],
        total: cart.reduce((sum,x) => sum + x.price*x.qty,0),
        date: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem("foodieOrders") || "[]");

    orders.push(order);

    localStorage.setItem("foodieOrders", JSON.stringify(orders));

    cart = [];
    saveCart();

    location.href = "orders.html";
}

function renderOrders() {
    const container = document.getElementById("order-list");
    if(!container) return;

    const orders = JSON.parse(localStorage.getItem("foodieOrders") || "[]");

    if(orders.length === 0) {
        container.innerHTML = '<p class="empty">No orders yet.</p>';
        return;
    }

    container.innerHTML = orders.slice().reverse().map(o => `
      <div class="order-row">
        <div>
          <h3>Order Successfully Placed! ✅</h3>
          <h3>Order for ${o.name}</h3>

          <p><strong>Customer Name:</strong> ${o.name}</p>

          <p><strong>Food:</strong>
            ${o.items.map(i => i.name).join(", ")}
          </p>

          <p><strong>Quantity:</strong>
            ${o.items.map(i => i.qty).join(", ")}
          </p>

          <p><strong>Order Date:</strong> ${o.date}</p>

          <p><strong>Total Amount:</strong> ₹${o.total}</p>

          <p><strong>Status:</strong> Order Successful ✅</p>
        </div>
      </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    renderFoods();
    renderCart();
    searchFoods();
    renderMenu();
    renderOrders();
});
