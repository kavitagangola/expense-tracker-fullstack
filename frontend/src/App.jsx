import { useState, useEffect } from "react";
import { getTransactions } from "./api";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useAuth } from "./context/AuthContext";
import "./App.css";

function App() {
  const { token, user, logout } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [showRegister, setShowRegister] = useState(false);

  const loadTransactions = () => {
    getTransactions().then((res) => setTransactions(res.data));
  };

  useEffect(() => {
    if (token) {
      loadTransactions();
    }
  }, [token]);

  // Not logged in — show Login or Register
  if (!token) {
    return showRegister ? (
      <Register switchToLogin={() => setShowRegister(false)} />
    ) : (
      <Login switchToRegister={() => setShowRegister(true)} />
    );
  }

  // Logged in — show the dashboard
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Expense Tracker</h1>
        <div className="user-info">
          <span>Hi, {user?.name}</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>
      <Summary transactions={transactions} />
      <TransactionForm onAdded={loadTransactions} />
      <TransactionList transactions={transactions} onDeleted={loadTransactions} />
    </div>
  );
}

export default App;