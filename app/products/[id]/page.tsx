"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronLeft, ShoppingCart, Heart } from "lucide-react"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Mock product data
  const product = {
    id: params.id,
    name: "Fresh Organic Tomatoes",
    origin: "Local Farm",
    price: "$2.99",
    rating: 4.5,
    reviews: 128,
    image: "/fresh-red-tomatoes-on-vine.jpg",
    description:
      "Hand-picked, premium quality fresh tomatoes grown locally using sustainable farming practices. Perfect for salads, cooking, and everyday meals.",
    features: [
      "Organically grown without pesticides",
      "Freshly harvested daily",
      "Perfect ripeness guaranteed",
      "Rich, authentic tomato flavor",
      "Suitable for all cooking methods",
    ],
    quantity_available: 45,
  }

  const relatedProducts = [
    { id: 2, name: "Fresh Basil", price: "$1.99", image: "/fresh-green-basil-leaves.jpg" },
    { id: 3, name: "Fresh Garlic", price: "$0.99", image: "/fresh-white-garlic-bulbs.jpg" },
    { id: 4, name: "Fresh Mozzarella", price: "$3.49", image: "/fresh-mozzarella-cheese.jpg" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <Link href="/products" className="flex items-center gap-2 text-primary hover:opacity-80 mb-8">
            <ChevronLeft size={20} />
            <span>Back to Products</span>
          </Link>

          {/* Product Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Product Image */}
            <div>
              <Card className="overflow-hidden">
                <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-auto" />
              </Card>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <p className="text-accent font-semibold text-lg mb-2">{product.origin}</p>
                <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-400">⭐</span>
                    <span className="ml-1 font-semibold">{product.rating}</span>
                    <span className="text-muted-foreground ml-2">({product.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-bold text-primary">{product.price}</span>
                <p className="text-muted-foreground mt-2">{product.quantity_available} items available</p>
              </div>

              {/* Description */}
              <p className="text-lg text-muted-foreground mb-8">{product.description}</p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-bold text-lg mb-4">Why Choose This?</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-accent text-lg">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Actions */}
              <div className="flex gap-4 mb-8 flex-wrap">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-primary hover:bg-muted"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold border-l border-r border-border">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-primary hover:bg-muted">
                    +
                  </button>
                </div>

                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 flex items-center gap-2 flex-1 md:flex-initial"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={isWishlisted ? "bg-accent/10" : ""}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                </Button>
              </div>

              {/* Additional Info */}
              <Card className="bg-secondary/10 p-4">
                <h4 className="font-bold mb-2">🚚 Delivery Info</h4>
                <p className="text-sm text-muted-foreground">
                  Free delivery on orders over $50. Standard delivery within 24-48 hours.
                </p>
              </Card>
            </div>
          </div>

          {/* Related Products */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{product.name}</h3>
                      <span className="text-lg font-bold text-primary">{product.price}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
