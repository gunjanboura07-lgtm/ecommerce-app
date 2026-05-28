import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div style={{ border: "1px solid gray", padding: 10 }}>
      <img src={product.image} width="100" height="100" />

      <h3>{product.title.slice(0, 20)}</h3>
      <p>${product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button>View</button>
      </Link>
    </div>
  );
}

export default ProductCard;