import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { tyreFaqs } from "@/lib/data/faqs"

/**
 * Frequently asked questions accordion for mobile tyre fitting across Sussex.
 */
export function ServiceFaqs() {
  return (
    <section className="border-t bg-secondary/40 py-14 sm:py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            Driver Questions Answered
          </span>
          <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            Mobile Tyre Fitting FAQs
          </h2>
        </div>

        <Accordion defaultValue={["faq-1"]} className="bg-card shadow-2xs">
          {tyreFaqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="px-5 py-4 text-base font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-5 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
