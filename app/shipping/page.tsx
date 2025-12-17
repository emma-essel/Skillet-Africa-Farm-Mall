import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Check } from "lucide-react"

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Shipping Information</h1>
            <p className="text-lg text-muted-foreground">Learn about our delivery options, rates, and policies.</p>
          </div>

          {/* Shipping Methods */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 border-2 border-primary">
              <h3 className="text-xl font-bold mb-4">Standard Delivery</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>24-48 hours delivery</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Free on orders over $50</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>$5 for orders under $50</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Tracking included</span>
                </li>
              </ul>
              <p className="text-muted-foreground">
                Best for most customers. Your produce arrives fresh and ready to use.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Express Delivery</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Same day delivery (select areas)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Premium packaging</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>$15 delivery fee</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span>Real-time tracking</span>
                </li>
              </ul>
              <p className="text-muted-foreground">Perfect for urgent orders. Available in major metropolitan areas.</p>
            </Card>
          </div>

          {/* Coverage Areas */}
          <Card className="p-8 mb-12 bg-secondary/10">
            <h2 className="text-2xl font-bold mb-4">Delivery Coverage</h2>
            <p className="text-muted-foreground mb-4">
              We currently deliver to all continental US states. Delivery times may vary based on location.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {["Northeast", "Southeast", "Midwest", "Southwest", "West Coast", "Mountain"].map((region) => (
                <div key={region} className="flex items-center gap-2">
                  <Check className="text-accent" size={20} />
                  <span>{region}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Packaging & Handling */}
          <Card className="p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Packaging Promise</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Eco-Friendly Materials</p>
                  <p className="text-muted-foreground">We use recyclable and compostable packaging materials.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Climate-Controlled Boxes</p>
                  <p className="text-muted-foreground">Insulated packaging keeps produce at optimal temperature.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Secure Packaging</p>
                  <p className="text-muted-foreground">
                    Products are carefully packed to prevent damage during transit.
                  </p>
                </div>
              </li>
            </ul>
          </Card>

          {/* FAQ Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Shipping Questions</h2>

            <Card className="p-6">
              <h3 className="font-bold mb-2">What if I'm not home for delivery?</h3>
              <p className="text-muted-foreground">
                Our delivery person will attempt to deliver again. You can also arrange a specific delivery time window
                through your account.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">How do I track my order?</h3>
              <p className="text-muted-foreground">
                You'll receive a tracking number via email once your order ships. Track it in real-time through your
                account or the link in your email.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">What if my produce arrives damaged?</h3>
              <p className="text-muted-foreground">
                Contact us within 24 hours of delivery with photos. We'll provide a full refund or replacement at no
                cost.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">Do you deliver on weekends?</h3>
              <p className="text-muted-foreground">
                Yes! We offer weekend delivery in all areas. Select your preferred delivery date during checkout.
              </p>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
