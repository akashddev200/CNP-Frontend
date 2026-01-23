import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Student Pages
import Home from "./pages/student/Home";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageNews from "./pages/admin/ManageNews";

function App() {
  return (
    <Router>
      {/* Common Navbar for both Student & Admin */}
      <Navbar />

      <Routes>
        {/* Student Routes */}
        <Route path="/" element={<Home />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/categories" element={<ManageCategories />} />
        <Route path="/admin/news" element={<ManageNews />} />
      </Routes>
    </Router>
  );
}

export default App;
