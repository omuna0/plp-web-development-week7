
# SpendWise Dashboard

## 1. Project Description

SpendWise is a personal budgeting application developed using HTML, CSS, and JavaScript. It helps users manage their monthly budgets, record expenses, calculate total spending, and monitor their remaining balance.

The application provides an interactive dashboard where users can add and delete expenses and view their financial information.

## 2. Improvements Made This Week

This week, I improved SpendWise by adding interactive JavaScript features.

The improvements include:

- Added a monthly budget form.
- Added an expense form for recording transactions.
- Added JavaScript event listeners to handle user actions.
- Used arrays to store multiple expense records.
- Used loops to process expense information.
- Added calculations for total expenses and remaining balance.
- Added conditional statements to check budget situations.
- Used DOM manipulation to update dashboard information.
- Added the ability to delete recorded expenses.
- Added automatic updates to category totals.

## 3. Decision Making Using Conditionals

I used conditional statements such as `if`, `else if`, and `else` to make decisions in the application.

These statements check whether users enter valid information and whether their expenses are within their monthly budget.

For example, if the remaining balance becomes negative, the application displays a warning that the user has exceeded the budget. If the remaining balance is positive, it displays a message showing that the user is within the budget.

I also used conditions to prevent empty or invalid expense information from being recorded.

## 4. Using Arrays to Store Expense Records

I used an array called `expenses` to store multiple expense records.

Each expense is stored as an object containing four properties:

- Expense name
- Amount
- Category
- Date

The `push()` method adds new expenses to the array, while the `splice()` method removes selected expenses.

Using an array makes it easier to manage multiple transactions instead of creating separate variables for every expense.

## 5. Processing Data with Loops

I used `for` and `for...of` loops to process expense records.

The loops help the application:

- Calculate total expenses.
- Calculate spending in each category.
- Display all recorded transactions.
- Process multiple expense records efficiently.

For example, the `calculateTotalExpenses()` function uses a loop to add the amounts of all recorded expenses.

## 6. DOM Manipulation

I used the Document Object Model (DOM) to update the webpage dynamically.

JavaScript updates the following dashboard information:

- Monthly budget.
- Total expenses.
- Remaining balance.
- Expense category totals.
- Category spending percentages.
- Recent transactions.

I used methods such as `getElementById()`, `querySelector()`, `createElement()`, `appendChild()`, and `textContent()` to access and update HTML elements.

This allows users to see changes directly on the webpage without refreshing it.

## 7. User Interactions and Events

I used JavaScript event listeners to respond to user actions.

The application uses `addEventListener()` to handle:

- Monthly budget form submissions.
- New expense form submissions.
- Delete button clicks.

I also used `preventDefault()` to stop the webpage from refreshing when users submit forms.

When a user adds an expense, JavaScript stores the information in the expenses array and updates the dashboard. When a user deletes an expense, the record is removed and the calculations are updated again.

## 8. Functions Used

I created reusable functions to organize the application logic.

The main functions include:

- `formatMoney()` - Formats amounts using Kenyan shillings.
- `calculateTotalExpenses()` - Calculates all recorded expenses.
- `calculateRemainingBalance()` - Calculates the remaining budget.
- `checkBudgetStatus()` - Checks whether the user has exceeded the budget.
- `updateBudgetSummary()` - Updates the budget summary.
- `updateCategoryCards()` - Updates spending information for each category.
- `displayExpenses()` - Displays expense records on the webpage.
- `updateDashboard()` - Refreshes all dashboard information.
- `initializeDashboard()` - Initializes the application when the webpage loads.

These functions make the code organized, reusable, and easier to maintain.

## 9. Challenges and Solutions

One challenge I encountered was updating the dashboard whenever users added new expenses. I solved this by creating an `updateDashboard()` function that refreshes the budget summary, category cards, and transaction list.

Another challenge was calculating expenses for different categories. I solved this by using loops and conditional statements to identify expenses belonging to each category.

I also needed to prevent invalid information from being added. I used form validation and conditional statements to check user input before storing expense records.

## 10. Technologies Used

The project uses the following technologies:

- HTML5 - Provides the structure of the dashboard.
- CSS3 - Controls the appearance and responsive design.
- JavaScript - Handles user interactions, calculations, data processing, and DOM updates.

## 11. Project Files

The project contains four main files:

- `index.html` - Contains the structure of the SpendWise dashboard.
- `style.css` - Contains the styles and responsive design.
- `script.js` - Contains the JavaScript functionality.
- `README.md` - Provides project documentation.

## 12. Conclusion

Developing SpendWise has helped me understand how JavaScript makes webpages interactive and useful.

I learned how to use variables, arrays, objects, loops, conditional statements, functions, DOM manipulation, and event listeners.

The application can now collect budgeting information, manage multiple expense records, calculate spending, and display updated results directly on the webpage.

This project has improved my understanding of how HTML, CSS, and JavaScript work together to create an interactive web application.
