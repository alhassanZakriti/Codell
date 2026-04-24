import React from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { Award, Users, TrendingUp } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <Section background="white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center space-x-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <Award className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">Over Codell</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Expertise you can build on
          </h2>
          
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            With a background as a healthcare entrepreneur and business economist, we understand
            the challenges of healthcare organizations from the inside. We translate complex laws
            and regulations into clear, workable quality systems that not only meet certification
            requirements but also contribute to more efficient business operations and sustainable growth.
          </p>

          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg mt-1">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Praktische Ervaring</h4>
                <p className="text-gray-600">Vanuit de praktijk, voor de praktijk</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-accent/10 p-3 rounded-lg mt-1">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-1">Bedrijfseconomisch Fundament</h4>
                <p className="text-gray-600">Kwaliteit die ook uw cijfers verbetert</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content - Stats/Values */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary to-primary-light p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">Onze Aanpak</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-accent mr-3 text-xl">✓</span>
                <span>Maatwerk oplossingen die passen bij uw organisatie</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 text-xl">✓</span>
                <span>Focus op implementatie en duurzaamheid</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 text-xl">✓</span>
                <span>Continue begeleiding en optimalisatie</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 text-xl">✓</span>
                <span>KPI-driven resultaten die meetbaar zijn</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-background-light p-6 rounded-xl">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <div className="text-sm text-gray-600">Certificering Slagingspercentage</div>
            </div>
            <div className="bg-background-light p-6 rounded-xl">
              <div className="text-2xl font-bold text-accent mb-2">4-8 mo</div>
              <div className="text-sm text-gray-600">Average lead time to certification</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;
