import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsible, setCollapsible] = useState(() =>
    localStorage.getItem("taskflow-collapsible-sidebar") === "true"
  );

  useEffect(() => {
    const syncPreference = () => {
      setCollapsible(localStorage.getItem("taskflow-collapsible-sidebar") === "true");
    };
    window.addEventListener("storage", syncPreference);
    window.addEventListener("taskflow-sidebar-preference", syncPreference);
    return () => {
      window.removeEventListener("storage", syncPreference);
      window.removeEventListener("taskflow-sidebar-preference", syncPreference);
    };
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [sidebarOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={`layout${collapsible ? " sidebar-collapsible" : ""}${sidebarOpen ? " sidebar-open" : ""}`}>
      <button
        type="button"
        className="sidebar-menu-toggle"
        aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={sidebarOpen}
        aria-controls="taskflow-sidebar"
        onClick={() => setSidebarOpen((open) => !open)}
      >
        <span aria-hidden="true">{sidebarOpen ? "✕" : "☰"}</span>
        <span className="sidebar-menu-toggle-label">Menu</span>
      </button>

      <button
        type="button"
        className={`sidebar-backdrop${sidebarOpen ? " is-visible" : ""}`}
        aria-label="Close navigation menu"
        tabIndex={sidebarOpen ? 0 : -1}
        onClick={closeSidebar}
      />

      <Sidebar onNavigate={closeSidebar} />

      <main className="content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
