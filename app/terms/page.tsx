import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Algemene Voorwaarden | Codell',
  description: 'Algemene voorwaarden voor dienstverlening van Codell.',
};

export default function TermsPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Algemene Voorwaarden
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Voorwaarden voor onze dienstverlening
            </p>
          </div>
        </div>
      </section>

      <Section background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <p className="text-gray-600 mb-8">
            Laatst bijgewerkt: {new Date().toLocaleDateString('nl-NL')}
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">1. Algemeen</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Deze algemene voorwaarden zijn van toepassing op alle aanbiedingen, offertes en
            overeenkomsten tussen Codell en de opdrachtgever, tenzij uitdrukkelijk schriftelijk anders
            is overeengekomen.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">2. Offertes en Aanbiedingen</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Alle offertes en aanbiedingen zijn vrijblijvend, tenzij anders aangegeven. Offertes zijn
            geldig voor 30 dagen, tenzij anders vermeld. Prijzen zijn exclusief BTW en eventuele
            kosten, tenzij anders vermeld.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">3. Uitvoering van de Opdracht</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Codell zal de opdracht naar beste inzicht en vermogen en overeenkomstig de eisen van goed
            vakmanschap uitvoeren. De opdracht wordt uitgevoerd op basis van de informatie die door de
            opdrachtgever is verstrekt.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">4. Verplichtingen van de Opdrachtgever</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            De opdrachtgever zorgt ervoor dat:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Alle relevante informatie tijdig wordt verstrekt</li>
            <li>Medewerking wordt verleend aan de uitvoering van de opdracht</li>
            <li>Toegang wordt verleend tot benodigde systemen en documenten</li>
            <li>Betaling plaatsvindt volgens de overeengekomen betalingstermijnen</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">5. Betaling</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Betaling dient te geschieden binnen 30 dagen na factuurdatum, tenzij schriftelijk anders
            is overeengekomen. Bij overschrijding van de betalingstermijn is de opdrachtgever
            wettelijke rente verschuldigd.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">6. Aansprakelijkheid</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Codell is slechts aansprakelijk voor directe schade die het gevolg is van een
            toerekenbare tekortkoming in de nakoming van de overeenkomst. De aansprakelijkheid is
            beperkt tot het factuurbedrag van de opdracht.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">7. Geheimhouding</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Beide partijen zijn verplicht tot geheimhouding van alle vertrouwelijke informatie die zij
            in het kader van de opdracht van elkaar of uit andere bron hebben verkregen.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">8. Intellectueel Eigendom</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Alle intellectuele eigendomsrechten op de door Codell ontwikkelde materialen berusten bij
            Codell, tenzij schriftelijk anders is overeengekomen.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">9. Toepasselijk Recht</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Op alle overeenkomsten is Nederlands recht van toepassing. Geschillen zullen worden
            voorgelegd aan de bevoegde rechter in Nederland.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8 mb-4">10. Contact</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Voor vragen over deze algemene voorwaarden kunt u contact met ons opnemen:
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
