'use client'

import Hero from '@/components/Hero'
import VisualSearch from '@/components/VisualSearch'
import AIWallStyling from '@/components/AIWallStyling'
import Categories from '@/components/Categories'
import FeaturedProducts from '@/components/FeaturedProducts'
import RoomStyling from '@/components/RoomStyling'
import Deals from '@/components/Deals'

export default function Home() {
  const handleSearch = (query: string) => {
    console.log('Search query:', query)
    // Here you would implement semantic search
  }

  return (
    <div className="min-h-screen bg-craft-background">
      <Hero />
      <VisualSearch 
        onSearch={handleSearch}
        isAnalyzing={false}
        extractedKeywords={['traditional', 'handcrafted', 'brass', 'decorative']}
      />
      <AIWallStyling />
      <Categories />
      <FeaturedProducts />
      <RoomStyling />
      <Deals />
    </div>
  )
}
