import { useEffect, useState } from "react";
import API from "../../api/api";
import { Link } from "react-router-dom";

function ManageNews() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);

  const fetchAll = () => {
    API.get("/news").then((res) => setNews(res.data));
    API.get("/categories").then((res) => setCategories(res.data));
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const addNews = async () => {
    if (!title || !description || !category) {
      return alert("Please fill all fields");
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    if (image) formData.append("image", image);

    await API.post("/news", formData);
    setTitle("");
    setDescription("");
    setCategory("");
    setImage(null);
    fetchAll();
    setLoading(false);
  };

  const deleteNews = async (id) => {
    if (window.confirm("Are you sure you want to delete this news?")) {
      await API.delete(`/news/${id}`);
      fetchAll();
    }
  };

  return (
    <div className="container-fluid p-0">
      {/* Header */}
      <div
        className="text-white text-center py-4"
        style={{
          background: "linear-gradient(90deg, #1d4350, #a43931)",
        }}
      >
        <h2 className="fw-bold">Manage News</h2>
        <p className="mb-0">Create and manage campus announcements</p>
      </div>

      <div className="container mt-4">
        {/* Back Button */}
        <Link to="/admin/dashboard" className="btn btn-outline-secondary mb-3">
          ← Back to Dashboard
        </Link>

        {/* Add News Form */}
        <div className="card shadow-lg border-0 mb-5">
          <div className="card-header bg-dark text-white">
            <h5 className="mb-0">Add New News</h5>
          </div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Title</label>
                <input
                  className="form-control form-control-lg"
                  placeholder="Enter news title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Category</label>
                <select
                  className="form-select form-select-lg"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Enter detailed news description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="col-md-12">
                <label className="form-label fw-semibold">Upload Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              <div className="col-md-12">
                <button
                  className="btn btn-success btn-lg w-100"
                  onClick={addNews}
                  disabled={loading}
                >
                  {loading ? "Publishing..." : "Publish News"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* News List */}
        <div className="row">
          {news.length === 0 ? (
            <div className="text-center text-muted">
              <h5>No news posted yet</h5>
            </div>
          ) : (
            news.map((n) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={n._id}>
                <div className="card h-100 border-0 shadow-lg">
                  {n.image && (
                    <img
                      src={`http://localhost:5000/uploads/${n.image}`}
                      className="card-img-top"
                      style={{ height: "180px", objectFit: "cover" }}
                      alt="news"
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-warning text-dark mb-2">
                      {n.category}
                    </span>
                    <h5 className="fw-bold">{n.title}</h5>
                    <p className="text-muted small">
                      {n.description.substring(0, 80)}...
                    </p>
                    <div className="mt-auto">
                      <button
                        className="btn btn-outline-danger btn-sm w-100"
                        onClick={() => deleteNews(n._id)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-2 mt-5">
        <small>
          News Management | Campus News Portal © {new Date().getFullYear()}
        </small>
      </footer>
    </div>
  );
}

export default ManageNews;
