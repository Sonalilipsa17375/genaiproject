'use client'

import { useState, useRef } from 'react'
import { Camera, Upload, Sparkles, Wand2, RotateCcw, Download, X, Search, Filter } from 'lucide-react'
import { geminiService } from '@/lib/geminiService'

interface StyledWall {
  id: string
  originalImage: string
  styledImage: string
  products: Product[]
  styleDescription: string
  colorScheme: string[]
  aesthetic: string
}

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  artisan: string
  position: { x: number; y: number; width: number; height: number }
  matchScore: number
}

const sampleProducts: Product[] = [
  {
    id: 1,
    name: 'Traditional Tanjore Painting - Lord Krishna',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Paintings',
    artisan: 'Rajesh Kumar, Tamil Nadu',
    position: { x: 20, y: 15, width: 25, height: 30 },
    matchScore: 95
  },
  {
    id: 2,
    name: 'Handwoven Silk Wall Hanging',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Textiles',
    artisan: 'Priya Sharma, Varanasi',
    position: { x: 60, y: 20, width: 20, height: 25 },
    matchScore: 88
  },
  {
    id: 3,
    name: 'Brass Decorative Mirror',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Metalwork',
    artisan: 'Mohammed Ali, Moradabad',
    position: { x: 75, y: 25, width: 15, height: 20 },
    matchScore: 92
  },
  {
    id: 4,
    name: 'Handcrafted Wooden Shelf',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
    category: 'Home Decor',
    artisan: 'Suresh Patel, Gujarat',
    position: { x: 10, y: 60, width: 30, height: 15 },
    matchScore: 85
  }
]

