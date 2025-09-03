import { Button } from '@/components/ui/button';
const vudikonLogo = '/lovable-uploads/8e98e879-8b6e-443b-887c-b467e6492530.png';
import heroKitchenBg from '@/assets/hero-kitchen-bg.jpg';
const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroKitchenBg})`
    }}>
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
      </div>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full border-4 border-primary-foreground animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full border-2 border-primary-foreground animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full border-2 border-primary-foreground animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-primary-foreground mb-6 leading-tight">
            Kuchyne sú on,<br />
            <span className="relative">
              to je VUDIKON
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-primary-foreground opacity-50"></div>
            </span>
          </h1>

          {/* Subtitle */}
          <div className="mb-8">
            <p className="text-xl lg:text-2xl text-primary-foreground/90 font-inter font-semibold tracking-wide">
              TRADITION TURNED ON.
            </p>
          </div>

          {/* Description */}
          <p className="text-lg lg:text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed font-inter">
            Rodinná firma s 30-ročnou tradíciou výroby kuchýň a nábytku na mieru. 
            Remeselnosť, kvalita a láska k drevu v každom kuse.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={() => scrollToSection('kuchyne')} size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-elegant text-lg px-8 py-6 transition-bounce">
              Zobraziť kuchyne
            </Button>
            <Button onClick={() => scrollToSection('kontakt')} size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-elegant text-lg px-8 py-6 transition-bounce">
              Kontaktujte nás
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-playfair font-bold text-primary-foreground">
                30+
              </div>
              <p className="text-primary-foreground/80 font-inter">Rokov tradície</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-playfair font-bold text-primary-foreground">
                2
              </div>
              <p className="text-primary-foreground/80 font-inter">Výrobné závody</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl lg:text-4xl font-playfair font-bold text-primary-foreground">
                100%
              </div>
              <p className="text-primary-foreground/80 font-inter">Na mieru</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>;
};
export default Hero;