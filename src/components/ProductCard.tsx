import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

const ProductCard = ({ product }: any) => {
  const { addToCart } = useCart()

  const navigate = useNavigate()

  return (
    <div
      style={{
        border: "1px solid #eee",
        borderRadius: "12px",
        padding: "12px",
        background: "#fff",
        transition: "0.3s",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      {/* PRODUCT IMAGE */}
      <div
        style={{
          overflow: "hidden",
          borderRadius: "10px",
        }}
      >
        <img
          src={
            product.images?.[0] ||
            "https://via.placeholder.com/300"
          }
          alt={product.title}
          onClick={() =>
            navigate(`/product/${product.id}/details`)
          }
          style={{
            width: "100%",
            height: 220,
            objectFit: "cover",
            transition: "0.3s",
          }}
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/300"
          }}
        />
      </div>

      {/* PRODUCT TITLE */}
      <h4
        style={{
          marginTop: "12px",
          marginBottom: "8px",
          fontSize: "16px",
          minHeight: "45px",
        }}
      >
        {product.title}
      </h4>

      {/* PRODUCT PRICE */}
      <p
        style={{
          fontWeight: "bold",
          fontSize: "18px",
          marginBottom: "12px",
        }}
      >
        ₹ {product.price}
      </p>

      {/* BUTTON */}
      <button
        onClick={() => addToCart(product)}
        style={{
          width: "100%",
          padding: "12px",
          border: "none",
          borderRadius: "8px",
          background: "#111",
          color: "#fff",
          cursor: "pointer",
          fontSize: "15px",
          transition: "0.3s",
        }}
      >
        Add To Cart
      </button>
    </div>
  )
}

export default ProductCard