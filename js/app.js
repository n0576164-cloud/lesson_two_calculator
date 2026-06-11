/*
  ================================
  ЛОГИКА КАЛЬКУЛЯТОРА БЮДЖЕТА
  ================================
  Каждая операция — объект:
  { id, type, name, amount, category }
  Данные сохраняются в localStorage (ключ familyBudget).
*/

let transactions = JSON.parse(localStorage.getItem("familyBudget")) || [];

function formatMoney(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function saveData() {
  localStorage.setItem("familyBudget", JSON.stringify(transactions));
}

function addTransaction(type) {
  var nameInput, amountInput, categoryInput;

  if (type === "income") {
    nameInput = document.getElementById("incomeName");
    amountInput = document.getElementById("incomeAmount");
    categoryInput = document.getElementById("incomeCategory");
  } else {
    nameInput = document.getElementById("expenseName");
    amountInput = document.getElementById("expenseAmount");
    categoryInput = document.getElementById("expenseCategory");
  }

  var name = nameInput.value.trim();
  var amount = Number(amountInput.value);
  var category = categoryInput.value;

  if (name === "") {
    alert("Введите название операции");
    return;
  }

  if (amount <= 0 || isNaN(amount)) {
    alert("Введите корректную сумму");
    return;
  }

  transactions.push({
    id: Date.now(),
    type: type,
    name: name,
    amount: amount,
    category: category
  });

  nameInput.value = "";
  amountInput.value = "";

  saveData();
  updateBudget();
}

function deleteTransaction(id) {
  transactions = transactions.filter(function (item) {
    return item.id !== id;
  });
  saveData();
  updateBudget();
}

function updateBudget() {
  var totalIncome = transactions
    .filter(function (item) { return item.type === "income"; })
    .reduce(function (sum, item) { return sum + item.amount; }, 0);

  var totalExpense = transactions
    .filter(function (item) { return item.type === "expense"; })
    .reduce(function (sum, item) { return sum + item.amount; }, 0);

  var balance = totalIncome - totalExpense;
  var balanceElement = document.getElementById("balance");

  document.getElementById("totalIncome").textContent = formatMoney(totalIncome);
  document.getElementById("totalExpense").textContent = formatMoney(totalExpense);
  document.getElementById("balance").textContent = formatMoney(balance);

  if (balance < 0) {
    balanceElement.classList.add("negative");
  } else {
    balanceElement.classList.remove("negative");
  }

  updateProgress(totalIncome, totalExpense);
  renderTransactions();
}

function updateProgress(totalIncome, totalExpense) {
  var progressBar = document.getElementById("progressBar");
  var adviceText = document.getElementById("adviceText");
  var percent = 0;

  if (totalIncome > 0) {
    percent = Math.round((totalExpense / totalIncome) * 100);
  }

  var visiblePercent = Math.min(percent, 100);

  progressBar.style.width = visiblePercent + "%";
  progressBar.textContent = percent + "%";

  if (totalIncome === 0) {
    adviceText.textContent = "Добавьте доходы, чтобы начать анализ бюджета.";
  } else if (percent < 50) {
    adviceText.textContent = "Отлично! Вы тратите меньше половины дохода.";
  } else if (percent <= 80) {
    adviceText.textContent = "Бюджет в норме, но стоит следить за расходами.";
  } else if (percent <= 100) {
    adviceText.textContent = "Осторожно: расходы почти равны доходам.";
  } else {
    adviceText.textContent = "Внимание: расходы превышают доходы.";
  }
}

function renderTransactions() {
  var list = document.getElementById("transactionList");
  list.innerHTML = "";

  if (transactions.length === 0) {
    list.innerHTML = "<p>Пока операций нет.</p>";
    return;
  }

  transactions.forEach(function (item) {
    var div = document.createElement("div");
    div.className = "transaction-item " +
      (item.type === "income" ? "income-border" : "expense-border");

    div.innerHTML =
      '<div class="transaction-info">' +
        '<div class="transaction-title">' +
          (item.type === "income" ? "+" : "-") + " " + item.name + ": " + formatMoney(item.amount) +
        "</div>" +
        '<div class="transaction-category">Категория: ' + item.category + "</div>" +
      "</div>" +
      '<button class="delete-btn" onclick="deleteTransaction(' + item.id + ')">Удалить</button>';

    list.appendChild(div);
  });
}

function clearAll() {
  if (confirm("Вы точно хотите удалить все данные бюджета?")) {
    transactions = [];
    saveData();
    updateBudget();
  }
}

document.addEventListener("DOMContentLoaded", updateBudget);
