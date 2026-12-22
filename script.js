var canteenName = "BiteVerse";
let foodName = "Veg Fried Rice";
const foodPrice = 80;
console.log("Canteen Name:", canteenName);
console.log("Food Name:", foodName);
console.log("Food Price:", foodPrice);
let quantity = 2;
let totalPrice = foodPrice * quantity;

console.log("Total Price:", totalPrice);
let canteen = "BiteVerse";

function displayCanteen() {
    console.log("Canteen Name:", canteen);
}

displayCanteen();

console.log("Outside Function:", canteen);
function showFood() {
    let item = "Chicken Biryani";

    console.log("Food Item:", item);
}

showFood();

//console.log(item);
if (true) {
    let price = 150;
    const food = "Chicken Biryani";

    console.log(price);
    console.log(food);
}
function outerFunction() {
    let college = "RGUKT";
    function innerFunction() {
        console.log("College Name:", college);
    }
    innerFunction();
}
outerFunction();
var food = "Dosa";
food = "Biryani";

let price = 60;
price = 150;

const brandName = "BiteVerse";

console.log("Food:", food);
console.log("Price:", price);
console.log("Canteen:", brandName);
var item = "Dosa";

var item = "Idli";

console.log("Food Item:", item);
let snack = "Sandwich";
//let snack = "Burger";
function welcomeMessage() {
    console.log("Welcome to BiteVerse!");
}
welcomeMessage();
const calculateBill = function(price, quantity) {
    let total = price * quantity;
    return total;
};
let billAmount = calculateBill(80, 2);
console.log("Total Bill:", billAmount);
const calculateGST = (amount) => {

    let gst = amount * 0.05;

    return gst;

};
let gstAmount = calculateGST(200);
console.log("GST Amount:", gstAmount);
setTimeout(function() {

    console.log("Your BiteVerse order is being prepared!");

}, 2000);
(function() {

    console.log("Welcome to BiteVerse!");

    console.log("Our food menu is ready!");

})();
const mouseButton = document.getElementById("mouseTestBtn");

mouseButton.addEventListener("click", function() {

    document.getElementById("eventOutput").innerText =
        "You clicked the BiteVerse button!";

});
mouseButton.addEventListener("dblclick", function() {

    document.getElementById("eventOutput").innerText =
        "You double-clicked the BiteVerse button!";

});
mouseButton.addEventListener("mouseover", function() {

    document.getElementById("eventOutput").innerText =
        "Mouse is over the button!";

});
mouseButton.addEventListener("mouseout", function() {

    document.getElementById("eventOutput").innerText =
        "Mouse moved away from the button!";

});
mouseButton.addEventListener("mousedown", function() {

    document.getElementById("eventOutput").innerText =
        "Mouse button is pressed down!";

});
mouseButton.addEventListener("mouseup", function() {

    document.getElementById("eventOutput").innerText =
        "Mouse button is released!";

});
mouseButton.addEventListener("mousemove", function() {

    document.getElementById("eventOutput").innerText =
        "Mouse is moving over the button!";

});
const keyboardInput = document.getElementById("eventInput");

keyboardInput.addEventListener("keydown", function(event) {

    document.getElementById("eventOutput").innerText =
        "You pressed: " + event.key;

});
keyboardInput.addEventListener("keyup", function(event) {

    document.getElementById("eventOutput").innerText =
        "You released: " + event.key;

});
keyboardInput.addEventListener("input", function() {

    document.getElementById("eventOutput").innerText =
        "You are typing: " + keyboardInput.value;

});
keyboardInput.addEventListener("change", function() {

    document.getElementById("eventOutput").innerText =
        "Final entered value: " + keyboardInput.value;

});
keyboardInput.addEventListener("focus", function() {

    document.getElementById("eventOutput").innerText =
        "Input field is focused!";

});
keyboardInput.addEventListener("blur", function() {

    document.getElementById("eventOutput").innerText =
        "Input field lost focus!";

});
const eventForm = document.getElementById("eventForm");

eventForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName = document.getElementById("customerName").value;

    eventOutput.innerText =
        "Thank you, " + customerName + "! Form submitted successfully.";

});

// ========================================
// MODULE 04: JAVASCRIPT EVENT TRIGGERS
// ========================================

// OUTPUT ELEMENT
const triggerOutput = document.getElementById("triggerOutput");


// 1. INLINE EVENT HANDLING

function inlineMessage() {
    triggerOutput.innerText =
        "Inline event triggered successfully!";
}


// 2. ONCLICK PROPERTY

const onclickBtn = document.getElementById("onclickBtn");

