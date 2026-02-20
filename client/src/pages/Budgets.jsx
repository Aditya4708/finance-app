import { useEffect, useState } from "react";
import axios from "../services/axiosInstance";
import Layout from "../components/Layout";
import { toast } from "sonner";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("/budgets").then((res) => setBudgets(res.data));
    axios.get("/transactions").then((res) =>
      setTransactions(res.data)
    );
  }, []);

  return (
    <Layout>
      <h2 className="text-2xl font-semibold mb-6">
        Budgets
      </h2>

      {budgets.map((b) => {
        const spent = transactions
          .filter((t) => t.category === b.category)
          .reduce((sum, t) => sum + t.amount, 0);

        const percent = (spent / b.limit) * 100;

        if (percent >= 90)
          toast.warning(
            `You reached 90% of ${b.category} budget`
          );

        return (
          <div
            key={b._id}
            className="bg-white p-6 mb-4 rounded shadow"
          >
            <p className="font-medium">{b.category}</p>
            <div className="w-full bg-gray-200 h-3 rounded mt-2">
              <div
                className="bg-indigo-600 h-3 rounded"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 text-sm">
              ₹ {spent} / ₹ {b.limit}
            </p>
          </div>
        );
      })}
    </Layout>
  );
}