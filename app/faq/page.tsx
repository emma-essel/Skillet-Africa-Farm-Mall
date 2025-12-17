import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function FAQPage() {
  const faqs = [
    {
      category: "Ordering & Delivery",
      items: [
        {
          question: "How long does delivery take?",
          answer:
            "Standard delivery takes 24-48 hours from the time of order. Express options available in select areas.",
        },
        {
          question: "What areas do you deliver to?",
          answer:
            "We currently deliver throughout the continental United States. Check our delivery map for your specific location.",
        },
        {
          question: "Is there a minimum order amount?",
          answer: "No minimum order amount! However, orders under $30 may have a small delivery fee.",
        },
      ],
    },
    {
      category: "Products & Quality",
      items: [
        {
          question: "How do you ensure freshness?",
          answer:
            "All produce is picked fresh from farms and delivered within 24 hours. We inspect every item for quality.",
        },
        {
          question: "Are your products organic?",
          answer: "We offer both organic and conventional produce. Organic items are clearly labeled in our store.",
        },
        {
          question: "Can I get seasonal produce?",
          answer: "We highlight seasonal produce and offer special seasonal selections throughout the year.",
        },
      ],
    },
    {
      category: "Payment & Returns",
      items: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards, debit cards, digital wallets, and bank transfers.",
        },
        {
          question: "What is your return policy?",
          answer:
            "If you receive damaged or unsatisfactory items, contact us within 24 hours for a full refund or replacement.",
        },
        {
          question: "Do you offer refunds?",
          answer:
            "Yes, we offer full refunds for damaged products or items not as described. Refunds are processed within 3-5 business days.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about ordering, delivery, and our products.
            </p>
          </div>

          <div className="space-y-8">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="text-2xl font-bold mb-4 text-primary">{category.category}</h2>
                <div className="space-y-4">
                  {category.items.map((item, index) => (
                    <Card key={index} className="p-6">
                      <h3 className="font-bold text-lg mb-3">{item.question}</h3>
                      <p className="text-muted-foreground">{item.answer}</p>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Card className="mt-12 p-8 bg-secondary/10 text-center">
            <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
            <p className="text-muted-foreground mb-4">
              Can't find the answer you're looking for? Please contact us at info@thefarmmall.com
            </p>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
