import { useCart } from "../context/CartContext"
import { Trash2 } from "lucide-react"

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart()

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-8">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <p className="text-gray-500 mt-4">Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        <button
          onClick={clearCart}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 object-contain"
            />

            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-gray-600">₹{item.price}</p>
              <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
            </div>

            <div className="text-right">
              <p className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:text-red-800 mt-2"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">Total:</span>
          <span className="text-lg font-bold">₹{totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}

export default Cart
