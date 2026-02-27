import React, { useEffect, useState } from "react";
import { addExpense, getExpenses, addIncome, getIncome, groupByMonth, deleteRecord, updateRecord } from "../utils/expenses";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { auth } from "../firebase";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard({ user }) {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", type: "expense" });

  
  // Load user data
  useEffect(() => {
    const fetchData = async () => {
      const exp = await getExpenses(user.uid);
      const inc = await getIncome(user.uid);
      setExpenses(exp);
      setIncome(inc);
    };
    fetchData();
  }, [user]);

  const handleDelete = async (collectionName, id) => {
  await deleteRecord(user.uid, collectionName, id);
  const exp = await getExpenses(user.uid);
  const inc = await getIncome(user.uid);
  setExpenses(exp);
  setIncome(inc);
};

const handleEdit = (collectionName, record) => {
  setForm({
    title: record.title,
    amount: record.amount,
    type: collectionName === "expenses" ? "expense" : "income",
    id: record.id // save id for update
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  if (!form.title || !form.amount) return;

  const newEntry = { title: form.title, amount: parseFloat(form.amount), date: new Date() };

  if (form.id) {
    // Update existing record
    await updateRecord(user.uid, form.type === "expense" ? "expenses" : "income", form.id, newEntry);
    setForm({ title: "", amount: "", type: "expense" });
  } else {
    // Add new record
    if (form.type === "expense") {
      await addExpense(user.uid, newEntry);
    } else {
      await addIncome(user.uid, newEntry);
    }
  }

  const exp = await getExpenses(user.uid);
  const inc = await getIncome(user.uid);
  setExpenses(exp);
  setIncome(inc);
};

  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const totalIncome = income.reduce((acc, i) => acc + i.amount, 0);

  // Monthly data for charts
  const monthlyExpenses = groupByMonth(expenses);
  const monthlyIncome = groupByMonth(income);
  const months = Object.keys(monthlyExpenses).length ? Object.keys(monthlyExpenses) : Object.keys(monthlyIncome);
  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Expenses",
        data: months.map(m => monthlyExpenses[m] || 0),
        backgroundColor: "rgba(255, 99, 132, 0.6)"
      },
      {
        label: "Income",
        data: months.map(m => monthlyIncome[m] || 0),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  const handleLogout = async () => {
    await auth.signOut();
    window.location.reload();
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Welcome, {user.name}</h2>
        <button
          onClick={handleLogout}
          style={{ padding: "5px 10px", cursor: "pointer", borderRadius: 5, border: "none", background: "#f44336", color: "white" }}
        >
          Logout
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 20 }}>
        <div>Total Income: ${totalIncome.toFixed(2)}</div>
        <div>Total Expenses: ${totalExpenses.toFixed(2)}</div>
        <div>Balance: ${(totalIncome - totalExpenses).toFixed(2)}</div>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ flex: 2, padding: 5 }}
        />
        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          style={{ flex: 1, padding: 5 }}
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          style={{ flex: 1, padding: 5 }}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button type="submit" style={{ flex: 1, padding: 5, background: "#4CAF50", color: "white", border: "none", borderRadius: 5 }}>
          Add
        </button>
      </form>

      <h3 style={{ marginTop: 30 }}>Monthly Overview</h3>
      {months.length > 0 ? <Bar data={chartData} /> : <p>No data yet.</p>}

      <div style={{ marginTop: 30, display: "flex", gap: 50 }}>
        <div style={{ flex: 1 }}>
          <h4>Expenses</h4>
          
     <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
  {expenses.map((e) => (
    <li
      key={e.id}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 12px",
        marginBottom: 6,
        borderRadius: 5,
        background: "#f5f5f5",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <span style={{ fontWeight: 500 }}>{e.title} - ${e.amount.toFixed(2)}</span>
      <div>
        <button
          onClick={() => handleEdit("expenses", e)}
          style={{
            marginRight: 6,
            padding: "4px 8px",
            background: "#FFA500",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseOver={(e) => e.target.style.opacity = 0.8}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete("expenses", e.id)}
          style={{
            padding: "4px 8px",
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseOver={(e) => e.target.style.opacity = 0.8}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>
          
        </div>
        <div style={{ flex: 1 }}>
          <h4>Income</h4>
    <ul style={{ listStyle: "none", padding: 0, marginTop: 10 }}>
  {income.map((i) => (
    <li
      key={i.id}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 12px",
        marginBottom: 6,
        borderRadius: 5,
        background: "#e0f7fa", // light blue for income
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <span style={{ fontWeight: 500 }}>{i.title} - ${i.amount.toFixed(2)}</span>
      <div>
        <button
          onClick={() => handleEdit("income", i)}
          style={{
            marginRight: 6,
            padding: "4px 8px",
            background: "#00796b", // teal edit button
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            transition: "0.2s"
          }}
          onMouseOver={(e) => e.target.style.opacity = 0.8}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete("income", i.id)}
          style={{
            padding: "4px 8px",
            background: "#d32f2f", // red delete button
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            transition: "0.2s"
          }}
          onMouseOver={(e) => e.target.style.opacity = 0.8}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>
        </div>
      </div>
    </div>
  );
}