'use client'

import { useState } from 'react'
import { Palette, Home, Monitor, Smartphone, RotateCcw, Download, X } from 'lucide-react'

interface RoomStyle {
  id: string
  name: string
  image: string
  description: string
  category: string
}

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  position: { x: number; y: number; width: number; height: number }
}

const roomStyles: RoomStyle[] = [
  {
    id: 'traditional-living',
    name: 'Traditional Living Room',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    description: 'Classic Indian living room with traditional elements',
    category: 'Living Room'
  },
  {
    id: 'modern-bedroom',
    name: 'Modern Bedroom',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    description: 'Contemporary bedroom with Indian art accents',
    category: 'Bedroom'
  },
  {
    id: 'study-room',
    name: 'Study Room',
    image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    description: 'Elegant study space with traditional decor',
    category: 'Study'
  },
  {
    id: 'dining-room',
    name: 'Dining Room',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    description: 'Traditional dining room with cultural elements',
    category: 'Dining'
  }
]

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Traditional Tanjore Painting',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Paintings',
    position: { x: 20, y: 15, width: 25, height: 30 }
  },
  {
    id: 2,
    name: 'Handwoven Silk Cushions',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Textiles',
    position: { x: 60, y: 70, width: 20, height: 15 }
  },
  {
    id: 3,
    name: 'Brass Decorative Bowl',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Metalwork',
    position: { x: 75, y: 25, width: 15, height: 15 }
  }
]

export default function RoomStyling() {
  const [selectedRoom, setSelectedRoom] = useState<RoomStyle>(roomStyles[0])
  const [selectedProducts, setSelectedProducts] = useState<Product[]>(sampleProducts)
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop')

  const addProductToRoom = (product: Product) => {
    setSelectedProducts(prev => [...prev, product])
  }

  const removeProductFromRoom = (productId: number) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId))
  }

  const resetRoom = () => {
    setSelectedProducts([])
  }

  return (
    <section className="py-12 bg-craft-background indian-pattern">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-craft-text mb-4">
            Virtual Room Styling
          </h2>
          <p className="text-lg text-craft-muted">
            See how Indian art and crafts transform your space
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Selection */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-craft-text mb-4">
              Choose Room Style
            </h3>
            <div className="space-y-3">
              {roomStyles.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedRoom.id === room.id
                      ? 'border-craft-primary bg-craft-primary/10'
                      : 'border-craft-muted hover:border-craft-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-craft-text">{room.name}</h4>
                      <p className="text-sm text-craft-muted">{room.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-craft-muted/20 rounded-lg p-1">
              <button
                onClick={() => setViewMode('desktop')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded transition-colors ${
                  viewMode === 'desktop' ? 'bg-white text-craft-text' : 'text-craft-muted'
                }`}
              >
                <Monitor size={16} />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded transition-colors ${
                  viewMode === 'mobile' ? 'bg-white text-craft-text' : 'text-craft-muted'
                }`}
              >
                <Smartphone size={16} />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          {/* Room Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-craft-text">
                  {selectedRoom.name}
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={resetRoom}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <RotateCcw size={16} />
                    <span>Reset</span>
                  </button>
                  <button className="btn-primary flex items-center space-x-2">
                    <Download size={16} />
                    <span>Save Design</span>
                  </button>
                </div>
              </div>

              <div className={`relative ${viewMode === 'mobile' ? 'aspect-[3/4]' : 'aspect-video'} bg-gray-100`}>
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Products */}
                {selectedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="absolute group cursor-pointer"
                    style={{
                      left: `${product.position.x}%`,
                      top: `${product.position.y}%`,
                      width: `${product.position.width}%`,
                      height: `${product.position.height}%`,
                    }}
                  >
                    <div className="relative w-full h-full">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover rounded-lg shadow-lg border-2 border-white group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
                        <button
                          onClick={() => removeProductFromRoom(product.id)}
                          className="opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full p-1 transition-all duration-200"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="absolute -bottom-8 left-0 right-0 bg-white/90 backdrop-blur-sm rounded p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <p className="text-xs font-medium text-craft-text truncate">{product.name}</p>
                        <p className="text-xs text-craft-primary font-bold">₹{product.price.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Product Info */}
              <div className="p-4 bg-gray-50">
                <h4 className="font-semibold text-craft-text mb-2">
                  Products in this room ({selectedProducts.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center space-x-2 bg-white rounded-lg p-2 shadow-sm"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div>
                        <p className="text-xs font-medium text-craft-text">{product.name}</p>
                        <p className="text-xs text-craft-primary">₹{product.price.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => removeProductFromRoom(product.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
