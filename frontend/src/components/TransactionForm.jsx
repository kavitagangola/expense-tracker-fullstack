import { useState, useEffect } from "react";
import { createTransaction, getCategories } from "../api";

export default function TransactionForm({ onAdded }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    description: "", amount: "", date: "", type: "EXPENSE", categoryId: ""
  });

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTransaction(form);
    setForm({ description: "", amount: "", date: "", type: "EXPENSE", categoryId: "" });
    onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        required
      />
      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        required
      />
      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="EXPENSE">Expense</option>
        <option value="INCOME">Income</option>
      </select>
      <select
        value={form.categoryId}
        onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
        required
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <button type="submit">Add Transaction</button>
    </form>
  );
}