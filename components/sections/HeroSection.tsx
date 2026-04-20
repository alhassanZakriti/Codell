import React from 'react';
import Button from '@/components/ui/Button';
import { Sparkles, TrendingUp } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-accent/30">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Specialist in Zorgkwaliteit</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
            Kwaliteitsmanagement met{' '}
            <span className="text-accent">bedrijfseconomische visie</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto text-balance">
            Wij begeleiden zorgondernemers in de thuiszorg en jeugdzorg met praktische kwaliteitssystemen
            die inspelen op wet- en regelgeving én uw bedrijfsvoering optimaliseren.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Plan een kennismaking
            </Button>
            <Button href="/diensten" variant="outline" size="lg" className="!text-white !border-white hover:!bg-white/10">
              Bekijk onze diensten
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-12 border-t border-white/20">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">10+</div>
                <div className="text-sm text-gray-300">Jaar Ervaring</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">50+</div>
                <div className="text-sm text-gray-300">Tevreden Klanten</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-3xl md:text-4xl font-bold text-accent">HKZ</span>
                  <span className="text-3xl md:text-4xl font-bold text-accent">&</span>
                  <span className="text-3xl md:text-4xl font-bold text-accent">ISO</span>
                </div>
                <div className="text-sm text-gray-300">Gecertificeerd</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
