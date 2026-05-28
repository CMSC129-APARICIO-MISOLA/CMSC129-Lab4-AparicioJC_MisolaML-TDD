const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function apiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

function toExpensePayload(expense) {
  return {
    title: expense.title,
    amount: Number(expense.amount),
    date: expense.date,
    description: expense.description,
  };
}

async function parseSuccessfulJson(response) {
  if (!response.ok) return null;
  return response.json();
}

export async function fetchExpenses() {
  const response = await fetch(apiUrl("/expenses"));
  if (!response.ok) return [];
  return response.json();
}

export async function createExpense(expense) {
  const response = await fetch(apiUrl("/expenses"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toExpensePayload(expense)),
  });

  return parseSuccessfulJson(response);
}

export async function updateExpense(id, expense) {
  const response = await fetch(apiUrl(`/expenses/${id}`), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toExpensePayload(expense)),
  });

  return parseSuccessfulJson(response);
}
