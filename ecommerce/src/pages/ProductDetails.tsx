import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { fetchProductById } from "../services/api"
import type { Product } from "../types/product"
import { useCart } from "../context/CartContext"

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const { addToCart } = useCart()

  useEffect(() => {
    if (id) {
      fetchProductById(Number(id)).then(setProduct)
    }
  }, [id])

  if (!product) {
    return (
      <div className="flex justify-center items-center h-60 text-lg">
        Loading product...
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Product Image */}
      <div className="flex justify-center items-center border rounded-lg p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-96 object-contain"
        />
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-lg">
              ⭐ {product.rating.rate}
            </span>
            <span className="text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>
        )}

        <p className="text-gray-600 mb-6 leading-relaxed">
          {product.description}
        </p>

        <p className="text-2xl font-semibold text-green-600 mb-6">
          ₹ {product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 active:scale-95 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductDetails
