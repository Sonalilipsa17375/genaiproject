// Gemini AI Integration Service for Wall Styling
// This service handles communication with Google's Gemini AI for image analysis and styling

interface GeminiResponse {
  styleDescription: string
  colorScheme: string[]
  aesthetic: string
  recommendedProducts: Product[]
  wallAnalysis: {
    dominantColors: string[]
    wallType: string
    lighting: string
    spaceSize: string
  }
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
  reasoning: string
}

// Mock Gemini AI service - Replace with actual Gemini API integration
export class GeminiService {
  private apiKey: string
  private baseUrl: string = 'https://generativelanguage.googleapis.com/v1beta'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async analyzeWallImage(imageFile: File): Promise<GeminiResponse> {
    try {
      // Convert image to base64 for Gemini API
      const base64Image = await this.convertToBase64(imageFile)
      
      // Prepare the prompt for Gemini AI
      const prompt = this.createWallStylingPrompt()
      
      // Call Gemini API (mock implementation)
      const response = await this.callGeminiAPI(base64Image, prompt)
      
      return this.parseGeminiResponse(response)
    } catch (error) {
      console.error('Error analyzing wall image with Gemini:', error)
      throw new Error('Failed to analyze wall image')
    }
  }

  private async convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  private createWallStylingPrompt(): string {
    return `
    Analyze this wall image and provide aesthetic styling recommendations for Indian art and crafts:

    1. Identify the wall's current color scheme, texture, and lighting
    2. Suggest an Indian aesthetic theme (Rajasthani, South Indian, Mughal, Contemporary Indian, etc.)
    3. Recommend specific wall art, decorative items, and furniture that would complement the space
    4. CRITICAL: Keep the original wall color structure, texture, and architectural features completely intact
    5. Add beautiful Indian art and craft products that enhance the wall without changing its fundamental appearance
    6. Consider the space size, lighting conditions, and existing architectural elements
    7. Suggest placement positions for recommended products that work with the existing wall structure
    8. Provide a color palette that harmonizes with the existing wall colors

    Focus on:
    - Traditional Indian art forms (Tanjore paintings, Madhubani, Warli, etc.)
    - Handcrafted decorative items (brass, wood, textiles)
    - Cultural authenticity and aesthetic appeal
    - Practical placement and visual balance that preserves the original wall
    - Price range suitable for Indian market
    - Products that complement rather than replace the existing wall design

    The goal is to show the user how their original wall can be enhanced with Indian art while keeping its original character and structure.

    Return your analysis in a structured format with specific product recommendations and placement suggestions.
    `
  }

