function CheckoutPage() {
  const placeOrder = () => {
    alert("Order Placed Successfully");
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default CheckoutPage;