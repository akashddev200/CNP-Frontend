import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="container-fluid p-0">
      {/* Header */}
      <div
        className="text-white text-center py-4"
        style={{
          background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
        }}
      >
        <h1 className="fw-bold">Admin Dashboard</h1>
        <p className="mb-0">Manage your Campus News Portal easily</p>
      </div>

      {/* Cards Section */}
      <div className="container mt-5">
        <div className="row g-4">

          {/* Manage Categories */}
          <div className="col-md-6">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <div className="display-4 mb-3">📂</div>
                <h4 className="card-title fw-bold">Manage Categories</h4>
                <p className="card-text text-muted">
                  Add, view, and delete news categories for better organization.
                </p>
                <Link
                  to="/admin/categories"
                  className="btn btn-primary btn-lg w-100"
                >
                  Go to Categories
                </Link>
              </div>
            </div>
          </div>

          {/* Manage News */}
          <div className="col-md-6">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <div className="display-4 mb-3">📰</div>
                <h4 className="card-title fw-bold">Manage News</h4>
                <p className="card-text text-muted">
                  Publish, update, and delete campus news with images.
                </p>
                <Link
                  to="/admin/news"
                  className="btn btn-success btn-lg w-100"
                >
                  Go to News
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Info Section */}
        <div className="alert alert-info text-center mt-5 shadow-sm">
          <strong>Tip:</strong> First create categories, then add news under them.
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <small>
          Admin Panel | Campus News Portal © {new Date().getFullYear()}
        </small>
      </footer>
    </div>
  );
}

export default AdminDashboard;
