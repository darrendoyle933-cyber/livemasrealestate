export const company = {
  name: "Livemas Real Estate and Constructions",
  brand: "Livemas Properties",
  phoneDisplay: "+233 55 326 0415",
  phone: "+233553260415",
  email: "livemaslink@gmail.com",
  instagram: "https://www.instagram.com/livemasproperties/",
  areas: ["Santasi", "Patasi", "Anyinam", "Apire", "Fankyenebra", "Accra"],
  started: "Livemas Real Estate and Constructions commenced operation in 2022. Its trading sect, LivemasLink, has operated as a real estate agent since 2020.",
  about: "LREC works with conglomerate developers building residential houses in different locations, serving as a marketing consultant or contractor in some cases. The company also works with expert artisans.",
  mission: "To use proven technique for marketing, listing and selling of complete/uncompleted houses, homesites, undeveloped land, commercial and investment opportunities towards value creation for customers in Ghana and in diaspora.",
  vision: "We hope to Win, make, give and do good."
} as const;

export type Listing = {
  id: string;
  title: string;
  category: "House" | "Land";
  transaction: "Sale" | "Rent";
  area: string;
  location: string;
  priceGhs: number;
  priceNote?: string;
  bedrooms?: number;
  bathrooms?: number;
  extensions?: string;
  landSize?: string;
  description: string;
  images: string[];
  lat: number;
  lng: number;
  mapLabel: string;
  mapPrecision: "area" | "exact";
  sample?: boolean;
};

export const featuredProperty: Listing = {
  id: "old-krapa-house",
  title: "4 Bedroom House for Sale at Old Krapa",
  category: "House",
  transaction: "Sale",
  area: "Old Krapa",
  location: "Old Krapa, Ejisu, Ashanti Region",
  priceGhs: 550000,
  priceNote: "Negotiable",
  bedrooms: 4,
  extensions: "2 single-room self-contained extensions",
  landSize: "120 × 100 (unit not specified in source)",
  description: "A four-bedroom home in Old Krapa with two single-room self-contained extensions, comfortable living areas, and a secure, peaceful setting, according to the listing.",
  images: ["/images/old-krapa-exterior.jpg"],
  lat: 6.72149,
  lng: -1.479236,
  mapLabel: "Krapa village area",
  mapPrecision: "area"
};

export const serviceCards = [
  { title: "Houses for Sale", copy: "Marketing and sale of completed and uncompleted houses, homesites, and residential opportunities.", interest: "buy" },
  { title: "Lands for Sale", copy: "Marketing and sale of land for homesites, commercial use, and investment opportunities.", interest: "land" },
  { title: "Roofing Service", copy: "Roof installation and roof repairs from experienced roofing contractors.", interest: "roofing" },
  { title: "General Construction", copy: "Construction from foundation to finishing, renovation works, borehole drilling, and expert artisan services.", interest: "build" }
] as const;

export function formatGhs(amount: number) {
  return `GH₵ ${new Intl.NumberFormat("en-GH", { maximumFractionDigits: 0 }).format(amount)}`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${company.phone}?text=${encodeURIComponent(message)}`;
}
