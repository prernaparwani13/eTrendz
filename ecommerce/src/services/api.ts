const BASE_URL = "https://fakestoreapi.com"

/* Fetch all products */
export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/products`)
  return res.json()
}

/* Fetch single product by ID */
export const fetchProductById = async (id: number) => {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  return res.json()
}

/* Fetch categories */
export const fetchCategories = async () => {
  const res = await fetch(`${BASE_URL}/products/categories`)
  return res.json()
}
