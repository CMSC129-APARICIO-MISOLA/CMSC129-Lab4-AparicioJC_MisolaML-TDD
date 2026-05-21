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

module.exports = app;