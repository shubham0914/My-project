const balance = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");

const text = document.getElementById("text");
const amountInput = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");

// Load from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction(e) {
  e.preventDefault(); // 🔥 important

  const description = text.value.trim();
  const amountValue = parseFloat(amountInput.value);

  if (description === "" || isNaN(amountValue)) {
    alert("Please enter valid details");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: description,
    amount: amountValue,
    type: type.value,
    category: category.value,
  };

  transactions.push(transaction);
  updateLocalStorage();
  showTransactions();
  form.reset();
}

function removeTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  updateLocalStorage();
  showTransactions();
}

function showTransactions() {
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    const li = document.createElement("li");
    li.classList.add(t.type);

    li.innerHTML = `
      ${t.text} (${t.category})
      <span>₹${t.amount}</span>
      <button class="delete-btn">X</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      removeTransaction(t.id);
    });

    list.appendChild(li);

    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  incomeEl.textContent = "₹" + income;
  expenseEl.textContent = "₹" + expense;
  balance.textContent = "₹" + (income - expense);
}

form.addEventListener("submit", addTransaction);

// First load
showTransactions();