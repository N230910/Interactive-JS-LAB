document.addEventListener("DOMContentLoaded", function () {



// ==========================================
// MODULE 01: VARIABLES AND SCOPE
// ==========================================

const variableExamples = {

    var: {
        title: "var Keyword - Food Bill",
        description: "var allows redeclaration and reassignment. Here we calculate a food bill.",
        code: `var foodPrice = 100;
var foodPrice = 150;
var quantity = 2;

var total = foodPrice * quantity;

console.log("Food Price: ₹" + foodPrice);
console.log("Quantity: " + quantity);
console.log("Total Bill: ₹" + total);`,
        run: function () {
            var foodPrice = 100;
            var foodPrice = 150;
            var quantity = 2;
            var total = foodPrice * quantity;

            return `Food Price: ₹${foodPrice}
Quantity: ${quantity}
Total Bill: ₹${total}`;
        }
    },

    let: {
        title: "let Keyword - Updated Food Price",
        description: "let allows us to change a variable value. This example updates a food price.",
        code: `let price = 80;

console.log("Old Price: ₹" + price);

price = 120;

console.log("Updated Price: ₹" + price);`,
        run: function () {
            let price = 80;
            let oldPrice = price;
            price = 120;

            return `Old Price: ₹${oldPrice}
Updated Price: ₹${price}
Price Difference: ₹${price - oldPrice}`;
        }
    },

    const: {
        title: "const Keyword - GST Rate",
        description: "const stores a value that cannot be reassigned. Here it stores the GST rate.",
        code: `const GST_RATE = 5;
const billAmount = 200;

const gst = billAmount * GST_RATE / 100;

console.log("GST Rate: " + GST_RATE + "%");
console.log("GST Amount: ₹" + gst);`,
        run: function () {
            const GST_RATE = 5;
            const billAmount = 200;
            const gst = billAmount * GST_RATE / 100;

            return `Bill Amount: ₹${billAmount}
GST Rate: ${GST_RATE}%
GST Amount: ₹${gst}
Final Amount: ₹${billAmount + gst}`;
        }
    },

    scope: {
        title: "Variable Scope - Order Calculation",
        description: "Variables declared in different scopes are accessible in different areas of a program.",
        code: `let canteen = "BiteVerse";

function calculateOrder() {
    let price = 150;

    if (true) {
        let quantity = 2;
        console.log("Quantity: " + quantity);
        console.log("Item Total: ₹" + price * quantity);
    }

    console.log("Food Price: ₹" + price);
}

calculateOrder();
console.log(canteen);`,
        run: function () {
            let canteen = "BiteVerse";

            function calculateOrder() {
                let price = 150;

                if (true) {
                    let quantity = 2;
                    return `Quantity: ${quantity}
Item Total: ₹${price * quantity}
Food Price: ₹${price}`;
                }
            }

            return `Canteen: ${canteen}
${calculateOrder()}`;
        }
    },

    reassign: {
        title: "Variable Reassignment - Quantity Update",
        description: "Reassignment changes the existing value of a variable and updates the calculation.",
        code: `let price = 50;
let quantity = 2;

console.log("Initial Total: ₹" + price * quantity);

quantity = 4;

console.log("Updated Total: ₹" + price * quantity);`,
        run: function () {
            let price = 50;
            let quantity = 2;

            let oldTotal = price * quantity;

            quantity = 4;

            let newTotal = price * quantity;

            return `Price per Item: ₹${price}
Old Quantity: 2
Old Total: ₹${oldTotal}
Updated Quantity: ${quantity}
Updated Total: ₹${newTotal}`;
        }
    }
};

function showVariable(type) {
    const example = variableExamples[type];

    document.getElementById("variableTitle").textContent = example.title;
    document.getElementById("variableDescription").textContent = example.description;
    document.getElementById("variableCode").textContent = example.code;
    document.getElementById("variableOutput").textContent = example.run();
}

document.getElementById("varBtn").addEventListener("click", () => showVariable("var"));
document.getElementById("letBtn").addEventListener("click", () => showVariable("let"));
document.getElementById("constBtn").addEventListener("click", () => showVariable("const"));
document.getElementById("scopeBtn").addEventListener("click", () => showVariable("scope"));
document.getElementById("reassignBtn").addEventListener("click", () => showVariable("reassign"));


// ==========================================
// MODULE 02: JAVASCRIPT FUNCTIONS
// ==========================================

const functionExamples = {

    declaration: {
        title: "Function Declaration - Calculate Food Bill",
        description: "A function declaration creates a reusable named function.",
        code: `function calculateBill(price, quantity) {
    return price * quantity;
}

let total = calculateBill(120, 3);

console.log("Total Bill: ₹" + total);`,
        run: function () {
            function calculateBill(price, quantity) {
                return price * quantity;
            }

            let total = calculateBill(120, 3);

            return `Food Price: ₹120
Quantity: 3
Total Bill: ₹${total}`;
        }
    },

    expression: {
        title: "Function Expression - Discount Calculation",
        description: "A function expression stores a function inside a variable. Here it calculates a 10% discount.",
        code: `const calculateDiscount = function(amount) {
    return amount * 0.10;
};

let bill = 500;
let discount = calculateDiscount(bill);

console.log("Original Bill: ₹" + bill);
console.log("Discount: ₹" + discount);
console.log("Final Bill: ₹" + (bill - discount));`,
        run: function () {
            const calculateDiscount = function (amount) {
                return amount * 0.10;
            };

            let bill = 500;
            let discount = calculateDiscount(bill);

            return `Original Bill: ₹${bill}
Discount Rate: 10%
Discount Amount: ₹${discount}
Final Bill: ₹${bill - discount}`;
        }
    },

    arrow: {
        title: "Arrow Function - GST Calculation",
        description: "An arrow function uses the => symbol. Here it calculates 5% GST and the final bill.",
        code: `const calculateGST = (amount) => {
    return amount * 0.05;
};

let billAmount = 200;
let gst = calculateGST(billAmount);
let finalAmount = billAmount + gst;

console.log("Bill Amount: ₹" + billAmount);
console.log("GST: ₹" + gst);
console.log("Final Amount: ₹" + finalAmount);`,
        run: function () {
            const calculateGST = (amount) => amount * 0.05;

            let billAmount = 200;
            let gst = calculateGST(billAmount);
            let finalAmount = billAmount + gst;

            return `Bill Amount: ₹${billAmount}
GST Rate: 5%
GST Amount: ₹${gst}
Final Amount: ₹${finalAmount}`;
        }
    },

    anonymous: {
        title: "Anonymous Function - Order Preparation",
        description: "An anonymous function has no name. Here it runs after a short delay.",
        code: `setTimeout(function() {
    let order = "Chicken Biryani";
    console.log(order + " is being prepared!");
}, 1500);`,
        run: function () {
            setTimeout(function () {
                document.getElementById("functionOutput").textContent =
                    "Chicken Biryani is being prepared!\nOrder status: Preparing";
            }, 1500);

            return "Your order status will appear after 1.5 seconds...";
        }
    },

    iife: {
        title: "IIFE - Immediate Bill Calculation",
        description: "IIFE means Immediately Invoked Function Expression. It executes immediately after creation.",
        code: `(function() {
    let price = 300;
    let quantity = 2;
    let total = price * quantity;

    console.log("Order Total: ₹" + total);
})();`,
        run: function () {
            let result;

            (function () {
                let price = 300;
                let quantity = 2;
                let total = price * quantity;

                result = `Food Price: ₹${price}
Quantity: ${quantity}
Order Total: ₹${total}`;
            })();

            return result;
        }
    },

    callback: {
        title: "Callback Function - Order Processing",
        description: "A callback is a function passed as an argument to another function.",
        code: `function processOrder(food, callback) {
    let message = food + " order confirmed!";
    callback(message);
}

processOrder("Veg Fried Rice", function(result) {
    console.log(result);
});`,
        run: function () {
            let result = "";

            function processOrder(food, callback) {
                let message = food + " order confirmed!";
                callback(message);
            }

            processOrder("Veg Fried Rice", function (message) {
                result = message;
            });

            return `Order Processing Result:
${result}
Status: Successful`;
        }
    }
};

function showFunction(type) {
    const example = functionExamples[type];

    document.getElementById("functionTitle").textContent = example.title;
    document.getElementById("functionDescription").textContent = example.description;
    document.getElementById("functionCode").textContent = example.code;
    document.getElementById("functionOutput").textContent = example.run();
}

document.getElementById("declarationBtn").addEventListener("click", () => showFunction("declaration"));
document.getElementById("expressionBtn").addEventListener("click", () => showFunction("expression"));
document.getElementById("arrowBtn").addEventListener("click", () => showFunction("arrow"));
document.getElementById("anonymousBtn").addEventListener("click", () => showFunction("anonymous"));
document.getElementById("iifeBtn").addEventListener("click", () => showFunction("iife"));
document.getElementById("callbackBtn").addEventListener("click", () => showFunction("callback"));


// ==========================================
// MODULE 03: JAVASCRIPT EVENTS
// ==========================================

const mouseButton = document.getElementById("mouseTestBtn");
const eventInput = document.getElementById("eventInput");
const eventForm = document.getElementById("eventForm");
const eventOutput = document.getElementById("eventOutput");

function showEventMessage(message) {
    eventOutput.textContent = message;
}

// Mouse Events

mouseButton.addEventListener("click", function () {
    let price = 100;
    let quantity = 2;
    let total = price * quantity;

    showEventMessage(`Mouse Click Event Detected!
Food Price: ₹${price}
Quantity: ${quantity}
Calculated Total: ₹${total}`);
});

mouseButton.addEventListener("dblclick", function () {
    showEventMessage("Double Click Event Detected!\nYou double-clicked the test button.");
});

mouseButton.addEventListener("mouseover", function () {
    showEventMessage("Mouse Over Event!\nThe pointer entered the button.");
});

mouseButton.addEventListener("mouseout", function () {
    showEventMessage("Mouse Out Event!\nThe pointer left the button.");
});

mouseButton.addEventListener("mousedown", function () {
    showEventMessage("Mouse Down Event!\nThe mouse button is pressed.");
});

mouseButton.addEventListener("mouseup", function () {
    showEventMessage("Mouse Up Event!\nThe mouse button was released.");
});


// Keyboard and Input Events

eventInput.addEventListener("keydown", function (event) {
    showEventMessage(`Key Down Event
Key Pressed: ${event.key}
Key Code: ${event.code}`);
});

eventInput.addEventListener("keyup", function (event) {
    showEventMessage(`Key Up Event
Released Key: ${event.key}
Current Text: ${eventInput.value}`);
});

eventInput.addEventListener("input", function () {
    let text = eventInput.value;

    showEventMessage(`Input Event Detected!
You entered: ${text}
Number of Characters: ${text.length}`);
});

eventInput.addEventListener("change", function () {
    showEventMessage(`Change Event!
Final Entered Value: ${eventInput.value}`);
});

eventInput.addEventListener("focus", function () {
    showEventMessage("Focus Event!\nYou selected the input field.");
});

eventInput.addEventListener("blur", function () {
    showEventMessage(`Blur Event!
You left the input field.
Entered Text: ${eventInput.value}`);
});


// Form Submit Event

eventForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();

    if (customerName === "") {
        showEventMessage("Please enter your name before submitting.");
        return;
    }

    let orderAmount = 200;
    let gst = orderAmount * 0.05;
    let total = orderAmount + gst;

    showEventMessage(`Form Submitted Successfully!
Customer Name: ${customerName}
Order Amount: ₹${orderAmount}
GST (5%): ₹${gst}
Final Amount: ₹${total}`);
});

