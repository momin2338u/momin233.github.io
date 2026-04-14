// ================================
// CART SYSTEM (GROUPED QUANTITY)
// ================================

// Load cart from Local Storage
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

// Connect cart elements
const cartCountEl = document.querySelector(".cart-count");
const cartItemsBox = document.querySelector(".cart-items");
const totalPriceEl = document.querySelector(".Total-Price");
const cartDiv = document.querySelector(".cart");
const dropdown = document.querySelector(".cart-dropdown");
const buttons = document.querySelectorAll(".add-to-cart");

// Show cart on page load
updateCart();

// ================================
// OPEN / CLOSE CART DROPDOWN
// ================================
if (dropdown) {
  dropdown.style.display = "none";
}

if (cartDiv && dropdown) {
  cartDiv.addEventListener("click", function (e) {
    e.stopPropagation();

    if (dropdown.style.display === "block") {
      dropdown.style.display = "none";
    } else {
      dropdown.style.display = "block";
    }
  });

  document.addEventListener("click", function () {
    dropdown.style.display = "none";
  });
}

// ================================
// ADD TO CART
// ================================
buttons.forEach(function (button) {
  button.addEventListener("click", function (e) {
    e.stopPropagation();

    const name = button.getAttribute("data-name");
    const price = Number(button.getAttribute("data-price"));
    const img = button.getAttribute("data-img");

    if (!name || !price || !img) return;

    cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cartItems.find(function (item) {
      return item.name === name;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({
        name: name,
        price: price,
        img: img,
        quantity: 1
      });
    }

    saveCart();
    updateCart();

    if (typeof showCartPopup === "function") {
      showCartPopup(name + " added to cart");
    }
  });
});

// ================================
// SAVE CART
// ================================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}

// ================================
// UPDATE CART UI
// ================================
function updateCart() {
  if (!cartCountEl || !cartItemsBox || !totalPriceEl) {
    return;
  }

  cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  let totalItems = 0;
  let totalPrice = 0;
  let html = "";

  if (cartItems.length === 0) {
    cartCountEl.textContent = "0";
    cartItemsBox.innerHTML = "<p class='empty'>Your cart is empty</p>";
    totalPriceEl.textContent = "$0";
    return;
  }

  cartItems.forEach(function (item, index) {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;

    html += `
      <div class="cart-item-row">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">$${item.price} × ${item.quantity}</span>
<span class="cart-item-subtotal">Subtotal: $${item.price * item.quantity}</span>
        </div>

        <div class="cart-qty-controls">
          <button class="qty-change-btn minus-btn" data-index="${index}">−</button>
          <span class="cart-qty-number">${item.quantity}</span>
          <button class="qty-change-btn plus-btn" data-index="${index}">+</button>
        </div>

        <button class="remove-btn" data-index="${index}">✕</button>
      </div>
    `;
  });

  cartCountEl.textContent = totalItems;
  cartItemsBox.innerHTML = html;
  totalPriceEl.textContent = "$" + totalPrice;

  // Remove buttons
  document.querySelectorAll(".remove-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const index = Number(btn.getAttribute("data-index"));
      removeItem(index);
    });
  });

  // Plus buttons
  document.querySelectorAll(".plus-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const index = Number(btn.getAttribute("data-index"));
      increaseQuantity(index);
    });
  });

  // Minus buttons
  document.querySelectorAll(".minus-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const index = Number(btn.getAttribute("data-index"));
      decreaseQuantity(index);
    });
  });
}

// ================================
// INCREASE QUANTITY
// ================================
function increaseQuantity(index) {
  cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  if (cartItems[index]) {
    cartItems[index].quantity += 1;
  }

  saveCart();
  updateCart();
}

// ================================
// DECREASE QUANTITY
// ================================
function decreaseQuantity(index) {
  cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  if (cartItems[index]) {
    cartItems[index].quantity -= 1;

    if (cartItems[index].quantity <= 0) {
      cartItems.splice(index, 1);
    }
  }

  saveCart();
  updateCart();
}

// ================================
// REMOVE ITEM
// ================================
function removeItem(index) {
  cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.splice(index, 1);
  saveCart();
  updateCart();
}

// ================================
// CLEAR WHOLE CART
// ================================
function clearCart() {
  cartItems = [];
  saveCart();
  updateCart();
}

/* ===========================
   ADD TO CART POPUP
=========================== */

function showCartPopup(message) {
  const oldPopup = document.querySelector(".cart-popup");

  if (oldPopup) {
    oldPopup.remove();
  }

  const popup = document.createElement("div");
  popup.className = "cart-popup";
  popup.textContent = message;
  document.body.appendChild(popup);

  setTimeout(function () {
    popup.classList.add("show");
  }, 10);

  setTimeout(function () {
    popup.classList.remove("show");
    setTimeout(function () {
      popup.remove();
    }, 300);
  }, 2000);
}

// ================================
// PROFESSIONAL CHATBOT LOGIC
// ================================

