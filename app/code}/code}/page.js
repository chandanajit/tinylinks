async function getStats(code) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${code}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function StatsPage({ params }) {
  const { code } = params;
  const stats = await getStats(code);

  return (
    <div style={{ padding: 30 }}>
      <h1>Stats for: {code}</h1>

      <p><strong>URL:</strong> {stats.url}</p>
      <p><strong>Total Clicks:</strong> {stats.clicks}</p>
      <p><strong>Last Clicked:</strong> {stats.lastClicked || "Never"}</p>

      <a href="/">← Back</a>
    </div>
  );
}
