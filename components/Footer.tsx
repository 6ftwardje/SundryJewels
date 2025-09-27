import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-cream-200">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl heading-elegant mb-6">
              Sundry <span className="text-gold-500">Jewels</span>
            </h3>
            <p className="text-muted mb-6 max-w-md leading-relaxed">
              Handgemaakte epoxy juwelen, accessoires en suncatchers. Elke creatie is uniek en met liefde gemaakt.
            </p>
            <div className="text-sm text-muted space-y-1">
              <p>Verzending naar België & Nederland</p>
              <p>Gratis verzending vanaf €50</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-elegant mb-6">Snelle Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted hover:text-gold-500 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/catalogus" className="text-muted hover:text-gold-500 transition-colors duration-300">
                  Catalogus
                </Link>
              </li>
              <li>
                <Link href="/winkelmandje" className="text-muted hover:text-gold-500 transition-colors duration-300">
                  Winkelmandje
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="heading-elegant mb-6">Categorieën</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/catalogus?categorie=epoxy-juwelen" 
                  className="text-muted hover:text-gold-500 transition-colors duration-300"
                >
                  Epoxy Juwelen
                </Link>
              </li>
              <li>
                <Link 
                  href="/catalogus?categorie=accessoires" 
                  className="text-muted hover:text-gold-500 transition-colors duration-300"
                >
                  Accessoires
                </Link>
              </li>
              <li>
                <Link 
                  href="/catalogus?categorie=suncatchers" 
                  className="text-muted hover:text-gold-500 transition-colors duration-300"
                >
                  Suncatchers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream-200 mt-12 pt-8 text-center">
          <p className="text-muted text-sm">
            © 2024 Sundry Jewels. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  );
}
