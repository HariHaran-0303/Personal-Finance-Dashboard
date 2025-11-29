let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function loadTransactions() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t, index) => {
    if (t.type === "income") totalIncome += t.amount;
    else totalExpense += t.amount;

    const li = document.createElement("li");
    li.className = "list-item";

    li.innerHTML = `
      <div class="item-left">
        <span class="item-title">${t.title}</span>
        <span class="item-type">${t.type.toUpperCase()}</span>
      </div>

      <span class="item-amount ${t.type}">₹${t.amount}</span>

      <button class="item-delete" onclick="deleteTransaction(${index})">Delete</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("totalIncome").innerText = "₹" + totalIncome;
  document.getElementById("totalExpense").innerText = "₹" + totalExpense;
  document.getElementById("balance").innerText = "₹" + (totalIncome - totalExpense);
}

function addTransaction() {
  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (title === "" || amount <= 0) {
    alert("Please enter valid details");
    return;
  }

  const transaction = { title, amount, type };
  transactions.push(transaction);

  localStorage.setItem("transactions", JSON.stringify(transactions));
  loadTransactions();

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  loadTransactions();
}

window.onload = loadTransactions;
