"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ProductsPage() {
  const [selectedType, setSelectedType] = useState("all")

  const products = [
    // Local Products
    {
      id: 1,
      name: "Fresh Tomatoes",
      origin: "Local",
      type: "local",
      price: "$2.99",
      image: "/fresh-red-tomatoes-on-vine.jpg",
    },
    {
      id: 2,
      name: "Organic Lettuce",
      origin: "Local",
      type: "local",
      price: "$1.99",
      image: "/fresh-organic-green-lettuce.jpg",
    },
    {
      id: 3,
      name: "Fresh Carrots",
      origin: "Local",
      type: "local",
      price: "$1.49",
      image: "/fresh-orange-carrots.jpg",
    },
    {
      id: 4,
      name: "Green Peppers",
      origin: "Local",
      type: "local",
      price: "$2.49",
      image: "/fresh-green-bell-peppers.jpg",
    },
    {
      id: 5,
      name: "Local Potatoes",
      origin: "Local",
      type: "local",
      price: "$1.79",
      image: "/russet-potatoes.jpg",
    },
    {
      id: 6,
      name: "Fresh Onions",
      origin: "Local",
      type: "local",
      price: "$1.29",
      image: "/fresh-yellow-onions.jpg",
    },

    // International Products
    {
      id: 7,
      name: "Imported Avocados",
      origin: "Mexico",
      type: "international",
      price: "$3.49",
      image: "/ripe-avocado-halves.jpg",
    },
    {
      id: 8,
      name: "Chilean Grapes",
      origin: "Chile",
      type: "international",
      price: "$4.99",
      image: "/red-and-green-grapes-bunches.jpg",
    },
    {
      id: 9,
      name: "Thai Mangoes",
      origin: "Thailand",
      type: "international",
      price: "$3.99",
      image: "/ripe-yellow-mangoes.jpg",
    },
    {
      id: 10,
      name: "Ecuadorian Bananas",
      origin: "Ecuador",
      type: "international",
      price: "$1.99",
      image: "/yellow-bananas.png",
    },
    {
      id: 11,
      name: "Spanish Oranges",
      origin: "Spain",
      type: "international",
      price: "$2.79",
      image: "/fresh-orange-citrus-fruits.jpg",
    },
    {
      id: 12,
      name: "Moroccan Lemons",
      origin: "Morocco",
      type: "international",
      price: "$2.49",
      image: "/lemons.png",
    },
  ]

  const filteredProducts = selectedType === "all" ? products : products.filter((p) => p.type === selectedType)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Our Products</h1>
            <p className="text-lg text-muted-foreground">
              Browse our selection of fresh local and international produce
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-4 mb-8 flex-wrap">
            <Button
              onClick={() => setSelectedType("all")}
              className={selectedType === "all" ? "bg-primary" : "bg-muted"}
            >
              All Products
            </Button>
            <Button
              onClick={() => setSelectedType("local")}
              className={selectedType === "local" ? "bg-primary" : "bg-muted"}
            >
              Local Produce
            </Button>
            <Button
              onClick={() => setSelectedType("international")}
              className={selectedType === "international" ? "bg-primary" : "bg-muted"}
            >
              International
            </Button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-sm text-accent font-semibold mb-1">{product.origin}</p>
                    <h3 className="font-bold text-lg mb-3 flex-1">{product.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-primary">{product.price}</span>
                      <Button size="sm" className="bg-accent hover:bg-accent/90">
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
