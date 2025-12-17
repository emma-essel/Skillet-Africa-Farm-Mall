"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Trash2, ChevronLeft } from "lucide-react"

export default function CartPage() {
  const cartItems: Array<{ id: string; name: string; origin: string; price: string; image?: string }> = [] // Empty for now

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <Link href="/products" className="flex items-center gap-2 text-primary hover:opacity-80 mb-4">
              <ChevronLeft size={20} />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="text-4xl font-bold">Shopping Cart</h1>
          </div>

          {cartItems.length === 0 ? (
            <Card className="p-12 text-center bg-card">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-8">Browse our fresh produce and add items to get started.</p>
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Shop Now
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <Card className="divide-y">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6 flex gap-6">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                        <p className="text-muted-foreground mb-4">{item.origin}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg text-primary">{item.price}</span>
                          <button className="text-destructive hover:opacity-80">
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>

              {/* Order Summary */}
              <div>
                <Card className="p-6 bg-secondary/10 sticky top-24">
                  <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-accent">FREE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>$0.00</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mb-6 text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">$0.00</span>
                  </div>
                  <Link href="/checkout">
                    <Button className="w-full bg-primary hover:bg-primary/90 mb-3" size="lg">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  <Button className="w-full bg-transparent" variant="outline">
                    Continue Shopping
                  </Button>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
