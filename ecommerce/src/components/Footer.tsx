import { Link } from "react-router-dom"
import { Facebook, Twitter, Instagram, Mail } from "lucide-react"

const Footer = () => {
  return (
    <footer className="gradient-footer text-gray-800 py-8 hover:shadow-lg transition-shadow duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="hover:scale-105 transition-transform duration-200">
            <h3 className="text-xl font-bold mb-4">eTrendz</h3>
            <p className="text-gray-700">
              Your one-stop shop for the latest trends in fashion and lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-700 hover:text-blue-600 hover:scale-125 transition-all duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 hover:scale-125 transition-all duration-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 hover:scale-125 transition-all duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 hover:scale-125 transition-all duration-200">
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-400 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-700">
            © 2023 eTrendz. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-700 hover:text-blue-600 hover:scale-105 transition-all duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
