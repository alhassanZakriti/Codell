'use client';

import React, { useState } from 'react';
import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
              <Mail className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Neem Contact Op</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Laten we kennismaken
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Heeft u vragen of wilt u vrijblijvend kennismaken? 
              We staan klaar om uw vraagstuk te bespreken.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <Section background="white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">
                  Contact Informatie
                </h2>
                <p className="text-gray-600 mb-8">
                  Bereik ons via onderstaande kanalen of vul het contactformulier in.
                </p>
              </div>

              <Card hover={false} className="border-l-4 border-accent">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Telefoon</h4>
                    <a href="tel:+31851302644" className="text-gray-600 hover:text-accent transition-colors">
                      085 130 2644
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Ma-Vr: 09:00 - 18:00</p>
                  </div>
                </div>
              </Card>

              <Card hover={false} className="border-l-4 border-accent">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Email</h4>
                    <a href="mailto:info@codell.nl" className="text-gray-600 hover:text-accent transition-colors break-all">
                      info@codell.nl
                    </a>
                    <p className="text-xs text-gray-500 mt-1">Reactie binnen 24 uur</p>
                  </div>
                </div>
              </Card>

              <Card hover={false} className="border-l-4 border-accent">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Locatie</h4>
                    <p className="text-gray-600">
                      Nederland
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Landelijke dekking</p>
                  </div>
                </div>
              </Card>

              <Card hover={false} className="border-l-4 border-primary bg-primary/5">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Openingstijden</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Maandag - Vrijdag: 09:00 - 18:00</p>
                      <p>Weekend: Op afspraak</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card hover={false} className="border-l-4 border-accent bg-accent/5">
                <div className="text-sm text-gray-600">
                  <p className="font-semibold text-primary mb-2">Bedrijfsgegevens</p>
                  <p>KVK: 84435445</p>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="!p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Stuur ons een bericht
                </h3>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h4 className="text-2xl font-bold text-primary mb-2">Bedankt voor uw bericht!</h4>
                    <p className="text-gray-600">
                      We nemen zo spoedig mogelijk contact met u op.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                          Naam *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                          placeholder="Uw volledige naam"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                          placeholder="uw.email@voorbeeld.nl"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                          Telefoonnummer
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                          placeholder="085 130 2644"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                          Organisatie
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                          placeholder="Uw organisatie"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        Bericht *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                        placeholder="Vertel ons over uw vraagstuk of waar we u mee kunnen helpen..."
                      />
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-600">
                        Door dit formulier in te dienen, gaat u akkoord met het verwerken van uw gegevens
                        zoals beschreven in onze <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a>.
                      </p>
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full group">
                      <Send className="mr-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      Verstuur bericht
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ / Additional Info */}
      <Section background="grey">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Veel Gestelde Vragen"
            subtitle="Antwoorden op veelvoorkomende vragen"
          />

          <div className="space-y-4">
            {[
              {
                question: 'Hoe snel krijg ik een reactie op mijn aanvraag?',
                answer: 'We streven ernaar om binnen 24 uur te reageren op alle aanvragen. Voor spoedgevallen kunt u ons ook telefonisch bereiken.',
              },
              {
                question: 'Is het kennismakingsgesprek echt gratis?',
                answer: 'Ja, absoluut. Het eerste kennismakingsgesprek is altijd vrijblijvend en kosteloos. We nemen de tijd om uw situatie te begrijpen en te kijken of we een goede match zijn.',
              },
              {
                question: 'Kunnen jullie ook online afspraken inplannen?',
                answer: 'Zeker! We werken met online video-meetings (Teams, Zoom) of komen graag bij u op locatie. Wat voor u het beste werkt.',
              },
              {
                question: 'Wat heb ik nodig voor het eerste gesprek?',
                answer: 'Niets specifieks. We willen vooral kennismaken en uw vraagstuk begrijpen. Als u documentatie heeft over uw huidige systemen is dat handig, maar niet verplicht.',
              },
            ].map((faq, index) => (
              <Card key={index} hover={false} className="border-l-4 border-accent">
                <h4 className="font-bold text-primary mb-3">{faq.question}</h4>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="primary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Of bel ons direct
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Liever telefonisch contact? Bel ons tussen 09:00 en 18:00 uur.
          </p>
          <a href="tel:+31612345678" className="inline-flex items-center text-3xl font-bold text-accent hover:text-accent-light transition-colors">
            <Phone className="mr-4 w-8 h-8" />
            +31 6 1234 5678
          </a>
        </div>
      </Section>
    </>
  );
}
