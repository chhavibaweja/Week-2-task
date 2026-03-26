// This will store the salary value
let salary = 0;

// This will store all expenses in an array
// Each expense = { name: "", amount: number }
let expenses = [];

// Variable to store chart instance
let chart;

// LOAD DATA WHEN PAGE OPENS
window.onload = function () {

  // Get salary from localStorage
  let storedSalary = localStorage.getItem("salary");

  // Get expenses from localStorage
  let storedExpenses = localStorage.getItem("expenses");

  // If salary exists, convert it from string to number
  if (storedSalary) {
    salary = JSON.parse(storedSalary);
  }

  // If expenses exist, convert string to array
  if (storedExpenses) {
    expenses = JSON.parse(storedExpenses);
  }

  // Update UI after loading data
  updateUI();
};


// SET SALARY FUNCTION
function setSalary() {

  // Get value from input box
  let input = document.getElementById("salaryInput").value;

  // Validation (salary must be > 0)
  if (input <= 0) {
    alert("Please enter a valid salary");
    return;
  }

  // Convert input to number and store
  salary = Number(input);

  // Save salary in localStorage
  localStorage.setItem("salary", JSON.stringify(salary));

  // Update UI
  updateUI();
}


// ADD EXPENSE FUNCTION

function addExpense() {

  // Get values from inputs
  let name = document.getElementById("expenseName").value;
  let amount = document.getElementById("expenseAmount").value;

  // Validation
  if (name === "" || amount <= 0) {
    alert("Invalid input");
    return;
  }

  // Create expense object
  let expense = {
    name: name,
    amount: Number(amount)
  };

  // Add expense to array
  expenses.push(expense);

  // Save updated expenses to localStorage
  localStorage.setItem("expenses", JSON.stringify(expenses));

  // Clear input fields after adding
  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";

  // Update UI
  updateUI();
}


// DELETE EXPENSE FUNCTION

function deleteExpense(index) {

  // Remove item from array using index
  expenses.splice(index, 1);

  // Update localStorage
  localStorage.setItem("expenses", JSON.stringify(expenses));

  // Refresh UI
  updateUI();
}


// UPDATE UI FUNCTION

function updateUI() {

  // Show salary on screen
  document.getElementById("salary").innerText = salary;

  // Get expense list container
  let list = document.getElementById("expenseList");

  // Clear previous list
  list.innerHTML = "";

  // Variable to store total expenses
  let totalExpense = 0;

  // Loop through all expenses
  expenses.forEach((exp, index) => {

    // Add to total expense
    totalExpense += exp.amount;

    // Create HTML for each expense
    let div = document.createElement("div");
    div.className = "expense-item";

    div.innerHTML = `
      ${exp.name} - ₹${exp.amount}
      <span class="delete-btn" onclick="deleteExpense(${index})">Delete</span>
    `;

    // Add to list
    list.appendChild(div);
  });

  // Calculate remaining balance
  let balance = salary - totalExpense;

  // Show balance
  let balanceElement = document.getElementById("balance");
  balanceElement.innerText = balance;

  // Budget Alert (if balance < 10%)
  if (balance < salary * 0.1) {
    balanceElement.classList.add("low-balance");
  } else {
    balanceElement.classList.remove("low-balance");
  }

  // Update chart
  renderChart(totalExpense, balance);
}


// CHART FUNCTION

function renderChart(expense, balance) {

  let ctx = document.getElementById("chart");

  // Destroy old chart if exists
  if (chart) {
    chart.destroy();
  }

  // Create new chart
  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Expenses", "Balance"],
      datasets: [{
        data: [expense, balance]
      }]
    }
  });
}