import { useCart } from "../context/CartContext"

const CartDrawer = ({ open, onClose }: any) => {
  const {
    cart,
    totalItems,
    totalPrice,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useCart()

  return (
    <>
      {/* BACKDROP */}
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 999,
          }}
        />
      )}

      {/* DRAWER */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: open ? 0 : "-420px",
          width: "380px",
          height: "100%",
          background: "#fff",
          zIndex: 1000,
          transition: "0.3s ease",
          boxShadow: "-5px 0 20px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            padding: "15px",
            borderBottom: "1px solid #eee",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          🛒 Your Cart ({totalItems})
        </div>

        {/* ITEMS */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "10px",
          }}
        >
          {cart.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                marginTop: "20px",
              }}
            >
              Cart is empty
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "10px",
                  padding: "10px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <img
                  src={item.images?.[0]}
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      margin: 0,
                      fontWeight: "bold",
                    }}
                  >
                    {item.title}
                  </p>

                  <p style={{ margin: "5px 0" }}>
                    ₹ {item.price}
                  </p>

                  {/* QTY CONTROLS */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "8px",
                    }}
                  >
                    <button
                      onClick={() =>
                        decreaseQty(item.id)
                      }
                      style={{
                        width: "28px",
                        height: "28px",
                        border: "none",
                        background: "#eee",
                        cursor: "pointer",
                        borderRadius: "4px",
                      }}
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() =>
                        increaseQty(item.id)
                      }
                      disabled={item.qty >= 5}
                      style={{
                        width: "28px",
                        height: "28px",
                        border: "none",
                        background:
                          item.qty >= 5
                            ? "#ccc"
                            : "#111",
                        color: "#fff",
                        cursor: "pointer",
                        borderRadius: "4px",
                      }}
                    >
                      +
                    </button>

                    <button
                      onClick={() =>
                        removeItem(item.id)
                      }
                      style={{
                        marginLeft: "auto",
                        border: "none",
                        background: "red",
                        color: "#fff",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div
          style={{
            padding: "15px",
            borderTop: "1px solid #eee",
          }}
        >
          <h3>Total: ₹ {totalPrice}</h3>

          <button
            style={{
              width: "100%",
              padding: "12px",
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  )
}

export default CartDrawer