import { useEffect, useState } from "react";
import API from "../../api/api";

function Home() {
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    API.get("/news").then((res) => setNews(res.data));
    API.get("/categories").then((res) => setCategories(res.data));
  }, []);

  const filteredNews = news.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCategory === "" || n.category === selectedCategory)
  );

  return (
    <div className="container-fluid p-0">
      {/* Hero Section */}
      <div
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(90deg, #141E30, #243B55)",
        }}
      >
        <h1 className="fw-bold">Campus News Portal</h1>
        <p className="lead">Stay updated with the latest campus activities</p>
      </div>

      {/* Search & Filter */}
      <div className="container mt-4">
        <div className="row mb-4 align-items-center">
          <div className="col-md-6 mb-2">
            <input
              className="form-control form-control-lg shadow-sm"
              placeholder="🔍 Search news..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-6 mb-2">
            <select
              className="form-select form-select-lg shadow-sm"
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">📂 All Categories</option>
              {categories.map((c) => (
                <option key={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* News Cards */}
        <div className="row">
          {filteredNews.length === 0 ? (
            <div className="text-center text-muted">
              <h5>No news found</h5>
            </div>
          ) : (
            filteredNews.map((n) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={n._id}>
                <div className="card h-100 border-0 shadow-lg">
                  {n.image && (
                    <img
                      src={`https://campus-news-n99n.onrender.com/uploads/${n.image}`}
                      className="card-img-top"
                      style={{ height: "180px", objectFit: "cover" }}
                      alt="news"
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-primary mb-2 align-self-start">
                      {n.category}
                    </span>
                    <h5 className="card-title fw-bold">{n.title}</h5>
                    <p className="card-text text-muted small">
                      {n.description.substring(0, 100)}...
                    </p>
                    <div className="mt-auto">
                      <small className="text-secondary">
                        🗓 {new Date(n.date).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-0">
          © {new Date().getFullYear()} Campus News Portal | Developed for Mini Project
        </p>
      </footer>
    </div>
  );
}

export default Home;
