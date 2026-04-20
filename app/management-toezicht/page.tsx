import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import IconBox from '@/components/ui/IconBox';
import Button from '@/components/ui/Button';
import { Shield, Users, ClipboardCheck, Clock, Target, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Management & Toezicht | Codell',
  description: 'Interim management, Raad van Toezicht en governance audits voor zorgorganisaties in Nederland.',
};

export default function ManagementToezichtPage() {
  const services = [
    {
      icon: Shield,
      title: 'Interim Management',
      description: 'Ervaren management op interim basis voor overbrugging, transformatie of crisismanagement.',
      benefits: [
        'Directe beschikbaarheid en snelle inzetbaarheid',
        'Kennis van zorg én bedrijfsvoering',
        'Objectieve blik en frisse energie',
        'Focus op kennisoverdracht',
      ],
      applications: [
        'Overbrugging bij vacature',
        'Reorganisaties en fusies',
        'Crisismanagement',
        'Groei-trajecten',
      ],
    },
    {
      icon: Users,
      title: 'Raad van Toezicht & Advies',
      description: 'Professioneel toezicht en strategisch advies voor bestuurders en stakeholders.',
      benefits: [
        'Onafhankelijke toetsing van beleid',
        'Strategische sparring voor bestuurders',
        'Governance expertise',
        'Netwerk en ervaring in de zorg',
      ],
      applications: [
        'Raad van Toezicht lidmaatschap',
        'Adviesraad posities',
        'Strategische vraagstukken',
        'Stakeholder management',
      ],
    },
    {
      icon: ClipboardCheck,
      title: 'Governance Audit',
      description: 'Grondige analyse van uw governance structuur met concrete aanbevelingen voor verbetering.',
      benefits: [
        'Volledige governance scan',
        'Best practices uit de sector',
        'Concrete verbeterplannen',
        'Implementatie ondersteuning',
      ],
      applications: [
        'Periodieke governance check',
        'Voorbereiding toezicht',
        'Compliance verificatie',
        'Risicobeheersing',
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl">
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Governance & Autoriteit</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Management & Toezicht
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Sterke governance is de basis van een succesvolle zorgorganisatie.
              Wij leveren ervaren interim managers en toezichthouders die uw organisatie
              naar een hoger niveau tillen.
            </p>
          </div>
        </div>
      </section>

      {/* Importance Section */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Waarom Governance Belangrijk Is"
            subtitle="In de complexe zorgsector is professioneel bestuur en toezicht essentieel"
          />

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card hover={false} className="border-l-4 border-accent">
              <h3 className="text-xl font-bold text-primary mb-3">Voor de Organisatie</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                  <span>Betere strategische besluitvorming</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                  <span>Versterkte risicobeheersing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                  <span>Verhoogde transparantie</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                  <span>Duurzame groei en continuïteit</span>
                </li>
              </ul>
            </Card>

            <Card hover={false} className="border-l-4 border-primary">
              <h3 className="text-xl font-bold text-primary mb-3">Voor Stakeholders</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <span>Vertrouwen in bestuur en management</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <span>Onafhankelijke toetsing</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <span>Bescherming van belangen</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                  <span>Compliance met regelgeving</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      {/* Services Overview */}
      <Section background="grey">
        <SectionHeader
          title="Onze Diensten"
          subtitle="Drie kerngebieden waar wij uw governance versterken"
        />

        <div className="space-y-16">
          {services.map((service, index) => (
            <Card key={index} className="!p-0 overflow-hidden">
              <div className="grid md:grid-cols-5">
                <div className="md:col-span-2 bg-gradient-to-br from-primary to-primary-light p-8 flex flex-col justify-center items-center text-white">
                  <IconBox icon={service.icon} size="lg" className="!bg-white/20 !text-white mb-4" />
                  <h3 className="text-2xl font-bold text-center">{service.title}</h3>
                </div>

                <div className="md:col-span-3 p-8">
                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Voordelen</h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 mt-2"></div>
                            <span className="text-gray-600">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-primary mb-3">Toepassingen</h4>
                      <ul className="space-y-2">
                        {service.applications.map((application, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2"></div>
                            <span className="text-gray-600">{application}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Timeline/Process */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Hoe We Werken"
            subtitle="Van kennismaking tot succesvolle samenwerking"
          />

          <div className="space-y-6">
            {[
              {
                phase: 'Fase 1',
                title: 'Intake & Matching',
                duration: '1 week',
                description: 'Grondige inventarisatie van uw vraagstuk, organisatie en verwachtingen.',
              },
              {
                phase: 'Fase 2',
                title: 'Voorstel & Onboarding',
                duration: '1-2 weken',
                description: 'Gedetailleerd voorstel met doelstellingen, aanpak en planning.',
              },
              {
                phase: 'Fase 3',
                title: 'Uitvoering & Monitoring',
                duration: 'Op maat',
                description: 'Hands-on uitvoering met regelmatige evaluatie en bijsturing.',
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-6 bg-background-light p-6 rounded-xl">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <span className="font-bold text-white">{index + 1}</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xl font-bold text-primary">{item.title}</h4>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="primary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Interesse in Professioneel Management of Toezicht?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Neem contact op voor een vrijblijvend gesprek over uw situatie en mogelijkheden.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Plan een gesprek
          </Button>
        </div>
      </Section>
    </>
  );
}
