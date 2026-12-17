import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price}</p>
      <Link to={`/products/${product.id}`}>View Details</Link>
    </article>
  );
}

export default ProductCard;