import React from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { Target, BarChart3, TrendingUp, Shield } from 'lucide-react';

const ValuePropositionSection: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Meetbare Kwaliteit',
      description: 'KPI-gedreven aanpak met concrete, meetbare resultaten. U weet precies waar u staat en wat er verbetert.',
    },
    {
      icon: BarChart3,
      title: 'Efficiënte Bedrijfsvoering',
      description: 'Onze systemen verbeteren niet alleen kwaliteit, maar optimaliseren ook uw operationele processen en kostenstructuur.',
    },
    {
      icon: TrendingUp,
      title: 'Duurzame Groei',
      description: 'Wij bouwen aan fundamenten die meetgroeien. Systemen die schaalbaar en aanpasbaar zijn voor de toekomst.',
    },
    {
      icon: Shield,
      title: 'Compliance & Zekerheid',
      description: 'Blijf continu compliant met wet- en regelgeving. Wij houden u proactief op de hoogte van veranderingen.',
    },
  ];

  return (
    <Section background="white">
      <SectionHeader
        title="Waarom Codell?"
        subtitle="De waarde die wij toevoegen aan uw organisatie"
      />

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {values.map((value, index) => (
          <div key={index} className="flex items-start space-x-6 group">
            <div className="bg-accent/10 p-4 rounded-xl group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
              <value.icon className="w-8 h-8 text-accent group-hover:text-white transition-colors duration-300" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-primary mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Value Statement */}
      <div className="mt-16 bg-gradient-to-r from-primary to-primary-light rounded-2xl p-12 text-center text-white">
        <h3 className="text-3xl font-bold mb-4">
          Van Compliance naar Competitief Voordeel
        </h3>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto">
          Wij zien kwaliteitsmanagement niet als een verplichting, maar als een strategische investering
          die uw organisatie sterker, efficiënter en klantgerichter maakt.
        </p>
      </div>
    </Section>
  );
};

export default ValuePropositionSection;