console.log("Modules 01, 02 and 03 are working!");

// ======================================
// MODULE 04: EVENT TRIGGERS
// ======================================

const triggerOutput =
    document.getElementById("triggerOutput");

// Display event messages
function showTriggerMessage(message) {
    if (triggerOutput) {
        triggerOutput.innerText += "\n" + message;
    }
}

// Initial message
if (triggerOutput) {
    triggerOutput.innerText =
        "Ready! Click any button to test events.";
}


// 1. INLINE EVENT HANDLING

window.inlineMessage = function () {
    showTriggerMessage(
        "1. Inline event triggered successfully!"
    );
};


// 2. ONCLICK PROPERTY

const onclickBtn =
    document.getElementById("onclickBtn");

if (onclickBtn) {
    onclickBtn.onclick = function () {
        showTriggerMessage(
            "2. Onclick property triggered successfully!"
        );
    };
}


// 3. ADD EVENT LISTENER

const listenerBtn =
    document.getElementById("listenerBtn");

if (listenerBtn) {
    listenerBtn.addEventListener("click", function () {
        showTriggerMessage(
            "3. AddEventListener triggered successfully!"
        );
    });
}


// 4. REMOVE EVENT LISTENER

const removeTargetBtn =
    document.getElementById("removeTargetBtn");

