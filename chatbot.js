// Get the input field
const chatInput = document.getElementById("chatInput");

// Get the send button
const sendButton = document.getElementById("sendButton");

// Get the chat message area
const chatBody = document.querySelector(".chat-body");

// Get the chatbot container
const chatbotContainer = document.getElementById("chatbotContainer");

// Get the toggle button
const chatToggleBtn = document.getElementById("chatToggleBtn");

// Get the close button
const closeChatBtn = document.getElementById("closeChatBtn");

// Function to add a user message
function addMessage(messageText) {
  // Create a new message box
  const messageDiv = document.createElement("div");

  // Add shared message style
  messageDiv.classList.add("message");

  // Add user message style
  messageDiv.classList.add("user-message");

  // Put the user's text inside the message
  messageDiv.textContent = messageText;

  // Add the message to the chat area
  chatBody.appendChild(messageDiv);
}

// Function to add a bot message
function addBotMessage(messageText) {
  // Create a new message box
  const messageDiv = document.createElement("div");

  // Add shared message style
  messageDiv.classList.add("message");

  // Add bot message style
  messageDiv.classList.add("bot-message");

  // Put the bot's text inside the message
  messageDiv.textContent = messageText;

  // Add the message to the chat area
  chatBody.appendChild(messageDiv);

  // Scroll to bottom
  chatBody.scrollTop = chatBody.scrollHeight;
}

// Function to generate bot response
function generateResponse(userText) {
  const text = userText.toLowerCase();
  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! How can I help you with our products today?";
  } else if (text.includes("shoes") || text.includes("shoe")) {
    return "We have a great selection of shoes! Check out our latest arrivals in the Shoes category.";
  } else if (text.includes("perfume") || text.includes("fragrance")) {
    return "Our perfume collection includes various scents for men and women. Browse our Perfume section!";
  } else if (text.includes("gaming")) {
    return "For gaming enthusiasts, we offer consoles, accessories, and games. Visit our Gaming category.";
  } else if (text.includes("return") || text.includes("policy")) {
    return "Our return policy allows returns within 30 days of purchase. Items must be in original condition.";
  } else if (text.includes("shipping")) {
    return "We offer free shipping on orders over $50. Standard shipping takes 3-5 business days.";
  } else if (text.includes("budget")) {
    return "Looking for affordable options? Check our Budget section for great deals!";
  } else {
    return "I'm here to help with product info, shipping, and returns. What can I assist you with?";
  }
}

// Function that runs when sending a message
function handleSendMessage() {
  // Get the text from the input box
  const userText = chatInput.value.trim();

  // If the input is empty, stop here
  if (userText === "") {
    return;
  }

  // Add the user's message to the chat
  addMessage(userText);

  // Generate and add bot response
  const botResponse = generateResponse(userText);
  setTimeout(() => addBotMessage(botResponse), 500); // Delay for realism

  // Clear the input box
  chatInput.value = "";
}

// Handle FAQ button clicks
function handleFaqClick(event) {
  const question = event.target.getAttribute("data-question");
  if (question) {
    // Add user message as if they typed it
    addMessage(question);

    // Generate response
    const botResponse = generateResponse(question);
    setTimeout(() => addBotMessage(botResponse), 500);
  }
}

// Toggle chatbot visibility
function toggleChat() {
  chatbotContainer.classList.toggle("active");
}

// Close chatbot
function closeChat() {
  chatbotContainer.classList.remove("active");
}

// When the button is clicked, send the message
sendButton.addEventListener("click", handleSendMessage);

// Allow sending with Enter key
chatInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    handleSendMessage();
  }
});

// Add event listeners to FAQ buttons
const faqButtons = document.querySelectorAll(".faq-btn");
faqButtons.forEach(button => {
  button.addEventListener("click", handleFaqClick);
});

// Toggle chat on button click
chatToggleBtn.addEventListener("click", toggleChat);

// Close chat on close button click
closeChatBtn.addEventListener("click", closeChat);