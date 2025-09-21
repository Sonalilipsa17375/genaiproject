'use client'

import { useState } from 'react'
import { Search, Sparkles } from 'lucide-react'

interface VisualSearchProps {
  onSearch: (query: string) => void
  isAnalyzing?: boolean
  extractedKeywords?: string[]
}

export default function VisualSearch({ onSearch, isAnalyzing = false, extractedKeywords = [] }: VisualSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')


  return (
    <div className="bg-gradient-to-r from-craft-primary to-indian-saffron p-8 rounded-lg shadow-lg">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            AI-Powered Visual Search
          </h2>
          <p className="text-white/90 text-lg">
            Search and discover perfect Indian art & crafts, or use AI Wall Styling below for photo uploads
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Search Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4 text-center">
              Search Indian Art & Crafts
            </h3>
            
            <div className="space-y-4">
              <div className="flex">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for Indian art, crafts, or products..."
                  className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:outline-none focus:ring-2 focus:ring-craft-secondary"
                />
                <button
                  onClick={() => onSearch(searchQuery)}
                  className="btn-secondary rounded-l-none px-6"
                >
                  <Search size={20} />
                </button>
              </div>

              {/* Extracted Keywords */}
              {extractedKeywords.length > 0 && (
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="text-white font-medium mb-2">
                    AI Detected Keywords:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {extractedKeywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="bg-white/20 text-white px-3 py-1 rounded-full text-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Search Suggestions */}
              <div className="space-y-2">
                <p className="text-white/80 text-sm">Popular searches:</p>
                <div className="flex flex-wrap gap-2">
                  {['Traditional Paintings', 'Handicrafts', 'Textiles', 'Pottery', 'Jewelry', 'Home Decor'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full text-sm transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
