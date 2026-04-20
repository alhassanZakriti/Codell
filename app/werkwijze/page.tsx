import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  MessageSquare, 
  FileSearch, 
  Target, 
  Users, 
  CheckCircle2, 
  TrendingUp,
  Calendar,
  ClipboardCheck,
  Repeat
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Werkwijze | Codell',
  description: 'Ontdek hoe wij werken: van kennismaking tot succesvolle implementatie in drie heldere stappen.',
};

export default function WerkwijzePage() {
  const mainSteps = [
    {
      number: 1,
      icon: MessageSquare,
      title: 'Kennismaking & Intake',
      subtitle: 'Vrijblijvend gesprek en analyse',
      duration: '1-2 weken',
      description: 'We starten met een vrijblijvend kennismakingsgesprek waarin we uw organisatie, huidige situatie, doelen en uitdagingen in kaart brengen.',
      activities: [
        {
          icon: MessageSquare,
          title: 'Kennismakingsgesprek',
          description: 'Gratis intake gesprek (60-90 minuten) waarin we uw organisatie leren kennen.',
        },
        {
          icon: FileSearch,
          title: 'Situatie Analyse',
          description: 'Grondige analyse van uw huidige processen, systemen en kwaliteitsmanagement.',
        },
        {
          icon: Target,
          title: 'Doelen & Behoeften',
          description: 'Identificeren van uw prioriteiten, ambities en specifieke uitdagingen.',
        },
      ],
      deliverables: [
        'Intake rapport met bevindingen',
        'Gap-analyse (indien van toepassing)',
        'Voorstel op maat met aanpak en investering',
        'Heldere tijdlijn en mijlpalen',
      ],
    },
    {
      number: 2,
      icon: ClipboardCheck,
      title: 'Strategische Vastlegging',
      subtitle: 'KPI-gedreven planning en implementatie',
      duration: '2-4 weken',
      description: 'Op basis van de intake ontwikkelen we een gedetailleerd actieplan met concrete KPIs, mijlpalen en een duidelijke implementatiestrategie.',
      activities: [
        {
          icon: Target,
          title: 'Actieplan Ontwikkeling',
          description: 'Opstellen van een gedetailleerd implementatieplan met prioriteiten en fasering.',
        },
        {
          icon: TrendingUp,
          title: 'KPI Definitie',
          description: 'Vaststellen van meetbare doelstellingen en kritieke prestatie-indicatoren.',
        },
        {
          icon: Users,
          title: 'Kick-off & Onboarding',
          description: 'Start implementatie met team alignment en rolverdeling.',
        },
      ],
      deliverables: [
        'Gedetailleerd implementatieplan',
        'KPI dashboard met targets',
        'Procesarchitectuur en workflow design',
        'Resource planning en tijdlijn',
      ],
    },
    {
      number: 3,
      icon: CheckCircle2,
      title: 'Implementatie & Evaluatie',
      subtitle: 'Continue begeleiding en optimalisatie',
      duration: 'Doorlopend',
      description: 'We begeleiden de implementatie hands-on, monitoren de voortgang continu en evalueren periodiek om bij te sturen waar nodig.',
      activities: [
        {
          icon: CheckCircle2,
          title: 'Implementatie Support',
          description: 'Praktische begeleiding bij het uitrollen van processen, procedures en systemen.',
        },
        {
          icon: Users,
          title: 'Training & Coaching',
          description: 'Opleiding van uw team voor succesvolle adoptie en duurzame borging.',
        },
        {
          icon: Repeat,
          title: 'Monitoring & Evaluatie',
          description: 'Continue tracking van KPIs en regelmatige evaluatie met bijsturing.',
        },
      ],
      deliverables: [
        'Geïmplementeerd kwaliteitssysteem',
        'Periodieke voortgangsrapportages',
        'Getrainde medewerkers',
        'Continue optimalisatie en updates',
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
              <Repeat className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Onze Aanpak</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Onze Werkwijze
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Een bewezen aanpak in drie heldere stappen. Van vrijblijvende kennismaking
              tot succesvolle implementatie en duurzame kwaliteitsverbetering.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Timeline */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="In Drie Stappen naar Succes"
            subtitle="Een gestructureerde, bewezen aanpak"
          />

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {mainSteps.map((step) => (
              <Card key={step.number} className="text-center relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </div>
                </div>
                
                <div className="mt-8">
                  <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{step.subtitle}</p>
                  <div className="inline-flex items-center space-x-2 bg-accent/10 px-3 py-1 rounded-full">
                    <Calendar className="w-3 h-3 text-accent" />
                    <span className="text-xs text-accent font-semibold">{step.duration}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Detailed Steps */}
      <Section background="grey">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-24">
            {mainSteps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector - only between steps */}
                {index < mainSteps.length - 1 && (
                  <div className="hidden lg:block absolute left-1/2 -bottom-24 w-1 h-24 bg-gradient-to-b from-accent to-transparent"></div>
                )}

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  {/* Left: Step Info */}
                  <div className={index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="sticky top-8">
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-xl">
                          <step.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-accent mb-1">STAP {step.number}</div>
                          <h2 className="text-3xl font-bold text-primary">{step.title}</h2>
                        </div>
                      </div>

                      <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                        <p className="text-lg text-gray-700 leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar className="w-4 h-4 text-accent" />
                          <span className="font-semibold text-accent">Duur: {step.duration}</span>
                        </div>
                      </div>

                      <Card>
                        <h4 className="font-bold text-primary mb-4 flex items-center">
                          <CheckCircle2 className="w-5 h-5 text-accent mr-2" />
                          Resultaten
                        </h4>
                        <ul className="space-y-2">
                          {step.deliverables.map((deliverable, idx) => (
                            <li key={idx} className="flex items-start text-sm">
                              <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3 mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700">{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                  </div>

                  {/* Right: Activities */}
                  <div className={index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="space-y-4">
                      {step.activities.map((activity, idx) => (
                        <Card key={idx} className="border-l-4 border-accent">
                          <div className="flex items-start space-x-4">
                            <div className="bg-accent/10 p-3 rounded-lg flex-shrink-0">
                              <activity.icon className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                              <h4 className="font-bold text-primary mb-2">{activity.title}</h4>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {activity.description}
                              </p>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Key Principles */}
      <Section background="white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Onze Werkprincipes"
            subtitle="Waar wij voor staan in elk project"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: 'Resultaatgericht',
                description: 'Focus op meetbare resultaten en concrete KPIs.',
              },
              {
                icon: Users,
                title: 'Praktisch & Hands-on',
                description: 'Niet alleen adviseren, maar ook aansluiten bij implementatie.',
              },
              {
                icon: TrendingUp,
                title: 'Continue Verbetering',
                description: 'Structurele optimalisatie voor duurzame groei.',
              },
              {
                icon: CheckCircle2,
                title: 'Transparant',
                description: 'Heldere communicatie en realistische verwachtingen.',
              },
            ].map((principle, index) => (
              <Card key={index} className="text-center">
                <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <principle.icon className="w-7 h-7 text-accent" />
                </div>
                <h4 className="font-bold text-primary mb-2">{principle.title}</h4>
                <p className="text-sm text-gray-600">{principle.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Success Factors */}
      <Section background="primary">
        <div className="max-w-4xl mx-auto text-white">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Succesfactoren</h2>
            <p className="text-xl text-gray-200">
              Deze elementen zorgen voor succesvolle implementaties
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">1</div>
              <h4 className="font-bold mb-2">Commitment</h4>
              <p className="text-sm text-gray-200">
                van management en team voor succesvolle adoptie
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">2</div>
              <h4 className="font-bold mb-2">Communicatie</h4>
              <p className="text-sm text-gray-200">
                Open dialoog en regelmatige afstemming
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-3">3</div>
              <h4 className="font-bold mb-2">Continuïteit</h4>
              <p className="text-sm text-gray-200">
                Structurele inbedding in dagelijkse werkprocessen
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="grey">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary mb-6">
            Klaar voor de Eerste Stap?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Plan een vrijblijvend kennismakingsgesprek en ontdek hoe wij uw organisatie kunnen helpen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Plan kennismaking
            </Button>
            <Button href="/diensten" variant="outline" size="lg">
              Bekijk pakketten
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
