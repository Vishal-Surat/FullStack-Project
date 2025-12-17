import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/verify-email/${token}`
        );

        const text = await res.text();

        if (!res.ok) {
          throw new Error(text || "Verification failed");
        }

        setStatus("success");
        setMessage("Email verified successfully!");
      } catch (err) {
        setStatus("error");
        setMessage("Invalid or expired verification link");
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      {status === "verifying" && <h2>Verifying your email...</h2>}

      {status === "success" && (
        <>
          <h2 style={{ color: "green" }}>{message}</h2>
          <p>You can now login.</p>
          <Link to="/">Go to Login</Link>
        </>
      )}

      {status === "error" && (
        <>
          <h2 style={{ color: "red" }}>{message}</h2>
          <Link to="/register">Register Again</Link>
        </>
      )}
    </div>
  );
};

export default VerifyEmail;
