export interface SponsorshipTier {
  id: string;
  name: string;
  tagline: string;
  pricePkr: number;
  slots: number;
  filled: number;
  categoryExclusive: boolean;
  deliverables: {
    title: string;
    description: string;
  }[];
  placementSummary: string;
}

export const tiers: SponsorshipTier[] = [
  {
    id: '01',
    name: 'Title Partner',
    tagline: 'Complete Campaign Ownership',
    pricePkr: 60000,
    slots: 1,
    filled: 0,
    categoryExclusive: true,
    placementSummary: 'Center-Chest Jacket · Main Car Wing · Expo Dominance',
    deliverables: [
      {
        title: '"Powered By [Brand]" Naming Rights',
        description: 'Official Title Partner across social media bio, video intros, and paddock booth.',
      },
      {
        title: '100% Category Exclusivity',
        description: 'Zero competitor brands allowed across your industry sector.',
      },
      {
        title: '3 Collaborative 4K Reels',
        description: 'On-location outlet shoot + Seaside Commercial + 4K raw video deliverables.',
      },
      {
        title: 'Full Campus Takeover',
        description: 'Dedicated on-campus student activation + voucher drop to 800+ college students.',
      },
      {
        title: 'Hero Livery Placement',
        description: 'Dominant center-chest jacket logo, front car wing, and 2-day Expo booth showcase.',
      },
    ],
  },
  {
    id: '02',
    name: 'Gold Partner',
    tagline: 'Best Balance Of Content & Reach',
    pricePkr: 40000,
    slots: 2,
    filled: 0,
    categoryExclusive: true,
    placementSummary: 'Upper-Chest Jacket · Nose Cone & Sidepods · Expo Standee',
    deliverables: [
      {
        title: '100% Category Exclusivity',
        description: 'Locks out direct industry competitors in your business sector.',
      },
      {
        title: '2 Collaborative 4K Reels',
        description: 'On-location or Seaside feature + full 4K raw content handover.',
      },
      {
        title: 'Campus Student Promo Drop',
        description: 'Student discount code & QR poster campaign across 800+ students.',
      },
      {
        title: 'Upper-Chest & Nose Cone Decals',
        description: 'Monochrome white logos on 6 race jackets, jerseys, and both cars.',
      },
      {
        title: '2-Day Expo Booth Branding',
        description: 'Large standee and backdrop placement at Expo Centre Karachi.',
      },
    ],
  },
  {
    id: '03',
    name: 'Silver Partner',
    tagline: 'Sharp Entry Partnership',
    pricePkr: 20000,
    slots: 3,
    filled: 0,
    categoryExclusive: false,
    placementSummary: 'Sleeve Jacket · Car Rear Wing · Expo Paddock Presence',
    deliverables: [
      {
        title: '1 Collaborative Feature Reel',
        description: 'Dedicated Reel feature + Instagram Story promotion across student network.',
      },
      {
        title: 'Sleeve & Car Rear Wing',
        description: 'Monochrome white mark on 6 black F1 jackets and both CNC race cars.',
      },
      {
        title: '2-Day Expo Booth Presence',
        description: 'Logo & QR placement inside our Expo Centre Paddock Booth.',
      },
      {
        title: 'Campus QR & Web Feature',
        description: 'Featured on campus promotional boards and official website.',
      },
      {
        title: 'Post-Event Insights Report',
        description: 'Verified screenshots of reach, views, and audience engagement delivered post-event.',
      },
    ],
  },
];
