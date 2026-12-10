let expenses = JSON.parse(
    localStorage.getItem("expenses")
) || [];

function addExpense() {

    let title = document.getElementById("title").value.trim();
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;

    if (title === "" || amount <= 0 || !category) {
        alert("Please fill all fields correctly!");
        return;
    }

    let expense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    saveData();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";

    displayExpenses();
}

function deleteExpense(id) {

    expenses = expenses.filter(
        expense => expense.id !== id
    );

    saveData();
    displayExpenses();
}

function saveData() {
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

function displayExpenses() {

    let list = document.getElementById("expenseList");
    let total = document.getElementById("total");
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    let filteredExpenses = filter === "All"
        ? expenses
        : expenses.filter(
            expense => expense.category === filter
        );

    let totalAmount = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    total.innerText = "₹" + totalAmount.toLocaleString("en-IN");

    if (filteredExpenses.length === 0) {
        list.innerHTML =
            '<p class="empty">No expenses found.</p>';
        return;
    }

    filteredExpenses.forEach(expense => {

        list.innerHTML += `
            <div class="expense-item">

                <div>
                    <h4>${escapeHTML(expense.title)}</h4>
                    <span class="category">
                        ${escapeHTML(expense.category)}
                    </span>
                </div>

                <div>
                    <p class="amount">
                        ₹${expense.amount.toLocaleString("en-IN")}
                    </p>

                    <button class="delete-btn"
                        onclick="deleteExpense(${expense.id})">
                        Delete
                    </button>
                </div>

            </div>
        `;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

displayExpenses();

function clearExpenses() {
    let confirmDelete = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (confirmDelete) {
        localStorage.removeItem("expenses");
        expenses = [];
        displayExpenses();
    }
}