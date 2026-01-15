import { useEffect, useState } from "react"
import { fetchProducts, fetchCategories } from "../services/api"
import type { Product } from "../types/product"
import ProductCard from "../components/ProductCard"
import CategorySlider from "../components/CategorySlider"
import HeroCarousel from "../components/HeroCarousel"

interface HomeProps {
  search: string
  setSearch: (search: string) => void
}

const Home = ({ search, setSearch }: HomeProps) => {
  const [products, setProducts] = useState<Product[]>([])
   const [,setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    fetchProducts().then(setProducts)
    fetchCategories().then(setCategories)
  }, [])

  const getMatchingCategories = (selectedCategory: string) => {
    switch (selectedCategory) {
      case "fashion":
        return ["men's clothing", "women's clothing"]
      case "beauty":
        return ["jewelery"]
      case "electronics":
        return ["electronics"]
      case "men's clothing":
        return ["men's clothing"]
      case "women's clothing":
        return ["women's clothing"]
      case "jewelery":
        return ["jewelery"]
      default:
        return [selectedCategory]
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchCategory =
      selectedCategory === "all" || getMatchingCategories(selectedCategory).includes(product.category)

    return matchSearch && matchCategory
  })

  return (
    <div className="gradient-hero min-h-screen">
      <CategorySlider selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <HeroCarousel />
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="flex justify-center gap-4">
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-7xl px-4 py-2 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-800 hover:shadow-md transition-shadow duration-200"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 hover:shadow-md transition-shadow duration-200"
          >
            <option value="all">All Categories</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
            <option value="jewelery">Jewellery</option>
            <option value="electronics">Electronics</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 hover:text-blue-600 transition-colors duration-200">
          Featured Products
        </h2>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-3 gap-6 pb-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 hover:text-gray-700 transition-colors duration-200">Product is not available currently.</p>
        )}
      </div>
    </div>
  )
}

export default Home
