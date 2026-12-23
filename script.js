const expenseForm = document.getElementById("expense-form");
const expenseDesc = document.getElementById("expense-desc");
const expenseCategory = document.getElementById("expense-category");
const expenseAmt = document.getElementById("expense-amt");
const expenseDate = document.getElementById("expense-date");
const transactionList = document.getElementById("transaction-list");

const transactionHistory = localStorage.getItem("transaction-array");
const parsedHistory = transactionHistory ? JSON.parse(transactionHistory) : [];

const transactionArr = parsedHistory;

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const transaction = {
    description: expenseDesc.value,
    category: expenseCategory.value,
    amount: Number(expenseAmt.value),
    date: expenseDate.value,
    transactionId: crypto.randomUUID(),
  };

  console.log(transaction);

  transactionArr.push(transaction);

  console.log(transactionArr);
  localStorage.setItem("transaction-array", JSON.stringify(transactionArr));
  console.log(localStorage);

  console.log(parsedHistory);

  renderTransactions();
});

function renderTransactions() {
  transactionList.replaceChildren();

  transactionArr.forEach(function (transaction) {
    const row = document.createElement("tr");

    const descriptionCell = document.createElement("td");
    const categoryCell = document.createElement("td");
    const dateCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const actionsCell = document.createElement("td");

    descriptionCell.textContent = transaction.description;
    categoryCell.textContent = transaction.category;
    dateCell.textContent = transaction.date;
    amountCell.textContent = `$${transaction.amount.toFixed(2)}`;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.type = "button";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";

    actionsCell.append(editBtn, deleteBtn);

    row.append(
      descriptionCell,
      categoryCell,
      dateCell,
      amountCell,
      actionsCell
    );

    transactionList.append(row);
  });
}

renderTransactions();
