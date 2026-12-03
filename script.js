
// FOOD DATA
const foods = [
    {
        id: 1,
        name: "Classic Burger",
        category: "Burger",
        price: 149,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
        description: "Juicy burger with fresh vegetables"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 249,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
        description: "Delicious pizza with extra cheese"
    },
    {
        id: 3,
        name: "Creamy Pasta",
        category: "Pasta",
        price: 199,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
        description: "Creamy Italian style pasta"
    },
    {
        id: 4,
        name: "French Fries",
        category: "Burger",
        price: 99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
        description: "Crispy golden french fries"
    },
    {
        id: 5,
        name: "Veg Pizza",
        category: "Pizza",
        price: 219,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500",
        description: "Fresh vegetables and cheese"
    },
    {
        id: 6,
        name: "Cold Coffee",
        category: "Drinks",
        price: 89,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
        description: "Chilled and refreshing coffee"
    },
    {
        id: 7,
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 179,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500",
        description: "Creamy white sauce pasta"
    },
    {
        id: 8,
        name: "Fresh Juice",
        category: "Drinks",
        price: 79,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
        description: "Fresh fruit juice"
    }
];

// CART
let cart = [];
let selectedCategory = "All";

// DISPLAY FOOD
function displayFoods(list) {
    const grid = document.getElementById("food-grid");

    if (list.length === 0) {
        grid.innerHTML = '<h3 class="no-results">No food found 😔</h3>';
        return;
    }

    grid.innerHTML = list.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <div class="rating">★ ${food.rating} Rating</div>
                <p>${food.description}</p>
                <div class="food-bottom">
                    <span class="food-price">₹${food.price}</span>
                    <button class="add-btn" onclick="addToCart(${food.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// ADD TO CART
function addToCart(id) {
    const food = foods.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    updateCart();

    document.getElementById("cart-sidebar").classList.add("open");
    document.getElementById("cart-overlay").classList.add("show");
}

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.innerText = count;
    cartTotal.innerText = "₹" + total;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty 🛒</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price * item.quantity}</p>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-btn" onclick="removeItem(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join("");
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// OPEN / CLOSE CART
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("open");
    document.getElementById("cart-overlay").classList.toggle("show");
}

// CATEGORY FILTER
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;
        filterFoods();
    });
});

// SEARCH FOOD
document.getElementById("search").addEventListener("input", filterFoods);

function filterFoods() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filtered = foods.filter(food => {
        const matchCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchSearch =
            food.name.toLowerCase().includes(searchValue);

        return matchCategory && matchSearch;
    });

    displayFoods(filtered);
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add food first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const customerName = prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
        alert("Please enter a valid name.");
        return;
    }

    const address = prompt("Enter your delivery address:");

    if (!address || !address.trim()) {
        alert("Please enter your delivery address.");
        return;
    }

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Customer: " + customerName + "\n" +
        "Address: " + address + "\n" +
        "Total Amount: ₹" + total +
        "\n\nThank you for ordering with Foodie!"
    );

    cart = [];
    updateCart();
    toggleCart();
}

// INITIALIZE WEBSITE
displayFoods(foods);
updateCart();
