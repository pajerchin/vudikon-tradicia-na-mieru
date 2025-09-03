import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import KitchenGallery from '@/components/KitchenGallery';

const KitchenSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="kuchyne" className="py-20 lg:py-32 wood-gradient">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-secondary mb-6">
              Kuchyne na mieru
            </h2>
            <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Kuchyňa je srdce domova. Miesto, kde sa varí, plánuje, debatuje... a občas tancuje medzi hrncami.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Card className="bg-background shadow-elegant hover:shadow-brand transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 brand-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-secondary mb-3">Presnosť na milimeter</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Každá kuchyňa je navrhnutá a vyrobená presne podľa vašich rozmerov a potrieb.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background shadow-elegant hover:shadow-brand transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 brand-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-secondary mb-3">Moderné materiály</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Používame kvalitné materiály na báze dreva s dlhodobou zárukou.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background shadow-elegant hover:shadow-brand transition-smooth">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 brand-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-secondary mb-3">S láskou k detailom</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Každý detail je premyslený pre maximálnu funkčnosť a estetiku.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center lg:text-left">
              <div className="bg-secondary text-secondary-foreground p-8 lg:p-12 rounded-2xl mb-8">
                <p className="text-xl lg:text-2xl font-poppins leading-relaxed mb-6">
                  "Vo VUDIKONe robíme kuchyne, ktoré vyzerajú ikonicky a fungujú každý deň. 
                  Pripravené zvládnuť kulinárske majstrovstvá aj rýchle raňajky na stojáka."
                </p>
                <div className="text-lg font-semibold">
                  VUDIKON — My sme kuchyne na mieru.
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={() => scrollToSection('kontakt')}
                  size="lg"
                  className="brand-gradient hover:shadow-brand transition-bounce text-lg px-8"
                >
                  Požiadať o konzultáciu
                </Button>
                <Button 
                  onClick={() => scrollToSection('vyroba')}
                  variant="outline"
                  size="lg"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 transition-bounce"
                >
                  Zobraziť výrobu
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Kitchen Gallery Section */}
        <div className="mt-20">
          <KitchenGallery />
        </div>
      </div>
    </section>
  );
};

export default KitchenSection;