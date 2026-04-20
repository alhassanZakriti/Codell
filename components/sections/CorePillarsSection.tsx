import React from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import IconBox from '@/components/ui/IconBox';
import Button from '@/components/ui/Button';
import { Rocket, Award, Lightbulb, ArrowRight } from 'lucide-react';

const CorePillarsSection: React.FC = () => {
  const pillars = [
    {
      icon: Rocket,
      title: 'Opstart & Schaalvergroting',
      description: 'Van startende onderneming tot succesvolle scale-up. Wij helpen u met het opzetten van een solide foundation en begeleiden groei.',
      features: [
        'Opzetten kwaliteitsmanagementsysteem',
        'Implementatie processen en procedures',
        'Bedrijfseconomische planning',
        'Begeleiding naar certificering',
      ],
      link: '/diensten#opstart',
    },
    {
      icon: Award,
      title: 'Certificering (HKZ / ISO 9001)',
      description: 'Complete begeleiding richting HKZ en ISO 9001 certificering. Van voorbereiding tot succesvolle audit.',
      features: [
        'Gap-analyse en actieplan',
        'Implementatie HKZ/ISO normen',
        'Interne audits en voorbereiding',
        'Audit-begeleiding en nazorg',
      ],
      link: '/diensten#certificering',
    },
    {
      icon: Lightbulb,
      title: 'Strategische Consultancy',
      description: 'Strategisch advies voor complexe vraagstukken. Van governance tot operationele excellentie.',
      features: [
        'Governance en Raad van Toezicht',
        'Strategische bedrijfsvoering',
        'Interim management posities',
        'Organisatie-ontwikkeling',
      ],
      link: '/diensten#consultancy',
    },
  ];

  return (
    <Section background="grey">
      <SectionHeader
        title="Onze Kernpijlers"
        subtitle="Drie gebieden waarop wij uw zorgorganisatie naar een hoger niveau tillen"
      />

      <div className="grid md:grid-cols-3 gap-8">
        {pillars.map((pillar, index) => (
          <Card key={index} className="flex flex-col h-full">
            <IconBox icon={pillar.icon} size="lg" className="mb-6" />
            
            <h3 className="text-2xl font-bold text-primary mb-4">
              {pillar.title}
            </h3>
            
            <p className="text-gray-600 mb-6 flex-grow">
              {pillar.description}
            </p>

            <div className="space-y-3 mb-6">
              {pillar.features.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-accent mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <Button href={pillar.link} variant="outline" className="w-full mt-auto">
              Meer informatie
            </Button>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default CorePillarsSection;
