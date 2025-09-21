# CraftSpace India - AI-Powered Art & Craft Marketplace

A revolutionary e-commerce platform for Indian art and crafts, powered by AI visual search and virtual room styling. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### ✅ Implemented
- **AI-Powered Visual Search**: Upload photos to find matching Indian art and crafts
- **Virtual Room Styling**: See how products look in your space with AI
- **Artisan Dashboard**: Complete seller management with AI enhancement
- **Indian Art Categories**: Traditional and modern craft categories
- **Responsive Design**: Mobile-first approach with Indian aesthetic
- **Product Showcase**: Featured handcrafted items with artisan information
- **Keyword Extraction**: AI-powered keyword mapping for better search
- **Shopping Cart**: Add/remove products with visual feedback
- **Wishlist**: Save products for later
- **Search Functionality**: Advanced search with AI suggestions

### 🚀 Ready for Enhancement
- **Gemini AI Integration**: Full AI image analysis and enhancement
- **Payment Processing**: Secure payment gateway for Indian market
- **User Account Management**: Customer and artisan profiles
- **Order Tracking**: Real-time order status and shipping
- **Advanced AI Features**: 
  - Automatic product categorization
  - Style matching algorithms
  - Price optimization suggestions
  - Quality assessment
- **Inventory Management**: Stock tracking and alerts
- **Admin Dashboard**: Platform management tools
- **Real-time Notifications**: Order updates and messages
- **Multi-language Support**: Hindi, English, and regional languages

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with Indian color palette
- **Icons**: Lucide React
- **AI Integration**: Google Gemini (ready for implementation)
- **Images**: Unsplash (placeholder images)
- **State Management**: React hooks (ready for Redux/Zustand)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Main Platform: [http://localhost:3000](http://localhost:3000)
   - Seller Dashboard: [http://localhost:3000/seller](http://localhost:3000/seller)

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Homepage
├── components/
│   ├── Header.tsx           # Navigation and search bar
│   ├── Footer.tsx           # Footer with links and information
│   ├── Hero.tsx             # Hero carousel section
│   ├── VisualSearch.tsx     # AI-powered visual search
│   ├── RoomStyling.tsx      # Virtual room styling feature
│   ├── SellerDashboard.tsx  # Artisan dashboard
│   ├── Categories.tsx       # Indian art category grid
│   ├── ProductCard.tsx      # Individual product card
│   ├── FeaturedProducts.tsx # Featured products section
│   └── Deals.tsx            # Special deals and offers
├── package.json
├── tailwind.config.js       # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## Key Components

### Visual Search
- AI-powered photo upload and analysis
- Keyword extraction from images
- Drag-and-drop interface
- Real-time AI processing simulation
- Search suggestions and filters

### Room Styling
- Virtual room environments
- Product placement simulation
- Multiple room styles (traditional, modern)
- Interactive product positioning
- Save and share designs

### Artisan Dashboard
- Product upload with AI enhancement
- Keyword extraction and categorization
- Sales analytics and insights
- Product management tools
- AI-powered image optimization

### Product Card
- Artisan information display
- Handcrafted badges and certifications
- Indian pricing (₹) with discounts
- Star ratings and review counts
- Add to cart and wishlist buttons

### Hero Section
- Indian art and craft focused messaging
- AI-powered features showcase
- Call-to-action buttons
- Responsive design with Indian aesthetics

## Customization

### Colors
The Indian art-inspired color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  indian: {
    saffron: '#FF6B35',
    gold: '#D4AF37',
    deepRed: '#8B0000',
    royalBlue: '#4169E1',
    forestGreen: '#228B22',
    warmBrown: '#8B4513',
    cream: '#F5F5DC',
    maroon: '#800000',
  },
  craft: {
    primary: '#FF6B35',
    secondary: '#D4AF37',
    accent: '#8B0000',
    background: '#F5F5DC',
    text: '#2C1810',
    muted: '#8B4513',
  }
}
```

### Adding New Products
Update the product arrays in `FeaturedProducts.tsx` and `Deals.tsx` with your product data.

## Next Steps

This foundation provides a solid base for building a revolutionary AI-powered art marketplace. Consider adding:

1. **Gemini AI Integration**: 
   - Image analysis and enhancement
   - Automatic keyword extraction
   - Product categorization
   - Style matching algorithms

2. **Backend Integration**: 
   - Database for products and artisans
   - API for AI processing
   - User authentication system

3. **Payment Processing**: 
   - Indian payment gateways (Razorpay, PayU)
   - UPI integration
   - COD options

4. **Advanced AI Features**:
   - Virtual try-on for jewelry
   - Color matching algorithms
   - Price optimization suggestions
   - Quality assessment tools

5. **Order Management**: 
   - Real-time tracking
   - Artisan communication
   - Shipping integration

6. **Admin Panel**: 
   - Platform analytics
   - Artisan verification
   - Content moderation

7. **Search & Filters**: 
   - Semantic search
   - Visual similarity matching
   - Advanced filtering options

8. **Reviews & Ratings**: 
   - Customer feedback system
   - Artisan ratings
   - Quality certifications

## License

This project is for educational purposes. Please ensure you have proper licensing for any commercial use.
