import React from 'react';
import { PARTNER_LOGOS } from '../constants';

// View boxes exclude the blank margins embedded in each partner's artwork.
const partners = [
  { name: 'Ferrer Arquitectos', src: PARTNER_LOGOS[0], width: 349, height: 144, viewBox: '94 42 160 49', displayWidth: 152 },
  { name: 'ERY Consulting', src: PARTNER_LOGOS[1], width: 189, height: 189, viewBox: '4 53 179 91', displayWidth: 115 },
  { name: 'Moreturismo', src: PARTNER_LOGOS[2], width: 200, height: 50, viewBox: '0 4 200 42', displayWidth: 180 },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-950 text-green-100 py-12 mt-12 border-t-4 border-green-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 text-center md:text-left mb-12">
            <div>
                <h3 className="text-white text-lg font-bold mb-4 font-serif">Huertos de la Cañada</h3>
                <p className="mb-2 text-green-200/80">Calle Carlos V</p>
                <p className="mb-2 text-green-200/80">La Cañada de San Urbano, Almería</p>
            </div>
            <div className="md:text-right">
                <h4 className="text-green-500 font-bold mb-2">COMERCIALIZA</h4>
                <p className="font-bold text-white tracking-wide">MORETURISMO INT SL</p>
                <p className="text-sm text-green-200/60">C/ ORTEGA Y GASSET, 3, LOCAL BAJO</p>
                <div className="mt-4">
                    <p className="font-medium text-green-200">DTOR. COMERCIAL JUAN MIGUEL MORENO</p>
                    <p className="text-lg text-white font-bold">TLF 691 245 047</p>
                    <a href="mailto:infohuertosdelacanada@gmail.com" className="hover:text-green-400 transition-colors text-green-200/80">infohuertosdelacanada@gmail.com</a>
                </div>
            </div>
        </div>

        {/* Partner Logos on White Background */}
        <div className="border-t border-green-900 pt-8">
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <div className="grid grid-cols-3 items-center gap-3 md:gap-8 mx-auto max-w-2xl">
                {partners.map((partner) => (
                  <div key={partner.name} className="flex items-center justify-center min-w-0">
                    <svg role="img" aria-label={partner.name} viewBox={partner.viewBox}
                      className="block h-auto max-w-full" style={{ width: partner.displayWidth }}>
                      <image href={partner.src} width={partner.width} height={partner.height} />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;