const removeBtn =
    document.getElementById("removeBtn");

function removeMessage() {
    showTriggerMessage(
        "4. Click event listener is active!"
    );
}

if (removeTargetBtn) {
    removeTargetBtn.addEventListener(
        "click",
        removeMessage
    );
}

if (removeBtn && removeTargetBtn) {
    removeBtn.addEventListener("click", function () {

        removeTargetBtn.removeEventListener(
            "click",
            removeMessage
        );

        showTriggerMessage(
            "4. Click event listener removed successfully!"
        );
    });
}


// 5. PROGRAMMATIC CLICK

const programBtn =
    document.getElementById("programBtn");

const targetBtn =
    document.getElementById("targetBtn");

if (targetBtn) {
    targetBtn.addEventListener("click", function () {
        showTriggerMessage(
            "5. Target button was clicked!"
        );
    });
}

if (programBtn && targetBtn) {
    programBtn.addEventListener("click", function () {

        targetBtn.click();

        showTriggerMessage(
            "5. JavaScript triggered the target button using click()!"
        );
    });
}


// 6. DISPATCH EVENT

const dispatchBtn =
    document.getElementById("dispatchBtn");

document.addEventListener("foodItemAdded", function () {
    showTriggerMessage(
        "6. dispatchEvent(): Event dispatched successfully!"
    );
});

