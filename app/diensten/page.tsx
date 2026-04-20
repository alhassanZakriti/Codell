import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Check, Zap, Rocket, Award, BarChart3, Clock, Euro } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Diensten & Pakketten | Codell',
  description: 'Kwaliteit als Service en Consultancy diensten voor thuiszorg en jeugdzorg organisaties.',
};

export default function DienstenPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Onze Dienstverlening</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Diensten & Pakketten
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Kies de vorm van ondersteuning die het beste bij uw organisatie past.
              Van volledige kwaliteitsmanagement tot strategisch advies op projectbasis.
            </p>
          </div>
        </div>
      </section>

      {/* Service Types Overview */}
      <Section background="white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Twee Manieren van Samenwerken"
            subtitle="Structurele dienstverlening of consultancy op uurbasis"
          />

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="text-center border-2 border-accent/20">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Kwaliteit als Service</h3>
              <p className="text-gray-600 mb-4">
                Continu partnership voor structureel kwaliteitsmanagement. Wij worden uw externe
                kwaliteitsafdeling met wekelijkse strategische support.
              </p>
              <div className="inline-block bg-accent/10 px-4 py-2 rounded-full">
                <span className="text-accent font-semibold">Maandelijks abonnement</span>
              </div>
            </Card>

            <Card className="text-center border-2 border-primary/20">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Consultancy & Auditing</h3>
              <p className="text-gray-600 mb-4">
                Projectmatige ondersteuning voor specifieke vraagstukken. Ideaal voor
                eenmalige audits, analyses of strategische projecten.
              </p>
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full">
                <span className="text-primary font-semibold">Op uurbasis</span>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Kwaliteit als Service - Detailed */}
      <Section background="grey" id="kwaliteit-service">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Kwaliteit als Service (KMS)"
            subtitle="Uw externe kwaliteitsafdeling met strategische support"
          />

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Starter Package */}
            <Card className="flex flex-col relative">
              <div className="mb-6">
                <div className="inline-flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full mb-4">
                  <span className="text-xs font-semibold text-gray-600">STARTER</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Basis KMS</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-primary">€995</span>
                  <span className="text-gray-500 ml-2">/maand</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Perfect voor startende organisaties
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">KMS implementatie & beheer</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Basis procesbeschrijvingen</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Maandelijkse updates</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Email support (48u)</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Kwartaal rapportage</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">4 uur strategisch overleg/maand</span>
                </li>
              </ul>

              <Button href="/contact" variant="outline" className="w-full">
                Selecteer Basis
              </Button>
            </Card>

            {/* Professional Package - FEATURED */}
            <Card className="flex flex-col relative border-2 border-accent shadow-2xl transform scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-accent text-white px-4 py-1 rounded-full text-xs font-bold">
                  MEEST GEKOZEN
                </div>
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center space-x-2 bg-accent/10 px-3 py-1 rounded-full mb-4">
                  <span className="text-xs font-semibold text-accent">PROFESSIONAL</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Premium KMS</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-accent">€1.795</span>
                  <span className="text-gray-500 ml-2">/maand</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Ideaal voor groeiende organisaties
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 font-medium">Alles uit Basis, plus:</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Uitgebreid KMS met dashboards</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">HKZ/ISO voorbereiding</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Interne audit (2x/jaar)</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">24u support</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Maandelijkse rapportage</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">8 uur strategisch overleg/maand</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">KPI tracking & analyse</span>
                </li>
              </ul>

              <Button href="/contact" variant="primary" className="w-full">
                Selecteer Premium
              </Button>
            </Card>

            {/* Enterprise Package */}
            <Card className="flex flex-col relative">
              <div className="mb-6">
                <div className="inline-flex items-center space-x-2 bg-primary/10 px-3 py-1 rounded-full mb-4">
                  <span className="text-xs font-semibold text-primary">ENTERPRISE</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Enterprise KMS</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-primary">Op maat</span>
                </div>
                <p className="text-gray-600 text-sm">
                  Voor grote of complexe organisaties
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700 font-medium">Alles uit Premium, plus:</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Multi-locatie support</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Dedicated quality manager</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Custom integraties</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Real-time monitoring</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Priority support</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Onbeperkt strategisch overleg</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">Training & coaching programma</span>
                </li>
              </ul>

              <Button href="/contact" variant="secondary" className="w-full">
                Neem Contact Op
              </Button>
            </Card>
          </div>
        </div>
      </Section>

      {/* Consultancy Services */}
      <Section background="white" id="consultancy">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Consultancy & Auditing"
            subtitle="Projectmatige ondersteuning op uurbasis"
          />

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-primary to-primary-light text-white">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-bold mb-2">€125</h3>
                  <p className="text-gray-200">per uur (excl. BTW)</p>
                </div>
                <div className="bg-white/20 p-4 rounded-xl">
                  <Euro className="w-8 h-8" />
                </div>
              </div>

              <div className="space-y-3 border-t border-white/20 pt-6">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-accent mr-3" />
                  <span>Geen minimum aantal uren</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-accent mr-3" />
                  <span>Flexibele planning</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-accent mr-3" />
                  <span>Transparante rapportage</span>
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <div className="bg-background-light p-6 rounded-xl">
                <h4 className="font-bold text-primary mb-3 flex items-center">
                  <Award className="w-5 h-5 text-accent mr-2" />
                  Audits & Analyses
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Gap-analyse voor certificering</li>
                  <li>• Interne kwaliteitsaudits</li>
                  <li>• Proces optimalisatie analyse</li>
                  <li>• Compliance verificatie</li>
                </ul>
              </div>

              <div className="bg-background-light p-6 rounded-xl">
                <h4 className="font-bold text-primary mb-3 flex items-center">
                  <BarChart3 className="w-5 h-5 text-accent mr-2" />
                  Strategisch Advies
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Bedrijfseconomische vraagstukken</li>
                  <li>• Groeistrategie ontwikkeling</li>
                  <li>• Organisatie-inrichting</li>
                  <li>• Change management trajecten</li>
                </ul>
              </div>

              <div className="bg-background-light p-6 rounded-xl">
                <h4 className="font-bold text-primary mb-3 flex items-center">
                  <Rocket className="w-5 h-5 text-accent mr-2" />
                  Projecten
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Certificering voorbereiding</li>
                  <li>• Procesbeschrijvingen opstellen</li>
                  <li>• Training & coaching trajecten</li>
                  <li>• Software selectie & implementatie</li>
                </ul>
              </div>
            </div>
          </div>

          <Card className="bg-accent/10 border-2 border-accent/20">
            <div className="flex items-start space-x-4">
              <div className="bg-accent p-3 rounded-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-2">Pakketdeal Beschikbaar</h4>
                <p className="text-gray-600">
                  Bij afname van 40+ uren per project bieden wij een pakketprijs aan.
                  Neem contact op voor een offerte op maat.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Comparison Table */}
      <Section background="grey">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="Vergelijking"
            subtitle="Welke vorm past het beste bij uw organisatie?"
          />

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Aspect</th>
                    <th className="px-6 py-4 text-center">KMS Service</th>
                    <th className="px-6 py-4 text-center">Consultancy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 font-medium">Geschikt voor</td>
                    <td className="px-6 py-4 text-center text-sm">Continue samenwerking</td>
                    <td className="px-6 py-4 text-center text-sm">Eenmalige projecten</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Tariefstructuur</td>
                    <td className="px-6 py-4 text-center text-sm">Vast maandbedrag</td>
                    <td className="px-6 py-4 text-center text-sm">Uurtarief</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Looptijd</td>
                    <td className="px-6 py-4 text-center text-sm">Min. 12 maanden</td>
                    <td className="px-6 py-4 text-center text-sm">Flexibel</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-medium">Support</td>
                    <td className="px-6 py-4 text-center text-sm">Continue beschikbaarheid</td>
                    <td className="px-6 py-4 text-center text-sm">Per project</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Strategisch overleg</td>
                    <td className="px-6 py-4 text-center"><Check className="w-5 h-5 text-accent mx-auto" /></td>
                    <td className="px-6 py-4 text-center text-sm">Op basis</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Niet zeker welk pakket bij u past?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Laten we samen kijken naar de beste oplossing voor uw organisatie.
            Plan een vrijblijvend adviesgesprek.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Plan kennismaking
            </Button>
            <Button href="/werkwijze" variant="outline" size="lg" className="!text-white !border-white hover:!bg-white/10">
              Bekijk werkwijze
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
