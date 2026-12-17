import { Link, useNavigate, useParams } from "react-router";
import { fetchProduct } from "../api/productsApi";
import { useFetch } from "../hooks/useFetch";
import { useCartStore } from "../store/cartStore";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const {
    loading,
    error,
    data: product,
  } = useFetch((signal) => fetchProduct(id, signal), [id]);

  if (loading) return <p>Loading product...</p>;

  if (error) {
    return (
      <section>
        <h2>Product not found</h2>
        <p className="error-text">{error}</p>
        <button type="button" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </section>
    );
  }

  const nextId = Number(id) + 1;

  return (
    <section className="product-detail">
      <button type="button" onClick={() => navigate("/products")}>
        Back
      </button>

      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} />
      <p className="muted">Category: {product.category}</p>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>

      <div className="detail-actions">
        <button type="button" onClick={() => addItem(product)}>
          Add to cart
        </button>
        <Link to={`/products/${nextId}`}>Next product</Link>
      </div>
    </section>
  );
}

export default ProductDetail;