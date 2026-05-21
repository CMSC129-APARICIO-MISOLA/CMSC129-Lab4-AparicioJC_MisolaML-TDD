import { useEffect, useState } from "react";

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    date: "",
    description: "",
  });
  const [expandedId, setExpandedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    amount: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    fetch("/expenses")
      .then((res) => res.json())
      .then(setExpenses);
  }, []);

  function handleFormChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit() {
    const res = await fetch("/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.title,
        amount: Number(form.amount),
        date: form.date,
        description: form.description,
      }),
    });

    if (!res.ok) return;

    const created = await res.json();
    setExpenses([...expenses, created]);
    setForm({ title: "", amount: "", date: "", description: "" });
  }

  function handleEditClick(expense) {
    setEditingId(expense.id);
    setEditForm({
      title: expense.title,
      amount: String(expense.amount),
      date: expense.date,
      description: expense.description,
    });
  }

  async function handleEditSave() {
    const res = await fetch(`/expenses/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editForm.title,
        amount: Number(editForm.amount),
        date: editForm.date,
        description: editForm.description,
      }),
    });

    if (!res.ok) return;

    const updated = await res.json();
    setExpenses(expenses.map((expense) => (
      expense.id === editingId ? updated : expense
    )));
    setEditingId(null);
  }

  return (
    <div>
      <h1>Expense Tracker</h1>

      <div>
        <input
          data-testid="expense-title"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleFormChange}
        />
        <input
          data-testid="expense-amount"
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleFormChange}
        />
        <input
          data-testid="expense-date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleFormChange}
        />
        <input
          data-testid="expense-description"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleFormChange}
        />
        <button data-testid="expense-submit-btn" onClick={handleSubmit}>
          Submit
        </button>
      </div>

      <ul data-testid="expense-list">
        {expenses.map((expense) => (
          <li
            key={expense.id}
            data-testid="expense-item"
            onClick={() => setExpandedId(
              expandedId === expense.id ? null : expense.id,
            )}
          >
            {editingId === expense.id ? (
              <div>
                <input
                  data-testid="edit-expense-title"
                  value={editForm.title}
                  onChange={(event) => setEditForm({
                    ...editForm,
                    title: event.target.value,
                  })}
                />
                <input
                  data-testid="edit-expense-amount"
                  type="number"
                  value={editForm.amount}
                  onChange={(event) => setEditForm({
                    ...editForm,
                    amount: event.target.value,
                  })}
                />
                <button
                  data-testid="edit-expense-save-btn"
                  onClick={handleEditSave}
                >
                  Save
                </button>
              </div>
            ) : (
              <div>
                <div>
                  <span>{expense.title}</span>
                  <span> - </span>
                  <span>{expense.amount}</span>
                </div>
                <p
                  data-testid="expense-description-text"
                  style={{
                    display: expandedId === expense.id ? "block" : "none",
                  }}
                >
                  {expense.description}
                </p>
                <button
                  data-testid="expense-edit-btn"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleEditClick(expense);
                  }}
                >
                  Edit
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
