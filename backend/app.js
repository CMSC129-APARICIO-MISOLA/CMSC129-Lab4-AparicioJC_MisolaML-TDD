const express = require("express");
const { validateAmount, validateTitle } = require("../frontend/src/expenses");

const app = express();
app.use(express.json());

const expenses = [];
let nextId = 1;

function isValidExpense({ title, amount, date }) {
  return validateTitle(title) && validateAmount(amount) && Boolean(date);
}

function createExpense({ title, amount, date, description }) {
  return {
    id: nextId++,
    title,
    amount,
    date,
    description,
  };
}

function findExpenseIndexById(id) {
  return expenses.findIndex((expense) => expense.id === Number(id));
}

function updateExpense(existingExpense, { title, amount, date, description }) {
  return {
    ...existingExpense,
    title,
    amount,
    date,
    description,
  };
}

app.post("/expenses", (req, res) => {
  if (!isValidExpense(req.body)) {
    return res
      .status(400) // 400 means "Bad Request"
      .json({ error: "Invalid expense data" });
  }

  const expense = createExpense(req.body);
  expenses.push(expense);

  return res
    .status(201) // 201 means "Created"
    .json(expense);
});

app.get("/expenses", (req, res) => {
  return res
    .status(200) // 200 means "OK"
    .json(expenses);
});

app.put("/expenses/:id", (req, res) => {
  const expenseIndex = findExpenseIndexById(req.params.id);

  if (expenseIndex === -1) {
    return res.status(404).json({ error: "Expense not found" });
  }

  if (!isValidExpense(req.body)) {
    return res.status(400).json({ error: "Invalid expense data" });
  }

  const updatedExpense = updateExpense(expenses[expenseIndex], req.body);

  expenses[expenseIndex] = updatedExpense;
  return res.status(200).json(updatedExpense);
});

module.exports = app;
