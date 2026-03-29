async function searchProducts(query: string) {
  const res = await fetch(`https://fakestoreapi.com/products`, {
    cache: "no-store",
  });

  const data = await res.json();

  return data.filter((p: any) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; 

  const query = q || "";

  const results = await searchProducts(query);

  return (
    <div>
      <h1>Search Results for "{query}"</h1>

      {results.map((item: any) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
        </div>
      ))}
    </div>
  );
}