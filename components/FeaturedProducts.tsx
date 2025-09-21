'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'

const featuredProducts = [
  {
    id: 1,
    name: 'Traditional Tanjore Painting - Lord Krishna',
    price: 25000,
    originalPrice: 30000,
    rating: 4.8,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    badge: 'Handcrafted',
    isPrime: true,
    artisan: 'Rajesh Kumar, Tamil Nadu'
  },
  {
    id: 2,
    name: 'Handwoven Silk Saree - Banarasi',
    price: 15000,
    originalPrice: 18000,
    rating: 4.9,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    badge: 'Premium',
    isPrime: true,
    artisan: 'Priya Sharma, Varanasi'
  },
  {
    id: 3,
    name: 'Brass Decorative Bowl Set',
    price: 3500,
    rating: 4.6,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    isPrime: true,
    artisan: 'Mohammed Ali, Moradabad'
  },
  {
    id: 4,
    name: 'Handcrafted Wooden Jewelry Box',
    price: 4500,
    originalPrice: 5500,
    rating: 4.7,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    badge: 'Eco-Friendly',
    isPrime: true,
    artisan: 'Suresh Patel, Gujarat'
  },
  {
    id: 5,
    name: 'Traditional Pottery Vase - Blue Glaze',
    price: 2800,
    rating: 4.5,
    reviewCount: 123,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    isPrime: true,
    artisan: 'Kavita Singh, Rajasthan'
  },
  {
    id: 6,
    name: 'Hand-Embroidered Cushion Covers',
    price: 1800,
    originalPrice: 2200,
    rating: 4.8,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    badge: 'Limited Edition',
    isPrime: true,
    artisan: 'Fatima Begum, Lucknow'
  }
]

export default function FeaturedProducts() {
  const [cart, setCart] = useState<number[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])

  const handleAddToCart = (product: any) => {
    setCart(prev => [...prev, product.id])
    // In a real app, you'd dispatch to a global state management system
    console.log('Added to cart:', product.name)
  }

  const handleAddToWishlist = (product: any) => {
    setWishlist(prev => 
      prev.includes(product.id) 
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id]
    )
    console.log('Added to wishlist:', product.name)
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-bold text-craft-text">
            Featured Art & Crafts
          </h2>
          <button className="text-craft-primary hover:text-indian-saffron font-medium text-lg">
            View All →
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
