import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import woodTextureBg from '@/assets/wood-texture-bg.jpg';
import geometricPattern from '@/assets/geometric-pattern.png';

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Správa odoslaná!",
        description: "Kontaktujeme vás do 24 hodín. Ďakujeme za váš záujem o VUDIKON.",
      });
      // Reset form
      (e.target as HTMLFormElement).reset();
    }, 2000);
  };

  const contacts = [
    {
      name: "Matej Striženec",
      email: "matej@vudikon.sk",
      role: "Vedúci výroby",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      name: "Peter Striženec",
      email: "peter@vudikon.sk", 
      role: "Obchodný riaditeľ",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 6V8a2 2 0 00-2-2H10a2 2 0 00-2 2v4.01" />
        </svg>
      )
    },
    {
      name: "Všeobecný kontakt",
      email: "info@vudikon.sk",
      role: "Zákaznícky servis",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const locations = [
    {
      city: "Námestovo",
      address: "Hlavná výroba",
      description: "Tradičná dielňa s 30-ročnou históriou",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
        </svg>
      )
    },
    {
      city: "Bratislava",
      address: "Moderná výroba",
      description: "Najnovšie technológie a inovácie",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      )
    }
  ];

  return (
    <section id="kontakt" className="relative py-20 lg:py-32 bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${woodTextureBg})` }}></div>
      </div>
      <div className="absolute top-20 left-10 w-80 h-80 opacity-5">
        <img src={geometricPattern} alt="" className="w-full h-full object-contain rotate-12" />
      </div>
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-secondary mb-6">
            Kontaktujte nás
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Porozprávajme si o vašom budúcom domove. Sme tu pre vás každý deň.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl font-poppins text-secondary">
                Napíšte nám správu
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-secondary">
                      Meno a priezvisko *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Vaše meno"
                      className="transition-smooth focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-secondary">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="vas@email.sk"
                      className="transition-smooth focus:ring-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-secondary">
                    Telefón
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+421 xxx xxx xxx"
                    className="transition-smooth focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-secondary">
                    Predmet *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    required
                    placeholder="Záujem o kuchyňu na mieru"
                    className="transition-smooth focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-secondary">
                    Správa *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Opíšte nám vaše predstavy a požiadavky..."
                    rows={5}
                    className="transition-smooth focus:ring-primary"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full brand-gradient hover:shadow-brand transition-bounce text-lg py-6"
                >
                  {isSubmitting ? "Odosielam..." : "Odoslať správu"}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  * Povinné polia. Odpovieme do 24 hodín.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Team Contacts */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-xl font-poppins text-secondary">
                  Náš tím
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contacts.map((contact, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-smooth">
                    <div className="w-10 h-10 brand-gradient rounded-full flex items-center justify-center text-primary-foreground">
                      {contact.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-secondary">{contact.name}</h4>
                      <p className="text-sm text-muted-foreground">{contact.role}</p>
                      <a 
                        href={`mailto:${contact.email}`}
                        className="text-sm text-primary hover:text-primary-glow transition-smooth font-medium"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Locations */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-xl font-poppins text-secondary">
                  Naše lokácie
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {locations.map((location, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-accent/20 rounded-lg">
                    <div className="w-12 h-12 bg-secondary text-secondary-foreground rounded-lg flex items-center justify-center">
                      {location.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary text-lg">{location.city}</h4>
                      <p className="text-primary font-medium">{location.address}</p>
                      <p className="text-sm text-muted-foreground">{location.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-secondary text-secondary-foreground shadow-elegant">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-poppins font-bold mb-4">
                  Potrebujete rýchlu odpoveď?
                </h3>
                <p className="opacity-90 mb-6">
                  Zavolajte nám priamo alebo napíšte email. Sme tu pre vás každý pracovný deň.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="mailto:info@vudikon.sk"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-glow transition-smooth font-medium"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Napísať email
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;