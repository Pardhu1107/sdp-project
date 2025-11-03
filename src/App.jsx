import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home"); // home, signup, signin, dashboard
  const [role, setRole] = useState(""); // user or admin
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  // State to manage the view inside the dashboard
  const [dashboardView, setDashboardView] = useState("main"); // main or specific-data (e.g., 'resources', 'counselors')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill all fields!");
      return;
    }
    // NOTE: In a real app, you would send this data to a backend for user creation
    alert("Signup successful! Please Sign In now.");
    setPage("signin");
  };

  const handleSignin = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || !role) {
      alert("Enter all fields & select role.");
      return;
    }
    // NOTE: In a real app, you would verify credentials and role with a backend
    setPage("dashboard");
    setDashboardView("main"); // Reset dashboard view on sign-in
  };

  const handleLogout = () => {
    setFormData({ email: "", password: "", name: "" });
    setRole("");
    setPage("home");
    setDashboardView("main"); // Reset dashboard view on logout
  };

  // Handler for card clicks
  const handleCardClick = (view) => {
    setDashboardView(view);
  };

  // Function to render the detailed data view
  const renderDataView = () => {
    if (dashboardView === "main") return null;

    const data = {
      // Admin Data
      resources: { title: "📚 Resource Management", items: ["Upload new guides (PDF, Video)", "Edit existing articles", "Review user-submitted content"] },
      counselors: { title: "👩‍🏫 Counselor Roster", items: ["View all active counselors", "Assign students to mentors", "Update counselor profiles"] },
      analytics: { title: "📊 Platform Analytics", items: ["User Signups (Last 7 Days): 150", "Most Viewed Resource: Career Path Guide", "Active Counseling Sessions: 45"] },
      // User Data
      careerPaths: { title: "💼 Trending Career Paths", items: ["Software Engineer (High Demand)", "Data Analyst (Steady Growth)", "Digital Marketing Specialist (Remote Opportunities)"] },
      counselingSessions: { title: "📅 Scheduled Sessions", items: ["Mathieu L. (Tues, 10 AM) - *Topic: Interview Prep*", "Dr. Chen (Thurs, 2 PM) - *Topic: Further Education*", "New Session - *Book Now*"] },
      userResources: { title: "📖 Popular Resources", items: ["CV Writing 101 Guide", "Tech Industry Salary Report", "Student Success Stories - *Watch Video*"] },
    };

    const viewKey = role === 'admin' 
        ? (dashboardView === 'Resources' ? 'resources' : dashboardView === 'Counselors' ? 'counselors' : dashboardView === 'Analytics' ? 'analytics' : '')
        : (dashboardView === 'Career Paths' ? 'careerPaths' : dashboardView === 'Counseling Sessions' ? 'counselingSessions' : dashboardView === 'Resources' ? 'userResources' : '');

    const currentData = data[viewKey] || { title: "Data View", items: ["No specific data available for this section."] };

    return (
      <div className="data-view">
        <button className="back-btn" onClick={() => setDashboardView("main")}>
          ← Back to Dashboard
        </button>
        <h3>{currentData.title}</h3>
        <ul>
          {currentData.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  };


  return (
    <div className="App">
      <nav className="navbar">
        <h1>Career Guidance & Counseling</h1>
        <div>
          {page === "home" && (
            <>
              <button onClick={() => setPage("signin")}>Sign In</button>
              <button onClick={() => setPage("signup")} className="signup-btn">
                Sign Up
              </button>
            </>
          )}
          {page === "dashboard" && (
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          )}
        </div>
      </nav>

      {/* ---------------- HOME PAGE ---------------- */}
      {page === "home" && (
        <header className="hero">
          <h2>Your Career, Our Guidance</h2>
          <p>
            Explore career paths, connect with expert counselors, and take control of your future.
          </p>
          <button onClick={() => setPage("signup")}>Get Started</button>
        </header>
      )}

      {/* ---------------- SIGN UP PAGE ---------------- */}
      {page === "signup" && (
        <div className="auth-container">
          <h2>Create Your Account</h2>
          <form onSubmit={handleSignup}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <button type="submit">Sign Up</button>
          </form>
          <p>
            Already have an account?{" "}
            <span onClick={() => setPage("signin")}>Sign In</span>
          </p>
        </div>
      )}

      {/* ---------------- SIGN IN PAGE ---------------- */}
      {page === "signin" && (
        <div className="auth-container">
          <h2>Sign In to Your Account</h2>
          <form onSubmit={handleSignin}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
            <label>
              Select Role:
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">-- Choose Role --</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <button type="submit">Sign In</button>
          </form>
          <p>
            Don't have an account?{" "}
            <span onClick={() => setPage("signup")}>Sign Up</span>
          </p>
        </div>
      )}

      {/* ---------------- DASHBOARD ---------------- */}
      {page === "dashboard" && (
        <div className="dashboard-container">
          {dashboardView === "main" ? (
            // Main Dashboard View (shows cards)
            role === "admin" ? (
              <>
                <h2>Welcome, Admin 👩‍💼</h2>
                <p>
                  Manage career resources, assign counsellors, and track student engagement.
                </p>
                <div className="cards">
                  <div className="card" onClick={() => handleCardClick("Resources")}>
                    <h3>📚 Resources</h3>
                    <p>Add or update career guides and articles.</p>
                  </div>
                  <div className="card" onClick={() => handleCardClick("Counselors")}>
                    <h3>👩‍🏫 Counselors</h3>
                    <p>Connect students with professional mentors.</p>
                  </div>
                  <div className="card" onClick={() => handleCardClick("Analytics")}>
                    <h3>📊 Analytics</h3>
                    <p>Track user engagement and platform insights.</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h2>Welcome, Student 🎓</h2>
                <p>
                  Explore career paths, get counseling, and make informed decisions.
                </p>
                <div className="cards">
                  <div className="card" onClick={() => handleCardClick("Career Paths")}>
                    <h3>💼 Career Paths</h3>
                    <p>Discover career opportunities tailored to your interests.</p>
                  </div>
                  <div className="card" onClick={() => handleCardClick("Counseling Sessions")}>
                    <h3>📅 Counseling Sessions</h3>
                    <p>Schedule one-on-one mentorship with career experts.</p>
                  </div>
                  <div className="card" onClick={() => handleCardClick("Resources")}>
                    <h3>📖 Resources</h3>
                    <p>Read guides, tips, and success stories from professionals.</p>
                  </div>
                </div>
              </>
            )
          ) : (
            // Detailed Data View
            renderDataView()
          )}
        </div>
      )}

      {/* ---------------- FOOTER ---------------- */}
      <footer>
        <p>© 2025 Career Guidance Platform | Designed with ❤️ for Students</p>
      </footer>
    </div>
  );
}

export default App;