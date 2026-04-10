const API_BASE = `http://${process.env.API_URL || 'backend'}:${process.env.API_PORT || '8080'}`;

export default async function BookReadOnlyPage() {
  const response = await fetch(`${API_BASE}/books`, {
    cache: 'no-store',
  });

  const books = await response.json();

  return (
    <div>
      <h1>Books</h1>
      {books.map((b) => (
        <div key={b.isbn}>
          {b.title} ({b.inventory})
        </div>
      ))}
    </div>
  );
}
