'use client'

import { useState } from 'react'
import { Upload, Camera, Sparkles, Plus, Edit, Trash2, Eye } from 'lucide-react'

interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  keywords: string[]
  status: 'draft' | 'published' | 'pending'
  aiEnhanced: boolean
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Traditional Tanjore Painting - Lord Krishna',
    price: 25000,
    category: 'Paintings',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    description: 'Handcrafted Tanjore painting with gold foil work',
    keywords: ['traditional', 'religious', 'gold', 'handcrafted', 'south indian'],
    status: 'published',
    aiEnhanced: true
  },
  {
    id: 2,
    name: 'Brass Decorative Bowl Set',
    price: 3500,
    category: 'Metalwork',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    description: 'Set of 3 brass bowls with intricate engravings',
    keywords: ['brass', 'decorative', 'traditional', 'handcrafted', 'home decor'],
    status: 'published',
    aiEnhanced: false
  }
]

export default function SellerDashboard() {
  const [products, setProducts] = useState<Product[]>(sampleProducts)
  const [isUploading, setIsUploading] = useState(false)
  const [showUploadModal, setShowUploadModal] = useState(false)

  const handleImageUpload = async (file: File) => {
    setIsUploading(true)
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Here you would integrate with Gemini AI for:
    // 1. Image enhancement
    // 2. Keyword extraction
    // 3. Category suggestion
    // 4. Description generation
    
    console.log('Processing image with Gemini AI:', file.name)
    setIsUploading(false)
  }

  const enhanceProductWithAI = async (productId: number) => {
    // Simulate AI enhancement
    console.log('Enhancing product with AI:', productId)
  }

  const deleteProduct = (productId: number) => {
    setProducts(prev => prev.filter(p => p.id !== productId))
  }

  return (
    <div className="min-h-screen bg-craft-background py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-craft-text mb-4">
            Artisan Dashboard
          </h1>
          <p className="text-lg text-craft-muted">
            Manage your products and showcase your craftsmanship
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-craft-primary">{products.length}</h3>
            <p className="text-craft-muted">Total Products</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-indian-gold">{products.filter(p => p.status === 'published').length}</h3>
            <p className="text-craft-muted">Published</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-indian-forestGreen">{products.filter(p => p.aiEnhanced).length}</h3>
            <p className="text-craft-muted">AI Enhanced</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-2xl font-bold text-indian-royalBlue">₹1,25,000</h3>
            <p className="text-craft-muted">Total Sales</p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-craft-text">Upload New Product</h2>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>Add Product</span>
            </button>
          </div>

          {/* AI-Powered Upload */}
          <div className="border-2 border-dashed border-craft-muted rounded-lg p-8 text-center">
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-craft-primary/10 rounded-full flex items-center justify-center">
                <Camera size={32} className="text-craft-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-craft-text mb-2">
                  AI-Powered Product Upload
                </h3>
                <p className="text-craft-muted mb-4">
                  Upload your product photos and let Gemini AI enhance them, extract keywords, and suggest categories
                </p>
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => document.getElementById('product-upload')?.click()}
                    disabled={isUploading}
                    className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Upload size={16} />
                    <span>{isUploading ? 'Processing...' : 'Upload Photos'}</span>
                  </button>
                  <button className="btn-secondary flex items-center space-x-2">
                    <Sparkles size={16} />
                    <span>AI Enhance</span>
                  </button>
                </div>
                <input
                  id="product-upload"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files) {
                      Array.from(e.target.files).forEach(handleImageUpload)
                    }
                  }}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-craft-text mb-6">Your Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="border border-craft-muted/20 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 right-2 flex space-x-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.status === 'published' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {product.status}
                    </span>
                    {product.aiEnhanced && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        AI
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-craft-text mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-craft-primary font-bold text-lg mb-2">
                    ₹{product.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-craft-muted mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  
                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.keywords.slice(0, 3).map((keyword, index) => (
                      <span
                        key={index}
                        className="bg-craft-background text-craft-text px-2 py-1 rounded text-xs"
                      >
                        {keyword}
                      </span>
                    ))}
                    {product.keywords.length > 3 && (
                      <span className="text-craft-muted text-xs">
                        +{product.keywords.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  {/* Actions */}
                  <div className="flex space-x-2">
                    <button className="flex-1 btn-secondary flex items-center justify-center space-x-1 text-sm">
                      <Eye size={14} />
                      <span>View</span>
                    </button>
                    <button className="flex-1 btn-primary flex items-center justify-center space-x-1 text-sm">
                      <Edit size={14} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
