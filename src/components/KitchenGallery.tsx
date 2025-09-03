import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { AnimatedSection } from '@/hooks/useScrollAnimation';

// Import kitchen images
import kitchenModern from '@/assets/kitchen-modern-white.jpg';
import kitchenRustic from '@/assets/kitchen-rustic-wood.jpg';
import kitchenIndustrial from '@/assets/kitchen-industrial-dark.jpg';
import kitchenClassic from '@/assets/kitchen-classic-cherry.jpg';
import kitchenScandinavian from '@/assets/kitchen-scandinavian-oak.jpg';
import kitchenLuxury from '@/assets/kitchen-luxury-contemporary.jpg';

const KitchenGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const kitchenStyles = [
    {
      id: 1,
      title: "Moderné minimalistické",
      description: "Čisté línie, svetlé farby, praktický dizajn",
      image: kitchenModern,
      features: ["Vysoký lesk", "Integrované spotrebiče", "Ostrovček"]
    },
    {
      id: 2,
      title: "Rustikálne farmhouse",
      description: "Prírodné drevo, vintage prvky, útulná atmosféra",
      image: kitchenRustic,
      features: ["Masívne drevo", "Medené prvky", "Viditeľné trámy"]
    },
    {
      id: 3,
      title: "Industriálne",
      description: "Tmavé farby, kovové prvky, moderný vzhľad",
      image: kitchenIndustrial,
      features: ["Betónové dosky", "Černý kov", "Edison žiarovky"]
    },
    {
      id: 4,
      title: "Klasické tradičné",
      description: "Bohaté drevo, elegantné detaily, nadčasový štýl",
      image: kitchenClassic,
      features: ["Cherry drevo", "Žulové dosky", "Mosadzné prvky"]
    },
    {
      id: 5,
      title: "Škandinávske",
      description: "Svetlé drevo, jednoduché línie, prirodzené materiály",
      image: kitchenScandinavian,
      features: ["Dubové drevo", "Biely mramor", "Minimálny dizajn"]
    },
    {
      id: 6,
      title: "Luxusné contemporary",
      description: "Prémiové materiály, sofistikovaný dizajn",
      image: kitchenLuxury,
      features: ["Vysoký lesk", "Mramorový ostrov", "Vinotéka"]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12">
      {/* Gallery Header */}
      <AnimatedSection className="text-center">
        <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-secondary mb-4">
          Naše štýly kuchýň
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto font-inter">
          Od minimalistických po luxusné - každá kuchyňa je jedinečná ako váš domov
        </p>
      </AnimatedSection>

      {/* Kitchen Gallery Carousel */}
      <AnimatedSection animation="fade-in-up" delay={200}>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {kitchenStyles.map((kitchen) => (
              <CarouselItem key={kitchen.id} className="md:basis-1/2 lg:basis-1/3">
                <Card 
                  className="group hover:shadow-brand transition-smooth cursor-pointer overflow-hidden h-full"
                  onClick={() => setSelectedImage(kitchen.image)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={kitchen.image}
                      alt={kitchen.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-smooth duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-4">
                      <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary-glow shadow-elegant">
                        Zobraziť detail
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h4 className="text-lg font-playfair font-bold text-secondary mb-2">
                      {kitchen.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3 font-inter">
                      {kitchen.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {kitchen.features.map((feature, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-accent/20 text-accent-foreground text-xs rounded-md font-inter hover:bg-accent/30 transition-smooth"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </AnimatedSection>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Kitchen detail"
              className="w-full h-auto rounded-lg shadow-elegant"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center hover:bg-secondary/80 transition-smooth"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <AnimatedSection className="text-center bg-accent/10 p-8 rounded-lg" animation="scale-in">
        <h4 className="text-xl font-playfair font-bold text-secondary mb-4">
          Máte predstavu o svojej vysnívanej kuchyni?
        </h4>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto font-inter">
          Poraďte sa s našimi odborníkmi a nájdeme štýl, ktorý dokonale sedí vašemu domovu
        </p>
        <Button 
          onClick={scrollToContact}
          className="brand-gradient hover:shadow-brand transition-bounce font-inter"
        >
          Bezplatná konzultácia
        </Button>
      </AnimatedSection>
    </div>
  );
};

export default KitchenGallery;