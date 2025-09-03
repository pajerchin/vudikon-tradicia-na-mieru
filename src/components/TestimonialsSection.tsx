import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import customer1 from '@/assets/customer-1.jpg';
import customer2 from '@/assets/customer-2.jpg';
import customer3 from '@/assets/customer-3.jpg';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mária Novotná",
      location: "Bratislava",
      rating: 5,
      text: "VUDIKON nám vytvoril vysnívanú kuchyňu presne podľa našich predstáv. Kvalita spracovania je úžasná a servis na najvyššej úrovni. Odporúčame každému!",
      image: customer1,
      project: "Moderná kuchyňa na mieru"
    },
    {
      id: 2,
      name: "Peter Kováč",
      location: "Žilina",
      rating: 5,
      text: "30 rokov tradície sa pozná na každom detaile. Nábytok je nielen krásny, ale aj funkčný. Perfektne využitý priestor v našej obývačke.",
      image: customer2,
      project: "Obývačková stena"
    },
    {
      id: 3,
      name: "Tomáš a Jana Horváthovi",
      location: "Košice",
      rating: 5,
      text: "Od konzultácie po montáž - všetko prebehlo hladko. Tím VUDIKON je profesionálny a ich práca hovorí za seba. Určite sa k nim vrátime!",
      image: customer3,
      project: "Kompletný interiér"
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-playfair font-bold text-secondary mb-6">
            Čo hovoria naši zákazníci
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-inter">
            Každý projekt je pre nás jedinečný príbeh. Pozrite si, čo hovoria spokojní zákazníci.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection
              key={testimonial.id}
              animation="fade-in-up"
              delay={index * 200}
            >
              <Card className="group hover:shadow-brand transition-smooth bg-background h-full">
                <CardContent className="p-8 h-full flex flex-col">
                  {/* Rating Stars */}
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 text-yellow-400 fill-current" 
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-muted-foreground leading-relaxed mb-8 flex-grow font-inter">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20"
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-poppins font-bold text-secondary">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.location}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        {testimonial.project}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* Stats Section */}
        <AnimatedSection className="mt-20" animation="scale-in">
          <div className="bg-secondary text-secondary-foreground p-12 rounded-2xl text-center">
            <h3 className="text-2xl lg:text-3xl font-playfair font-bold mb-8">
              Dôvera, ktorú si váž
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <div className="text-4xl lg:text-5xl font-playfair font-bold">
                  500+
                </div>
                <p className="text-sm opacity-90 font-inter">Spokojných zákazníkov</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl lg:text-5xl font-playfair font-bold">
                  98%
                </div>
                <p className="text-sm opacity-90 font-inter">Odporúčania</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl lg:text-5xl font-playfair font-bold">
                  5★
                </div>
                <p className="text-sm opacity-90 font-inter">Priemerné hodnotenie</p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl lg:text-5xl font-playfair font-bold">
                  30
                </div>
                <p className="text-sm opacity-90 font-inter">Rokov tradície</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;