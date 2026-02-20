import { useEffect, useState } from "react";
import axios from "../services/axiosInstance";
import Layout from "../components/Layout";
import Background from "../components/Background";
import GlassCard from "../components/GlassCard";
import CountUp from "react-countup";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.log(err));
  }, []);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <>
      <Background />
      <Layout>
        <h2 className="text-3xl font-semibold mb-10">Dashboard</h2>

        <div className="grid grid-cols-3 gap-8 mb-12">
          <GlassCard>
            <p className="text-gray-400">Income</p>
            <h3 className="text-3xl font-bold text-green-400 mt-2">
              ₹ <CountUp end={income} duration={1.2} />
            </h3>
          </GlassCard>

          <GlassCard>
            <p className="text-gray-400">Expense</p>
            <h3 className="text-3xl font-bold text-red-400 mt-2">
              ₹ <CountUp end={expense} duration={1.2} />
            </h3>
          </GlassCard>

          <GlassCard>
            <p className="text-gray-400">Balance</p>
            <h3 className="text-3xl font-bold text-indigo-400 mt-2">
              ₹ <CountUp end={balance} duration={1.2} />
            </h3>
          </GlassCard>
        </div>

        <GlassCard>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={transactions}>
              <XAxis dataKey="category" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#6366F1"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </Layout>
    </>
  );
}