if (dispatchBtn) {
    dispatchBtn.addEventListener("click", function () {

        const foodEvent = new Event("foodItemAdded");

        document.dispatchEvent(foodEvent);
    });
}


// 7. CUSTOM EVENT

const customBtn =
    document.getElementById("customBtn");

document.addEventListener("foodReady", function (event) {

    showTriggerMessage(
        "7. CustomEvent: " + event.detail.message
    );

});

if (customBtn) {
    customBtn.addEventListener("click", function () {

        const foodEvent = new CustomEvent("foodReady", {

            detail: {
                message: "Your BiteVerse food order is ready!"
            }

        });

        document.dispatchEvent(foodEvent);
    });
}



// ======================================
// MODULE 05: JAVASCRIPT POPUP BOXES
// ======================================

const popupOutput =
    document.getElementById("popupOutput");

// Display popup messages
function showPopupMessage(message) {
    if (popupOutput) {
        popupOutput.innerText = message;
    }
}


// 1. ALERT BOX

const alertBtn =
    document.getElementById("alertBtn");

if (alertBtn) {
    alertBtn.addEventListener("click", function () {

        alert(
            "Welcome to BiteVerse! Enjoy your delicious food."
        );

        showPopupMessage(
            "Alert popup displayed successfully!"
        );

    });
}


