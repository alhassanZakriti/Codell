import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-3xl font-bold mb-4">
              <span className="text-white">Code</span>
              <span className="text-accent">ll</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Kwaliteitsmanagement met bedrijfseconomische visie voor de zorg.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-accent transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Snelle Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/management-toezicht" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Management & Toezicht
                </Link>
              </li>
              <li>
                <Link href="/diensten" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Diensten
                </Link>
              </li>
              <li>
                <Link href="/werkwijze" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Werkwijze
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Onze Diensten</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>HKZ Certificering</li>
              <li>ISO 9001 Certificering</li>
              <li>Interim Management</li>
              <li>Raad van Toezicht</li>
              <li>Strategische Consultancy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-accent mt-1 flex-shrink-0" />
                <a href="mailto:info@codell.nl" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  info@codell.nl
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-accent mt-1 flex-shrink-0" />
                <a href="tel:+31851302644" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  085 130 2644
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Nederland
                </span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-gray-400 text-sm">
                KVK: 84435445
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {currentYear} Codell. Alle rechten voorbehouden.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link href="/privacy" className="hover:text-accent transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors duration-300">
              Algemene Voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
