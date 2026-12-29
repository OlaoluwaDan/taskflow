import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import app from "../Firebase";

function Settings() {
  const navigate = useNavigate();
  const auth = getAuth(app);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("taskflow-theme") === "dark";
  });

  const [collapsibleSidebar, setCollapsibleSidebar] = useState(() => {
    return localStorage.getItem("taskflow-collapsible-sidebar") === "true";
  });

  function updateCollapsibleSidebar(enabled) {
    setCollapsibleSidebar(enabled);
    localStorage.setItem("taskflow-collapsible-sidebar", enabled ? "true" : "false");
    window.dispatchEvent(new Event("taskflow-sidebar-preference"));
  }

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("taskflow-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <Layout>
      <div className="settings-page">
        <header className="settings-header">
          <div className="settings-heading-icon">⚙</div>
          <div>
            <p className="settings-eyebrow">PREFERENCES</p>
            <h1>Settings</h1>
            <p>Personalise your TaskFlow workspace.</p>
          </div>
        </header>

        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="settings-section-icon">◐</span>
            <div>
              <h2>Appearance</h2>
              <p>Choose the look that feels right for you.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-copy">
              <span className="settings-option-symbol">{darkMode ? "🌙" : "☀️"}</span>
              <div>
                <h3>{darkMode ? "Dark theme" : "Light theme"}</h3>
                <p>
                  {darkMode
                    ? "A darker workspace that is easier on the eyes."
                    : "A bright, clean workspace for your tasks."}
                </p>
              </div>
            </div>

            <button
              type="button"
              className={`theme-switch${darkMode ? " is-on" : ""}`}
              role="switch"
              aria-checked={darkMode}
              aria-label="Toggle dark theme"
              onClick={() => setDarkMode((current) => !current)}
            >
              <span />
            </button>
          </div>

          <div className="settings-theme-preview">
            <div className={`theme-preview-card ${darkMode ? "preview-dark" : "preview-light"}`}>
              <div className="preview-top"><i /><i /><i /></div>
              <div className="preview-line preview-line-wide" />
              <div className="preview-line" />
              <div className="preview-task"><span /> <b /></div>
            </div>
            <div>
              <strong> {darkMode ? "Dark appearance" : "Light appearance"}</strong>
              <p>Your preference is saved automatically on this device.</p>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="settings-section-icon">☰</span>
            <div>
              <h2>Navigation</h2>
              <p>Choose how the sidebar behaves on larger screens.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-copy">
              <span className="settings-option-symbol">▤</span>
              <div>
                <h3>Collapsible sidebar</h3>
                <p>
                  {collapsibleSidebar
                    ? "The sidebar stays tucked away until you open it on desktop, laptop and large tablets."
                    : "Keep the sidebar visible on desktop, laptop and large tablets."}
                  {" "}Phones and small tablets always use the menu button.
                </p>
              </div>
            </div>
            <button
              type="button"
              className={`theme-switch${collapsibleSidebar ? " is-on" : ""}`}
              role="switch"
              aria-checked={collapsibleSidebar}
              aria-label="Toggle collapsible sidebar"
              onClick={() => updateCollapsibleSidebar(!collapsibleSidebar)}
            >
              <span />
            </button>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <span className="settings-section-icon">♙</span>
            <div>
              <h2>Account</h2>
              <p>Manage your current session.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-copy">
              <span className="settings-option-symbol account-symbol">◎</span>
              <div>
                <h3>Signed-in account</h3>
                <p className="settings-account-email">
                  {auth.currentUser?.email || "Your TaskFlow account"}
                </p>
              </div>
            </div>
            <span className="account-status">Active</span>
          </div>

          <div className="settings-option settings-logout-option">
            <div className="settings-option-copy">
              <span className="settings-option-symbol logout-symbol">↪</span>
              <div>
                <h3>Sign out</h3>
                <p>Sign out of TaskFlow on this device.</p>
              </div>
            </div>
            <button
              type="button"
              className="logout-settings-btn"
              onClick={handleLogout}
            >
              Sign out
            </button>
          </div>
        </section>

        <p className="settings-footer">TaskFlow · Your tasks, organised.</p>
      </div>
    </Layout>
  );
}

export default Settings;