// 2. CONFIRM BOX

const confirmBtn =
    document.getElementById("confirmBtn");

if (confirmBtn) {
    confirmBtn.addEventListener("click", function () {

        let userChoice = confirm(
            "Are you sure you want to place your BiteVerse order?"
        );

        if (userChoice) {

            showPopupMessage(
                "Your order has been confirmed!"
            );

        } else {

            showPopupMessage(
                "Your order confirmation was cancelled."
            );

        }

    });
}


// 3. PROMPT BOX

const promptBtn =
    document.getElementById("promptBtn");

if (promptBtn) {
    promptBtn.addEventListener("click", function () {

        let customer = prompt(
            "Please enter your name:"
        );

        if (customer === null) {

            showPopupMessage(
                "You cancelled the name entry."
            );

        }

        else if (customer.trim() === "") {

            showPopupMessage(
                "Please enter a valid name."
            );

        }

        else {

            showPopupMessage(
                "Welcome to BiteVerse, " + customer.trim() + "!"
            );

        }

    });
}


// ======================================
// MODULE 06: FOOD MENU AND SHOPPING CART
// ======================================

// Food Products
const bvProducts = [

    // RICE & BIRYANI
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
        name: "Rambo Biryani",
        price: 180,
        category: "Non-Veg",
        image: "images/rambo-biryani.png"
    },
    {
        id: 4,
        name: "Special Chicken Fried Rice",
        price: 130,
        category: "Non-Veg",
        image: "images/special-chicken-fried-rice.png"
    },
    {
        id: 5,
        name: "Chicken Fried Rice",
        price: 110,
        category: "Non-Veg",
        image: "images/chicken-fried-rice.png"
    },
    {
        id: 6,
        name: "Egg Rice",
        price: 90,
        category: "Non-Veg",
        image: "images/egg-rice.png"
    },

    // NOODLES & STARTERS
    {
        id: 7,
        name: "Chicken Noodles",
        price: 110,
        category: "Non-Veg",
        image: "images/chicken-noodles.png"
    },
    {
        id: 8,
        name: "Veg Manchuria",
        price: 80,
        category: "Veg",
        image: "images/veg-manchuria.png"
    },

    // PAROTA
    {
        id: 9,
        name: "Egg Parota",
        price: 70,
        category: "Non-Veg",
        image: "images/egg-parota.png"
    },
    {
        id: 10,
        name: "Veg Parota",
        price: 50,
        category: "Veg",
        image: "images/veg-parota.png"
    },

    // DOSA
    {
        id: 11,
        name: "Plain Dosa",
        price: 40,
        category: "Veg",
        image: "images/plain-dosa.png"
    },
    {
        id: 12,
        name: "Egg Dosa",
        price: 60,
        category: "Non-Veg",
        image: "images/egg-dosa.png"
    },
    {
        id: 13,
        name: "Double Egg Dosa",
        price: 80,
        category: "Non-Veg",
        image: "images/double-egg-dosa.png"
    },
    {
        id: 14,
        name: "Masala Dosa",
        price: 60,
        category: "Veg",
        image: "images/masala-dosa.png"
    },

    // OMELETTE
    {
        id: 15,
        name: "Egg Omelette",
        price: 30,
        category: "Non-Veg",
        image: "images/egg-omelette.png"
    },
    {
        id: 16,
        name: "Bread Omelette",
        price: 50,
        category: "Non-Veg",
        image: "images/bread-omelette.png"
    },

    // OTHER ITEMS
    {
        id: 17,
        name: "Sandwich",
        price: 50,
        category: "Snacks",
        image: "images/sandwich.png"
    },
    {
        id: 18,
        name: "Fresh Juice",
        price: 40,
        category: "Drinks",
        image: "images/fresh-juice.png"
    }

];
// ==========================================
// LIBRARY 09: COUNTUP.JS
// ==========================================

const foodCount = bvProducts.length;

const categoryCount = new Set(
    bvProducts.map(product => product.category)
).size;