// Product database (uses your store items)
const storeProducts = [
  { name: "Pro Air Shark Shoes", category: "shoes", price: 55, tags: ["cheap", "sport", "budget"] },
  { name: "NIKE Revolution 6", category: "shoes", price: 200, tags: ["premium", "running"] },
  { name: "Nike Air Max Golden Edition", category: "shoes", price: 100, tags: ["popular", "style"] },
  { name: "Christian Dior Perfume", category: "perfume", price: 200, tags: ["luxury", "premium"] },
  { name: "xBox 360", category: "gaming", price: 100, tags: ["console", "popular"] },
  { name: "MSI B350", category: "gaming", price: 152, tags: ["pc", "hardware"] },
  { name: "Varsity Jacket", category: "clothes", price: 18, tags: ["cheap", "fashion", "budget"] }
];

function findProductsByCategory(category) {
  return storeProducts.filter(function (product) {
    return product.category === category;
  });
}

function findProductsUnderPrice(maxPrice) {
  return storeProducts.filter(function (product) {
    return product.price <= maxPrice;
  });
}

function extractBudget(text) {
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : null;
}

function formatProductList(products) {
  if (products.length === 0) {
    return "I couldn't find matching products right now.";
  }

  let reply = "";
  products.forEach(function (product) {
    reply += `• ${product.name} - $${product.price}\n`;
  });

  return reply.trim();
}
function getBotResponse(userText) {
  const message = userText.toLowerCase();

  // Greeting
  if (message.includes("hi") || message.includes("hello") || message.includes("hey")) {
    return "Hi 👋 Welcome to Hyun Store. I can help you find products, compare options, and answer shipping or return questions.";
  }

  // Shoes
  if (message.includes("shoe") || message.includes("sneaker")) {
    const shoeProducts = findProductsByCategory("shoes");
    return "Here are our shoe options:\n" + formatProductList(shoeProducts);
  }

  // Perfume
  if (message.includes("perfume") || message.includes("fragrance")) {
    const perfumeProducts = findProductsByCategory("perfume");
    return "Here are our perfume options:\n" + formatProductList(perfumeProducts);
  }

  // Gaming
  if (message.includes("gaming") || message.includes("xbox") || message.includes("msi")) {
    const gamingProducts = findProductsByCategory("gaming");
    return "Here are our gaming products:\n" + formatProductList(gamingProducts);
  }

  // Clothes
  if (message.includes("clothes") || message.includes("jacket")) {
    const clothingProducts = findProductsByCategory("clothes");
    return "Here are our clothing products:\n" + formatProductList(clothingProducts);
  }

  // Budget search
  if (message.includes("under") || message.includes("budget") || message.includes("cheap") || message.includes("affordable")) {
    const budget = extractBudget(message);

    if (budget) {
      const budgetProducts = findProductsUnderPrice(budget);
      return `Here are products under $${budget}:\n` + formatProductList(budgetProducts);
    }

    const cheapProducts = storeProducts.filter(function (product) {
      return product.price <= 100;
    });

    return "Here are some budget-friendly products:\n" + formatProductList(cheapProducts);
  }

  // Recommendations
  if (message.includes("best") || message.includes("recommend")) {
    return "I recommend Nike Air Max Golden Edition if you want style and value, or Pro Air Shark Shoes if you want a cheaper option.";
  }

  // Shipping
  if (message.includes("shipping") || message.includes("delivery")) {
    return "We offer shipping on all orders. Delivery time depends on your location, and I can also help with order questions.";
  }

  // Returns
  if (message.includes("return") || message.includes("refund") || message.includes("exchange")) {
    return "You can request a return or refund for eligible products within the return policy period.";
  }

  // Order issue
  if (message.includes("late") || message.includes("not arrived") || message.includes("where is my order")) {
    return "I'm sorry your order is delayed. Please share your order number and I’ll guide you on the next step.";
  }

  // Add to cart help
  if (message.includes("buy") || message.includes("add to cart")) {
    return "Tell me the exact product name, and in the next step I can help you add it directly from chat.";
  }

  return "I can help with products, cheap items, shoes, gaming, shipping, and returns. Try asking: 'show me shoes under 100'.";
}
// ================================
// CHATBOT UI CONNECTION
// ================================

const chatToggleBtn = document.getElementById("chatToggleBtn");
const chatbotContainer = document.getElementById("chatbotContainer");
const closeChatBtn = document.getElementById("closeChatBtn");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");
const chatBody = document.getElementById("chatBody");
const faqButtons = document.querySelectorAll(".faq-btn");

