"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FeedbackForm from "../../components/FeedbackForm";

export default function Dashboard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<"user" | "admin" | null>(null);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [insight, setInsight] = useState<string>("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setRole(payload.role);

      if (payload.role === "admin") {
        fetchFeedbacks(token);
      } else {
        setReady(true);
      }
    } catch {
      localStorage.removeItem("token");
      router.replace("/login");
    }
  }, [router]);

  const fetchFeedbacks = async (token: string) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/feedback`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.status === 401) {
      localStorage.removeItem("token");
      router.replace("/login");
      return;
    }

    const data = await res.json();
    setFeedbacks(Array.isArray(data) ? data : []);
    setReady(true);
  };

  const deleteFeedback = async (id: number) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/feedback/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setFeedbacks((prev) => prev.filter((f) => f.id !== id));
  };

  const generateInsights = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/insights`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.status === 401) {
      localStorage.removeItem("token");
      router.replace("/login");
      return;
    }

    const data = await res.json();
    setInsight(data.summary);
  };

  if (!ready) return <p className="loading">Loading dashboard...</p>;

  return (
    <>
      <main className="page">
        <header className="header">
          <h1>Dashboard</h1>
          <Link href="/logout" className="logout">
            Logout
          </Link>
        </header>

        {/* USER VIEW */}
        {role === "user" && (
          <section className="card">
            <h2>Submit Feedback</h2>
            <FeedbackForm onUnauthorized={() => router.replace("/login")} />
            <p className="note">
              Your feedback is visible only to admins.
            </p>
          </section>
        )}

        {/* ADMIN VIEW */}
        {role === "admin" && (
          <>
            <section className="card">
              <h2>AI-Powered Insights</h2>
              <button className="primaryBtn" onClick={generateInsights}>
                Generate Insights
              </button>

              {insight && (
                <p className="insight">
                  {insight}
                </p>
              )}
            </section>

            <section className="card">
              <h2>All Feedbacks</h2>

              {feedbacks.length === 0 && (
                <p className="empty">No feedback available</p>
              )}

              {feedbacks.map((f) => (
                <div key={f.id} className="feedbackRow">
                  <span className="message">• {f.message}</span>
                  <button
                    className="dangerBtn"
                    onClick={() => deleteFeedback(f.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </section>
          </>
        )}
      </main>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #f4f6fb;
          padding: 32px;
          font-family: Arial, sans-serif;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .logout {
          text-decoration: none;
          font-size: 14px;
          color: #667eea;
        }

        .logout:hover {
          text-decoration: underline;
        }

        .card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 24px;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
        }

        h1 {
          margin: 0;
          font-size: 26px;
        }

        h2 {
          margin-top: 0;
          margin-bottom: 14px;
          font-size: 20px;
        }

        .primaryBtn {
          padding: 10px 18px;
          border-radius: 10px;
          border: none;
          background: #667eea;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .primaryBtn:hover {
          background: #5a6ee6;
        }

        .dangerBtn {
          background: #ff5c5c;
          border: none;
          padding: 6px 12px;
          border-radius: 8px;
          color: white;
          cursor: pointer;
        }

        .dangerBtn:hover {
          background: #e74c3c;
        }

        .feedbackRow {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #eee;
        }

        .feedbackRow:last-child {
          border-bottom: none;
        }

        .message {
          font-size: 14px;
          color: #333;
        }

        .insight {
          margin-top: 14px;
          padding: 12px;
          background: #f1f3ff;
          border-left: 4px solid #667eea;
          font-style: italic;
          border-radius: 8px;
        }

        .note {
          margin-top: 10px;
          font-size: 13px;
          color: #777;
        }

        .empty {
          font-size: 14px;
          color: #888;
        }

        .loading {
          padding: 24px;
          font-size: 16px;
        }
      `}</style>
    </>
  );
}
