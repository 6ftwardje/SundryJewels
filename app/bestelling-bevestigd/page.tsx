'use client';

import { useSearchParams } from 'next/navigation';
import Layout from '@/components/Layout';
import Link from 'next/link';

export default function BestellingBevestigdPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <Layout>
      <div className="bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🎉</div>
            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Bestelling bevestigd!
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Bedankt voor je bestelling! Je ontvangt binnenkort een e-mail met alle details 
              en betalingsinformatie.
            </p>

            {orderId && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md mx-auto">
                <h2 className="font-semibold text-black mb-2">Bestelnummer</h2>
                <p className="text-primary-600 font-mono text-lg">{orderId}</p>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
              <h3 className="font-semibold text-black mb-3">Wat gebeurt er nu?</h3>
              <ul className="text-left text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Je ontvangt een bevestigingsmail met alle bestelgegevens
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  We bereiden je bestelling voor en sturen deze binnen 1-2 werkdagen
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Je ontvangt een trackingnummer zodra je pakket is verzonden
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Levertijd: 3-5 werkdagen naar België & Nederland
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
              <h3 className="font-semibold text-black mb-3">Betaalinformatie</h3>
              <p className="text-gray-700 text-sm">
                Je ontvangt de betalingsgegevens per e-mail. Maak de betaling over naar het 
                opgegeven rekeningnummer met vermelding van je bestelnummer. Zodra de betaling 
                is ontvangen, wordt je bestelling verzonden.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/catalogus" 
                className="btn-primary"
              >
                Verder winkelen
              </Link>
              <Link 
                href="/" 
                className="btn-secondary"
              >
                Terug naar home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