const learningModuleCount = 6;

function startBiteVerseCounters() {

    const counters = [
        { id: "food-count", value: foodCount },
        { id: "category-count", value: categoryCount },
        { id: "module-count", value: learningModuleCount }
    ];

    counters.forEach(function (item) {

        const counterElement = document.getElementById(item.id);

        if (!counterElement) return;

        if (window.countUp && window.countUp.CountUp) {

            const counter = new window.countUp.CountUp(
                item.id,
                item.value,
                {
                    duration: 3,
                    useGrouping: false
                }
            );

            if (!counter.error) {
                counter.start();
            } else {
                counterElement.textContent = item.value;
            }

        } else {
            counterElement.textContent = item.value;
            console.error("CountUp.js library not loaded.");
        }

    });
}

startBiteVerseCounters();

    // Get HTML Elements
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

    // Shopping Cart
    let bvCart = [];

    // Display Food Products
    function bvDisplayProducts(products) {

        if (!bvFoodContainer) return;

        bvFoodContainer.innerHTML = "";

        if (products.length === 0) {
            bvFoodContainer.innerHTML =
                "<p>No food items found.</p>";
            return;
        }

        products.forEach(function (product) {

            const card = document.createElement("div");

            card.className = "food-card";

            card.innerHTML = `
                <div class="food-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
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
            // ==========================================
// LIBRARY 06: SCROLLREVEAL.JS
// ==========================================

if (typeof ScrollReveal !== "undefined") {
    ScrollReveal().reveal(card, {
        origin: "bottom",
        distance: "40px",
        duration: 900,
        delay: 100,
        opacity: 0,
        reset: false
    });
}
            if (typeof VanillaTilt !== "undefined") {
    VanillaTilt.init(card, {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    });
}
        });
    }

    // Display all products initially
    bvDisplayProducts(bvProducts);

    // Search and Category Filter
    function bvFilterProducts() {

        if (!bvSearchInput || !bvCategoryFilter) return;

        const searchText =
            bvSearchInput.value.toLowerCase().trim();

        const selectedCategory =
            bvCategoryFilter.value;

        const filteredProducts = bvProducts.filter(
            function (product) {

                const matchesName =
                    product.name.toLowerCase().includes(searchText);

                const matchesCategory =
                    selectedCategory === "All" ||
                    product.category === selectedCategory;

                return matchesName && matchesCategory;
            }
        );

        bvDisplayProducts(filteredProducts);
    }

    if (bvSearchInput) {
        bvSearchInput.addEventListener(
            "input",
            bvFilterProducts
        );
    }

    if (bvCategoryFilter) {
        bvCategoryFilter.addEventListener(
            "change",
            bvFilterProducts
        );
    }

    // Add Food to Cart
    if (bvFoodContainer) {

        bvFoodContainer.addEventListener("click", function (event) {

            if (!event.target.classList.contains("add-cart-btn")) {
                return;
            }

            const productId =
                Number(event.target.dataset.id);

            const selectedProduct =
                bvProducts.find(function (product) {
                    return product.id === productId;
                });

            if (!selectedProduct) return;

            const existingItem =
                bvCart.find(function (item) {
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
    }

    // Display Cart Items
    function bvDisplayCart() {

        if (!bvCartItems) return;

        bvCartItems.innerHTML = "";

        if (bvCart.length === 0) {

            bvCartItems.innerHTML = `
                <p class="empty-cart">
                    Your cart is empty.
                    Add some delicious food!
                </p>
            `;
        }

        bvCart.forEach(function (item) {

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

    // Quantity and Remove Controls
    if (bvCartItems) {

        bvCartItems.addEventListener("click", function (event) {

            const action = event.target.dataset.action;

            const productId =
                Number(event.target.dataset.id);

            if (!action) return;

            const item = bvCart.find(function (cartItem) {
                return cartItem.id === productId;
            });

            if (!item) return;

            if (action === "increase") {
                item.quantity++;
            }

            else if (action === "decrease") {

                item.quantity--;

                if (item.quantity <= 0) {
                    bvCart = bvCart.filter(function (cartItem) {
                        return cartItem.id !== productId;
                    });
                }
            }

            else if (action === "remove") {

                bvCart = bvCart.filter(function (cartItem) {
                    return cartItem.id !== productId;
                });
            }

            bvDisplayCart();
        });
    }

    // Calculate Bill
    function bvCalculateBill() {

        let subtotalAmount = 0;

        bvCart.forEach(function (item) {
            subtotalAmount += item.price * item.quantity;
        });

        // 10% Discount for orders of ₹300 or more
        let discountAmount = 0;

        if (subtotalAmount >= 300) {
            discountAmount = subtotalAmount * 0.10;
        }

        // GST: 5% after discount
        const taxableAmount =
            subtotalAmount - discountAmount;

        const gstAmount =
            taxableAmount * 0.05;

        const grandTotalAmount =
            taxableAmount + gstAmount;

        // Display Bill
        if (bvSubtotal) {
            bvSubtotal.innerText =
                "₹" + subtotalAmount.toFixed(2);
        }

        if (bvDiscount) {
            bvDiscount.innerText =
                "₹" + discountAmount.toFixed(2);
        }

        if (bvGST) {
            bvGST.innerText =
                "₹" + gstAmount.toFixed(2);
        }

        if (bvGrandTotal) {
            bvGrandTotal.innerText =
                "₹" + grandTotalAmount.toFixed(2);
        }
    }

    // Checkout
    if (bvCheckoutBtn) {

        bvCheckoutBtn.addEventListener("click", function () {

            if (bvCart.length === 0) {
                alert("Your cart is empty! Please add food items.");
                return;
            }

            const customerName =
                prompt("Please enter your name:");

            if (customerName === null) return;

            if (customerName.trim() === "") {
                alert("Please enter a valid customer name.");
                return;
            }

            let finalAmount = 0;

            bvCart.forEach(function (item) {
                finalAmount += item.price * item.quantity;
            });

            const discountAmount =
                finalAmount >= 300
                    ? finalAmount * 0.10
                    : 0;

            const gstAmount =
                (finalAmount - discountAmount) * 0.05;

            const billAmount =
                finalAmount - discountAmount + gstAmount;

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
    }

    // Initial Cart Display
    bvDisplayCart();

    // ======================================
    // BACK TO TOP BUTTON
    // ======================================

    const backToTopBtn =
        document.getElementById("backToTop");

    if (backToTopBtn) {

        backToTopBtn.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }

    console.log("BiteVerse JavaScript loaded successfully!");
    // ==========================================
// LIBRARY 02: PARTICLES.JS
// ==========================================

if (document.getElementById("particles-js") && typeof particlesJS === "function") {

    particlesJS("particles-js", {
        particles: {
            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: "#E9B96E"
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: 0.6
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#E9B96E",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 2
            }
        },
        interactivity: {
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                }
            }
        },
        retina_detect: true
    });

}
// ==========================================
// LIBRARY 04: GSAP
// ==========================================

if (typeof gsap !== "undefined") {

    gsap.from(".hero-content h1", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out"
    });

    gsap.from(".hero-description", {
        opacity: 0,
        y: 25,
        duration: 1,
        delay: 0.4
    });

    gsap.from(".primary-btn", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.7
    });

}
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}
// LIBRARY 05: AOS

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
}
// ==========================================
// LIBRARY 07: LOTTIE WEB
// ==========================================

if (typeof lottie !== "undefined") {

    lottie.loadAnimation({
        container: document.getElementById("food-lottie"),
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "animations/food-animation.json"
    });

}
if (typeof anime !== "undefined") {

    const { animate } = anime;

    animate(".module-card", {
        scale: [0.95, 1],
        opacity: [0, 1],
        duration: 1200,
        delay: 150,
        ease: "out(3)"
    });

}
});
