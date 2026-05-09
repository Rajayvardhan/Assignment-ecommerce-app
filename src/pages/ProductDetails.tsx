import { useNavigate, useParams } from "react-router-dom"
import { observer } from "mobx-react-lite"
import productStore from "../store/productStore"
import { useCart } from "../context/CartContext"
import Loader from "../components/Loder"

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { addToCart } = useCart()

  const product = productStore.products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {
    return <Loader />
  }

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1200px",
        margin: "auto",
      }}
    >
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "10px 16px",
          border: "none",
          background: "#111",
          color: "#fff",
          cursor: "pointer",
          borderRadius: "6px",
        }}
      >
        ← Back To Home
      </button>

      {/* PRODUCT SECTION */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* IMAGE */}
        <div
          style={{
            flex: "1",
            minWidth: "300px",
            textAlign: "center",
          }}
        >
          <img
            src={
              product.images?.[0] ||
              "https://via.placeholder.com/400"
            }
            alt={product.title}
            style={{
              width: "100%",
              maxWidth: "400px",
              borderRadius: "12px",
              objectFit: "cover",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
            onError={(e) => {
              e.currentTarget.src =
                "https://via.placeholder.com/400"
            }}
          />
        </div>

        {/* DETAILS */}
        <div
          style={{
            flex: "1",
            minWidth: "300px",
          }}
        >
          <h1
            style={{
              marginBottom: "15px",
              fontSize: "32px",
            }}
          >
            {product.title}
          </h1>

          <p
            style={{
              marginBottom: "20px",
              color: "#555",
              lineHeight: "1.6",
            }}
          >
            {product.description}
          </p>

          <h2
            style={{
              marginBottom: "20px",
              color: "#111",
            }}
          >
            ₹ {product.price}
          </h2>

          <button
            onClick={() => addToCart(product)}
            style={{
              padding: "14px 24px",
              background: "#111",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "8px",
              fontSize: "16px",
              width: "100%",
              maxWidth: "250px",
            }}
          >
            Add To My Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default observer(ProductDetails)