const express = require("express");
const { validateAmount, validateTitle } = require("../frontend/src/expenses");

const app = express();
app.use(express.json());

const expenses = [];
let nextId = 1;

app.post("/expenses", (req, res) => {
  const { title, amount, date, description } = req.body;

  if (!validateTitle(title) || !validateAmount(amount) || !date) {
    return res
      .status(400)
      .json({ error: "Invalid expense data" });
  }

  const expense = {
    id: nextId++,
    title,
    amount,
    date,
    description,
  };

  expenses.push(expense);
  return res
    .status(201)
    .json(expense);
});

app.get("/expenses", (req, res) => {
  return res
    .status(200)
    .json(expenses);
});

module.exports = app;