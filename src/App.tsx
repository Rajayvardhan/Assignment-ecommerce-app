import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./context/CartContext"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AppRoutes from "./routes/AppRoutes"

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <AppRoutes />
        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App