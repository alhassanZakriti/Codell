import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Privacy Policy | Codell',
  description: 'Privacy Policy voor Codell consultancy diensten.',
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Uw privacy is belangrijk voor ons
            </p>
          </div>
        </div>
      </section>

      <Section background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <p className="text-gray-600 mb-8">
            Laatst bijgewerkt: {new Date().toLocaleDateString('nl-NL')}
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">1. Introductie</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Codell respecteert uw privacy en zorgt ervoor dat uw persoonlijke gegevens vertrouwelijk
            worden behandeld. In deze privacy policy leggen wij uit welke persoonsgegevens wij verzamelen
            en gebruiken en met welk doel.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">2. Welke gegevens verzamelen wij?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Wij verzamelen de volgende persoonsgegevens:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Naam en contactgegevens</li>
            <li>E-mailadres en telefoonnummer</li>
            <li>Bedrijfsgegevens en functie</li>
            <li>Gegevens die u met ons deelt via formulieren</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">3. Waarvoor gebruiken wij uw gegevens?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Wij gebruiken uw persoonsgegevens voor:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Het afhandelen van uw aanvraag of vraag</li>
            <li>Het verstrekken van onze diensten</li>
            <li>Communicatie over onze diensten</li>
            <li>Het verbeteren van onze website en diensten</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">4. Hoe lang bewaren wij uw gegevens?</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Wij bewaren uw persoonsgegevens niet langer dan noodzakelijk voor de doeleinden waarvoor
            wij deze hebben verzameld.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">5. Uw rechten</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            U heeft het recht om:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Uw persoonsgegevens in te zien</li>
            <li>Uw persoonsgegevens te laten corrigeren of aanvullen</li>
            <li>Uw persoonsgegevens te laten verwijderen</li>
            <li>De verwerking van uw persoonsgegevens te beperken</li>
            <li>Bezwaar te maken tegen de verwerking</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">6. Contact</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Voor vragen over deze privacy policy of het uitoefenen van uw rechten kunt u contact met ons opnemen:
          </p>
          <p className="text-gray-600">
            <strong>Email:</strong> <a href="mailto:info@codell.nl" className="text-accent hover:underline">info@codell.nl</a><br />
            <strong>Telefoon:</strong> <a href="tel:+31612345678" className="text-accent hover:underline">+31 6 1234 5678</a>
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <Button href="/contact" variant="primary">
            Neem contact op
          </Button>
        </div>
      </Section>
    </>
  );
}
