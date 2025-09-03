import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
const vudikonLogo = '/lovable-uploads/8e98e879-8b6e-443b-887c-b467e6492530.png';
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-elegant' : 'bg-background/90 backdrop-blur-md shadow-sm'}`}>
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={vudikonLogo} alt="VUDIKON Logo" className="h-8 w-8 lg:h-10 lg:w-10" />
            <div className="flex flex-col">
              <span className="text-lg lg:text-xl font-poppins font-bold text-secondary">
                VUDIKON
              </span>
              
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('o-nas')} className="text-foreground hover:text-primary transition-smooth font-medium">
              O NÁS
            </button>
            <button onClick={() => scrollToSection('kuchyne')} className="text-foreground hover:text-primary transition-smooth font-medium">
              KUCHYNE
            </button>
            <button onClick={() => scrollToSection('nabytok')} className="text-foreground hover:text-primary transition-smooth font-medium">
              NÁBYTOK
            </button>
            <button onClick={() => scrollToSection('vyroba')} className="text-foreground hover:text-primary transition-smooth font-medium">
              VÝROBA
            </button>
            <button onClick={() => scrollToSection('kontakt')} className="text-foreground hover:text-primary transition-smooth font-medium">
              KONTAKT
            </button>
          </nav>

          {/* Contact Email & CTA */}
          <div className="flex items-center space-x-4">
            <div className="hidden xl:flex flex-col text-right">
              <span className="text-sm font-medium text-secondary">Kontakt</span>
              <a href="mailto:info@vudikon.sk" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                info@vudikon.sk
              </a>
            </div>
            <Button onClick={() => scrollToSection('kontakt')} className="brand-gradient hover:shadow-brand transition-smooth">
              Kontaktujte nás
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>;
};
export default Header;