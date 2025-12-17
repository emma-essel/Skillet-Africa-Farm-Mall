import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About The Farm Mall</h1>
            <p className="text-lg opacity-90">
              Connecting farms to families since 2020. Our mission is to bring fresh, quality produce directly to your
              table.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  The Farm Mall started with a simple vision: to bridge the gap between local farmers and consumers who
                  value quality and freshness.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  Today, we partner with hundreds of trusted farms across the country to bring you the finest selection
                  of local and international produce. Each item is carefully selected to ensure the highest standards of
                  quality and freshness.
                </p>
                <p className="text-lg text-muted-foreground">
                  We believe in supporting local agriculture while providing access to exotic produce from around the
                  world.
                </p>
              </div>
              <img src="/farm-field-with-workers-harvesting-vegetables.jpg" alt="Farm fields" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-secondary/10">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-bold mb-3">Quality First</h3>
                <p className="text-muted-foreground">
                  Every product undergoes strict quality checks to ensure you get the freshest, best-tasting produce.
                </p>
              </Card>

              <Card className="p-8">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-3">Support Local</h3>
                <p className="text-muted-foreground">
                  We prioritize local farmers and suppliers to strengthen our community and ensure fair prices for
                  producers.
                </p>
              </Card>

              <Card className="p-8">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold mb-3">Global Access</h3>
                <p className="text-muted-foreground">
                  We bring international produce to your door, expanding your culinary horizons with exotic fruits and
                  vegetables.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Guaranteed Freshness</h3>
                  <p className="text-muted-foreground">
                    Farm-to-table within 24 hours ensures maximum freshness and nutritional value.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Competitive Pricing</h3>
                  <p className="text-muted-foreground">
                    Direct relationships with farmers allow us to offer competitive prices without middlemen.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Sustainable Practices</h3>
                  <p className="text-muted-foreground">
                    We work with farms using sustainable and environmentally friendly farming methods.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Fast & Reliable Delivery</h3>
                  <p className="text-muted-foreground">
                    Quick delivery within 24-48 hours keeps your produce fresh and ready to use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Fresh?</h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of satisfied customers enjoying fresh, quality produce from The Farm Mall.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Shop Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
