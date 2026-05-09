import { useState } from "react"
import { useCart } from "../context/CartContext"
import CartDrawer from "./CartDrawer"

const Navbar = () => {
  const { totalItems } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 20px",
          background: "#111",
          color: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <h2 style={{ margin: 0, fontSize: "18px" }}>🛍️ ShopKart</h2>

        <button
          onClick={() => setOpen(true)}
          style={{
            background: "#fff",
            color: "#111",
            border: "none",
            padding: "8px 12px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Cart ({totalItems})
        </button>
      </div>

      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default Navbar