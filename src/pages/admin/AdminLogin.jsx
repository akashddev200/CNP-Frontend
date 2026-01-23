import { useState } from "react";
import API from "../../api/api";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { username, password });
      if (res.data.success) {
        navigate("/admin/dashboard");
      }
    } catch {
      alert("❌ Invalid credentials. Try admin / admin123");
    }
    setLoading(false);
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #1f4037, #99f2c8)",
      }}
    >
      <div className="col-md-4 col-sm-8">
        <div className="card border-0 shadow-lg">
          <div
            className="card-header text-white text-center"
            style={{
              background: "linear-gradient(90deg, #141E30, #243B55)",
            }}
          >
            <h3 className="fw-bold mb-0">Admin Login</h3>
            <small>Campus News Portal</small>
          </div>

          <div className="card-body p-4">
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Enter username"
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Enter password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                className="btn btn-dark btn-lg w-100"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>

          <div className="card-footer text-center text-muted">
            <small>
              Default Credentials → <b>admin / admin123</b>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
