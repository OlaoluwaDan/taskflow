import { signOut, getAuth } from "firebase/auth";
import { NavLink, useNavigate } from "react-router-dom";
import app from "../Firebase";
import { useTasks } from "../context/TaskContext";

function Sidebar({ onNavigate = () => {} }) {
  const {
    tasks = [],
    completedTasks = [],
    archivedTasks = [],
    recycleBin = [],
  } = useTasks();

  const auth = getAuth(app);
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  const navItems = [
    { to: "/dashboard", label: "Home", icon: "⌂", count: tasks.length, end: true },
    { to: "/calendar", label: "Calendar", icon: "▦" },
    { to: "/completed", label: "Completed", icon: "✓", count: completedTasks.length },
    { to: "/history", label: "History", icon: "◷", count: completedTasks.length },
    { to: "/archive", label: "Archive", icon: "▣", count: archivedTasks.length },
    { to: "/recycle", label: "Recycle Bin", icon: "♲", count: recycleBin.length },
  ];

  return (
    <aside className="sidebar" id="taskflow-sidebar" aria-label="TaskFlow navigation">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">T</div>
        <div><h2>TaskFlow</h2><span>YOUR PERSONAL WORKSPACE</span></div>
      </div>

      <div className="sidebar-label">WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
            onClick={onNavigate}
          >
            <span className="sidebar-link-main">
              <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </span>
            {typeof item.count === "number" && <span className="nav-count">{item.count}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-label">PREFERENCES</div>
        <NavLink to="/settings" onClick={onNavigate} className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}>
          <span className="sidebar-link-main"><span className="sidebar-icon" aria-hidden="true">⚙</span><span>Settings</span></span>
        </NavLink>

        <div className="sidebar-account">
          <div className="sidebar-avatar">{(auth.currentUser?.email?.[0] || "U").toUpperCase()}</div>
          <div className="sidebar-account-text">
            <strong>My account</strong>
            <span title={auth.currentUser?.email || ""}>{auth.currentUser?.email || "Signed in"}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <span aria-hidden="true">↪</span><span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
