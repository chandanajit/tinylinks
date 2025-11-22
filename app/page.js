"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadLinks() {
    const res = await fetch("/api/links");
    const data = await res.json();
    setLinks(data);
  }

  useEffect(() => {
    loadLinks();
  }, []);

  async function createLink(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, code }),
    });

    if (!res.ok) {
      const msg = await res.text();
      setError(msg);
      setLoading(false);
      return;
    }

    setUrl("");
    setCode("");
    await loadLinks();
    setLoading(false);
  }

  async function deleteLink(code) {
    await fetch(`/api/links/${code}`, { method: "DELETE" });
    loadLinks();
  }

  return (
    <div style={{ padding: 30, maxWidth: 600, margin: "auto" }}>
      <h1>TinyLink Dashboard</h1>

      <form onSubmit={createLink} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Enter long URL"
          value={url}
          required
          onChange={(e) => setUrl(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <input
          type="text"
          placeholder="Custom code (optional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <button disabled={loading} style={{ padding: 10 }}>
          {loading ? "Saving..." : "Create"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <h2>Your Links</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Code</th>
            <th>URL</th>
            <th>Clicks</th>
            <th>Last Click</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {links.map((l) => (
            <tr key={l.code}>
              <td>
                <a href={`/code/${l.code}`}>{l.code}</a>
              </td>
              <td style={{ maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {l.url}
              </td>
              <td>{l.clicks}</td>
              <td>{l.lastClicked ? new Date(l.lastClicked).toLocaleString() : "-"}</td>
              <td>
                <button onClick={() => deleteLink(l.code)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
