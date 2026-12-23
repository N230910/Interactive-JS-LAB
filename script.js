document.addEventListener("DOMContentLoaded", function () {

    
    // ==========================================
    // MODULE 01: VARIABLES AND SCOPE
    // ==========================================

    const variableExamples = {

        var: {
            title: "var Keyword",
            description: "var allows declaration, reassignment and redeclaration within the same function scope.",
            code: `var food = "Dosa";

var food = "Biryani";

console.log(food);`,
            output: "Biryani"
        },

        let: {
            title: "let Keyword",
            description: "let allows reassignment but does not allow redeclaration in the same scope.",
            code: `let price = 60;

price = 150;

console.log(price);`,
            output: "150"
        },

        const: {
            title: "const Keyword",
            description: "const declares a variable that cannot be reassigned after initialization.",
            code: `const canteenName = "BiteVerse";

console.log(canteenName);`,
            output: "BiteVerse"
        },

        scope: {
            title: "Variable Scope",
            description: "JavaScript has global, function, block and lexical scope. Scope determines where variables can be accessed.",
            code: `let canteen = "BiteVerse";

function showFood() {

    let food = "Chicken Biryani";

    if (true) {
        let price = 150;
        console.log(price);
    }

    console.log(food);
}

showFood();

console.log(canteen);`,
            output: `150
Chicken Biryani
BiteVerse`
        },

        reassign: {
            title: "Variable Reassignment",
            description: "Reassignment means changing the value of an already declared variable.",
            code: `let quantity = 2;

console.log(quantity);

quantity = 5;

console.log(quantity);`,
            output: `2
5`
        }
    };


    function showVariable(type) {

        const example = variableExamples[type];

        if (!example) return;

        document.getElementById("variableTitle").textContent = example.title;

        document.getElementById("variableDescription").textContent = example.description;

        document.getElementById("variableCode").textContent = example.code;

        document.getElementById("variableOutput").textContent = example.output;
    }


    // Module 01 button events

    document.getElementById("varBtn").addEventListener("click", function () {
        showVariable("var");
    });

    document.getElementById("letBtn").addEventListener("click", function () {
        showVariable("let");
    });

    document.getElementById("constBtn").addEventListener("click", function () {
        showVariable("const");
    });

    document.getElementById("scopeBtn").addEventListener("click", function () {
        showVariable("scope");
    });

    document.getElementById("reassignBtn").addEventListener("click", function () {
        showVariable("reassign");
    });


    // ==========================================
    // MODULE 02: JAVASCRIPT FUNCTIONS
    // ==========================================

    const functionExamples = {

        declaration: {
            title: "Function Declaration",
            description: "A named function created using the function keyword.",
            code: `function welcomeMessage() {

    return "Welcome to BiteVerse!";

}

console.log(welcomeMessage());`,
            output: "Welcome to BiteVerse!"
        },

        expression: {
            title: "Function Expression",
            description: "A function stored inside a variable. It can accept parameters and return a result.",
            code: `const calculateBill = function(price, quantity) {

    return price * quantity;

};

console.log(calculateBill(80, 2));`,
            output: "160"
        },

        arrow: {
            title: "Arrow Function",
            description: "An arrow function uses a shorter syntax. This example calculates 5% GST.",
            code: `const calculateGST = (amount) => {

    return amount * 0.05;

};

console.log(calculateGST(200));`,
            output: "10"
        },

        anonymous: {
            title: "Anonymous Function",
            description: "An anonymous function has no function name. Here it is used as a callback in setTimeout.",
            code: `setTimeout(function() {

    console.log("Your order is being prepared!");

}, 2000);`,
            output: "Your order is being prepared! (after 2 seconds)"
        },

        iife: {
            title: "IIFE",
            description: "IIFE means Immediately Invoked Function Expression. It runs immediately after creation.",
            code: `(function() {

    console.log("Welcome to BiteVerse!");

    console.log("Our food menu is ready!");

})();`,
            output: `Welcome to BiteVerse!
Our food menu is ready!`
        },

        callback: {
            title: "Callback Function",
            description: "A callback is a function passed as an argument to another function.",
            code: `function greet(name, callback) {

    callback(name);

}

greet("Student", function(name) {

    console.log("Welcome " + name);

});`,
            output: "Welcome Student"
        }
    };


    function showFunction(type) {

        const example = functionExamples[type];

        if (!example) return;

        document.getElementById("functionTitle").textContent = example.title;

        document.getElementById("functionDescription").textContent = example.description;

        document.getElementById("functionCode").textContent = example.code;

        document.getElementById("functionOutput").textContent = example.output;
    }


    // Module 02 button events

    document.getElementById("declarationBtn").addEventListener("click", function () {
        showFunction("declaration");
    });

    document.getElementById("expressionBtn").addEventListener("click", function () {
        showFunction("expression");
    });

    document.getElementById("arrowBtn").addEventListener("click", function () {
        showFunction("arrow");
    });

    document.getElementById("anonymousBtn").addEventListener("click", function () {
        showFunction("anonymous");
    });

    document.getElementById("iifeBtn").addEventListener("click", function () {
        showFunction("iife");
    });

    document.getElementById("callbackBtn").addEventListener("click", function () {
        showFunction("callback");
    });


    console.log("BiteVerse Module 01 and Module 02 loaded successfully!");


    // MODULE 03: JAVASCRIPT EVENTS

    const mouseButton =
        document.getElementById("mouseTestBtn");

    const eventInput =
        document.getElementById("eventInput");

    const eventOutput =
        document.getElementById("eventOutput");

    const eventForm =
        document.getElementById("eventForm");

    function showEventMessage(message) {
        if (eventOutput) {
            eventOutput.innerText = message;
        }
    }

    // Mouse Events
    if (mouseButton) {

        mouseButton.addEventListener("click", function () {
            showEventMessage("Mouse Click Event: Button clicked!");
        });

        mouseButton.addEventListener("dblclick", function () {
            showEventMessage("Double Click Event: Button double-clicked!");
        });

        mouseButton.addEventListener("mouseover", function () {
            showEventMessage("Mouse Over Event: Mouse entered the button!");
        });

        mouseButton.addEventListener("mouseout", function () {
            showEventMessage("Mouse Out Event: Mouse left the button!");
        });

        mouseButton.addEventListener("mousedown", function () {
            showEventMessage("Mouse Down Event: Mouse button pressed!");
        });

        mouseButton.addEventListener("mouseup", function () {
            showEventMessage("Mouse Up Event: Mouse button released!");
        });

        mouseButton.addEventListener("mousemove", function () {
            console.log("Mouse Move Event: Mouse is moving!");
        });
    }

    // Keyboard and Input Events
    if (eventInput) {

        eventInput.addEventListener("keydown", function (event) {
            showEventMessage("Key Down: " + event.key);
        });

        eventInput.addEventListener("keyup", function (event) {
            showEventMessage("Key Up: " + event.key);
        });

        eventInput.addEventListener("input", function () {
            showEventMessage(
                "You are typing: " + eventInput.value
            );
        });

        eventInput.addEventListener("change", function () {
            showEventMessage(
                "Final entered value: " + eventInput.value
            );
        });

        eventInput.addEventListener("focus", function () {
            showEventMessage("Input field is focused!");
        });

        eventInput.addEventListener("blur", function () {
            showEventMessage("Input field lost focus!");
        });
    }

    // Form Submit Event
    if (eventForm) {

        eventForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const customerName =
                document.getElementById("customerName");

            const name = customerName
                ? customerName.value.trim()
                : "";

            showEventMessage(
                name
                    ? "Thank you, " + name + "! Form submitted successfully."
                    : "Form submitted successfully!"
            );
        });
    }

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

});
