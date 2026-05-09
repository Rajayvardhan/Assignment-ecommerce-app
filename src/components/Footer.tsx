import { useCart } from "../context/CartContext"

const Footer = () => {
  const { totalItems, totalPrice } = useCart()

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "20px",
        background: "#111",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <p style={{ margin: "5px 0" }}>🛍️ Thank you for shopping with us</p>

      <p style={{ margin: "5px 0" }}>
        Items: {totalItems} | Total: ₹ {totalPrice}
      </p>

      <p style={{ fontSize: "12px", color: "#aaa", marginTop: "10px" }}>
        © 2026 ShopKart. All rights reserved.
      </p>
    </div>
  )
}

export default Footer