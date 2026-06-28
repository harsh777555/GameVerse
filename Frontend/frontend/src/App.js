import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Games from "./pages/Games";
import AdminDashboard from "./pages/AdminDashboard";
import AddGame from "./pages/AddGame";
import EditGame from "./pages/EditGame";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute><Home /></ProtectedRoute>
        } />

        <Route path="/games" element={
          <ProtectedRoute><Games /></ProtectedRoute>
        } />

        <Route path="/admin" element={
          <ProtectedRoute><AdminDashboard /></ProtectedRoute>
        } />

        <Route path="/add-game" element={
          <ProtectedRoute><AddGame /></ProtectedRoute>
        } />

        <Route path="/edit-game/:id" element={
          <ProtectedRoute><EditGame /></ProtectedRoute>
        } />

      </Routes>

    </Router>
  );
}

export default App;