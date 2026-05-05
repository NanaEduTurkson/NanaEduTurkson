import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    API.get("/auth/profile").then(res => setUser(res.data));
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}