onclickBtn.onclick = function() {
    triggerOutput.innerText =
        "Onclick property triggered successfully!";
};


// 3. ADD EVENT LISTENER

const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {
    triggerOutput.innerText =
        "AddEventListener triggered successfully!";
}

listenerBtn.addEventListener("click", listenerMessage);


// 4. REMOVE EVENT LISTENER

const removeBtn = document.getElementById("removeBtn");

function removeMessage() {
    triggerOutput.innerText =
        "This event listener has been removed!";
}

removeBtn.addEventListener("click", removeMessage);

removeBtn.addEventListener("dblclick", function() {
    removeBtn.removeEventListener("click", removeMessage);

    triggerOutput.innerText =
        "Click event listener removed successfully!";
});


// 5. PROGRAMMATIC CLICK

const programBtn = document.getElementById("programBtn");
const targetBtn = document.getElementById("targetBtn");

targetBtn.addEventListener("click", function() {
    triggerOutput.innerText =
        "Target button was clicked programmatically!";
});

programBtn.addEventListener("click", function() {
    targetBtn.click();
});


// 6. CUSTOM EVENT

const customBtn = document.getElementById("customBtn");

customBtn.addEventListener("click", function() {

    const foodEvent = new CustomEvent("foodReady", {
        detail: {
            message: "Your BiteVerse food order is ready!"
        }
    });

    document.dispatchEvent(foodEvent);

});

document.addEventListener("foodReady", function(event) {
    triggerOutput.innerText = event.detail.message;
});

// ========================================
// MODULE 05: JAVASCRIPT POPUP BOXES
// ========================================

const popupOutput = document.getElementById("popupOutput");


// 1. ALERT BOX

const alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", function() {

    alert("Welcome to BiteVerse! Enjoy your delicious food.");

    popupOutput.innerText =
        "Alert popup displayed successfully!";

});


// 2. CONFIRM BOX

const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", function() {

    let userChoice = confirm(
        "Are you sure you want to place your BiteVerse order?"
    );

    if (userChoice) {

        popupOutput.innerText =
            "Your order has been confirmed!";

    } else {

        popupOutput.innerText =
            "Your order confirmation was cancelled.";

    }

});


// 3. PROMPT BOX

const promptBtn = document.getElementById("promptBtn");

promptBtn.addEventListener("click", function() {

    let customer = prompt("Please enter your name:");

    if (customer === null) {

        popupOutput.innerText =
            "You cancelled the name entry.";

    } else if (customer.trim() === "") {

        popupOutput.innerText =
            "Please enter a valid name.";

    } else {

        popupOutput.innerText =
            "Welcome to BiteVerse, " + customer.trim() + "!";

    }

});


const bvProducts = [

    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        category: "Veg",
        image: "images/veg-fried-rice.png"
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        category: "Non-Veg",
        image: "images/chicken-biryani.png"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        category: "Veg",
        image: "images/masala-dosa.png"
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50,
        category: "Snacks",
        image: "images/sandwich.png"
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        category: "Drinks",
        image: "images/fresh-juice.png"
    }

];


// 2. GET HTML ELEMENTS

const bvFoodContainer =
    document.getElementById("foodContainer");

const bvSearchInput =
    document.getElementById("searchInput");

const bvCategoryFilter =
    document.getElementById("categoryFilter");

const bvCartItems =
    document.getElementById("cartItems");

const bvSubtotal =
    document.getElementById("subtotal");

const bvDiscount =
    document.getElementById("discount");

const bvGST =
    document.getElementById("gst");

const bvGrandTotal =
    document.getElementById("grandTotal");

const bvCheckoutBtn =
    document.getElementById("checkoutBtn");


// 3. SHOPPING CART ARRAY

let bvCart = [];


// 4. DISPLAY FOOD PRODUCTS

