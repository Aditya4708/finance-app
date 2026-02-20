import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../services/axiosInstance";

export default function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    axios
      .get("/transactions")
      .then(() => setIsAuth(true))
      .catch(() => setIsAuth(false));
  }, []);

  if (isAuth === null) return <div className="p-10 text-white">Loading...</div>;

  return isAuth ? children : <Navigate to="/" />;
}