// Only run if chatbot elements exist
if (
  chatToggleBtn &&
  chatbotContainer &&
  closeChatBtn &&
  chatInput &&
  sendButton &&
  chatBody
) {
  // Open chat
  chatToggleBtn.addEventListener("click", function () {
    chatbotContainer.classList.add("active");
    chatToggleBtn.style.display = "none";
    chatInput.focus();
  });

  // Close chat
  closeChatBtn.addEventListener("click", function () {
    chatbotContainer.classList.remove("active");
    chatToggleBtn.style.display = "block";
  });

  // Add message to chat window
  function addMessage(messageText, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");

    if (sender === "user") {
      messageDiv.classList.add("user-message");
    } else {
      messageDiv.classList.add("bot-message");
    }

    messageDiv.textContent = messageText;
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // Optional typing indicator
  function showTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.classList.add("message", "bot-message");
    typingDiv.id = "typingIndicator";
    typingDiv.textContent = "Hyun AI is typing...";
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function removeTypingIndicator() {
    const typingDiv = document.getElementById("typingIndicator");
    if (typingDiv) {
      typingDiv.remove();
    }
  }

  // Send message logic
  function sendMessage(userText) {
    if (userText.trim() === "") return;

    addMessage(userText, "user");
    showTypingIndicator();

    setTimeout(function () {
      removeTypingIndicator();
      const botReply = getBotResponse(userText);
      addMessage(botReply, "bot");
    }, 600);
  }

  function handleSendMessage() {
    const userText = chatInput.value.trim();
    if (userText === "") return;

    sendMessage(userText);
    chatInput.value = "";
  }

  // Send button click
  sendButton.addEventListener("click", handleSendMessage);

  // Enter key
  chatInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  });

  // FAQ buttons
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const question = button.getAttribute("data-question");
      if (question) {
        sendMessage(question);
      }
    });
  });
}

const filterBtns = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");
    filterBtns.forEach(function(btn) {
      btn.addEventListener("click", function() {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const category = btn.getAttribute("data-category");
        productCards.forEach(function(card) {
          card.style.display = (category === "all" || card.getAttribute("data-category") === category) ? "block" : "none";
        });
      });
    });

    // ==============================
    // THEME TOGGLE (Light / Dark)
    // ==============================
    const themeToggle = document.getElementById("themeToggle");
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("hyun-theme") || "dark";
    html.setAttribute("data-theme", savedTheme);

    themeToggle.addEventListener("click", function() {
      const current = html.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("hyun-theme", next);
    });

    // ==============================
    // LOGIN MODAL
    // ==============================
    const loginBtn = document.getElementById("loginBtn");
    const loginModal = document.getElementById("loginModal");
    const modalClose = document.getElementById("modalClose");

    loginBtn.addEventListener("click", function() {
      loginModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    modalClose.addEventListener("click", function() {
      loginModal.classList.remove("active");
      document.body.style.overflow = "";
    });

    loginModal.addEventListener("click", function(e) {
      if (e.target === loginModal) {
        loginModal.classList.remove("active");
        document.body.style.overflow = "";
      }
    });

    // ==============================
    // HERO SLIDER
    // ==============================
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const progressBar = document.getElementById("sliderProgressBar");
    let currentSlide = 0;
    let autoPlayTimer;
    let progressTimer;
    const SLIDE_DURATION = 5000;

    function goToSlide(n) {
      slides[currentSlide].classList.remove("active");
      slides[currentSlide].classList.add("leaving");
      dots[currentSlide].classList.remove("active");

      setTimeout(() => {
        slides[currentSlide].classList.remove("leaving");
      }, 700);

      currentSlide = (n + slides.length) % slides.length;

      slides[currentSlide].classList.add("active");
      dots[currentSlide].classList.add("active");

      // Reset progress
      progressBar.style.transition = "none";
      progressBar.style.width = "0%";
      setTimeout(() => {
        progressBar.style.transition = `width ${SLIDE_DURATION}ms linear`;
        progressBar.style.width = "100%";
      }, 30);
    }

    function startAutoPlay() {
      autoPlayTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, SLIDE_DURATION);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    }

    document.getElementById("nextSlide").addEventListener("click", function() {
      goToSlide(currentSlide + 1);
      resetAutoPlay();
    });

    document.getElementById("prevSlide").addEventListener("click", function() {
      goToSlide(currentSlide - 1);
      resetAutoPlay();
    });

    dots.forEach(dot => {
      dot.addEventListener("click", function() {
        goToSlide(Number(dot.getAttribute("data-dot")));
        resetAutoPlay();
      });
    });

    // Start
    goToSlide(0);
    startAutoPlay();

const cursor = document.querySelector(".gaming-cursor");
const ring = document.querySelector(".gaming-cursor-ring");

if (cursor && ring) {
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener("mousemove", function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";

    requestAnimationFrame(animateRing);
  }
  animateRing();

  /* Hover targets */
  const hoverItems = document.querySelectorAll(
    "a, button, .product-card, .image-container, .nav-link, .filter-btn"
  );

  hoverItems.forEach(function(item) {
    item.addEventListener("mouseenter", function() {
      cursor.classList.add("active");
      ring.classList.add("active");
    });

    item.addEventListener("mouseleave", function() {
      cursor.classList.remove("active");
      ring.classList.remove("active");
    });
  });

  /* Click animation */
  document.addEventListener("mousedown", function() {
    cursor.classList.add("click");
    ring.classList.add("click");
  });

  document.addEventListener("mouseup", function() {
    cursor.classList.remove("click");
    ring.classList.remove("click");
  });
}