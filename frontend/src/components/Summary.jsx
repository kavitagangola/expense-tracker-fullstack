export default function Summary({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="summary-container">
      <div className="summary-card income">
        <span className="summary-label">Total Income</span>
        <span className="summary-value">₹{totalIncome.toFixed(2)}</span>
      </div>
      <div className="summary-card expense">
        <span className="summary-label">Total Expense</span>
        <span className="summary-value">₹{totalExpense.toFixed(2)}</span>
      </div>
      <div className={`summary-card ${balance >= 0 ? "positive" : "negative"}`}>
        <span className="summary-label">Balance</span>
        <span className="summary-value">₹{balance.toFixed(2)}</span>
      </div>
    </div>
  );
}