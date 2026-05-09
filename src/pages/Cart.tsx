import { useCart } from "../context/CartContext"

const Cart = () => {
  const { cart } = useCart()

  return (
    <div>
      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h4>{item.title}</h4>
          <p>₹ {item.price}</p>
          <p>Qty: {item.qty}</p>
        </div>
      ))}
    </div>
  )
}

export default Cart