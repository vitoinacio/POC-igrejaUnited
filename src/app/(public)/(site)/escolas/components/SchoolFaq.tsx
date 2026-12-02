import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { faqItems } from "../schools.data";
export function SchoolFaq() {
  return (
    <section
      id="como-participar"
      className={cn("ed-band school-faq", schoolsStyles.schoolFaq)}
    >
      <div>
        <p className="px-eyebrow">DÚVIDAS FREQUENTES</p>
        <h2>
          Como
          <br /> <em>começar?</em>
        </h2>
        <p>Tire suas dúvidas sobre as Escolas United.</p>
      </div>
      <Accordion>
        {faqItems.map((item, index) => (
          <AccordionItem key={item.question} value={index}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
