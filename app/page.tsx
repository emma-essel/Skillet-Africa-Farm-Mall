import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  const featuredProducts = [
    { id: 1, name: "Fresh Tomatoes", origin: "Local", price: "$2.99", image: "/fresh-red-tomatoes-on-vine.jpg" },
    { id: 2, name: "Organic Lettuce", origin: "Local", price: "$1.99", image: "/fresh-organic-green-lettuce.jpg" },
    { id: 3, name: "Imported Avocados", origin: "Mexico", price: "$3.49", image: "/ripe-avocado-halves.jpg" },
    { id: 4, name: "Fresh Carrots", origin: "Local", price: "$1.49", image: "/fresh-orange-carrots.jpg" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary via-accent to-primary py-20">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4 text-balance">
                Farm Fresh Produce Delivered
              </h1>
              <p className="text-lg text-primary-foreground/90 mb-8 text-pretty">
                Experience the quality of local and international farm produce. Direct from farm to your table.
              </p>
              <div className="flex gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    Shop Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex-1">
              <img
                src="/farm-fresh-vegetables-market-basket.jpg"
                alt="Farm fresh vegetables"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked fresh produce from our trusted suppliers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <p className="text-sm text-accent font-semibold mb-1">{product.origin}</p>
                      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-primary">{product.price}</span>
                        <Button size="sm" className="bg-accent hover:bg-accent/90">
                          Add
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/products">
                <Button size="lg" variant="outline">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-secondary/10">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose The Farm Mall?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 bg-card">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🌱</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Fresh & Quality</h3>
                <p className="text-muted-foreground">
                  All our produce is carefully selected and inspected for quality and freshness.
                </p>
              </Card>

              <Card className="p-8 bg-card">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-primary-foreground">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Local & International</h3>
                <p className="text-muted-foreground">
                  Support local farmers while enjoying exotic produce from around the world.
                </p>
              </Card>

              <Card className="p-8 bg-card">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Quick and reliable delivery right to your doorstep within 24-48 hours.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