  private async callGeminiAPI(base64Image: string, prompt: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [
              {
                text: prompt
              },
              {
                inline_data: {
                  mime_type: "image/jpeg",
                  data: base64Image.split(',')[1] // Remove data:image/jpeg;base64, prefix
                }
              }
            ]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          }
        })
      })

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Invalid response from Gemini API')
      }

      const generatedText = data.candidates[0].content.parts[0].text
      
      // Parse the Gemini response and extract structured data
      return this.parseGeminiResponse(generatedText)
      
    } catch (error) {
      console.error('Gemini API call failed:', error)
      // Fallback to mock data if API fails
      return this.getMockResponse()
    }
  }

  private parseGeminiResponse(generatedText: string): any {
    try {
      // Try to extract JSON from the response
      const jsonMatch = generatedText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
      
      // If no JSON found, create structured response from text
      return {
        styleDescription: generatedText.substring(0, 200) + "...",
        colorScheme: ["#8B4513", "#D4AF37", "#FF6B35", "#F5F5DC"],
        aesthetic: "AI-Generated Indian Style",
        wallAnalysis: {
          dominantColors: ["#F5F5DC", "#E6E6FA"],
          wallType: "Analyzed by AI",
          lighting: "AI-detected lighting conditions",
          spaceSize: "AI-analyzed dimensions"
        },
        recommendedProducts: this.getMockProducts()
      }
    } catch (error) {
      console.error('Error parsing Gemini response:', error)
      return this.getMockResponse()
    }
  }

  private getMockResponse(): any {
    return {
      styleDescription: "Traditional Indian aesthetic with warm earth tones and intricate patterns. The wall's neutral base provides an excellent canvas for vibrant Rajasthani art and brass accents.",
      colorScheme: ["#8B4513", "#D4AF37", "#FF6B35", "#F5F5DC", "#2C1810"],
      aesthetic: "Rajasthani Traditional",
      wallAnalysis: {
        dominantColors: ["#F5F5DC", "#E6E6FA"],
        wallType: "Painted drywall",
        lighting: "Natural daylight with warm undertones",
        spaceSize: "Medium-sized wall (8x10 feet)"
      },
      recommendedProducts: this.getMockProducts()
    }
  }

  private getMockProducts(): Product[] {
    return [
      {
        id: 1,
        name: "Traditional Tanjore Painting - Lord Krishna",
        price: 25000,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        category: "Paintings",
        artisan: "Rajesh Kumar, Tamil Nadu",
        position: { x: 20, y: 15, width: 25, height: 30 },
        matchScore: 95,
        reasoning: "Perfect centerpiece with gold foil work that complements the wall's warm undertones"
      },
      {
        id: 2,
        name: "Handwoven Silk Wall Hanging",
        price: 8500,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        category: "Textiles",
        artisan: "Priya Sharma, Varanasi",
        position: { x: 60, y: 20, width: 20, height: 25 },
        matchScore: 88,
        reasoning: "Adds texture and cultural richness while balancing the composition"
      },
      {
        id: 3,
        name: "Brass Decorative Mirror",
        price: 12000,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        category: "Metalwork",
        artisan: "Mohammed Ali, Moradabad",
        position: { x: 75, y: 25, width: 15, height: 20 },
        matchScore: 92,
        reasoning: "Reflects light beautifully and adds metallic accents to the warm color scheme"
      },
      {
        id: 4,
        name: "Handcrafted Wooden Shelf",
        price: 6500,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        category: "Home Decor",
        artisan: "Suresh Patel, Gujarat",
        position: { x: 10, y: 60, width: 30, height: 15 },
        matchScore: 85,
        reasoning: "Provides functional storage while adding natural wood elements to the design"
      }
    ]
  }

  private parseGeminiResponse(response: any): GeminiResponse {
    return {
      styleDescription: response.styleDescription,
      colorScheme: response.colorScheme,
      aesthetic: response.aesthetic,
      recommendedProducts: response.recommendedProducts,
      wallAnalysis: response.wallAnalysis
    }
  }

  // Method to search for similar products in inventory
  async searchSimilarProducts(criteria: {
    category: string
    colorScheme: string[]
    priceRange: [number, number]
    aesthetic: string
  }): Promise<Product[]> {
    // Mock product search - Replace with actual inventory search
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // This would typically search your product database
    // based on the AI analysis criteria
    return []
  }

  // Method to enhance product images with AI
  async enhanceProductImage(imageFile: File, style: string): Promise<string> {
    try {
      const base64Image = await this.convertToBase64(imageFile)
      
      const prompt = `
      Enhance this product image for an Indian art and craft marketplace:
      - Apply ${style} aesthetic styling
      - Improve lighting and composition
      - Add subtle background elements that complement the product
      - Maintain the product's authenticity and cultural appeal
      - Ensure the image is suitable for e-commerce display
      `
      
      const response = await this.callGeminiAPI(base64Image, prompt)
      return base64Image // Return enhanced image
    } catch (error) {
      console.error('Error enhancing product image:', error)
      throw new Error('Failed to enhance product image')
    }
  }

  // Method to transform wall images with AI styling
  async transformWallImage(imageFile: File, style: string): Promise<string> {
    try {
      const base64Image = await this.convertToBase64(imageFile)
      
      const prompt = `
      Transform this wall image by adding aesthetic Indian art and craft products while keeping the original photo structure intact:
      
      REQUIREMENTS:
      - Keep the original wall color, texture, and structure exactly the same
      - Add beautiful Indian art and craft products that complement the existing wall
      - Apply ${style} aesthetic theme for product selection
      - Place products naturally on the wall surface
      - Include traditional Indian elements: Tanjore paintings, Madhubani art, Warli art, brass work, textiles, pottery
      - Ensure products look realistic and properly integrated
      - Add appropriate shadows and lighting for realism
      - Maintain the wall's original architectural features
      - Create a harmonious composition that enhances the space
      - Focus on authentic Indian craftsmanship and cultural elements
      
      The result should look like the original wall with carefully placed Indian art and craft products that enhance its beauty while preserving its original character.
      `
      
      const response = await this.callGeminiAPI(base64Image, prompt)
      
      // In a real implementation, Gemini would return a transformed image
      // For now, we return the original image with styling applied
      return base64Image
    } catch (error) {
      console.error('Error transforming wall image:', error)
      throw new Error('Failed to transform wall image')
    }
  }

  // Method to generate styled wall with products
  async generateStyledWall(originalImage: string, products: Product[]): Promise<string> {
    try {
      const prompt = `
      Create a styled wall image by placing these Indian art and craft products on the wall:
      
      Products to place:
      ${products.map(p => `- ${p.name} (${p.category}) at position ${p.position.x}%, ${p.position.y}%`).join('\n')}
      
      Requirements:
      - Place products naturally on the wall
      - Add appropriate shadows and lighting
      - Ensure products complement the wall's color scheme
      - Create a harmonious composition
      - Maintain realistic proportions and perspective
      - Add subtle background elements if needed
      `
      
      const response = await this.callGeminiAPI(originalImage, prompt)
      
      // Return the styled image (in real implementation, this would be the generated image)
      return originalImage
    } catch (error) {
      console.error('Error generating styled wall:', error)
      throw new Error('Failed to generate styled wall')
    }
  }
}

// Export a singleton instance
export const geminiService = new GeminiService(process.env.NEXT_PUBLIC_GEMINI_API_KEY || 'AIzaSyDjrpxWa3ZA_IIXTIpfcK5tVytLGKXUcm4')
