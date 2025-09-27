import Layout from '@/components/Layout';
import Link from 'next/link';
import { CATEGORIES } from '@/types';

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl heading-elegant mb-8 leading-tight">
              Handgemaakte <span className="text-gold-500">Epoxy Juwelen</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted mb-12 max-w-3xl mx-auto leading-relaxed">
              Ontdek onze unieke collectie van epoxy juwelen, accessoires en suncatchers. 
              Elke creatie is uniek en met liefde gemaakt.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/catalogus" 
                className="btn-primary text-lg"
              >
                Bekijk Catalogus
              </Link>
              <Link 
                href="/catalogus?categorie=epoxy-juwelen" 
                className="btn-secondary text-lg"
              >
                Epoxy Juwelen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-cream-100">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl heading-elegant mb-6">
              Onze Categorieën
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Ontdek onze drie hoofdcategorieën van handgemaakte creaties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {Object.entries(CATEGORIES).map(([key, name]) => (
              <Link 
                key={key}
                href={`/catalogus?categorie=${key}`}
                className="group"
              >
                <div className="card-elevated">
                  <div className="h-80 bg-gradient-to-br from-cream-200 to-cream-300 flex items-center justify-center">
                    <div className="text-8xl opacity-60">
                      {key === 'epoxy-juwelen' && '💎'}
                      {key === 'accessoires' && '🎁'}
                      {key === 'suncatchers' && '🌈'}
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl heading-elegant mb-4 group-hover:text-gold-500 transition-colors duration-300">
                      {name}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {key === 'epoxy-juwelen' && 'Unieke handgemaakte sieraden met prachtige epoxy designs'}
                      {key === 'accessoires' && 'Elegante accessoires om je sieraden te bewaren en te tonen'}
                      {key === 'suncatchers' && 'Betoverende suncatchers die je huis verlichten met kleur'}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl heading-elegant mb-6">
              Waarom Sundry Jewels?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl heading-elegant mb-4">Unieke Creaties</h3>
              <p className="text-muted leading-relaxed">
                Elk product is uniek en handgemaakt. Zodra verkocht, verdwijnt het automatisch uit onze catalogus.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="text-xl heading-elegant mb-4">Snelle Verzending</h3>
              <p className="text-muted leading-relaxed">
                Gratis verzending vanaf €50 naar België en Nederland. Vaste verzendkost van €5 voor kleinere bestellingen.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="text-xl heading-elegant mb-4">Met Liefde Gemaakt</h3>
              <p className="text-muted leading-relaxed">
                Al onze creaties worden met zorg en aandacht voor detail handgemaakt door ervaren ambachtslieden.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gold-100">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl heading-elegant mb-6">
            Klaar om je unieke stuk te vinden?
          </h2>
          <p className="text-muted text-lg mb-12 max-w-2xl mx-auto">
            Blader door onze catalogus en ontdek de perfecte epoxy juwelen, accessoires of suncatchers voor jou.
          </p>
          <Link 
            href="/catalogus" 
            className="btn-accent text-lg"
          >
            Start Shoppen
          </Link>
        </div>
      </section>
    </Layout>
  );
}
