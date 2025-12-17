"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg opacity-90">
              Have questions? We'd love to hear from you. Get in touch with our friendly team.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {/* Contact Info */}
              <Card className="p-8 bg-primary text-primary-foreground">
                <div className="flex items-start gap-4">
                  <Phone size={24} />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Phone</h3>
                    <p className="opacity-90">(555) 123-4567</p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-secondary text-secondary-foreground">
                <div className="flex items-start gap-4">
                  <Mail size={24} />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Email</h3>
                    <p className="opacity-90">info@thefarmmall.com</p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-accent text-accent-foreground">
                <div className="flex items-start gap-4">
                  <MapPin size={24} />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Location</h3>
                    <p className="opacity-90">123 Farm Street, Agricultural City, AC 12345</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground"
                      placeholder="How can we help?"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground h-32"
                      placeholder="Your message here..."
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 w-full">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* FAQ Section */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>

                <div className="space-y-4">
                  <Card className="p-4">
                    <h3 className="font-bold mb-2">What is your delivery time?</h3>
                    <p className="text-muted-foreground">
                      We deliver within 24-48 hours depending on your location. You'll receive a tracking number with
                      your order.
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-bold mb-2">Do you deliver internationally?</h3>
                    <p className="text-muted-foreground">
                      Currently, we deliver within the continental US. International shipping coming soon!
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-bold mb-2">Can I return products?</h3>
                    <p className="text-muted-foreground">
                      If you receive damaged or unsatisfactory produce, contact us within 24 hours for a refund or
                      replacement.
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h3 className="font-bold mb-2">Do you offer wholesale?</h3>
                    <p className="text-muted-foreground">
                      Yes! Contact us at wholesale@thefarmmall.com for bulk orders and special rates.
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
