import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is Glowbook really free to get started?",
    answer:
      "Yes! Our Starter plan is completely free with up to 50 bookings per month. No credit card required. You can upgrade to a paid plan at any time as your business grows.",
  },
  {
    question: "Do you take a commission on my earnings?",
    answer:
      "Never. Unlike other platforms, we charge a flat monthly fee with zero commission on your bookings or payments. Every dollar you earn is yours.",
  },
  {
    question: "How quickly can I get set up?",
    answer:
      "Most professionals have their booking page live within 10 minutes. Simply create your profile, add your services and pricing, set your availability, and share your booking link.",
  },
  {
    question: "Can I migrate my existing client data?",
    answer:
      "Absolutely. We offer free data migration assistance for Professional and Business plans. You can import client contacts, appointment history, and more via CSV or from popular platforms.",
  },
  {
    question: "What payment methods do you support?",
    answer:
      "We support all major credit and debit cards, Apple Pay, Google Pay, and bank transfers through our secure payment processor. Funds are deposited to your bank account within 2 business days.",
  },
  {
    question: "Can I use Glowbook for multiple locations?",
    answer:
      "Yes! Our Business plan supports unlimited locations with centralized management. Each location can have its own staff, services, and booking page while you manage everything from one dashboard.",
  },
]

export function FaqSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Everything you need to know about Glowbook.
          </p>
        </div>
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
