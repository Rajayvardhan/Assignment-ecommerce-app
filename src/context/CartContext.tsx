import { createContext, useContext, useState, useEffect } from "react"

type Product = {
  id: number
  title: string
  price: number
  images: string[]
}

type CartItem = Product & { qty: number }

type CartContextType = {
  cart: CartItem[]
  addToCart: (product: Product) => void
  increaseQty: (id: number) => void
  decreaseQty: (id: number) => void
  removeItem: (id: number) => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | null>(null)

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("cart")

    if (saved) {
      setCart(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  // ADD TO CART
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id)

      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty < 5 ? item.qty + 1 : 5,
              }
            : item
        )
      }

      return [...prev, { ...product, qty: 1 }]
    })
  }

  // INCREASE
  const increaseQty = (id: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              qty: item.qty < 5 ? item.qty + 1 : 5,
            }
          : item
      )
    )
  }

  // DECREASE
  const decreaseQty = (id: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                qty: item.qty - 1,
              }
            : item
        )
        .filter((item) => item.qty > 0)
    )
  }

  // REMOVE
  const removeItem = (id: number) => {
    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    )
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  )

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error("useCart must be used inside provider")
  }

  return context
}