import vudikonLogo from '@/assets/vudikon-logo.png';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Company */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src={vudikonLogo} 
                alt="VUDIKON Logo" 
                className="h-10 w-10"
              />
              <div>
                <div className="text-xl font-poppins font-bold">VUDIKON</div>
                <div className="text-sm opacity-80">TRADITION TURNED ON.</div>
              </div>
            </div>
            <p className="text-secondary-foreground/80 max-w-md leading-relaxed">
              Rodinná firma s 30-ročnou tradíciou výroby kuchýň a nábytku na mieru. 
              Remeselnosť, kvalita a láska k drevu v každom kuse.
            </p>
            <div className="flex space-x-4">
              <div className="text-sm">
                <div className="font-semibold">Námestovo</div>
                <div className="opacity-80">Hlavná výroba</div>
              </div>
              <div className="text-sm">
                <div className="font-semibold">Bratislava</div>
                <div className="opacity-80">Moderná výroba</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-poppins font-bold text-lg">Navigácia</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection('o-nas')}
                className="block text-secondary-foreground/80 hover:text-primary transition-smooth"
              >
                O nás
              </button>
              <button 
                onClick={() => scrollToSection('kuchyne')}
                className="block text-secondary-foreground/80 hover:text-primary transition-smooth"
              >
                Kuchyne
              </button>
              <button 
                onClick={() => scrollToSection('nabytok')}
                className="block text-secondary-foreground/80 hover:text-primary transition-smooth"
              >
                Nábytok
              </button>
              <button 
                onClick={() => scrollToSection('vyroba')}
                className="block text-secondary-foreground/80 hover:text-primary transition-smooth"
              >
                Výroba
              </button>
              <button 
                onClick={() => scrollToSection('kontakt')}
                className="block text-secondary-foreground/80 hover:text-primary transition-smooth"
              >
                Kontakt
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-poppins font-bold text-lg">Kontakt</h4>
            <div className="space-y-3">
              <div>
                <a 
                  href="mailto:info@vudikon.sk"
                  className="text-primary hover:text-primary-glow transition-smooth font-medium"
                >
                  info@vudikon.sk
                </a>
                <p className="text-sm text-secondary-foreground/80">Všeobecný kontakt</p>
              </div>
              <div>
                <a 
                  href="mailto:matej@vudikon.sk"
                  className="text-primary hover:text-primary-glow transition-smooth font-medium"
                >
                  matej@vudikon.sk
                </a>
                <p className="text-sm text-secondary-foreground/80">Vedúci výroby</p>
              </div>
              <div>
                <a 
                  href="mailto:peter@vudikon.sk"
                  className="text-primary hover:text-primary-glow transition-smooth font-medium"
                >
                  peter@vudikon.sk
                </a>
                <p className="text-sm text-secondary-foreground/80">Obchodný riaditeľ</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-secondary-foreground/60 text-sm">
              © 2024 VUDIKON. Všetky práva vyhradené. 30 rokov tradície.
            </p>
            <p className="text-secondary-foreground/80 text-sm font-medium">
              "Domov, ktorý vydrží" ™
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;