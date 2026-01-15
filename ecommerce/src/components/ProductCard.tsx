import type { Product } from "../types/product"
import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"
import { ShoppingCart, Plus } from "lucide-react"

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/product/${product.id}`)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <div
      onClick={handleCardClick}
      className="card-vibrant-product rounded-[2rem] flex flex-col h-full cursor-pointer relative group"
    >
      {/* IMAGE WRAPPER */}
      <div className="h-56 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Subtle background glow behind image */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full object-contain z-10 transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Floating Price Badge */}
        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-slate-100">
           <span className="text-indigo-600 font-black text-sm">₹{product.price}</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6 pt-0 flex flex-col flex-1">
        <h3 className="text-slate-800 font-bold text-base leading-snug line-clamp-2 min-h-[44px] group-hover:text-indigo-600 transition-colors duration-300">
          {product.title}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-3">
          {/* Main Action Button */}
          <button
            onClick={handleAddToCart}
            className="btn-card-action flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm"
          >
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </button>
          
          {/* Quick Add Icon Button */}
          <div className="h-11 w-11 flex items-center justify-center rounded-2xl bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
            <Plus size={20} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard