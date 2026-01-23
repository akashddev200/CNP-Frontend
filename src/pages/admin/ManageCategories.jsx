import { useEffect, useState } from "react";
import API from "../../api/api";
import { Link } from "react-router-dom";

function ManageCategories() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = () => {
    API.get("/categories").then((res) => setCategories(res.data));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const addCategory = async () => {
    if (!name.trim()) return alert("Please enter a category name");
    setLoading(true);
    await API.post("/categories", { name });
    setName("");
    fetchCategories();
    setLoading(false);
  };

  const deleteCategory = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      await API.delete(`/categories/${id}`);
      fetchCategories();
    }
  };

  return (
    <div className="container-fluid p-0">
      {/* Header */}
      <div
        className="text-white text-center py-4"
        style={{
          background: "linear-gradient(90deg, #232526, #414345)",
        }}
      >
        <h2 className="fw-bold">Manage Categories</h2>
        <p className="mb-0">Create and organize news categories</p>
      </div>

      <div className="container mt-4">
        {/* Back Button */}
        <Link to="/admin/dashboard" className="btn btn-outline-secondary mb-3">
          ← Back to Dashboard
        </Link>

        {/* Add Category Card */}
        <div className="card shadow-lg border-0 mb-4">
          <div className="card-body">
            <h5 className="card-title fw-bold">Add New Category</h5>
            <div className="input-group">
              <input
                className="form-control form-control-lg"
                placeholder="Enter category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <button
                className="btn btn-primary btn-lg"
                onClick={addCategory}
                disabled={loading}
              >
                {loading ? "Adding..." : "Add"}
              </button>
            </div>
          </div>
        </div>

        {/* Category List */}
        <div className="card shadow border-0">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">All Categories</h5>
          </div>
          <ul className="list-group list-group-flush">
            {categories.length === 0 ? (
              <li className="list-group-item text-center text-muted">
                No categories added yet
              </li>
            ) : (
              categories.map((c) => (
                <li
                  key={c._id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span className="fw-semibold">{c.name}</span>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteCategory(c._id)}
                  >
                    🗑 Delete
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-2 mt-5">
        <small>
          Category Management | Campus News Portal © {new Date().getFullYear()}
        </small>
      </footer>
    </div>
  );
}

export default ManageCategories;
