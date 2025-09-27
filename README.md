# Sundry Jewels - Handgemaakte Epoxy Juwelen Webshop

Een moderne, mobile-first webshop voor handgemaakte epoxy juwelen, accessoires en suncatchers. Gebouwd met Next.js, TailwindCSS en geoptimaliseerd voor Netlify deployment.

## 🚀 Features

### Functioneel
- **3 Productcategorieën**: Epoxy juwelen, Accessoires, Suncatchers
- **Cataloguspagina** met filter per categorie
- **Productdetailpagina** met titel, prijs, beschrijving, meerdere foto's
- **Winkelmandje** waar klanten meerdere producten tegelijk kunnen toevoegen
- **Checkout flow** met:
  - Velden: naam, adres, e-mail, telefoon
  - Placeholder betaalmethode: bankoverschrijving
  - Bevestigingsscherm na bestelling
- **Voorraadbeheer**: elk product is uniek → zodra verkocht → verdwijnt automatisch uit catalogus

### Technisch
- **JSON file/mock API** als productdatabase
- **Client-side state management** voor winkelmand en checkout
- **Responsive design** (mobile-first)
- **SEO ready** met metadata per productpagina
- **Modulaire code structuur**

### Design & UX
- Modern, neutraal design (zwart, wit, blauwe accentkleur)
- Mobile-first responsive design
- Snelle laadtijden en semantische HTML

### Extra
- **Verzendoptie**: vaste verzendkost €5, gratis verzending boven €50 (België & Nederland)
- **Guest checkout** (geen accounts nodig)
- **Netlify deployment ready**

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Styling**: TailwindCSS
- **Language**: TypeScript
- **Icons**: React Icons
- **Deployment**: Netlify

## 📦 Installatie

1. Clone de repository:
```bash
git clone <repository-url>
cd sundryjewels
```

2. Installeer dependencies:
```bash
npm install
```

3. Start de development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in je browser.

## 🚀 Deployment naar Netlify

1. **Automatische deployment**:
   - Push je code naar GitHub
   - Verbind je repository met Netlify
   - Netlify detecteert automatisch de Next.js configuratie

2. **Handmatige deployment**:
```bash
npm run build
npm run export
```
Upload de `out` folder naar Netlify.

## 📁 Project Structuur

```
sundryjewels/
├── app/                    # Next.js App Router
│   ├── catalogus/         # Cataloguspagina
│   ├── product/[id]/      # Productdetailpagina
│   ├── winkelmandje/      # Winkelmandje
│   ├── checkout/          # Checkout proces
│   └── bestelling-bevestigd/ # Bevestigingspagina
├── components/            # React componenten
├── contexts/              # React Context (Cart)
├── data/                  # JSON database
├── lib/                   # Utility functies
├── types/                 # TypeScript types
└── public/                # Statische bestanden
```

## 🎨 Design Systeem

### Kleuren
- **Primair**: Zwart (#000000)
- **Secundair**: Wit (#FFFFFF)
- **Accent**: Blauw (#3B82F6)
- **Tekst**: Grijs (#6B7280)

### Typografie
- **Font**: Inter (Google Fonts)
- **Gewichten**: 300, 400, 500, 600, 700

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Configuratie

### Environment Variables
Geen environment variables nodig voor deze setup.

### Build Settings
- **Build Command**: `npm run build`
- **Publish Directory**: `out`
- **Node Version**: 18

## 📊 Product Database

De productdatabase bevindt zich in `data/products.json` en bevat:
- Product ID
- Naam
- Categorie
- Prijs
- Beschrijving
- Foto's array
- Voorraad (1 = uniek product)

## 🛒 Winkelmandje Functionaliteit

- **LocalStorage**: Winkelmandje wordt opgeslagen in browser
- **Voorraadbeheer**: Producten worden gereserveerd bij toevoegen
- **Automatische berekening**: Subtotaal, verzendkosten, totaal
- **Responsive**: Werkt op alle apparaten

## 🚚 Verzendkosten

- **Standaard**: €5,00
- **Gratis**: Vanaf €50,00
- **Landen**: België & Nederland
- **Levertijd**: 3-5 werkdagen

## 🔮 Toekomstige Uitbreidingen

- **CMS Integratie**: Sanity of Strapi
- **Echte betalingen**: Stripe of Mollie
- **Gebruikersaccounts**: Login/registratie
- **Product reviews**: Klantbeoordelingen
- **Email notificaties**: Bestelbevestigingen
- **Admin dashboard**: Productbeheer

## 📄 Licentie

Dit project is gemaakt voor Sundry Jewels. Alle rechten voorbehouden.

## 🤝 Support

Voor vragen of ondersteuning, neem contact op via de website.
