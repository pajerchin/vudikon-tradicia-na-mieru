import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';

const FAQSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: "Ako dlho trvá výroba kuchyne na mieru?",
      answer: "Celý proces od objednávky po montáž trvá typicky 6-8 týždňov. Závisí to od zložitosti projektu a dostupnosti materiálov. Po prvotnej konzultácii vám poskytneme presný harmonogram."
    },
    {
      question: "Poskytujete záruku na váš nábytok?",
      answer: "Áno, poskytujeme 5-ročnú záruku na všetok nami vyrobený nábytok. Záručné podmienky pokrývajú materiálové chyby a defekty v spracovaní. Taktiež poskytujeme bezplatný servis počas záručnej doby."
    },
    {
      question: "Je možné vidieť vzorky materiálov pred objednávkou?",
      answer: "Samozrejme! V rámci bezplatnej konzultácie vám prinesieme vzorky všetkých materiálov - dreva, laminátov, kovanie a farieb. Môžete si ich vyskúšať priamo u vás doma pri vašom osvetlení."
    },
    {
      question: "Robíte aj kompletné rekonštrukcie interiérov?",
      answer: "Áno, okrem výroby nábytku poskytujeme aj kompletnú službu rekonštrukcie interiérov. Máme vlastných projektantov, elektrikárov a iných remeselníkov, takže dokážeme zrealizovať celý projekt od A po Z."
    },
    {
      question: "Aké druhy dreva používate?",
      answer: "Pracujeme s najkvalitnejšími druhmi dreva - dub, buk, čerešňa, orech a exotické dreva. Všetko drevo pochádza od overených dodávateľov a spĺňa najvyššie štandardy kvality. Taktiež používame moderné laminátové a lakované povrchy."
    },
    {
      question: "Môžem zmeniť návrh počas výroby?",
      answer: "Menšie úpravy sú možné v počiatočnej fáze výroby, ale môžu ovplyvniť termín dodania. Väčšie zmeny nie sú možné po zahájení výroby. Preto je dôležité dobre premyslieť návrh počas konzultácie."
    },
    {
      question: "Ako prebieha montáž nábytku?",
      answer: "Montáž vykonávajú naši skúsení montážnici, ktorí sa postarajú aj o prípravu priestoru a následné upratanie. Montáž kuchyne trvá 1-2 dni, väčších projektov 2-5 dní. Všetko zariadenie je pred odovzdaním otestované."
    },
    {
      question: "Aké sú platobné podmienky?",
      answer: "Po odsúhlasení návrhu požadujeme zálohu 50% z celkovej sumy. Zvyšok uhradíte po dokončení montáže. Akceptujeme platby v hotovosti, prevodom alebo kartou. Možná je aj splátková dohoda."
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-playfair font-bold text-secondary mb-6">
            Často kladené otázky
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-inter">
            Máte otázky? Nájdite odpovede na najčastejšie otázky o našich službách.
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="fade-in-up">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6 hover:shadow-brand transition-smooth"
                >
                  <AccordionTrigger className="text-left font-poppins font-semibold text-secondary hover:text-primary transition-smooth py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6 font-inter">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </AnimatedSection>

          {/* CTA */}
          <AnimatedSection className="mt-16 text-center" animation="scale-in">
            <div className="bg-accent/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-playfair font-bold text-secondary mb-4">
                Nenašli ste odpoveď na svoju otázku?
              </h3>
              <p className="text-muted-foreground mb-6 font-inter">
                Kontaktujte nás a my vám odpovieme do 24 hodín
              </p>
              <Button 
                onClick={scrollToContact}
                size="lg"
                className="brand-gradient hover:shadow-brand transition-bounce text-lg px-8"
              >
                Položiť otázku
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;