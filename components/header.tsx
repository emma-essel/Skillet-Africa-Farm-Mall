"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold">🌾</span>
          <span className="text-xl font-bold hidden sm:inline">The Farm Mall</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:opacity-90 transition">
            Home
          </Link>
          <Link href="/products" className="hover:opacity-90 transition">
            Products
          </Link>
          <Link href="/about" className="hover:opacity-90 transition">
            About
          </Link>
          <Link href="/contact" className="hover:opacity-90 transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart">
            <Button
              size="icon"
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/20 relative"
            >
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-primary/95 border-t border-primary-foreground/20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="hover:opacity-90 transition" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/products" className="hover:opacity-90 transition" onClick={() => setIsOpen(false)}>
              Products
            </Link>
            <Link href="/about" className="hover:opacity-90 transition" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="hover:opacity-90 transition" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
