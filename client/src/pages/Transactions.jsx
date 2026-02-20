import { useEffect, useState } from "react";
import axios from "../services/axiosInstance";
import Layout from "../components/Layout";
import Background from "../components/Background";
import GlassCard from "../components/GlassCard";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    category: "",
    amount: "",
    type: "expense",
  });

  const fetchTransactions = () => {
    axios.get("/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/transactions", {
      ...form,
      amount: Number(form.amount),
    });

    setForm({ category: "", amount: "", type: "expense" });
    fetchTransactions();
  };

  return (
    <>
      <Background />
      <Layout>
        <h2 className="text-3xl font-semibold mb-8">Transactions</h2>

        <GlassCard>
          <form onSubmit={handleSubmit} className="flex gap-4 mb-6">
            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className="px-3 py-2 rounded bg-white/10 text-white"
            />

            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
              className="px-3 py-2 rounded bg-white/10 text-white"
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className="px-3 py-2 rounded bg-white/10 text-white"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button className="bg-indigo-600 px-4 py-2 rounded">
              Add
            </button>
          </form>

          <table className="w-full text-left">
            <thead className="border-b border-white/10 text-gray-400">
              <tr>
                <th className="py-3">Category</th>
                <th>Amount</th>
                <th>Type</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} className="border-b border-white/10">
                  <td className="py-3">{t.category}</td>
                  <td>₹ {t.amount}</td>
                  <td
                    className={
                      t.type === "income"
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  >
                    {t.type}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </Layout>
    </>
  );
}