import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, X } from 'lucide-react';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const showAfter = 500; // Show after 500px scroll
      
      setIsVisible(scrollY > showAfter);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsExpanded(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <div className="bg-background border border-border rounded-lg shadow-brand p-4 max-w-xs animate-scale-in">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-playfair font-bold text-secondary text-sm">
              Potrebujete pomoc?
            </h4>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-muted-foreground hover:text-secondary transition-smooth"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mb-4 font-inter">
            Kontaktujte nás pre bezplatnú konzultáciu
          </p>
          <Button
            onClick={scrollToContact}
            size="sm"
            className="w-full brand-gradient hover:shadow-brand transition-bounce text-xs font-inter"
          >
            Napísať správu
          </Button>
        </div>
      ) : (
        <Button
          onClick={() => setIsExpanded(true)}
          size="lg"
          className="rounded-full w-14 h-14 brand-gradient hover:shadow-brand transition-bounce shadow-elegant"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
};

export default FloatingCTA;