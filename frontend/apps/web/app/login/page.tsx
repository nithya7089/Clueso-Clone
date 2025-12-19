"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  // ✅ CLEAR OLD TOKEN ON LOGIN PAGE LOAD
  useEffect(() => {
    localStorage.removeItem("token");
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [adminCode, setAdminCode] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          role,
          adminCode: role === "admin" ? adminCode : undefined,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok || !data.token) {
      setError(data.message || "Login failed");
      return;
    }

    // ✅ SAVE NEW TOKEN
    localStorage.setItem("token", data.token);
    router.push("/dashboard");
  };

  return (
    <>
      <main className="page">
        <div className="card">
          <h1 className="title">Login</h1>
          <p className="subtitle">Access your account</p>

          {error && <p className="error">{error}</p>}

          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            className="input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {role === "admin" && (
            <input
              className="input"
              placeholder="Admin Code"
              value={adminCode}
              onChange={(e) => setAdminCode(e.target.value)}
            />
          )}

          <button className="button" onClick={login}>
            Login
          </button>

          <Link href="/" className="link">
            ← HomePage
          </Link>
        </div>
      </main>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea, #764ba2);
          font-family: Arial, sans-serif;
        }

        .card {
          background: #ffffff;
          width: 100%;
          max-width: 380px;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: fadeIn 0.6s ease;
        }

        .title {
          margin: 0;
          text-align: center;
          font-size: 26px;
          font-weight: 600;
        }

        .subtitle {
          margin: 0;
          text-align: center;
          font-size: 14px;
          color: #666;
        }

        .input {
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #ddd;
          font-size: 14px;
          outline: none;
          transition: all 0.25s ease;
        }

        .input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
        }

        .button {
          margin-top: 8px;
          padding: 12px;
          background: #667eea;
          color: #ffffff;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .button:hover {
          background: #5a6ee6;
          transform: translateY(-1px);
        }

        .error {
          background: #ffe5e5;
          color: #c0392b;
          padding: 10px;
          border-radius: 8px;
          font-size: 13px;
          text-align: center;
        }

        .link {
          margin-top: 6px;
          text-align: center;
          font-size: 13px;
          color: #667eea;
          text-decoration: none;
        }

        .link:hover {
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
