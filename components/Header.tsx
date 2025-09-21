'use client'

import { useState } from 'react'
import { Search, ShoppingCart, User, Menu, X, Camera, Sparkles } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartCount] = useState(3) // This would come from context/state management

  return (
    <header className="bg-craft-accent text-white sticky top-0 z-50 shadow-lg">
      {/* Top Bar */}
      <div className="bg-indian-maroon py-1 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>🇮🇳</span>
            <span>हिंदी</span>
            <span>|</span>
            <span>India</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Hello, Artisan</span>
            <span>|</span>
            <span>Seller Dashboard</span>
            <span>|</span>
            <span>Orders & Returns</span>
            <span>|</span>
            <span>Support</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              className="lg:hidden mr-4"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-2xl font-bold text-craft-secondary flex items-center space-x-2">
              <Sparkles className="w-6 h-6" />
              <span>CraftSpace India</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="flex w-full">
              <select className="bg-gray-100 text-gray-800 px-3 py-2 rounded-l-md border-r border-gray-300 focus:outline-none">
                <option>All Categories</option>
                <option>Paintings</option>
                <option>Jewelry</option>
                <option>Textiles</option>
                <option>Home Decor</option>
                <option>Pottery</option>
                <option>Metalwork</option>
              </select>
              <input
                type="text"
                placeholder="Search Indian art & crafts..."
                className="flex-1 px-4 py-2 text-gray-800 focus:outline-none"
              />
              <button className="bg-craft-primary hover:bg-indian-saffron px-6 py-2 rounded-r-md transition-colors">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex flex-col text-sm">
              <span className="text-xs text-gray-300">Deliver to</span>
              <span className="font-semibold">India</span>
            </div>
            
            <div className="hidden lg:flex flex-col text-sm">
              <span className="text-xs text-gray-300">Hello, Artisan</span>
              <span className="font-semibold">Account & Lists</span>
            </div>
            
            <div className="hidden lg:flex flex-col text-sm">
              <span className="text-xs text-gray-300">Returns</span>
              <span className="font-semibold">& Orders</span>
            </div>
            
            {/* AI Wall Styling Button */}
            <button 
              onClick={() => document.getElementById('ai-wall-styling')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden md:flex items-center space-x-2 bg-craft-primary hover:bg-indian-saffron text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              <Camera size={20} />
              <span className="text-sm font-medium">AI Wall Styling</span>
            </button>
            
            <div className="relative">
              <button className="flex items-center space-x-1">
                <ShoppingCart size={24} />
                <span className="bg-craft-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center absolute -top-2 -right-2">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-amazon-blue px-4 py-2">
        <div className="max-w-7xl mx-auto">
          <div className="hidden lg:flex items-center space-x-6">
            <button className="flex items-center space-x-1 hover:text-amazon-orange transition-colors">
              <Menu size={16} />
              <span>All</span>
            </button>
            <a href="#" className="hover:text-amazon-orange transition-colors">Today's Deals</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Customer Service</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Registry</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Gift Cards</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Sell</a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-amazon-blue border-t border-gray-600">
          <div className="px-4 py-2 space-y-2">
            <a href="#" className="block py-2 hover:text-amazon-orange transition-colors">Today's Deals</a>
            <a href="#" className="block py-2 hover:text-amazon-orange transition-colors">Customer Service</a>
            <a href="#" className="block py-2 hover:text-amazon-orange transition-colors">Registry</a>
            <a href="#" className="block py-2 hover:text-amazon-orange transition-colors">Gift Cards</a>
            <a href="#" className="block py-2 hover:text-amazon-orange transition-colors">Sell</a>
          </div>
        </div>
      )}
    </header>
  )
}
