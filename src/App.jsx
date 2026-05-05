import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AddCrypto from "./pages/AddCrypto";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./utils/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        }/>

        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        }/>

        <Route path="/add" element={
          <ProtectedRoute><AddCrypto /></ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}