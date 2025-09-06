// ==========================================
// 🎯 Part 1: Basics (Variables + Conditionals)
// ==========================================
let userName = "John";
let userAge = 20;

if (userAge >= 18) {
  document.getElementById("greeting").textContent =
    `Hello ${userName}, you are an adult.`;
} else {
  document.getElementById("greeting").textContent =
    `Hello ${userName}, you are a minor.`;
}

// ==========================================
// ❤️ Part 2: Functions (Reusable Logic)
// ==========================================

// Function 1: Calculate total
function calculateTotal(a, b) {
  let total = a + b;
  document.getElementById("totalResult").textContent =
    `Total is: ${total}`;
  return total;
}

// Function 2: Format greeting
function formatGreeting(name) {
  let message = `Welcome, ${name}! Have a great day 😊`;
  document.getElementById("formattedGreeting").textContent = message;
  return message;
}

// ==========================================
// 🔁 Part 3: Loops (for, while)
// ==========================================

// Example 1: For loop to list numbers
document.getElementById("showNumbersBtn").addEventListener("click", () => {
  let list = document.getElementById("numberList");
  list.innerHTML = ""; // clear before re-adding
  for (let i = 1; i <= 10; i++) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
});

// Example 2: While loop countdown
document.getElementById("countdownBtn").addEventListener("click", () => {
  let num = 5;
  let result = "";
  while (num > 0) {
    result += num + " ";
    num--;
  }
  result += "🚀 Launch!";
  document.getElementById("countdown").textContent = result;
});

// ==========================================
// 🌐 Part 4: DOM Manipulation
// ==========================================

// Example 1: Change text
document.getElementById("changeTextBtn").addEventListener("click", () => {
  document.getElementById("changeMe").textContent =
    "✅ Text changed with JavaScript!";
});

// Example 2: Toggle CSS class
document.getElementById("toggleClassBtn").addEventListener("click", () => {
  document.getElementById("highlightMe").classList.toggle("highlight");
});

// Example 3: Create element dynamically
document.getElementById("createElementBtn").addEventListener("click", () => {
  let newItem = document.createElement("li");
  newItem.textContent = "New Item " + (document.querySelectorAll("#dynamicList li").length + 1);
  document.getElementById("dynamicList").appendChild(newItem);
});
