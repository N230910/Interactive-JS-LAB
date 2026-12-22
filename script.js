
/* ==========================================
   BITEVERSE - SMART CAMPUS CANTEEN
   COMPLETE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // MODULE 01: VARIABLES AND SCOPE
    // ======================================

    var canteenName = "BiteVerse";
    let foodName = "Veg Fried Rice";
    const foodPrice = 80;
    let quantity = 2;

    let totalPrice = foodPrice * quantity;

    console.log("Canteen Name:", canteenName);
    console.log("Food Name:", foodName);
    console.log("Food Price:", foodPrice);
    console.log("Total Price:", totalPrice);

    // Global Scope
    let canteen = "BiteVerse";

    // Function Scope
    function showFood() {
        let item = "Chicken Biryani";
        console.log("Function Scope:", item);
        return item;
    }

    // Block Scope
    function showBlockScope() {
        if (true) {
            let price = 150;
            const food = "Chicken Biryani";

            console.log("Block Scope:", price, food);

            return {
                price: price,
                food: food
            };
        }
    }

    // Lexical Scope
    function outerFunction() {
        let college = "RGUKT";

        function innerFunction() {
            return college;
        }

        return innerFunction();
    }

    // Variable Scope Button
    const scopeBtn = document.getElementById("scopeBtn");
    const scopeOutput = document.getElementById("scopeOutput");

    if (scopeBtn && scopeOutput) {
        scopeBtn.addEventListener("click", function () {

            let functionItem = showFood();
            let blockResult = showBlockScope();
            let lexicalResult = outerFunction();

            scopeOutput.innerHTML = `
                <h3>Variable Scope Results</h3>

                <p><strong>1. Global Scope:</strong>
                ${canteen}</p>

                <p><strong>2. Function Scope:</strong>
                ${functionItem}</p>

                <p><strong>3. Block Scope:</strong>
                ${blockResult.food} - ₹${blockResult.price}</p>

                <p><strong>4. Lexical Scope:</strong>
                ${lexicalResult}</p>

                <p><strong>5. Food Price:</strong>
                ₹${foodPrice}</p>

                <p><strong>6. Quantity:</strong>
                ${quantity}</p>

                <p><strong>7. Total Price:</strong>
                ₹${totalPrice}</p>

                <h4>Variable Scope Demonstration Completed!</h4>
            `;
        });
    }

    // var, let and const examples
    var sampleFood = "Dosa";
    sampleFood = "Biryani";

    let samplePrice = 60;
    samplePrice = 150;

    const brandName = "BiteVerse";

    console.log("Food:", sampleFood);
    console.log("Price:", samplePrice);
    console.log("Brand:", brandName);

    var sampleItem = "Dosa";
    var sampleItem = "Idli";

    console.log("Redeclared var:", sampleItem);

    let snack = "Sandwich";
    // let snack = "Burger"; // Not allowed

    // ======================================
    // MODULE 02: JAVASCRIPT FUNCTIONS
    // ======================================

    // Function Declaration
    function welcomeMessage() {
        return "Welcome to BiteVerse!";
    }

    // Function Expression
    const calculateBill = function (price, quantity) {
        return price * quantity;
    };

    // Arrow Function
    const calculateGST = (amount) => {
        return amount * 0.05;
    };

    // Anonymous Function
    setTimeout(function () {
        console.log("Your BiteVerse order is being prepared!");
    }, 2000);

    // IIFE
    (function () {
        console.log("Welcome to BiteVerse!");
        console.log("Our food menu is ready!");
    })();

    // Function Buttons
    const functionOutput =
        document.getElementById("functionOutput");

    function showFunctionResult(message) {
        if (functionOutput) {
            functionOutput.innerHTML = message;
        }
    }

    const declarationBtn =
        document.getElementById("declarationBtn");

    if (declarationBtn) {
        declarationBtn.addEventListener("click", function () {
            showFunctionResult(welcomeMessage());
        });
    }

    const expressionBtn =
        document.getElementById("expressionBtn");

    if (expressionBtn) {
        expressionBtn.addEventListener("click", function () {
            let result = calculateBill(80, 2);

            showFunctionResult(
                "Function Expression: Total Bill = ₹" + result
            );
        });
    }

    const arrowBtn =
        document.getElementById("arrowBtn");

    if (arrowBtn) {
        arrowBtn.addEventListener("click", function () {
            let gst = calculateGST(200);

            showFunctionResult(
                "Arrow Function: GST = ₹" + gst.toFixed(2)
            );
        });
    }

    const anonymousBtn =
        document.getElementById("anonymousBtn");

    if (anonymousBtn) {
        anonymousBtn.addEventListener("click", function () {
            showFunctionResult(
                "Anonymous Function: Button clicked successfully!"
            );
        });
    }

    const iifeBtn =
        document.getElementById("iifeBtn");

    if (iifeBtn) {
        iifeBtn.addEventListener("click", function () {

            (function () {
                showFunctionResult(
                    "IIFE: Welcome to BiteVerse! Food menu is ready."
                );
            })();

        });
    }

    // ======================================
    // MODULE 03: JAVASCRIPT EVENTS
    // ======================================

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

    function showTriggerMessage(message) {
        if (triggerOutput) {
            triggerOutput.innerText = message;
        }
    }

    // Inline Event
    window.inlineMessage = function () {
        showTriggerMessage(
            "Inline event triggered successfully!"
        );
    };

    // Onclick Property
    const onclickBtn =
        document.getElementById("onclickBtn");

    if (onclickBtn) {
        onclickBtn.onclick = function () {
            showTriggerMessage(
                "Onclick property triggered successfully!"
            );
        };
    }

    // Add Event Listener
    const listenerBtn =
        document.getElementById("listenerBtn");

    function listenerMessage() {
        showTriggerMessage(
            "AddEventListener triggered successfully!"
        );
    }

    if (listenerBtn) {
        listenerBtn.addEventListener("click", listenerMessage);
    }

    // Remove Event Listener
    const removeBtn =
        document.getElementById("removeBtn");

    function removeMessage() {
        showTriggerMessage(
            "Click event listener triggered!"
        );
    }

    if (removeBtn) {

        removeBtn.addEventListener("click", removeMessage);

        removeBtn.addEventListener("dblclick", function () {

            removeBtn.removeEventListener(
                "click",
                removeMessage
            );

            showTriggerMessage(
                "Click event listener removed successfully!"
            );
        });
    }

    // Programmatic Click
    const programBtn =
        document.getElementById("programBtn");

    const targetBtn =
        document.getElementById("targetBtn");

    if (targetBtn) {
        targetBtn.addEventListener("click", function () {
            showTriggerMessage(
                "Target button was clicked programmatically!"
            );
        });
    }

    if (programBtn && targetBtn) {
        programBtn.addEventListener("click", function () {
            targetBtn.click();
        });
    }

    // Custom Event
    const customBtn =
        document.getElementById("customBtn");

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

    document.addEventListener("foodReady", function (event) {
        showTriggerMessage(event.detail.message);
    });

    // ======================================
    // MODULE 05: JAVASCRIPT POPUP BOXES
    // ======================================

    const popupOutput =
        document.getElementById("popupOutput");

    function showPopupMessage(message) {
        if (popupOutput) {
            popupOutput.innerText = message;
        }
    }

    // Alert Box
    const alertBtn =
        document.getElementById("alertBtn");

    if (alertBtn) {
        alertBtn.addEventListener("click", function () {

            alert("Welcome to BiteVerse! Enjoy your delicious food.");

            showPopupMessage(
                "Alert popup displayed successfully!"
            );
        });
    }

    // Confirm Box
    const confirmBtn =
        document.getElementById("confirmBtn");

    if (confirmBtn) {
        confirmBtn.addEventListener("click", function () {

            let userChoice = confirm(
                "Are you sure you want to place your BiteVerse order?"
            );

            if (userChoice) {
                showPopupMessage("Your order has been confirmed!");
            } else {
                showPopupMessage("Your order confirmation was cancelled.");
            }
        });
    }

    // Prompt Box
    const promptBtn =
        document.getElementById("promptBtn");

    if (promptBtn) {
        promptBtn.addEventListener("click", function () {

            let customer = prompt("Please enter your name:");

            if (customer === null) {
                showPopupMessage("You cancelled the name entry.");
            }

            else if (customer.trim() === "") {
                showPopupMessage("Please enter a valid name.");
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
