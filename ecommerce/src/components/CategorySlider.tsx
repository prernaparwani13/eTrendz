interface CategorySliderProps {
  selectedCategory: string
  setSelectedCategory: (category: string) => void
}

const categories = [
  "Everything Store",
  "Essentials",
  "Mobiles",
  "Fashion",
  "Electronics",
  "Groceries",
  "Furniture",
  "Beauty",
]

const CategorySlider = ({ selectedCategory, setSelectedCategory }: CategorySliderProps) => {
  return (
    <div className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-3 flex gap-6 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat === "Everything Store" ? "all" : cat.toLowerCase())}
            className={`whitespace-nowrap text-sm font-medium hover:text-blue-600 ${
              (selectedCategory === "all" && cat === "Everything Store") ||
              selectedCategory === cat.toLowerCase()
                ? "text-blue-600"
                : "text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategorySlider
