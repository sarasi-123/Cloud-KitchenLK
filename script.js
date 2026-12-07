
/* =====================================
   CLOUD KITCHEN - JAVASCRIPT
   Homemade Food Delivery Website
   ===================================== */

// Replace with your WhatsApp number.
// Use Sri Lankan country code 94.
// Example: 94771234567

const WHATSAPP_NUMBER = "+947645985";

// Shopping cart
let cart = [];

// Food menu
const foodMenu = [
    {
        id: 1,
        name: "Rice and Curry",
        price: 650
    },
    {
        id: 2,
        name: "Cakes and Backin iteams",
        price: 1500 onwards
    },
    {
        id: 3,
        name: "Homemade Special",
        price: 850
    }
];

// Add food to cart
function addToCart(foodId) {

    const food = foodMenu.find(item => item.id === foodId);

    if (!food) {
        return;
    }

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

    alert(food.name + " added to your cart!");
}

// Increase quantity
function increaseQuantity(foodId) {

    const item = cart.find(item => item.id === foodId);

    if (item) {
        item.quantity++;
    }

    updateCart();
}

// Decrease quantity
function decreaseQuantity(foodId) {

    const item = cart.find(item => item.id === foodId);

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(foodId);
            return;
        }
    }

    updateCart();
}

// Remove item from cart
function removeFromCart(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    updateCart();
}

// Calculate total
function calculateTotal() {

    return cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// Update cart display
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    if (!cartItems || !cartTotal || !cartCount) {
        return;
    }

    cartItems.innerHTML = "";

    let totalQuantity = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your shopping cart is empty.</p>";

    } else {

        cart.forEach(item => {

            totalQuantity += item.quantity;

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            const itemName = document.createElement("h4");
            itemName.textContent = item.name;

            const itemPrice = document.createElement("p");
            itemPrice.textContent =
                "Rs. " + (item.price * item.quantity).toLocaleString();

            const decreaseButton = document.createElement("button");
            decreaseButton.textContent = "-";
            decreaseButton.addEventListener("click", () => {
                decreaseQuantity(item.id);
            });

            const quantity = document.createElement("span");
            quantity.textContent = " " + item.quantity + " ";

            const increaseButton = document.createElement("button");
            increaseButton.textContent = "+";
            increaseButton.addEventListener("click", () => {
                increaseQuantity(item.id);
            });

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.addEventListener("click", () => {
                removeFromCart(item.id);
            });

            cartItem.append(
                itemName,
                itemPrice,
                decreaseButton,
                quantity,
                increaseButton,
                removeButton
            );

            cartItems.appendChild(cartItem);
        });
    }

    cartTotal.textContent =
        "Rs. " + calculateTotal().toLocaleString();

    cartCount.textContent = totalQuantity;
}

// Place order through WhatsApp
function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart first!");

        return;
    }

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerAddress =
        document.getElementById("customer-address").value.trim();

    const specialInstructions =
        document.getElementById("special-instructions").value.trim();

    if (!customerName || !customerPhone || !customerAddress) {

        alert("Please enter your name, phone number and delivery address.");

        return;
    }

    if (!/^0\d{9}$/.test(customerPhone)) {

        alert("Please enter a valid Sri Lankan phone number.");

        return;
    }

    let message = "Hello CLOUD KITCHEN!\n";
    message += "I would like to place an order.\n\n";

    message += "CUSTOMER DETAILS\n";
    message += "Name: " + customerName + "\n";
    message += "Phone: " + customerPhone + "\n";
    message += "Address: " + customerAddress + "\n\n";

    message += "ORDER DETAILS\n";

    cart.forEach(item => {

        message +=
            item.name +
            " x " + item.quantity +
            " = Rs. " +
            (item.price * item.quantity).toLocaleString() +
            "\n";
    });

    message += "\nTotal: Rs. " +
        calculateTotal().toLocaleString();

    if (specialInstructions) {

        message += "\n\nSpecial Instructions: " +
            specialInstructions;
    }

    message += "\n\nThank you!";

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

// Initialize website
document.addEventListener("DOMContentLoaded", function () {

    updateCart();

    console.log("CLOUD KITCHEN website loaded successfully!");
});
