import type { ReactNode } from "react"

export interface Product {
  rating: any
  description: ReactNode
  id: number
  title: string
  price: number
  image: string
  category: string
}
