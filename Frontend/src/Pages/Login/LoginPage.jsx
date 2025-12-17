import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showResend, setShowResend] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShowResend(false);

    // clear old user
    localStorage.removeItem("user");

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");

        // 👉 Show resend button if not verified
        if (data.message === "Please verify your email first") {
          setShowResend(true);
        }
        return;
      }

      // save user only on success
      localStorage.setItem("user", JSON.stringify(data.user));

      // role-based redirect
      if (data.user.role === "leader") {
        navigate("/leader-dashboard");
      } else {
        navigate("/client-dashboard");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const resendVerification = async () => {
    try {
      await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      alert("Verification email resent. Check your Gmail.");
    } catch {
      alert("Unable to resend email. Try again later.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Email"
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

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* 🔁 RESEND VERIFICATION */}
        {showResend && (
          <button
            type="button"
            onClick={resendVerification}
            style={{
              marginTop: "10px",
              background: "#f59e0b",
            }}
          >
            Resend Verification Email
          </button>
        )}

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
