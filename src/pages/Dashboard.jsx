import { useEffect, useState } from "react";
import API from "../../services/api";
import CryptoCard from "../components/CryptoCard";

export default function Dashboard() {
  const [crypto, setCrypto] = useState([]);

  useEffect(() => {
    API.get("/crypto").then(res => setCrypto(res.data));
  }, []);

  return (
    <div>
      <h2>All Cryptocurrencies</h2>
      {crypto.map(c => <CryptoCard key={c._id} coin={c} />)}
    </div>
  );
}