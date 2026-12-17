import { Link } from "react-router";

function Home() {
  return (
    <section>
      <h1>Welcome to the Online Shop</h1>
      <p>
        Browse products, filter by title or category, view product details, and
        manage your cart.
      </p>
      <p>
        <Link to="/products">Go to Products</Link>
      </p>
    </section>
  );
}

export default Home;