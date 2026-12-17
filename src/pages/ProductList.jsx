import { useSearchParams } from "react-router";
import { fetchProducts } from "../api/productsApi";
import { useFetch } from "../hooks/useFetch";
import ProductCard from "../components/ProductCard";

function ProductList() {
  const { loading, error, data: products } = useFetch(fetchProducts, []);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  }

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error-text">Error: {error}</p>;

  const categories = Array.from(new Set(products.map((p) => p.category))).sort();

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesTitle = product.title
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchesCategory && matchesTitle;
  });

  return (
    <section>
      <h1>Products</h1>

      <div className="filters">
        <label>
          Search title:{" "}
          <input
            type="text"
            value={query}
            placeholder="Search products..."
            onChange={(e) => updateParam("q", e.target.value)}
          />
        </label>

        <label>
          Category:{" "}
          <select
            value={category}
            onChange={(e) => updateParam("category", e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No matching products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;