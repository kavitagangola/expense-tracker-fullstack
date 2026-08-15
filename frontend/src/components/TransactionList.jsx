import { deleteTransaction } from "../api";

export default function TransactionList({ transactions, onDeleted }) {
  const handleDelete = async (id) => {
    await deleteTransaction(id);
    onDeleted();
  };

  return (
    <table className="transaction-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{t.date}</td>
            <td>{t.description}</td>
            <td>{t.categoryName}</td>
            <td className={t.type === "EXPENSE" ? "type-expense" : "type-income"}>
              {t.type}
            </td>
            <td>{t.amount}</td>
            <td>
              <button className="delete-btn" onClick={() => handleDelete(t.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}