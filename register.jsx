import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import Layout from "../components/Layout";
import app from "../Firebase";

const auth = getAuth(app);

function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    setError("");

    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <Layout>
      <div className="auth-container">
        <div className="auth-logo">
  📝
</div>

<h1>Create your account</h1>

<p className="auth-subtitle">
  Join TaskFlow and start managing your tasks.
</p>

        <form onSubmit={handleRegister}>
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
            Create Account
          </button>
        </form>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </Layout>
  );
}

export default Register;