export default function AIWallStyling() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [styledWall, setStyledWall] = useState<StyledWall | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (file: File) => {
    if (file && file.type.startsWith('image/')) {
      // First, show the original photo to the user
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        setUploadedImage(imageUrl)
        
        // Then process with Gemini AI to add aesthetic Indian products
        processWithGemini(file, imageUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const processWithGemini = async (file: File, originalImageUrl: string) => {
    setIsProcessing(true)
    
    try {
      // Call Gemini AI service for wall analysis
      const geminiResponse = await geminiService.analyzeWallImage(file)
      
      // Transform the wall image with AI styling - keeping original structure and adding Indian products
      const styledImage = await geminiService.transformWallImage(file, geminiResponse.aesthetic)
      
      // Create styled wall result
      const styledWallResult: StyledWall = {
        id: Date.now().toString(),
        originalImage: originalImageUrl, // Show original photo first
        styledImage: styledImage, // AI-transformed image with Indian products
        products: geminiResponse.recommendedProducts,
        styleDescription: geminiResponse.styleDescription,
        colorScheme: geminiResponse.colorScheme,
        aesthetic: geminiResponse.aesthetic
      }
      
      setStyledWall(styledWallResult)
      setSelectedProducts(geminiResponse.recommendedProducts)
      
    } catch (error) {
      console.error('Error processing with Gemini AI:', error)
      // Fallback to mock data if Gemini fails
      const mockResponse = {
        styleDescription: "Traditional Indian aesthetic with warm earth tones and intricate patterns. The wall's original structure is preserved while adding beautiful Indian art and craft products.",
        colorScheme: ["#8B4513", "#D4AF37", "#FF6B35", "#F5F5DC"],
        aesthetic: "Rajasthani Traditional",
        recommendedProducts: sampleProducts
      }
      
      const styledWallResult: StyledWall = {
        id: Date.now().toString(),
        originalImage: originalImageUrl, // Show original photo
        styledImage: originalImageUrl, // Use original as fallback
        products: mockResponse.recommendedProducts,
        styleDescription: mockResponse.styleDescription,
        colorScheme: mockResponse.colorScheme,
        aesthetic: mockResponse.aesthetic
      }
      
      setStyledWall(styledWallResult)
      setSelectedProducts(mockResponse.recommendedProducts)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    setStyledWall(null)
    setSelectedProducts([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const addProductToWall = async (product: Product) => {
    if (!selectedProducts.find(p => p.id === product.id)) {
      const newProducts = [...selectedProducts, product]
      setSelectedProducts(newProducts)
      
      // Regenerate styled wall with new products
      if (styledWall) {
        setIsRegenerating(true)
        try {
          const newStyledImage = await geminiService.generateStyledWall(
            styledWall.originalImage, 
            newProducts
          )
          
          setStyledWall(prev => prev ? {
            ...prev,
            styledImage: newStyledImage
          } : null)
        } catch (error) {
          console.error('Error regenerating styled wall:', error)
        } finally {
          setIsRegenerating(false)
        }
      }
    }
  }

  const removeProductFromWall = async (productId: number) => {
    const newProducts = selectedProducts.filter(p => p.id !== productId)
    setSelectedProducts(newProducts)
    
    // Regenerate styled wall without removed product
    if (styledWall) {
      setIsRegenerating(true)
      try {
        const newStyledImage = await geminiService.generateStyledWall(
          styledWall.originalImage, 
          newProducts
        )
        
        setStyledWall(prev => prev ? {
          ...prev,
          styledImage: newStyledImage
        } : null)
      } catch (error) {
        console.error('Error regenerating styled wall:', error)
      } finally {
        setIsRegenerating(false)
      }
    }
  }

  return (
    <section id="ai-wall-styling" className="py-12 bg-gradient-to-br from-craft-background to-indian-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-craft-text mb-4">
            AI-Powered Wall Styling
          </h2>
          <p className="text-lg text-craft-muted max-w-3xl mx-auto">
            Upload a photo of your wall and let Gemini AI design it aesthetically with authentic Indian art and crafts, 
            keeping your original wall color structure while adding beautiful products
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-craft-text mb-4 flex items-center">
                <Camera className="w-8 h-8 text-craft-primary mr-3" />
                Upload Your Wall Photo
              </h3>
              
              <div
                className={`relative border-2 border-dashed border-craft-muted rounded-lg p-8 text-center transition-all duration-200 ${
                  dragActive ? 'border-craft-primary bg-craft-primary/5' : 'hover:border-craft-primary hover:bg-craft-primary/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                {uploadedImage ? (
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Uploaded wall"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="mx-auto w-20 h-20 bg-craft-primary/10 rounded-full flex items-center justify-center">
                      <Camera size={40} className="text-craft-primary" />
                    </div>
                    <div>
                      <p className="text-craft-text font-medium mb-2 text-lg">
                        Drag & drop your wall photo here
                      </p>
                      <p className="text-craft-muted">
                        or click to browse files
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 mt-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                >
                  <Upload size={16} />
                  <span>Choose File</span>
                </button>
              </div>
            </div>

            {/* AI Analysis Results */}
            {styledWall && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="text-xl font-bold text-craft-text mb-4 flex items-center">
                  <Sparkles className="w-6 h-6 text-craft-primary mr-2" />
                  AI Analysis Results
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-craft-text mb-2">Style Description:</h5>
                    <p className="text-craft-muted">{styledWall.styleDescription}</p>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-craft-text mb-2">Aesthetic Theme:</h5>
                    <span className="bg-craft-primary text-white px-3 py-1 rounded-full text-sm">
                      {styledWall.aesthetic}
                    </span>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-craft-text mb-2">Color Scheme:</h5>
                    <div className="flex space-x-2">
                      {styledWall.colorScheme.map((color, index) => (
                        <div
                          key={index}
                          className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Wall Preview - Original vs Styled */}
          <div className="space-y-6">
            {styledWall ? (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-craft-text">
                    Wall Styling Preview
                  </h3>
                  <div className="flex space-x-2">
                    <button className="btn-secondary flex items-center space-x-2">
                      <Download size={16} />
                      <span>Save</span>
                    </button>
                    <button 
                      onClick={removeImage}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <RotateCcw size={16} />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Before/After Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {/* Original Wall */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-craft-text text-center">Original Wall</h4>
                    <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={styledWall.originalImage}
                        alt="Original wall"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Styled Wall */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-craft-text text-center flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-craft-primary mr-2" />
                      AI-Styled Wall
                    </h4>
                    <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      {isRegenerating && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
                          <div className="text-white text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                            <p className="text-lg font-medium">AI is regenerating your styled wall...</p>
                          </div>
                        </div>
                      )}
                      <img
                        src={styledWall.styledImage}
                        alt="Styled wall"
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
                                onClick={() => removeProductFromWall(product.id)}
                                className="opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full p-1 transition-all duration-200"
                              >
                                <X size={16} />
                              </button>
                            </div>
                            <div className="absolute -bottom-8 left-0 right-0 bg-white/90 backdrop-blur-sm rounded p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <p className="text-xs font-medium text-craft-text truncate">{product.name}</p>
                              <p className="text-xs text-craft-primary font-bold">₹{product.price.toLocaleString()}</p>
                              <p className="text-xs text-craft-muted">{product.artisan}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Selected Products Summary */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-craft-text mb-2">
                    Products on Wall ({selectedProducts.length})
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
                          onClick={() => removeProductFromWall(product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="mx-auto w-24 h-24 bg-craft-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Wand2 size={48} className="text-craft-primary" />
                </div>
                <h3 className="text-xl font-bold text-craft-text mb-2">
                  Upload Your Wall Photo
                </h3>
                <p className="text-craft-muted">
                  Get AI-powered styling suggestions with authentic Indian art and crafts
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recommended Products */}
        {styledWall && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-craft-text">
                Recommended Products for Your Wall
              </h3>
              <div className="flex space-x-2">
                <button className="btn-secondary flex items-center space-x-2">
                  <Filter size={16} />
                  <span>Filter</span>
                </button>
                <button className="btn-secondary flex items-center space-x-2">
                  <Search size={16} />
                  <span>Search More</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {styledWall.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 group"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      {product.matchScore}% Match
                    </div>
                    <button
                      onClick={() => addProductToWall(product)}
                      className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-craft-primary hover:text-white"
                    >
                      <Wand2 size={16} />
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-medium text-craft-text mb-2 line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-craft-primary font-bold text-lg mb-1">
                      ₹{product.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-craft-muted mb-3">
                      by {product.artisan}
                    </p>
                    <button className="w-full btn-primary text-sm">
                      Add to Wall
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
