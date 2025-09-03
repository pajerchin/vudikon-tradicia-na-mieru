import { Card, CardContent } from '@/components/ui/card';
const AboutSection = () => {
  return <section id="o-nas" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-poppins font-bold text-secondary mb-8">
            Rodinná tradícia už 30 rokov
          </h2>
          <div className="w-24 h-1 brand-gradient mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="wood-gradient shadow-elegant">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-secondary mb-6">
                  <strong>VUDIKON nevznikol náhodou.</strong> Za ním stojí viac ako tri desaťročia rodinnej firmy Drevoefekt, 
                  ktorá vyrástla na poctivej stolárskej práci a láske k drevu.
                </p>
                
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  Myšlienka vytvoriť značku, ktorá nebude len vyrábať nábytok, ale bude ľuďom pomáhať pretvárať 
                  ich vysnívané bývanie na realitu. Tak vznikol VUDIKON - odpoveď na rastúci dopyt po kvalite, 
                  estetike a domove s dušou.
                </p>
                
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  Chceme, aby ste si tento krásny okamih zariaďovania interiéru s nami užili. Urobíme všetko 
                  pre to, aby proces výberu kuchyne či interiéru bol radosťou.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-poppins font-bold text-secondary">VUDIKON Filozofia</h3>
              </div>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                <strong className="text-secondary">VUDIKON (wood + icon)</strong> je viac než názov. 
                Je to náš záväzok, že každá kuchyňa, obývačka či interiér sa stane ikonou vášho domova.
              </p>
              
              <div className="bg-secondary text-secondary-foreground p-6 rounded-lg">
                <p className="text-xl font-poppins font-semibold text-center">
                  "To je VUDIKON. Domov, ktorý vydrží."
                </p>
              </div>
            </div>

            {/* Key Values */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-accent/20 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <p className="text-sm text-muted-foreground">VUDIKON (wooje viac než názov. Je to náš záväzok, že každá kuchyňa, obývačka či interiér sa stane ikonou vášho domova.</p>
              </div>
              <div className="text-center p-4 bg-accent/20 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Slovenská výroba</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;