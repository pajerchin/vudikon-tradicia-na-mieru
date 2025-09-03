import { Card, CardContent } from '@/components/ui/card';
import workshopModern from '@/assets/workshop-modern.jpg';
import woodTextureBg from '@/assets/wood-texture-bg.jpg';

const ManufacturingSection = () => {
  const values = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: "Vlastná výroba",
      description: "Dve výroby v Námestove a Bratislave"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Vyrobené na mieru",
      description: "Žiadne kompromisy, všetko presne podľa priestoru"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16l-3-3m3 3l3-3" />
        </svg>
      ),
      title: "Slovenská tradícia",
      description: "30 rokov poctivej práce na Slovensku"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Remeselná poctivosť",
      description: "Drevo v rukách majstrov, nie len strojov"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Individuálny prístup",
      description: "Od prvého návrhu po posledný dotyk"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "30 rokov skúseností",
      description: "Nábytok, ktorý vydrží generácie"
    }
  ];

  return (
    <section id="vyroba" className="relative py-20 lg:py-32 wood-gradient overflow-hidden">
      {/* Background Workshop Image */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${workshopModern})` }}></div>
      </div>
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-secondary mb-6">
            VUDIKON, viac ako 30 rokov stolárskej tradície
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Card className="relative bg-secondary text-secondary-foreground shadow-elegant overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${woodTextureBg})` }}></div>
            </div>
            <CardContent className="relative p-8 lg:p-12 text-center z-10">
              <h3 className="text-2xl lg:text-3xl font-poppins font-bold mb-8">
                PREČO VUDIKON?
              </h3>
              <p className="text-lg lg:text-xl opacity-90 leading-relaxed">
                Pretože veríme, že každý dom si zaslúži nábytok, ktorý nie je len krásny, 
                ale má aj dušu a príbeh. Príbeh remeselnej práce, rodinnej tradície a lásky k drevu.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="group hover:shadow-brand transition-smooth bg-background">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 brand-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground group-hover:scale-110 transition-bounce">
                  {value.icon}
                </div>
                <div className="flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-primary mr-2">✓</span>
                  <h3 className="text-lg font-poppins font-bold text-secondary">
                    {value.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="mt-20">
          <h3 className="text-2xl lg:text-3xl font-poppins font-bold text-secondary text-center mb-12">
            Náš proces výroby
          </h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Konzultácia", desc: "Diskutujeme vaše potreby a predstavy" },
              { step: "02", title: "Návrh", desc: "Vytvoríme presný 3D model vášho nábytku" },
              { step: "03", title: "Výroba", desc: "Remeselná práca v našich dielňach" },
              { step: "04", title: "Montáž", desc: "Profesionálna inštalácia u vás doma" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 brand-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-xl font-bold">
                  {item.step}
                </div>
                <h4 className="text-lg font-poppins font-bold text-secondary mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingSection;