import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatedSection } from '@/hooks/useScrollAnimation';
import furnitureShowcase from '@/assets/furniture-showcase.jpg';
import bedroomFurniture from '@/assets/bedroom-furniture.jpg';

const FurnitureSection = () => {
  const furnitureCategories = [
    {
      title: "Obývačky",
      description: "Obývačka je vaša vizitka. Miesto, kde sa oslavuje, maratónuje Netflix a riešia plány.",
      tagline: "VUDIKON — My sme obývačky na mieru",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 21l0-4a2 2 0 012-2h4a2 2 0 012 2v4" />
        </svg>
      )
    },
    {
      title: "Spálne",
      description: "Spálňa je vaše útočisko. Miesto, kde končí chaos dňa a začína pokoj noci.",
      tagline: "VUDIKON — My sme spálne na mieru",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      )
    },
    {
      title: "Detské izby",
      description: "Detská izba je malé kráľovstvo. Miesto hier, učenia aj prvých veľkých snov.",
      tagline: "VUDIKON — My sme detské izby na mieru",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.01M15 10h1.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Šatníky",
      description: "Šatník je viac než skriňa. Je to váš osobný showroom.",
      tagline: "VUDIKON — My sme šatníky na mieru",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="nabytok" className="relative py-20 lg:py-32 bg-background overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${furnitureShowcase})` }}></div>
      </div>
      <div className="container mx-auto px-4 lg:px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-playfair font-bold text-secondary mb-6">
            Nábytok na mieru
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-inter">
            Každý priestor má svoju osobnosť. My jej pomáhame naplno sa prejaviť.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {furnitureCategories.map((category, index) => (
            <Card key={index} className="group hover:shadow-brand transition-smooth cursor-pointer bg-gradient-to-br from-background to-muted/30">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 brand-gradient rounded-xl flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-bounce">
                    {category.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-poppins font-bold text-secondary mb-4 group-hover:text-primary transition-smooth">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {category.description}
                    </p>
                    <div className="bg-accent/20 p-4 rounded-lg">
                      <p className="font-semibold text-secondary text-sm">
                        {category.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Furniture Showcase Images */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="relative group rounded-2xl overflow-hidden shadow-elegant">
            <img 
              src={furnitureShowcase} 
              alt="Elegant living room furniture showcase" 
              className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
            />
            <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
              <div className="text-center text-secondary-foreground">
                <h4 className="text-xl font-poppins font-bold mb-2">Obývačky na mieru</h4>
                <p className="text-sm">Elegantný dizajn pre váš domov</p>
              </div>
            </div>
          </div>
          <div className="relative group rounded-2xl overflow-hidden shadow-elegant">
            <img 
              src={bedroomFurniture} 
              alt="Custom bedroom furniture set" 
              className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
            />
            <div className="absolute inset-0 bg-secondary/80 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
              <div className="text-center text-secondary-foreground">
                <h4 className="text-xl font-poppins font-bold mb-2">Spálne na mieru</h4>
                <p className="text-sm">Pohodlie a štýl v jednom</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <AnimatedSection className="relative text-center bg-secondary text-secondary-foreground p-12 rounded-2xl overflow-hidden" animation="scale-in">
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${bedroomFurniture})` }}></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-playfair font-bold mb-6">
              Pripravení na váš projekt?
            </h3>
            <p className="text-xl mb-8 opacity-90 font-inter">
              Porozprávajte nám o vašich predstavách a my ich pretvoríme na realitu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection('kontakt')}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary-glow shadow-brand text-lg px-8 transition-bounce font-inter"
              >
                Získať konzultáciu zdarma
              </Button>
              <Button 
                onClick={() => scrollToSection('vyroba')}
                variant="outline"
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 transition-bounce font-inter"
              >
                Pozrieť výrobu
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FurnitureSection;