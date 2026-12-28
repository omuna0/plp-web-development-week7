
let monthlyBudget = 0;


let expenses = [];


const categories = [
    "Food",
    "Transport",
    "Rent",
    "Entertainment",
    "Savings",
    "Utilities"
];




const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-amount");

const expenseForm = document.getElementById("expense-form");
const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const expenseCategoryInput = document.getElementById("expense-category");
const expenseDateInput = document.getElementById("expense-date");

const budgetDisplay = document.getElementById("monthly-budget");
const totalDisplay = document.getElementById("total-expenses");
const remainingDisplay = document.getElementById("remaining-balance");

const expenseList = document.getElementById("expense-list");

const budgetMessage = document.getElementById("budget-message");
const expenseMessage = document.getElementById("expense-message");




function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}




function calculateTotalExpenses() {
    let total = 0;


    for (let expense of expenses) {
        total += expense.amount;
    }

    return total;
}




function calculateRemainingBalance() {
    const totalExpenses = calculateTotalExpenses();

    return monthlyBudget - totalExpenses;
}




function checkBudgetStatus() {
    const remaining = calculateRemainingBalance();

    if (monthlyBudget <= 0) {
        return "Please set your monthly budget.";
    } else if (remaining < 0) {
        return "Warning: You have exceeded your monthly budget!";
    } else if (remaining === 0) {
        return "You have used your entire monthly budget.";
    } else {
        return "Good job! You are within your monthly budget.";
    }
}




function updateBudgetSummary() {
    const totalExpenses = calculateTotalExpenses();
    const remainingBalance = calculateRemainingBalance();

    budgetDisplay.textContent = formatMoney(monthlyBudget);
    totalDisplay.textContent = formatMoney(totalExpenses);
    remainingDisplay.textContent = formatMoney(remainingBalance);

 
    budgetMessage.textContent = checkBudgetStatus();

    if (remainingBalance < 0) {
        remainingDisplay.style.color = "#d9534f";
    } else {
        remainingDisplay.style.color = "#24966f";
    }
}




function updateCategoryCards() {


    for (let category of categories) {

        let categoryTotal = 0;

      
        for (let expense of expenses) {

            if (expense.category === category) {
                categoryTotal += expense.amount;
            }
        }

        let percentage = 0;
        const totalExpenses = calculateTotalExpenses();

        if (totalExpenses > 0) {
            percentage = (categoryTotal / totalExpenses) * 100;
        }

      
        const amountElement = document.querySelector(
            `[data-category-total="${category}"]`
        );

        const percentageElement = document.querySelector(
            `[data-category-percent="${category}"]`
        );

   
        amountElement.textContent = formatMoney(categoryTotal);
        percentageElement.textContent = percentage.toFixed(1) + "%";
    }
}




function displayExpenses() {

  
    expenseList.innerHTML = "";

    if (expenses.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No expenses recorded yet.";

        row.appendChild(cell);
        expenseList.appendChild(row);

        return;
    }

 
    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const categoryCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const amountCell = document.createElement("td");
        const actionCell = document.createElement("td");

        nameCell.textContent = expense.name;
        categoryCell.textContent = expense.category;
        dateCell.textContent = expense.date;
        amountCell.textContent = formatMoney(expense.amount);

       
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";

    
        deleteButton.dataset.index = i;

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        expenseList.appendChild(row);
    }
}




function updateDashboard() {
    updateBudgetSummary();
    updateCategoryCards();
    displayExpenses();
}




budgetForm.addEventListener("submit", function(event) {

  
    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

  
    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
        budgetMessage.textContent =
            "Please enter a valid budget greater than zero.";

        return;
    }

    monthlyBudget = enteredBudget;

    budgetMessage.textContent = "Your monthly budget has been updated.";


    updateDashboard();
});




expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseNameInput.value.trim();
    const amount = Number(expenseAmountInput.value);
    const category = expenseCategoryInput.value;
    const date = expenseDateInput.value;

    if (name === "" || !Number.isFinite(amount) ||
        amount <= 0 || category === "" || date === "") {

        expenseMessage.textContent =
            "Please enter valid information in all fields.";

        return;
    }

  
    if (monthlyBudget <= 0) {
        expenseMessage.textContent =
            "Please set your monthly budget before adding expenses.";

        return;
    }


    const newExpense = {
        name: name,
        amount: amount,
        category: category,
        date: date
    };


    expenses.push(newExpense);

    expenseMessage.textContent = "Expense added successfully!";


    expenseForm.reset();

  
    updateDashboard();

});




expenseList.addEventListener("click", function(event) {

 
    if (event.target.classList.contains("delete-button")) {

        const expenseIndex = Number(event.target.dataset.index);

      
        expenses.splice(expenseIndex, 1);

        expenseMessage.textContent = "Expense deleted successfully.";

       
        updateDashboard();
    }

});




function initializeDashboard() {

    updateDashboard();

 
    const today = new Date().toISOString().split("T")[0];

    expenseDateInput.value = today;

    
    expenseDateInput.max = today;

    console.log("SpendWise Dashboard is ready.");
}


initializeDashboard();
