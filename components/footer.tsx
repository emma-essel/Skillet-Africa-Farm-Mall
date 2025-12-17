import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🌾</span>
              The Farm Mall
            </h3>
            <p className="opacity-90">
              Fresh farm produce delivered to your door. Supporting local farmers and providing international quality.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/products" className="opacity-90 hover:opacity-100 transition">
                All Products
              </Link>
              <Link href="/products?type=local" className="opacity-90 hover:opacity-100 transition">
                Local Produce
              </Link>
              <Link href="/products?type=international" className="opacity-90 hover:opacity-100 transition">
                International
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/about" className="opacity-90 hover:opacity-100 transition">
                About Us
              </Link>
              <Link href="/contact" className="opacity-90 hover:opacity-100 transition">
                Contact
              </Link>
              <Link href="/faq" className="opacity-90 hover:opacity-100 transition">
                FAQ
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-bold mb-4">Info</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/privacy" className="opacity-90 hover:opacity-100 transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="opacity-90 hover:opacity-100 transition">
                Terms & Conditions
              </Link>
              <Link href="/shipping" className="opacity-90 hover:opacity-100 transition">
                Shipping Info
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-90">
          <p>&copy; 2025 The Farm Mall. All rights reserved. Bringing farms closer to you.</p>
        </div>
      </div>
    </footer>
  )
}
