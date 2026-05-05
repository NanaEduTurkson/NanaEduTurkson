import { useState } from "react";
import API from "../../services/api";

export default function AddCrypto() {
  const [form, setForm] = useState({
    name: "", symbol: "", price: "", image: "", change24h: ""
  });

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/crypto", form);
    alert("Crypto added");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Symbol" onChange={e => setForm({...form, symbol: e.target.value})}/>
      <input placeholder="Price" onChange={e => setForm({...form, price: e.target.value})}/>
      <input placeholder="Image URL" onChange={e => setForm({...form, image: e.target.value})}/>
      <input placeholder="24h Change" onChange={e => setForm({...form, change24h: e.target.value})}/>
      <button>Add Crypto</button>
    </form>
  );
}