function bvDisplayProducts(products) {

    bvFoodContainer.innerHTML = "";

    if (products.length === 0) {

        bvFoodContainer.innerHTML =
            "<p>No food items found.</p>";

        return;
    }

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div class="food-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="food-details">

                <h3>${product.name}</h3>

                <p class="food-category">
                    ${product.category}
                </p>

                <p class="food-price">
                    ₹${product.price}
                </p>

                <button
                    class="add-cart-btn"
                    data-id="${product.id}"
                >
                    Add to Cart
                </button>

            </div>

        `;

        bvFoodContainer.appendChild(card);

    });

}


// Display all products initially

bvDisplayProducts(bvProducts);


// 5. SEARCH FOOD ITEMS

bvSearchInput.addEventListener("input", function() {

    const searchText =
        bvSearchInput.value.toLowerCase().trim();

    const selectedCategory =
        bvCategoryFilter.value;

    const filteredProducts = bvProducts.filter(
        function(product) {

            const matchesName =
                product.name.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesName && matchesCategory;

        }
    );

    bvDisplayProducts(filteredProducts);

});


// 6. FILTER BY CATEGORY

bvCategoryFilter.addEventListener("change", function() {

    bvSearchInput.dispatchEvent(
        new Event("input")
    );

});


// 7. ADD FOOD TO CART

bvFoodContainer.addEventListener("click", function(event) {

    if (!event.target.classList.contains("add-cart-btn")) {
        return;
    }

    const productId =
        Number(event.target.dataset.id);

    const selectedProduct =
        bvProducts.find(function(product) {
            return product.id === productId;
        });

    const existingItem =
        bvCart.find(function(item) {
            return item.id === productId;
        });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        bvCart.push({
            ...selectedProduct,
            quantity: 1
        });

    }

    bvDisplayCart();

});


// 8. DISPLAY CART ITEMS

function bvDisplayCart() {

    bvCartItems.innerHTML = "";

    if (bvCart.length === 0) {

        bvCartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
                Add some delicious food!
            </p>
        `;

    }

    bvCart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div>

                <h4>${item.name}</h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                    = ₹${item.price * item.quantity}
                </p>

                <div class="quantity-controls">

                    <button
                        data-action="decrease"
                        data-id="${item.id}"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${item.id}"
                    >+</button>

                </div>

            </div>

            <button
                class="remove-btn"
                data-action="remove"
                data-id="${item.id}"
            >
                Remove
            </button>

        `;

        bvCartItems.appendChild(cartItem);

    });

    bvCalculateBill();

}


// 9. QUANTITY AND REMOVE CONTROLS

bvCartItems.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    const productId = Number(event.target.dataset.id);

    if (!action) {
        return;
    }

    const item = bvCart.find(function(cartItem) {
        return cartItem.id === productId;
    });

    if (!item) {
        return;
    }

    if (action === "increase") {

        item.quantity++;

    }

    else if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            bvCart = bvCart.filter(function(cartItem) {
                return cartItem.id !== productId;
            });

        }

    }

    else if (action === "remove") {

        bvCart = bvCart.filter(function(cartItem) {
            return cartItem.id !== productId;
        });

    }

    bvDisplayCart();

});


// 10. CALCULATE BILL

function bvCalculateBill() {

    // Calculate subtotal

    let subtotalAmount = 0;

    bvCart.forEach(function(item) {

        subtotalAmount +=
            item.price * item.quantity;

    });


    // Calculate discount

    let discountAmount = 0;

    if (subtotalAmount >= 300) {

        discountAmount = subtotalAmount * 0.10;

    }


    // Calculate GST after discount

    const taxableAmount =
        subtotalAmount - discountAmount;

    const gstAmount =
        taxableAmount * 0.05;


    // Calculate grand total

    const grandTotalAmount =
        taxableAmount + gstAmount;


    // Display bill

    bvSubtotal.innerText =
        "₹" + subtotalAmount.toFixed(2);

    bvDiscount.innerText =
        "₹" + discountAmount.toFixed(2);

    bvGST.innerText =
        "₹" + gstAmount.toFixed(2);

    bvGrandTotal.innerText =
        "₹" + grandTotalAmount.toFixed(2);

}


// 11. CHECKOUT

bvCheckoutBtn.addEventListener("click", function() {

    if (bvCart.length === 0) {

        alert("Your cart is empty! Please add food items.");

        return;
    }


    // Ask customer name

    const customerName =
        prompt("Please enter your name:");


    if (customerName === null) {
        return;
    }

    if (customerName.trim() === "") {

        alert("Please enter a valid customer name.");

        return;
    }


    // Calculate final amount

    let finalAmount = 0;

    bvCart.forEach(function(item) {

        finalAmount += item.price * item.quantity;

    });

    const discountAmount =
        finalAmount >= 300 ? finalAmount * 0.10 : 0;

    const gstAmount =
        (finalAmount - discountAmount) * 0.05;

    const billAmount =
        finalAmount - discountAmount + gstAmount;


    // Confirm order

    const orderConfirmed = confirm(
        "Hello " + customerName.trim() +
        "!\nYour final bill is ₹" +
        billAmount.toFixed(2) +
        "\nDo you want to confirm your order?"
    );


    if (orderConfirmed) {

        alert(
            "Thank you, " + customerName.trim() +
            "!\nYour BiteVerse order has been placed successfully."
        );

        bvCart = [];

        bvDisplayCart();

    } else {

        alert("Your order was not confirmed.");

    }

});

bvDisplayCart();
