import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { getAuth } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";
import app, { googleProvider } from "../Firebase";
const auth = getAuth(app);

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    setError("");

    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/dashboard");
    } catch (error) {
      setError("Incorrect email or password.");
    }
  }

  async function handleGoogleLogin() {
  setError("");

  try {
    await signInWithPopup(auth, googleProvider);
    navigate("/dashboard");
  } catch (error) {
    console.error("Google sign-in failed:", error);
    setError("Google sign-in failed. Please try again.");
  }
}

  return (
    <Layout>
      <div className="auth-container">
  <div className="auth-logo">
    📝
  </div>

  <h1>Welcome back!</h1>

  <p className="auth-subtitle">
    Sign in to continue to TaskFlow.
  </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <div className="auth-divider">
  <span>OR</span>
</div>
        
        <button
  type="button"
  onClick={handleGoogleLogin}
  className="google-login-btn"
>
  🔵 Continue with Google
</button>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <p>
          Don't have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </Layout>
  );
}

export default Login;