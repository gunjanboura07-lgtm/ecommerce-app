import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

function CartItem({ item }) {
  const { removeFromCart } = useContext(CartContext);

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid #ccc",
      padding: "10px"
    }}>
      <div>
        <h4>{item.title}</h4>
        <p>${item.price}</p>
      </div>

      <button onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;