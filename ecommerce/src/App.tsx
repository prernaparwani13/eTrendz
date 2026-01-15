import { Routes, Route } from "react-router-dom"
import { useState } from "react"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import ProductDetails from "./pages/ProductDetails"

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      {/* Content starts exactly below navbar */}
      <main className="pt-16 min-h-screen gradient-hero">
        <div className="max-w-7xl mx-auto px-6">
          <Routes>
            <Route path="/" element={<Home search={search} setSearch={setSearch} />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default App
