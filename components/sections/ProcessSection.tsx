import React from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { ClipboardCheck, FileText, CheckCircle } from 'lucide-react';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: ClipboardCheck,
      title: 'Kennismaking & Analyse',
      description: 'Vrijblijvend kennismakingsgesprek waarin we uw situatie, doelen en uitdagingen in kaart brengen.',
      details: [
        'Intake gesprek (gratis)',
        'Analyse huidige situatie',
        'Identificatie verbeterpunten',
        'Voorstel op maat',
      ],
    },
    {
      number: '02',
      icon: FileText,
      title: 'Strategische Vastlegging',
      description: 'Ontwikkeling van een KPI-gedreven actieplan met concrete mijlpalen en meetbare doelstellingen.',
      details: [
        'Opstellen implementatieplan',
        'Definiëren KPIs en targets',
        'Planning en tijdlijn',
        'Resource allocatie',
      ],
    },
    {
      number: '03',
      icon: CheckCircle,
      title: 'Implementatie & Optimalisatie',
      description: 'Hands-on begeleiding bij implementatie, continue monitoring en periodieke evaluatie voor blijvende verbetering.',
      details: [
        'Implementatie ondersteuning',
        'Training van medewerkers',
        'Continue monitoring',
        'Periodieke evaluatie & updates',
      ],
    },
  ];

  return (
    <Section background="grey">
      <SectionHeader
        title="Onze Werkwijze"
        subtitle="Een gestructureerde aanpak in drie heldere stappen"
      />

      <div className="max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute left-16 top-32 w-0.5 h-32 bg-accent/30"></div>
            )}

            <div className="grid md:grid-cols-12 gap-8 mb-16 last:mb-0">
              {/* Step Number & Icon */}
              <div className="md:col-span-3 flex md:flex-col items-center md:items-start space-x-4 md:space-x-0 md:space-y-4">
                <div className="relative">
                  <div className="text-7xl font-bold text-accent/20">
                    {step.number}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-accent p-3 rounded-xl shadow-lg">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="md:col-span-9 bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-2xl font-bold text-primary mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {step.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      <span className="text-gray-700">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline Summary */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center space-x-4 bg-white px-8 py-4 rounded-full shadow-lg">
          <span className="text-sm font-semibold text-gray-600">Gemiddelde doorlooptijd:</span>
          <span className="text-2xl font-bold text-accent">3-6 maanden</span>
          <span className="text-sm text-gray-500">tot certificering</span>
        </div>
      </div>
    </Section>
  );
};

export default ProcessSection;
