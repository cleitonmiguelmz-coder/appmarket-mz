export type Product = {
  slug: string;
  title: string;
  category: string;
  price: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
};

export const products: Product[] = [
  {
    slug: "aviator-predictor-pack",
    title: "Aviator Predictor Pack",
    category: "Predictor System",
    price: "30,000 MZN",
    shortDescription:
      "Real-time crash signals and analytics for Aviator players.",

    fullDescription:
      "Aviator Predictor Pack provides a structured digital product ready to be positioned as a premium predictor system with real-time signals and analytics.",

    image: "/aviator-pack.png",

    features: [
      "Real-time signals",
      "Mobile-ready interface",
      "Fast setup",
      "High conversion positioning",
    ],
  },

  {
    slug: "forex-robot-pack",
    title: "Forex Robot Pack",
    category: "Trading Bot",
    price: "35,000 MZN",

    shortDescription:
      "Automated trading robot presentation with professional interface.",

    fullDescription:
      "Forex Robot Pack positions an automated trading system as a premium digital product for traders and digital entrepreneurs.",

    image: "/forex-pack.png",

    features: [
      "Automated trading concept",
      "Professional dashboard",
      "Premium positioning",
      "Local payment ready",
    ],
  },

  {
    slug: "loan-app-pack",
    title: "Loan App Pack",
    category: "Fintech Application",
    price: "65,000 MZN",

    shortDescription:
      "Digital micro-lending application for fintech entrepreneurs.",

    fullDescription:
      "Loan App Pack is designed for entrepreneurs who want to launch a digital lending platform with a strong fintech product presentation.",

    image: "/loan-pack.png",

    features: [
      "Loan management interface",
      "Fintech product positioning",
      "Admin dashboard concept",
      "Scalable structure",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}