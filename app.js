// ============================
// FOOD DATA
// ============================

const foods = [
    {
        id: 1,
        name: "Cheese Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 2,
        name: "Chicken Burger",
        category: "Burger",
        price: 179,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },
    {
        id: 3,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 4,
        name: "Veg Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500"
    },
    {
        id: 5,
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 199,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500"
    },
    {
        id: 6,
        name: "Red Sauce Pasta",
        category: "Pasta",
        price: 219,
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500"
    },
    {
        id: 7,
        name: "Cold Coffee",
        category: "Drinks",
        price: 99,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 8,
        name: "Mango Shake",
        category: "Drinks",
        price: 119,
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500"
    },
    {
        id: 9,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 159,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 10,
        name: "Ice Cream",
        category: "Dessert",
        price: 89,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    }
];

// ============================
// DOM ELEMENTS
// ============================

const foodContainer = document.getElementById("foodContainer");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const popup = document.getElementById("popup");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const closePopup = document.getElementById("closePopup");

// ============================
// CART
// ============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ============================
// DISPLAY FOODS
// ============================

function displayFoods(foodArray) {

    foodContainer.innerHTML = "";

    foodArray.forEach(food => {

        foodContainer.innerHTML += `
        
        <div class="food-card">

            <img src="${food.image}" alt="${food.name}">

            <div class="food-info">

                <h3>${food.name}</h3>

                <p>${food.category}</p>

                <h4>₹${food.price}</h4>

                <button onclick="addToCart(${food.id})">
                    Add To Cart
                </button>

            </div>

        </div>

        `;
    });

}

// ============================
// ADD TO CART
// ============================

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    saveCart();
    renderCart();
}

// ============================
// REMOVE ITEM
// ============================

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

// ============================
// INCREASE QTY
// ============================

function increaseQty(id) {

    const item = cart.find(item => item.id === id);

    item.quantity++;

    saveCart();
    renderCart();
}

// ============================
// DECREASE QTY
// ============================

function decreaseQty(id) {

    const item = cart.find(item => item.id === id);

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);
        return;
    }

    saveCart();
    renderCart();
}

// ============================
// RENDER CART
// ============================

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
        
        <div class="cart-item">

            <div>
                <strong>${item.name}</strong>
                <br>
                ₹${item.price}
            </div>

            <div>

                <button onclick="decreaseQty(${item.id})">-</button>

                ${item.quantity}

                <button onclick="increaseQty(${item.id})">+</button>

            </div>

            <button onclick="removeItem(${item.id})">
                ❌
            </button>

        </div>

        `;
    });

    cartTotal.textContent = total;
}

// ============================
// SAVE CART
// ============================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

// ============================
// SEARCH
// ============================

searchInput.addEventListener("keyup", () => {

    const value =
        searchInput.value.toLowerCase();

    const filtered = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    displayFoods(filtered);

});

// ============================
// CATEGORY FILTER
// ============================

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        document
            .querySelector(".active")
            .classList.remove("active");

        btn.classList.add("active");

        const category =
            btn.dataset.category;

        if (category === "All") {

            displayFoods(foods);

        } else {

            const filtered = foods.filter(
                food => food.category === category
            );

            displayFoods(filtered);
        }

    });

});

// ============================
// ORDER POPUP
// ============================

placeOrderBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    popup.style.display = "flex";

    cart = [];

    saveCart();
    renderCart();

});

// ============================
// CLOSE POPUP
// ============================

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});

// ============================
// INITIAL LOAD
// ============================

displayFoods(foods);

renderCart();