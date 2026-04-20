import React from 'react';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { Calendar, ArrowRight, Phone } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <Section background="primary" className="!py-24">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
          <Calendar className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Gratis Kennismaking</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
          Klaar om uw kwaliteit naar een hoger niveau te tillen?
        </h2>

        <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-2xl mx-auto text-balance">
          Plan een vrijblijvend kennismakingsgesprek en ontdek hoe wij uw organisatie
          kunnen helpen groeien met betrouwbare kwaliteitssystemen.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button href="/contact" variant="primary" size="lg" className="group">
            Plan vrijblijvend gesprek
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            href="tel:+31612345678" 
            variant="outline" 
            size="lg" 
            className="!text-white !border-white hover:!bg-white/10"
          >
            <Phone className="mr-2 w-5 h-5" />
            +31 6 1234 5678
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="pt-12 border-t border-white/20">
          <p className="text-sm text-gray-300 mb-6">Vertrouwd door toonaangevende zorgorganisaties</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-white/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="font-semibold text-white">HKZ Gecertificeerd</span>
            </div>
            <div className="bg-white/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="font-semibold text-white">ISO 9001</span>
            </div>
            <div className="bg-white/10 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="font-semibold text-white">10+ Jaar Ervaring</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CTASection;
