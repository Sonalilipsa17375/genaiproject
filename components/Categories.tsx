import { Palette, Gem, Shirt, Home, BookOpen, Sparkles, Camera, Utensils } from 'lucide-react'

const categories = [
  { name: 'Paintings', icon: Palette, color: 'bg-indian-saffron', description: 'Traditional & Modern Art' },
  { name: 'Jewelry', icon: Gem, color: 'bg-indian-gold', description: 'Handcrafted Accessories' },
  { name: 'Textiles', icon: Shirt, color: 'bg-indian-deepRed', description: 'Silk, Cotton & Handloom' },
  { name: 'Home Decor', icon: Home, color: 'bg-indian-forestGreen', description: 'Decorative Items' },
  { name: 'Books & Art', icon: BookOpen, color: 'bg-indian-royalBlue', description: 'Cultural Literature' },
  { name: 'Pottery', icon: Utensils, color: 'bg-indian-warmBrown', description: 'Ceramic & Clay Works' },
  { name: 'Metalwork', icon: Sparkles, color: 'bg-indian-maroon', description: 'Brass & Copper Items' },
  { name: 'Photography', icon: Camera, color: 'bg-indian-cream', description: 'Artistic Prints' },
]

export default function Categories() {
  return (
    <section className="py-12 bg-craft-background indian-pattern">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-craft-text mb-4 text-center">
          Discover Indian Art & Crafts
        </h2>
        <p className="text-lg text-craft-muted text-center mb-12">
          Explore authentic handcrafted treasures from skilled artisans across India
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div
                key={index}
                className="group cursor-pointer bg-white rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-craft-muted/20"
              >
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-craft-text group-hover:text-craft-primary transition-colors mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-craft-muted group-hover:text-craft-text transition-colors">
                  {category.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
